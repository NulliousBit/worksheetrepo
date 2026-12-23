import type { ProxyTransport } from '@mercuryworkshop/proxy-transports';
import type { JsRewriter, ModuleSource } from '../rewriter/index.js';
import { type HolyWispTransportOptions } from '../transport/holywisp.js';
import { type ShadowFrame } from '../vdom/ShadowFrame.js';
import type { HostDocumentLike, HostElementLike, HostInteractEvent } from '../vdom/ViewportHost.js';
import { type DirectCacheStats } from './cache.js';
import { type DirectErrorEvent, type DirectFrameHandle, type DirectFrameInitContext } from './shim.js';
export type { DirectCacheStats } from './cache.js';
export type { DirectErrorEvent, DirectFrameHandle, DirectFrameInitContext, } from './shim.js';
export interface DirectRequestInfo {
    url: string;
    method: string;
    status: number;
    cached: boolean;
    ms: number;
}
export interface DirectLoaderOptions {
    /** Active ProxyTransport (Epoxy / Libcurl / HolyWisp / RemoteTransport). Omit when passing `wisp`. */
    transport?: ProxyTransport;
    /** Built-in Wisp endpoint URL; creates a managed HolyWispTransport when `transport` is omitted. */
    wisp?: string;
    /** Additional options forwarded to HolyWispTransport when `wisp` is used. */
    wispOptions?: Omit<HolyWispTransportOptions, 'wisp'>;
    /** Optional core.wasm source (Module, BufferSource, URL, Response) for JS rewriting */
    wasm?: ModuleSource;
    /** Optional pre-created JsRewriter instance (overrides `wasm`) */
    rewriter?: JsRewriter;
    /** Run async script rewrites off the main thread in a Blob Web Worker pool when available (default: true) */
    workerRewriter?: boolean;
    /** Optional custom async JS rewriter (overrides built-in workerRewriter for async fetches) */
    asyncRewrite?: (code: string, url: string, isModule?: boolean) => Promise<string>;
    /** Obfuscate DOM id/class/name/data-* and CSS selectors (default: true) */
    obfuscateDom?: boolean;
    /** Custom global helper property name inside direct frames (default: `$s$d`) */
    apiName?: string;
    /** Max in-memory response + rewritten-JS cache size in bytes (default: 32 MiB) */
    cacheMaxBytes?: number;
    /** Optional host bridge global name exposed inside mounted frames */
    frameBridge?: string;
    /** Callback invoked when a mounted frame calls `window[frameBridge](payload)` */
    onFrameMessage?: (data: unknown, frame: DirectFrame) => void;
    /** Callback invoked when a frame calls `window.open()` or clicks a `_blank`/`_top` link */
    onOpen?: (url: string, target?: string, features?: string) => void;
    /** Callback invoked before navigating a frame; return `false` to cancel */
    onNavigate?: (url: string, frame: DirectFrame) => boolean | void;
    /** Synchronous callback invoked on every top/child direct window before markup executes */
    onFrameInit?: (win: Window, ctx: DirectFrameInitContext) => void;
    /** Telemetry callback invoked on each upstream or cached request */
    onRequest?: (info: DirectRequestInfo) => void;
    /** Error callback invoked on fetch, rewrite, script, or mount errors */
    onError?: (err: DirectErrorEvent) => void;
    /** Custom headers merged onto every upstream request (e.g. `X-Real-IP`, `User-Agent`) */
    defaultHeaders?: Record<string, string>;
    /** Optional `/_pb` endpoint for 1-RTT pre-bundled HTML + creative image fetching */
    edgeBundleEndpoint?: string;
    /** Set `false` to disable `/_pb` 1-RTT pre-bundling on remote `mountShadow` URLs (default: true when same-origin HTTP(S) `/_pb` exists) */
    useEdgeBundle?: boolean;
}
export interface DirectLoaderSyncOptions extends Omit<DirectLoaderOptions, 'wasm'> {
    wasm?: BufferSource | WebAssembly.Module;
}
export interface DirectMountOptions {
    /** Optional initial HTML string (skips initial upstream HTML fetch if already available) */
    html?: string;
    /** Optional Referer header for the initial navigation */
    referrer?: string;
    /** Pre-fetch and inline external `<script src>` / `<link rel="stylesheet">` in parallel (default: true) */
    preload?: boolean;
    /** Override `/_pb` endpoint for this mount */
    edgeBundleEndpoint?: string;
    /** Set `false` to bypass `/_pb` 1-RTT bundling for this mount */
    useEdgeBundle?: boolean;
}
export interface DirectMountTiming {
    htmlFetchMs: number;
    preloadMs: number;
    rewriteMs: number;
    mountMs: number;
    totalMs: number;
}
export interface DirectFrame extends DirectFrameHandle {
    timing: DirectMountTiming;
    navigate(url: string, options?: DirectMountOptions): Promise<DirectMountTiming>;
}
export interface DirectShadowMountOptions extends DirectMountOptions {
    /** Optional custom document implementation for headless/Node hosts. */
    hostDocument?: HostDocumentLike;
    /** Optional URL of the compiled `vdomWorker.js` bundle for real Web Workers. */
    workerUrl?: string;
    /** Force in-process VdomWorkerRuntime instead of spawning a Web Worker. */
    inProcess?: boolean;
    /** Worker isolation policy (default: `'ad'` for dedicated isolated ad worker). */
    isolation?: 'site' | 'ad';
    /** Optional host bridge global name exposed inside the shadow frame (defaults to DirectLoader's `frameBridge`). */
    frameBridge?: string;
    /** Callback invoked when the shadow frame calls `window[frameBridge](payload)` or `window.top.postMessage(payload, '*')` (defaults to DirectLoader's `onFrameMessage`). */
    onFrameMessage?: (data: unknown, frame: DirectShadowFrame) => void;
    /** Callback invoked when the shadow frame calls `window.open()` or clicks a `_blank` link (defaults to DirectLoader's `onOpen`). */
    onOpen?: (url: string, target?: string, features?: string) => void;
    /** Called when a clamped UI interaction hits the closed ShadowRoot boundary. */
    onHostInteract?: (event: HostInteractEvent) => void;
    /** Called before navigating the shadow frame (e.g. `<a href>` click or `<form>` submit); return `false` to cancel. */
    onNavigate?: (url: string, info?: {
        method?: string;
        tabId?: string;
    }) => boolean | void;
    /** Optional URL resolver for relative CSS `url(...)` references (defaults to resolving against the current URL). */
    resolveUrl?: (rawUrl: string, baseUrl?: string) => string;
}
export interface DirectShadowFrame {
    readonly container: HostElementLike;
    readonly shadowFrame: ShadowFrame;
    readonly url: string;
    timing: DirectMountTiming;
    postMessage(data: unknown, targetOrigin?: string): void;
    navigate(url: string, options?: DirectShadowMountOptions): Promise<DirectMountTiming>;
    destroy(): void;
}
export interface DirectLoader {
    /** Mount a remote URL directly into `iframe` with zero Service Worker */
    mount(iframe: HTMLIFrameElement, url: string, options?: DirectMountOptions): Promise<DirectFrame>;
    /**
     * Mount a remote URL directly into a closed ShadowRoot on `container`
     * with zero Service Worker and zero `<iframe>` elements. Works seamlessly
     * on host pages, inside `<stomp-viewport>` overlays, and inside proxied
     * ad-replacement slots (`slot.ensureShadowHost()`).
     */
    mountShadow(container: HostElementLike, url: string, options?: DirectShadowMountOptions): Promise<DirectShadowFrame>;
    /** Warm the cache by pre-fetching (and rewriting if JS) one or more URLs */
    prefetch(urls: string[], kind?: 'script' | 'style' | 'raw'): Promise<void>;
    /** Clear the in-memory response/script/blob cache and cookie jar */
    clearCache(): void;
    /** Current cache and coalescing statistics */
    stats(): DirectCacheStats;
    /** Dispose the loader, revoke blob URLs, and release WASM/worker resources */
    dispose(): void;
}
/**
 * Creates a No-SW DirectLoader asynchronously (compiling `core.wasm` if
 * `wasm` is provided, and spawning an off-main-thread rewrite worker pool when
 * `workerRewriter !== false`).
 */
export declare function createDirectLoader(options: DirectLoaderOptions): Promise<DirectLoader>;
/**
 * Creates a No-SW DirectLoader synchronously from precompiled WASM bytes
 * or a `WebAssembly.Module`.
 */
export declare function createDirectLoaderSync(options: DirectLoaderSyncOptions): DirectLoader;
export interface WorkerGtagOptions {
    /** GA4 measurement id (`G-XXXXXXX`). */
    measurementId: string;
    /** Collection endpoint (default: `https://www.google-analytics.com/g/collect`). */
    endpoint?: string;
    /** Window to install `dataLayer` and `gtag` on (default: `globalThis`). */
    target?: Record<string, unknown>;
    /** Global name of the data layer array (default: `dataLayer`). */
    dataLayerName?: string;
    /** Optional DirectLoader: events ride its transport (cookies + `X-Real-IP`) instead of `sendBeacon`/`fetch`. */
    loader?: DirectLoader;
    /** Optional pre-built Worker (for tests and custom bundling); a Blob Worker is spawned when omitted. */
    worker?: WorkerGtagWorkerLike;
    /** Send `page_view` right away (default: true). */
    pageView?: boolean;
    /** Page location reported to GA (default: `target.location.href`). */
    docLocation?: string;
    /** Page title reported to GA. */
    pageTitle?: string;
}
export interface WorkerGtagWorkerLike {
    postMessage(message: unknown): void;
    terminate?(): void;
}
export interface WorkerGtag {
    /** The installed `gtag(...args)` function. */
    readonly gtag: (...args: unknown[]) => void;
    /** Number of events handed to the worker. */
    readonly sent: number;
    /** Remove the globals and terminate the worker. */
    dispose(): void;
}
/**
 * Installs `window.dataLayer` + `window.gtag(...)` as a thin queue on the main
 * thread; events are forwarded to a dedicated Web Worker that sends the GA4
 * hits, so analytics never block the main thread.
 */
export declare function createWorkerGtag(options: WorkerGtagOptions): WorkerGtag;
