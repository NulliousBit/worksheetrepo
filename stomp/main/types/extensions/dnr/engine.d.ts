import { type HeaderLines, type HeaderList, type HeaderOps } from './actions.js';
import { type CompiledRuleset } from './compile.js';
import { ExtensionMatcher, Params, STAGE_BEFORE_REQUEST, STAGE_HEADERS_RECEIVED, type PageAccess } from './match.js';
import { ActionTracker, type MatchedRuleInfo, type MatchedRuleInfoDebug } from './tracker.js';
import { type DnrAction, type DnrRequest, type MatchedRule, type RequestMethod, type ResourceType, type Rule, type UnsupportedRegexReason } from './types.js';
export interface StaticRulesetInfo {
    /** the manifest's id */
    id: string;
    /** enabled by default (the manifest's `enabled`) */
    enabled: boolean;
    /** compileStatic's ruleset; null for one that failed to load */
    ruleset: CompiledRuleset | null;
}
export interface ExtensionPermissions {
    /** declarativeNetRequest; without it (declarativeNetRequestWithHostAccess alone) every action needs host access */
    declarativeNetRequest?: boolean;
    declarativeNetRequestFeedback?: boolean;
    activeTab?: boolean;
}
/** what an extension's install leaves the engine, and what it keeps across restarts */
export interface ExtensionState {
    /** the enabled static rulesets, when the extension changed them */
    enabledRulesets?: string[];
    /** updateStaticRules' disabled ids, by ruleset */
    disabledRuleIds?: Record<string, number[]>;
    /** the dynamic rules, as given */
    dynamicRules?: Rule[];
    useActionCountAsBadgeText?: boolean;
}
export interface ExtensionInfo {
    id: string;
    /** larger is more recent; the more recent extension wins a tie between extensions */
    installTime?: number;
    /** chrome-extension://<id>/ or where STomp serves the package; extensionPath redirects resolve against it */
    extensionBase?: string;
    staticRulesets?: StaticRulesetInfo[];
    permissions?: ExtensionPermissions;
    state?: ExtensionState;
}
export interface EngineHooks {
    /**
     * WebRequestPermissions::CanExtensionAccessURL with the host permission
     * check for the URL and the initiator: 'denied' for a request the
     * extension may never see (it is not evaluated when every action needs
     * host access), 'withheld' for a host it may ask for
     */
    access?: (extensionId: string, request: DnrRequest) => PageAccess;
    /** a request the extension may not see at all, whatever its permissions (DO_NOT_CHECK_HOST) */
    hidden?: (extensionId: string, request: DnrRequest) => boolean;
    /** onRuleMatchedDebug, when the extension listens */
    debug?: (extensionId: string, info: MatchedRuleInfoDebug) => void;
    /** an extension's access to the request was withheld and an action dropped */
    withheld?: (extensionId: string, request: DnrRequest) => void;
    validTab?: (tabId: number) => boolean;
    /** activeTab granted for the tab */
    activeTabGranted?: (extensionId: string, tabId: number) => boolean;
    badge?: (extensionId: string, tabId: number, count: number) => void;
    /** the state to keep for the extension changed */
    persist?: (extensionId: string, state: ExtensionState) => void;
    /** a response header kept from extensions (ShouldHideResponseHeader) */
    hideResponseHeader?: (url: string, header: string) => boolean;
    now?: () => number;
    /** "Allow access to file URLs" for the extension (off unless granted) */
    fileAccess?: (extensionId: string) => boolean;
    /** Chromium main's restriction of header value matching to host access (off, as in Chrome 157) */
    restrictHeaderValueMatching?: boolean;
}
/** what the request path decided at one stage */
export interface DnrOutcome {
    /** 'block' is ERR_BLOCKED_BY_CLIENT; 'collapse' the same, the element collapsed */
    type: 'none' | 'block' | 'collapse' | 'redirect';
    redirectUrl?: string;
    /** the action that decided it */
    action?: DnrAction;
}
/** a request between its stages (WebRequestInfo's dnr_actions and allow cache) */
export interface DnrRequestState {
    request: DnrRequest;
    params: Params;
    /** the actions in force: one block, redirect or allow, or the modifyHeaders ones */
    actions: DnrAction[];
    /** the request header operations DNR made, for webRequest's conflicts */
    requestHeaderOps?: HeaderOps;
    responseHeaderOps?: HeaderOps;
}
export interface TestMatchRequestDetails {
    url: string;
    initiator?: string;
    method?: RequestMethod;
    type: ResourceType;
    tabId?: number;
    topUrl?: string;
    responseHeaders?: Record<string, string[]>;
}
export interface CommitInfo {
    /** the frame's key: the same `frame` its requests carry */
    frame: string;
    /** the parent frame's key; null for a main frame */
    parent: string | null;
    /** the committed document URL */
    url: string;
    /** the committed origin; the URL's when absent ('null' for an opaque one) */
    origin?: string;
    /** the parent document's origin */
    parentOrigin?: string | null;
    /** the outermost frame's committed origin */
    topOrigin?: string | null;
    isPost?: boolean;
    errorPage?: boolean;
    tabId?: number;
    responseHeaders?: HeaderLines | null;
}
export declare class DnrEngine {
    private hooks;
    private extensions;
    private sorted;
    private allocations;
    readonly tracker: ActionTracker;
    /** install warnings and errors of the last install, by extension */
    readonly installWarnings: Map<string, string[]>;
    /** the warnings Chrome shows for a loaded extension (a ruleset left out for the global limit), by extension */
    readonly runtimeWarnings: Map<string, string[]>;
    constructor(hooks?: EngineHooks);
    private now;
    private resort;
    private availableAllocation;
    private updateAllocation;
    private rulesetsOf;
    private loadedStatic;
    private persist;
    /**
     * Install (or load at start) an extension's rules: OnInitialRulesetsLoadedFromDisk.
     * Returns the warnings Chrome would show
     */
    install(info: ExtensionInfo): string[];
    uninstall(extensionId: string): void;
    private get;
    private regexCount;
    private dynamicLimits;
    private sessionLimits;
    /** updateDynamicRules: resolves, or rejects with Chrome's message */
    updateDynamicRules(extensionId: string, options?: {
        removeRuleIds?: number[];
        addRules?: unknown[];
    }): Promise<void>;
    getDynamicRules(extensionId: string, filter?: {
        ruleIds?: number[];
    }): Promise<Rule[]>;
    updateSessionRules(extensionId: string, options?: {
        removeRuleIds?: number[];
        addRules?: unknown[];
    }): Promise<void>;
    getSessionRules(extensionId: string, filter?: {
        ruleIds?: number[];
    }): Promise<Rule[]>;
    getEnabledRulesets(extensionId: string): Promise<string[]>;
    /** updateEnabledRulesets (UpdateEnabledStaticRulesetsInternal, OnNewStaticRulesetsLoaded) */
    updateEnabledRulesets(extensionId: string, options?: {
        disableRulesetIds?: string[];
        enableRulesetIds?: string[];
    }): Promise<void>;
    /** updateStaticRules (PrefsHelper::UpdateDisabledStaticRules) */
    updateStaticRules(extensionId: string, options: {
        rulesetId: string;
        disableRuleIds?: number[];
        enableRuleIds?: number[];
    }): Promise<void>;
    getDisabledRuleIds(extensionId: string, options: {
        rulesetId: string;
    }): Promise<number[]>;
    /** getAvailableStaticRuleCount */
    getAvailableStaticRuleCount(extensionId: string): Promise<number>;
    /** getMatchedRules, with its permission check and quota (none from a user gesture) */
    getMatchedRules(extensionId: string, filter?: {
        tabId?: number;
        minTimeStamp?: number;
    }, userGesture?: boolean): Promise<{
        rulesMatchedInfo: MatchedRuleInfo[];
    }>;
    /** setExtensionActionOptions */
    setExtensionActionOptions(extensionId: string, options: {
        displayActionCountAsBadgeText?: boolean;
        tabUpdate?: {
            tabId: number;
            increment: number;
        };
    }): Promise<void>;
    /** isRegexSupported */
    isRegexSupported(options: {
        regex: string;
        isCaseSensitive?: boolean;
        requireCapturing?: boolean;
    }): Promise<{
        isSupported: boolean;
        reason?: UnsupportedRegexReason;
    }>;
    /** testMatchOutcome (DeclarativeNetRequestTestMatchOutcomeFunction) */
    testMatchOutcome(extensionId: string, request: TestMatchRequestDetails): Promise<{
        matchedRules: MatchedRule[];
    }>;
    /** the extensions whose rules apply to the request, with their access (ShouldEvaluateRulesetForRequest) */
    private evaluated;
    /** RulesetManager::EvaluateRequestInternal */
    private evaluate;
    private outcomeOf;
    /** whether any extension has rules at all: the request path is skipped without */
    get active(): boolean;
    /**
     * onBeforeRequest's DNR step. The state goes on to beforeSendHeaders and
     * headersReceived; the outcome says whether the request goes out
     */
    beforeRequest(request: DnrRequest): {
        state: DnrRequestState;
        outcome: DnrOutcome;
    };
    /** onBeforeSendHeaders: the request headers, changed in place; the actions that changed any are matched */
    beforeSendHeaders(state: DnrRequestState, headers: HeaderList): DnrAction[];
    private hasHeaderRules;
    /**
     * onHeadersReceived's DNR step: the rules that match on response headers,
     * then the response header modifications in force. `lines` comes back
     * changed when a header did
     */
    headersReceived(state: DnrRequestState, lines: HeaderLines): {
        outcome: DnrOutcome;
        lines: HeaderLines | null;
    };
    /** WebRequestInfo::EraseOutprioritizedDNRActions */
    private eraseOutprioritized;
    /** WebRequestInfo::ShouldRecordMatchedAllowRuleInOnHeadersReceived */
    private shouldRecordAllow;
    /** RulesetManager::MergeModifyHeaderActions: by install time, extension id, then the action order */
    private mergeModifyHeaders;
    /**
     * A main frame that committed in no known tab is `tabId`'s (its document
     * said so): the matches held for it go to the tab, as at a commit
     */
    onMainFramePlaced(tabId: number, held: string): void;
    /** a main frame held for its tab that was never placed: its matches go */
    onHeldDropped(held: string): void;
    /** a frame committed a navigation (OnDidFinishNavigation) */
    onNavigationCommitted(commit: CommitInfo): void;
    /** a frame that loads before it commits (srcdoc, about:blank) takes its parent's allowAllRequests */
    onFrameCreated(frame: string, parent: string): void;
    onFrameRemoved(frame: string): void;
    onTabRemoved(tabId: number): void;
    /** the matcher of one extension, for the measurements */
    matcherOf(extensionId: string): ExtensionMatcher | undefined;
}
export { STAGE_BEFORE_REQUEST, STAGE_HEADERS_RECEIVED };
export type { PageAccess };
