import type { HostGeometry } from '../config.js';
import { APART_ROUTE } from '../isolation.js';
export { APART_ROUTE };
/** what the controller tells its agent when it starts it */
export interface ApartInit {
    /** the client's name on a proxied window (helperNames) */
    client: string;
    /** how many windows up from the agent the frames' parent is: 1 under the controller's page, 2 under a RemoteController's controller frame */
    up: number;
}
/** what the agent says of a frame (as RemoteController's frameInfo) */
export interface ApartFrameInfo {
    url: string | null;
    title: string | null;
    canGoBack: boolean | null;
    canGoForward: boolean | null;
}
export type ApartCommand = 'back' | 'forward' | 'reload' | 'hardReload' | 'stop' | 'typed';
/**
 * Leave the compiled core module on this window (coreModuleKey), where a
 * proxied top of this agent cluster takes it synchronously when its client
 * is made (src/inject/dom/Client.ts #controllerModule): a top's first task
 * often rewrites (an inline script's eval, a `javascript:` link its markup
 * has) before the module it asked for (PAGE_MODULES) can arrive, and such
 * a top fetched the bytes with a synchronous request and compiled them on
 * its main thread, 10 to 12 ms on real sites. Left once, before the first
 * handshake, so no proxied page exists yet that could have put another
 * there, and for good: nothing replaces it.
 */
export declare function publishCore(client: string | undefined, module: WebAssembly.Module): void;
/**
 * Whether `win`, a frame's window, shows a document out of this realm's
 * reach: of another origin, or (a frame of the proxy's origin) in the
 * cluster a Document-Isolation-Policy isolates
 */
export declare function outOfReach(win: Window | null | undefined): boolean;
/** the controller's side: an agent it started, and what it asks of it */
export declare class ApartAgent {
    #private;
    private rpc;
    readonly element: HTMLIFrameElement;
    private constructor();
    /**
     * Start the agent at `src` (the route with the token the service worker
     * was given) in a hidden frame of this document; null when it did not
     * start in time
     */
    static start(src: URL, init: ApartInit): Promise<ApartAgent | null>;
    info(path: number[]): Promise<ApartFrameInfo | null>;
    command(path: number[], command: ApartCommand): Promise<boolean | null>;
    activated(path: number[], token: string, nested: boolean): void;
    geometry(geometry: HostGeometry): void;
    hostInput(now: number): void;
    core(bytes: ArrayBuffer): void;
}
/** whether this document is the agent (its route, in a frame) */
export declare function isApartAgent(): boolean;
/** the agent's side: wait for the controller that made this frame, and answer it */
export declare function runApartAgent(): void;
