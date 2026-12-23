import type { Frame, StompController } from './index.js';
export interface CalledEntry {
    /** the page's real URL */
    url: string;
    title: string;
    /** the entry's state, a clone of what the page gave pushState */
    state: unknown;
    /** where the document was scrolled when the entry was left */
    scroll: [number, number];
    /** the entries of one document share a number: a step between them is the document's own */
    document: number;
    /** the Navigation API's key and id of the entry, and its state (navigate(), reload(), updateCurrentEntry()) */
    key: string;
    id: string;
    navState?: unknown;
    /** the route of the document it was reached from (its request's referrer), which a reload and a step name again */
    referrer: string;
}
export interface JustCallStompOptions {
    /** the name the tab's history is kept under in sessionStorage (default: the frame's place among the controller's frames) */
    key?: string;
}
/** what a called document tells its host (calledHooks.ts) */
type Told = {
    op: 'navigate' | 'push' | 'replace' | 'step' | 'scroll' | 'token' | 'update' | 'traversing' | 'swapped';
    url?: string;
    /** a token's: the route of the call a frame of the document is to make */
    routed?: string;
    /** a token's: the number the answer names */
    id?: number;
    state?: unknown;
    delta?: number;
    /** where the document is scrolled now (a push's: the entry it leaves) */
    scroll?: [number, number];
    replace?: boolean;
    reload?: boolean;
    /** a submission's entries, and how its form encodes them */
    entries?: [string, string | File][] | null;
    enctype?: string | null;
    policy?: string;
    /** a push's and a replace's: the entry's key and id, as the document made them (calledNavigation.ts) */
    key?: string;
    entryId?: string;
    /** the entry's Navigation API state (a push, a replace, an update, a navigation) */
    navState?: unknown;
    /** a traversing's and a swapped's: the request it answers, and whether the traversal goes on */
    req?: string;
    ok?: boolean;
};
/**
 * `data` as what a called document may tell (calledHooks.ts), else null:
 * every field of its type, and a submission's entries as pairs of a name
 * and a string or File
 */
export declare function toldOf(data: unknown): Told | null;
/**
 * what a call page answers a call, else null (src/server/called.ts): the
 * document's answer, a failure, or the route on another origin of the site
 * pool that shows the document (CALL_MOVED_HEADER)
 */
export type CallAnswer = {
    answered: {
        url: string;
        routed: string;
        status: number;
        /** its Content-Type and Content-Disposition (navigationAnswer) */
        type: string | null;
        disposition: string | null;
    };
} | {
    failed: string;
} | {
    moved: string;
};
export declare function callAnswerOf(data: unknown): CallAnswer | null;
/**
 * A frame's tab of called frames (justCallStomp): its documents, its
 * session history and the steps through it. The Frame's go, back, forward
 * and reload are its own once a frame is called.
 */
export declare class CalledFrame {
    #private;
    readonly frame: Frame;
    entries: CalledEntry[];
    index: number;
    constructor(frame: Frame, key: string);
    get controller(): StompController;
    /** the history kept for this tab, if any (a reload of the host) */
    restore(): boolean;
    /** the host's own navigation of the tab (a typed URL): a new entry */
    go(url: string): Promise<void>;
    /**
     * the entry shown again, as a reload does; `bypassCache` as Chrome's hard
     * reload (Frame.reload's)
     */
    reload({ bypassCache }?: {
        bypassCache?: boolean | undefined;
    }): Promise<boolean>;
    canStep(delta: number): boolean;
    /**
     * A step through the tab's history, of the browser's own Back or
     * Forward (`user`, the default: no document can cancel it) or of a
     * page's script; false when there is no entry there or the document
     * cancelled it
     */
    step(delta: number, { user }?: {
        user?: boolean | undefined;
    }): Promise<boolean>;
    /**
     * Stop the tab as Chrome's Stop does (Frame.stop): a load not called
     * yet is never called, and one whose answer has not come is given up
     * (its frame goes, and the worker drops its request, so the origin's
     * connection closes); the frame keeps the document it shows, which
     * stops loading as on its own window.stop() (told over its port: the
     * host never reaches into its window)
     */
    stop(): Promise<void>;
}
/**
 * Just call stomp: show `url` in the frame without navigating it to the
 * site. The document goes into a fresh frame of the call page, and so does
 * every document after it, in the frame element's place (the frame fires
 * `element` with the new one); its go, back, forward and reload work
 * through the history kept here, and the frame fires `entries` (detail
 * `{ index, entries }`) each time that history changes. Without a URL, a tab kept from before the
 * host's page was reloaded is shown again where it was. The frames'
 * documents are of the controller's own origin (no site pool). The
 * controller must have opted in (`init.dialing`).
 */
export declare function justCallStomp(frame: Frame, url?: string | URL, options?: JustCallStompOptions): Promise<CalledFrame>;
export {};
