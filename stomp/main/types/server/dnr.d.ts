import { DnrEngine, type DnrOutcome, type DnrRequest, type DnrRequestState, type EngineHooks, type ExtensionPermissions, type ExtensionState, type HeaderLines, type ResourceType } from '../extensions/dnr/index.js';
/** one extension's rules, as the extensions layer hands them over */
export interface DnrExtension {
    id: string;
    /** larger is more recent; the more recent extension wins a tie */
    installTime?: number;
    /** where extensionPath redirects point (`https://<id>.invalid/`) */
    extensionBase?: string;
    /**
     * the manifest's rule_resources, in order, each with its file: its text
     * as the package holds it (parsed here, so a large ruleset crosses to
     * the worker as one string), or the parsed JSON
     */
    rulesets?: {
        id: string;
        enabled?: boolean;
        path?: string;
        rules: unknown;
    }[];
    permissions?: ExtensionPermissions;
    /**
     * the host permissions it holds (match patterns, `<all_urls>`); every
     * host when absent. A redirect, and every action of an extension with
     * declarativeNetRequestWithHostAccess alone, needs them
     */
    hostPermissions?: string[];
    /** host permissions the user withheld (runtime host permissions) */
    withheldHostPermissions?: string[];
    /** what the engine persisted for it (persist) */
    state?: ExtensionState;
}
/** what the controller (or the extensions layer) asks of the worker's DNR */
export type DnrCommand = {
    op: 'install';
    extension: DnrExtension;
} | {
    op: 'uninstall';
    id: string;
} | {
    op: 'call';
    id: string;
    /** a chrome.declarativeNetRequest function's name */
    method: string;
    args?: unknown[];
    /** the call came from a user gesture (getMatchedRules' quota) */
    userGesture?: boolean;
} | {
    op: 'stats';
    reset?: boolean;
} | {
    op: 'bench';
    /** requests as the matcher takes them (a corpus) */
    requests: DnrRequest[];
    /** how many times each is matched, for a timer the worker coarsens (100 us) */
    repeat?: number;
};
/** the bench op's answer, in microseconds per request */
export interface DnrBench {
    requests: number;
    /** one pass over every request, timed whole: the true mean */
    mean: number;
    /** per request, each matched `repeat` times in a row (warm) */
    p50: number;
    p90: number;
    p99: number;
    max: number;
    /** how many came out blocked, redirected, allowed or with header changes */
    outcomes: Record<string, number>;
}
/** the stats op's answer: what matching costs here, per request */
export interface DnrStats {
    extensions: {
        id: string;
        beforeRequest: number;
        headersReceived: number;
    }[];
    requests: number;
    lastInstall: {
        id: string;
        compileMs: number;
        indexMs: number;
    } | null;
    /**
     * microseconds a request's beforeRequest step took, over the last
     * REQUEST_SAMPLES, by the worker's clock (which Chrome coarsens to 100 us
     * outside cross-origin isolation: the bench op is the measurement)
     */
    p50: number;
    p99: number;
    mean: number;
}
/** what the worker knows of a request as it routes it */
export interface DnrRequestInfo {
    /** the real URL */
    url: string;
    method: string;
    /** Request.destination ('' for fetch and XHR) */
    destination: string;
    navigation: boolean;
    /** a navigation of a top-level document (STomp's top frames are the host's iframes) */
    topLevel: boolean;
    /** the real URL of the document that makes the request, or refers the navigation; '' for none */
    source: string;
    /** a beacon or a hyperlink ping */
    ping?: boolean;
    clientId?: string;
    resultingClientId?: string;
    /**
     * a navigation: the client of the document that told the worker it
     * started it (NavigationHint), and whether it set a frame's src (it is
     * then the frame's parent; otherwise the frame navigated itself)
     */
    startedBy?: {
        client: string;
        frameSrc: boolean;
    } | null;
}
/** a request between its stages */
export interface DnrFlow {
    state: DnrRequestState;
    info: DnrRequestInfo;
    frame: string | null;
    parent: string | null;
    /** the tab the request was matched in (-1 for none) */
    tabId: number;
}
/** a request's DNR resource type from what the fetch event says (WebRequestResourceType) */
export declare function resourceTypeOf(info: DnrRequestInfo): ResourceType;
/** URLPattern::MatchesURL for a host permission's scheme and host (its path is ignored, as Chrome ignores it for hosts) */
export declare function hostPermissionMatches(pattern: string, url: URL): boolean;
/** the Web Store's pages and requests, which Chrome keeps from every extension (webRequest's too) */
export declare function webStoreRequest(parsed: URL): boolean;
export declare class DnrHost {
    readonly engine: DnrEngine;
    private extensions;
    private frames;
    /** the latest committed frame of each origin, for a nested navigation's parent */
    private latestByOrigin;
    private samples;
    /** what the last install cost: compiling its rulesets, then indexing them */
    private lastInstall;
    private sampled;
    /**
     * the client of the document that frames a nested one, when the
     * extensions layer knows its frame tree (given the nested document's
     * client); otherwise the latest document of the origin that referred it
     */
    parentOf: (clientId: string) => string | null | undefined;
    /** the tab a client belongs to (the extensions layer's tabs); -1 for none */
    tabOf: (clientId: string) => number;
    /**
     * the tab a top-level navigation the host started itself goes to (a
     * frame's go(), the address bar), by the navigation's URL; -1 for none
     */
    hostNavigationTab: (url: string) => number;
    /**
     * a nested document's frame id (the extensions layer keeps them, so its
     * contexts and these requests agree), assigned on first ask; -1 without one
     */
    frameIdOf: (clientId: string) => number;
    /** a frame's next document (`next`) keeps the frame id of its last (`previous`) */
    sameFrame: (next: string, previous: string) => void;
    /** the document a dedicated worker belongs to (its requests are in that document's tab) */
    ownerOf: (clientId: string) => string | undefined;
    /** the tab of each top-level navigation in flight, by the client it makes: its redirects' requests are the same navigation's */
    private navigationTabs;
    /** main frames that committed in no known tab, until the extensions layer places them */
    private unplaced;
    /** the state the engine keeps for an extension changed: the extensions layer stores it */
    onPersist: ((extensionId: string, state: ExtensionState) => void) | null;
    /** onRuleMatchedDebug and the action badge, for the extensions layer */
    hooks: Pick<EngineHooks, 'debug' | 'badge' | 'withheld' | 'validTab' | 'activeTabGranted'>;
    constructor();
    /** any extension has rules: the request path asks nothing otherwise */
    get active(): boolean;
    private access;
    /** install or replace an extension's rules; returns the warnings Chrome would show (an error first, when the install fails) */
    install(extension: DnrExtension): string[];
    uninstall(id: string): void;
    /** the controller's `dnr` RPC */
    command(command: DnrCommand): Promise<unknown>;
    /** what matching costs here, over a corpus of requests (the measurements of docs/extensions-dnr.md) */
    bench(requests: DnrRequest[], repeat: number): DnrBench;
    /** a chrome.declarativeNetRequest call of an extension; rejects with Chrome's message */
    call(id: string, method: string, args: unknown[], userGesture?: boolean): Promise<unknown>;
    stats(reset: boolean): DnrStats;
    private remember;
    /**
     * The extensions layer placed a client in a tab. A main frame that
     * committed in no known tab (a navigation no hooked document announced)
     * is that tab's now: its matched rules and the badge count go to it
     */
    placed(clientId: string, tabId: number): void;
    /**
     * A frame's next document (its window reported it) after `previous`:
     * the frame's parent, top and tab stay the frame's, whatever its
     * navigation was matched under (a src set with no word from the parent
     * in time falls back to the latest document of the referring origin)
     */
    linked(next: string, previous: string): void;
    /** a client the controller says is gone */
    forgetClient(clientId: string): void;
    /** onBeforeRequest's step: null when no extension has rules */
    beforeRequest(info: DnrRequestInfo): {
        flow: DnrFlow;
        outcome: DnrOutcome;
    } | null;
    /**
     * The tab a client is in: the extensions layer's, else the one its frame's
     * navigation was matched in, else its parent's, up the tree
     */
    private tabFor;
    /** a request's frameId and parentFrameId */
    private frameIdsOf;
    /** a document's frame id: 0 for a tab's top document, -1 for one the worker never saw */
    private idOf;
    /**
     * A nested navigation's parent, from the document that told the worker it
     * started it: that document when it set the frame's src, the parent of
     * its own frame when the frame navigated itself; null when neither is known
     */
    private parentFromStarter;
    /**
     * A WebSocket's or WebTransport session's handshake (the controller
     * asks: a socket never passes the worker): whether the rules block it. A
     * redirect of a socket is no action in Chrome (CreateRedirectAction).
     * `clientId`: the document that opens it, whose frame and tab it is in
     */
    socketBlocked(url: string, source: string, type?: 'webtransport', clientId?: string): DnrOutcome | null;
    /** onBeforeSendHeaders' step, on the headers as they go out; true when one changed */
    sendHeaders(flow: DnrFlow, headers: Headers): boolean;
    /**
     * onHeadersReceived's step, on the response's header lines (its
     * Set-Cookie lines among them). `lines` is what the response goes on
     * with, when a rule changed it
     */
    receiveHeaders(flow: DnrFlow, lines: HeaderLines): {
        outcome: DnrOutcome;
        lines: HeaderLines | null;
    };
    /** a navigation's document is served: its frame commits (OnDidFinishNavigation) */
    committed(flow: DnrFlow, lines: HeaderLines | null, errorPage?: boolean): void;
}
/** a response's header lines: its fields, and the Set-Cookie lines a Response cannot hold */
export declare function headerLinesOf(headers: Headers, raw?: [string, string][]): HeaderLines;
/** the fields and the Set-Cookie lines back out of header lines */
export declare function splitHeaderLines(lines: HeaderLines): {
    headers: Headers;
    cookies: [string, string][];
};
