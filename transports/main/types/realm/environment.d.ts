export interface HolyWispTransportLike {
    fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}
export interface CloseableConnection {
    close(code?: number, reason?: string): void;
}
export type NetworkEvent = {
    type: 'requestWillBeSent';
    requestId: string;
    url: string;
    method: string;
    timestamp: number;
} | {
    type: 'responseReceived';
    requestId: string;
    url: string;
    status: number;
    timestamp: number;
} | {
    type: 'loadingFinished';
    requestId: string;
    url: string;
    timestamp: number;
} | {
    type: 'loadingFailed';
    requestId: string;
    url: string;
    errorText: string;
    timestamp: number;
};
export interface RealmNetworkConfig {
    /** Custom fetch implementation for this realm. */
    fetch?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
    /** Optional holyWisp transport instance used when `fetch` is not provided. */
    holyWisp?: HolyWispTransportLike;
    /** Allow falling back to host `globalThis.fetch` when no custom transport is given. Defaults to false. */
    allowHostNetwork?: boolean;
    /** Pluggable WebSocket constructor or factory. */
    WebSocket?: new (url: string | URL, protocols?: string | string[]) => CloseableConnection;
    /** Pluggable WebTransport constructor or factory. */
    WebTransport?: new (url: string | URL, options?: Record<string, unknown>) => CloseableConnection;
    /** Pluggable EventSource constructor or factory. */
    EventSource?: new (url: string | URL, init?: EventSourceInit) => CloseableConnection;
    /** Optional observer for CDP Network domain events. */
    onNetworkEvent?: (event: NetworkEvent) => void;
}
export interface CSPCheckRequest {
    directive: string;
    url?: string | null;
    text?: string | null;
    nonce?: string | null;
    integrity?: string | null;
    wasm?: boolean;
}
export interface CSPViolationEvent {
    readonly directive: string;
    readonly blockedUri: string;
    readonly origin: string;
}
export type VirtualCSPChecker = (request: CSPCheckRequest) => boolean;
export type VirtualCSPConfig = string | {
    directives: Record<string, string[]>;
} | VirtualCSPChecker;
export interface RealmEnvironmentOptions {
    origin?: string;
    url?: string;
    network?: RealmNetworkConfig;
    csp?: VirtualCSPConfig;
    onCSPViolation?: (event: CSPViolationEvent) => void;
    onNavigate?: (url: string, replace: boolean) => void;
}
export interface StoredCookie {
    name: string;
    value: string;
    domain: string;
    path: string;
    expires: number | null;
    secure: boolean;
    httpOnly: boolean;
    sameSite: 'Strict' | 'Lax' | 'None';
}
export interface RealmEnvironmentStats {
    readonly disposed: boolean;
    readonly origin: string;
    readonly href: string;
    readonly activeTimers: number;
    readonly activeAnimationFrames: number;
    readonly activeAborts: number;
    readonly activeConnections: number;
    readonly cookieCount: number;
    readonly localStorageKeys: number;
    readonly sessionStorageKeys: number;
}
/** Partitioned in-memory Web Storage implementation. */
export declare class VirtualStorage {
    #private;
    get length(): number;
    key(index: number): string | null;
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
    clear(): void;
    /** Returns a plain object copy of all entries for CDP Storage inspection. */
    snapshot(): Record<string, string>;
}
/** Partitioned per-realm cookie jar with RFC 6265 attribute matching. */
export declare class VirtualCookieJar {
    #private;
    setCookie(raw: string, currentUrl: URL, fromHttp?: boolean): void;
    getCookieHeader(targetUrl: URL, includeHttpOnly?: boolean): string;
    list(): StoredCookie[];
    get size(): number;
    clear(): void;
}
/** Virtualized Location object bound to a RealmEnvironment. */
export declare class VirtualLocation {
    #private;
    constructor(initialUrl: URL, onNavigate?: (url: string, replace: boolean) => void);
    get href(): string;
    set href(value: string);
    get origin(): string;
    get protocol(): string;
    set protocol(value: string);
    get host(): string;
    set host(value: string);
    get hostname(): string;
    set hostname(value: string);
    get port(): string;
    set port(value: string);
    get pathname(): string;
    set pathname(value: string);
    get search(): string;
    set search(value: string);
    get hash(): string;
    set hash(value: string);
    assign(url: string): void;
    replace(url: string): void;
    reload(): void;
    toString(): string;
    /** Internal snapshot as a URL instance. */
    toURL(): URL;
}
/** Parses a Content-Security-Policy header string into a directive map. */
export declare function parseCSPHeader(header: string): Record<string, string[]>;
/**
 * Owns all virtualized host capabilities for a single StompRealm or StompVM
 * context and guarantees deterministic teardown via `dispose()`.
 */
export declare class RealmEnvironment {
    #private;
    readonly location: VirtualLocation;
    readonly cookieJar: VirtualCookieJar;
    readonly localStorage: VirtualStorage;
    readonly sessionStorage: VirtualStorage;
    constructor(options?: RealmEnvironmentOptions);
    get origin(): string;
    get disposed(): boolean;
    /** Checks a directive against the configured virtual CSP policy. */
    checkCSP(request: CSPCheckRequest): boolean;
    /** Gets `document.cookie` string (excluding HttpOnly cookies). */
    getDocumentCookie(): string;
    /** Sets a cookie as `document.cookie` (cannot set or overwrite HttpOnly). */
    setDocumentCookie(value: string): void;
    /** Virtualized fetch bound to this realm's network, CSP, cookies, and abort tracker. */
    fetch(input: RequestInfo | URL, init?: RequestInit, cspDirective?: 'connect-src' | 'script-src-elem'): Promise<Response>;
    /** Creates a tracked WebSocket via the realm's pluggable network config. */
    createWebSocket(url: string | URL, protocols?: string | string[]): CloseableConnection;
    /** Creates a tracked WebTransport via the realm's pluggable network config. */
    createWebTransport(url: string | URL, options?: Record<string, unknown>): CloseableConnection;
    /** Creates a tracked EventSource via the realm's pluggable network config. */
    createEventSource(url: string | URL, init?: EventSourceInit): CloseableConnection;
    setTimeout(callback: (...args: unknown[]) => void, delay?: number, ...args: unknown[]): number;
    clearTimeout(id: number): void;
    setInterval(callback: (...args: unknown[]) => void, delay?: number, ...args: unknown[]): number;
    clearInterval(id: number): void;
    queueMicrotask(callback: () => void): void;
    requestAnimationFrame(callback: (timestamp: number) => void): number;
    cancelAnimationFrame(id: number): void;
    /** Returns live environment metrics for CDP inspection and leak tests. */
    stats(): RealmEnvironmentStats;
    /**
     * Deterministic teardown: cancels all timers and rAF callbacks, aborts all
     * in-flight fetches, closes tracked network sockets, and prevents queued
     * microtasks from firing.
     */
    dispose(): void;
}
