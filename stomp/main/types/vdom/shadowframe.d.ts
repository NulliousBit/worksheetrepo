import { type ReadyStatePayload } from '../readyStateWire.js';
import { EdgeBundleClient, type EdgeBundleClientOptions, type WsHandoffPayload } from './EdgeBundleClient.js';
import { VdomWorkerRuntime, type VdomResourceLoader } from './vdomWorker.js';
import { ViewportHost, type HostDocumentLike, type HostElementLike, type HostInteractEvent, type MeasuredNodeLayout } from './ViewportHost.js';
import type { HostScreenMetadata, WorkerBinaryFetchFn, WorkerBinaryFetchResult, WorkerDialogHandler, WorkerDialogRequest, WorkerOpenRequest } from './WorkerDomBridge.js';
import { WorkerPool, type WorkerIsolationMode, type WorkerTabHandle } from './WorkerPool.js';
import { type OpenTcpStreamFn } from './wsHandoff.js';
export type { WorkerDialogHandler as SyncDialogHandler, WorkerDialogRequest as SyncDialogRequest, };
export type RenderMode = 'shadow' | 'iframe';
/** Default mode for normal STomp browsing frames (`'iframe'`); opt into `'shadow'` via config or `?engine=shadow`. */
export declare const DEFAULT_RENDER_MODE: RenderMode;
/** Ad replacement defaults to closed ShadowRoot rendering backed by a Web Worker. */
export declare const DEFAULT_AD_RENDER_MODE: RenderMode;
export type ShadowWebSocketConnector = (url: string, protocols: string[], requestHeaders: [string, string][], onopen: (protocol: string, extensions: string) => void, onmessage: (data: string | ArrayBuffer | Blob | Uint8Array) => void, onclose: (code: number, reason: string) => void, onerror: (error: string) => void) => [
    (data: string | ArrayBuffer | ArrayBufferView | Uint8Array | Blob) => void,
    (code?: number, reason?: string) => void
];
export interface ShadowHostUserAgentBrand {
    brand: string;
    version: string;
}
export interface ShadowHostUserAgentData {
    brands?: readonly ShadowHostUserAgentBrand[];
    mobile?: boolean;
    platform?: string;
    architecture?: string;
    bitness?: string;
    formFactors?: readonly string[];
    fullVersionList?: readonly ShadowHostUserAgentBrand[];
    model?: string;
    platformVersion?: string;
    uaFullVersion?: string;
    wow64?: boolean;
}
export interface ShadowHostEnv {
    userAgent?: string;
    language?: string;
    languages?: readonly string[];
    platform?: string;
    hardwareConcurrency?: number;
    deviceMemory?: number;
    maxTouchPoints?: number;
    devicePixelRatio?: number;
    screen?: HostScreenMetadata;
    colorScheme?: 'light' | 'dark';
    reducedMotion?: 'no-preference' | 'reduce';
    forcedColors?: 'none' | 'active';
    prefersContrast?: 'no-preference' | 'more' | 'less' | 'custom';
    prefersReducedTransparency?: 'no-preference' | 'reduce';
    reducedTransparency?: 'no-preference' | 'reduce';
    invertedColors?: 'none' | 'inverted';
    colorGamut?: 'srgb' | 'p3' | 'rec2020';
    hover?: 'hover' | 'none';
    anyHover?: 'hover' | 'none';
    pointer?: 'fine' | 'coarse' | 'none';
    anyPointer?: 'fine' | 'coarse' | 'none';
    userAgentData?: ShadowHostUserAgentData;
    timeZone?: string;
}
export interface ShadowOpenerHooks {
    onClose?: () => void;
    onFocus?: () => void;
    onNavigate?: (url: string) => void;
}
export interface ShadowFrameWireStats {
    framesSent: number;
    framesReceived: number;
    wireBytesSent: number;
    wireBytesReceived: number;
}
export interface ShadowFrameChildRecord {
    nodeId: number;
    tabId: string;
    origin: string;
    src: string;
    name: string;
    viewport: ViewportHost;
    runtime: VdomWorkerRuntime | null;
    handle: WorkerTabHandle | null;
    dispose: () => void;
}
export interface ShadowNavigateInit {
    method?: string;
    body?: string;
    headers?: Record<string, string>;
    userInitiated?: boolean;
    childFrame?: boolean;
    signal?: AbortSignal;
}
export interface ShadowHistoryStack {
    readonly entries: readonly string[];
    readonly index: number;
    readonly canGoBack: boolean;
    readonly canGoForward: boolean;
    back(): Promise<void>;
    forward(): Promise<void>;
    reload(): Promise<void>;
}
export interface ShadowFrameOptions {
    /** Logical tab id (auto-generated when omitted). */
    tabId?: string;
    /** Initial virtual page URL (default 'about:blank'). */
    url?: string;
    /** Optional shared WorkerPool; an internal pool is created when omitted. */
    pool?: WorkerPool;
    /** Worker isolation policy: `'site'` shares per schemeful site; `'ad'` forces a dedicated isolated worker. */
    isolation?: WorkerIsolationMode;
    /** Force a dedicated worker slot even when sharing a WorkerPool. */
    dedicated?: boolean;
    /** Optional URL of the compiled `vdomWorker.js` bundle for real Web Workers. */
    workerUrl?: string;
    /** Force in-process VdomWorkerRuntime instead of spawning a Web Worker. */
    inProcess?: boolean;
    /** Custom document implementation for headless/Node hosts. */
    hostDocument?: HostDocumentLike;
    /** URL resolver passed into ViewportHost / ScopedCSS. */
    resolveUrl?: (rawUrl: string, baseUrl?: string) => string;
    /** Optional HTML loader for `navigate(url, init)` and virtualized `<iframe src="...">`. */
    fetchHtml?: (url: string, init?: ShadowNavigateInit) => Promise<string | {
        html: string;
        url?: string;
        cookies?: string;
    }>;
    /** Optional subresource loader for external `<script src>`, `<link rel="stylesheet">`, and guest `fetch()`. */
    fetchResource?: VdomResourceLoader;
    /** Optional binary subresource loader preserving raw bytes, status, and headers for guest `fetch()`. */
    fetchBinaryResource?: WorkerBinaryFetchFn;
    /** Optional WebSocket connector used by guest `new WebSocket(...)` inside the virtual realm. */
    connectWebSocket?: ShadowWebSocketConnector;
    /** Optional raw Wisp TCP stream opener used to adopt `ENTRY_WS_HANDOFF` live sockets. */
    openTcpStream?: OpenTcpStreamFn;
    /** Called when the guest triggers navigation (e.g. `<a href>` click, `<form>` submit, `location.href`). */
    onNavigate?: (url: string, info?: {
        method?: string;
        body?: string | null;
        contentType?: string;
        target?: string;
        tabId?: string;
    }) => void;
    /** Optional host bridge global name exposed inside the guest realm (`window[frameBridge](payload)`). */
    frameBridge?: string;
    /** Called when the guest calls `window[frameBridge](payload)` or `window.top.postMessage(data, targetOrigin)` on a top-level ShadowFrame. */
    onFrameMessage?: (data: unknown, targetOrigin?: string) => void;
    /** Called when the guest invokes `window.open(url, target, features)`. */
    onOpen?: (req: WorkerOpenRequest) => void;
    /** Called when `document.title` or `<title>` changes. */
    onTitleChange?: (title: string) => void;
    /** Called when the page's declared favicon (`<link rel="icon">`) changes. */
    onIconChange?: (iconUrl: string | null) => void;
    /** Called when the page's `<meta name="theme-color">` changes. */
    onThemeColorChange?: (themeColor: string | null) => void;
    /** Called when the active page URL changes (navigation or History API). */
    onUrlChange?: (url: string, meta?: {
        replace?: boolean;
    }) => void;
    /** Called when navigation or document loading begins/finishes. */
    onLoadStateChange?: (loading: boolean) => void;
    /** Called when `document.cookie` is mutated inside the virtual realm. */
    onCookieChange?: (cookie: string, rawCookie?: string) => void;
    /** Called when an ad slot element is discovered in the virtual DOM. */
    onAdSlot?: (slot: unknown) => void;
    /** Called before navigation starts (with whether user-initiated from address bar). */
    onWillNavigate?: (url: string, userInitiated: boolean) => void;
    /** Called when `dispose()` tears down this ShadowFrame. */
    onDispose?: () => void;
    /** Initial `document.cookie` string seeded into the virtual realm. */
    initialCookies?: string;
    /** Namespace CSS custom properties inside the ShadowRoot (default true). */
    namespaceCustomProps?: boolean;
    /** Scope viewport units (`vw`/`vh`) to container query units (`cqw`/`cqh`) (default true). */
    scopeViewportUnits?: boolean;
    /** Called when the worker emits a console / error notification. */
    onError?: (error: Error) => void;
    /** Called when guest script invokes synchronous `alert()`, `confirm()`, or `prompt()`. */
    onDialog?: WorkerDialogHandler;
    /** Called when a virtualized child frame is mounted as a nested ShadowRoot. */
    onChildFrame?: (child: ShadowFrameChildRecord) => void;
    /** Called when a clamped UI interaction hits the closed ShadowRoot boundary. */
    onHostInteract?: (event: HostInteractEvent) => void;
    /** Optional explicit host environment metadata forwarded into `WIRE_OP.INIT`. */
    hostEnv?: ShadowHostEnv;
    /** Optional handler for Chrome Web Store APIs (`chrome.webstorePrivate`, `chrome.management`) in Worker mode. */
    onWebStoreApi?: (area: 'webstorePrivate' | 'management', call: string, args: unknown[]) => Promise<{
        value?: unknown;
        error?: string;
        result?: unknown;
    }>;
    /**
     * Optional STomp Edge Page Bundler client or config. When enabled,
     * `navigate()` attempts a single-request obscured Page Bundle fetch
     * (sending cached 64-bit URL hashes), hydrates streamed CSS/JS/Font/Icon
     * entries into `assetBlobCache`, `ViewportHost.resolvedBlobUrls`, and
     * worker preloaded caches, and falls back transparently to `fetchHtml`
     * on 404/error.
     */
    edgeBundle?: EdgeBundleClient | (EdgeBundleClientOptions & {
        enabled?: boolean;
    });
    /** Optional reader returning the HTTP `Cookie` header (including HttpOnly) for a target URL. */
    getRequestCookies?: (url: string) => Promise<string> | string;
    /** Optional reader returning the JS-visible `document.cookie` string (excluding HttpOnly) for a target URL. */
    getDocumentCookies?: (url: string) => Promise<string> | string;
    /** Optional attacker-safe `Set-Cookie` handler strictly scoped to `entryUrl`. */
    onSetCookies?: (entryUrl: string, setCookies: string[], info: {
        isTopLevel: boolean;
        topUrl: string;
    }) => Promise<void> | void;
    /** Optional reader returning the initial `localStorage` snapshot for `origin` before guest scripts run. */
    getInitialLocalStorage?: (origin: string) => Record<string, string> | undefined;
    /** Optional observer notified whenever guest `localStorage` mutates in the worker. */
    onLocalStorageChange?: (origin: string, key: string | null, value: string | null) => void;
}
export declare function buildShadowNavigationErrorHtml(url: string, message: string, extraSites?: Iterable<string>): string;
export declare function handleSyncLayoutBuffer(syncLayoutBuffer: SharedArrayBuffer, metrics: MeasuredNodeLayout | null): void;
/**
 * Resolves a synchronous `alert`/`confirm`/`prompt` request and writes the
 * encoded result into `dialogBuffer`, waking the blocked worker via
 * `Atomics.notify()`.
 */
export declare function handleSyncDialogBuffer(dialogBuffer: SharedArrayBuffer, req: WorkerDialogRequest, onDialog?: WorkerDialogHandler): void;
export declare class ShadowFrame {
    readonly tabId: string;
    readonly container: HostElementLike;
    readonly viewport: ViewportHost;
    get element(): HostElementLike;
    get renderMode(): RenderMode;
    private urlValue;
    private originValue;
    private siteKeyValue;
    private workerSiteKey;
    private readonly isolationValue;
    private readonly dedicatedValue;
    private titleValue;
    private loadingValue;
    private iconValue;
    private descriptionValue;
    private themeColorValue;
    private pageColorSchemeValue;
    private currentCookies;
    private historyEntries;
    private historyIndex;
    private readonly pool;
    private readonly ownsPool;
    private handle;
    private worker;
    private workerMessageListener;
    private readonly useRealWorker;
    private workerReady;
    private hasLoadedHtml;
    private blobCacheGen;
    private readonly dialogBuffer;
    private readonly syncLayoutBuffer;
    private inProcessRuntime;
    private readonly fetchHtml?;
    private readonly fetchResource?;
    private readonly fetchBinaryResource?;
    private readonly connectWebSocket?;
    private readonly openTcpStream?;
    /** Marker of the last ready-state bundle this frame accepted, for metrics and tests. */
    private acceptedReadyMeta;
    /** Why the last ready-state bundle was dropped for the plain HTML entry. */
    private rejectedReadyReason;
    private readonly pendingWsHandoffs;
    private readonly onNavigate?;
    private readonly frameBridge?;
    private readonly onFrameMessage?;
    private readonly onOpen?;
    private readonly onTitleChange?;
    private readonly onIconChange?;
    private readonly onThemeColorChange?;
    private readonly onUrlChange?;
    private readonly onLoadStateChange?;
    private readonly onCookieChange?;
    private readonly onAdSlot?;
    private readonly onWillNavigate?;
    private readonly onDisposeCb?;
    private readonly resolveUrl?;
    private readonly hostDocument?;
    private readonly onError?;
    private readonly onDialog?;
    private readonly onChildFrame?;
    private readonly onWebStoreApi?;
    private readonly namespaceCustomProps;
    private readonly scopeViewportUnits;
    private readonly hostEnv;
    private readonly openedPopups;
    private openerLink;
    private visibilityCleanup;
    private mediaEnvCleanup;
    private readonly children;
    private readonly childSenders;
    private readonly pendingChildWidgetMessages;
    private readonly loadedChildNodeIds;
    private readonly pendingChildren;
    private readonly deferredBlankChildren;
    private readonly pendingEvals;
    private readonly webSockets;
    private readonly assetBlobCache;
    private readonly inflightBinaryGets;
    private readonly activeStreamFetchAborts;
    private readonly preloadedEdgeResources;
    private readonly edgeBundleClient;
    private readonly getRequestCookies?;
    private readonly getDocumentCookies?;
    private readonly onSetCookies?;
    private readonly getInitialLocalStorage?;
    private readonly onLocalStorageChange?;
    private readonly localStorageCache;
    private activeEdgeBundleNavGen;
    private readonly activeBundleManifest;
    private activeBundleManifestReceived;
    private activeManifestWaiters;
    private activeEdgeBundleWaiters;
    private readonly inflightResourceFetches;
    private readonly activeBlobUrls;
    private readonly pinnedBlobUrls;
    private activeAssetFetches;
    private readonly highPriorityAssetQueue;
    private readonly normalAssetQueue;
    private navGeneration;
    private navAbortController;
    private workerErrorListener;
    private webStoreActionCount;
    private readonly cwsFallbackTimers;
    private lastViewportWidth;
    private lastViewportHeight;
    private lastViewportDpr;
    private seqCounter;
    private disposed;
    private readonly stats;
    constructor(container: HostElementLike, options?: ShadowFrameOptions);
    private buildInitPayload;
    private readOriginLocalStorageSeed;
    private recordLocalStorageEntry;
    private bindHostVisibility;
    private probeHighEntropyUserAgentData;
    private bindHostMediaListeners;
    /**
     * Updates live host media preferences on `ShadowFrame`, `ViewportHost`, and `vdomWorker`
     * via `MEDIA_ENV_UPDATE` without reloading the page.
     */
    setMediaPreferences(prefs: Partial<ShadowHostEnv> & {
        width?: number;
        height?: number;
        dpr?: number;
    }): void;
    private createInProcessRuntime;
    private attachRealWorker;
    private handleWorkerCrash;
    private clearCwsFallbackTimers;
    private resetNavAbortController;
    private detachWorkerForMigration;
    private migrateWorkerToSite;
    get url(): string;
    get title(): string;
    get icon(): string | null;
    get description(): string | null;
    get themeColor(): string | null;
    get pageColorScheme(): string | null;
    fetchBinary(url: string): Promise<WorkerBinaryFetchResult | null>;
    get loading(): boolean;
    get origin(): string;
    get siteKey(): string;
    get isolation(): WorkerIsolationMode;
    get workerId(): number | null;
    get canGoBack(): boolean;
    get canGoForward(): boolean;
    get historyStack(): ShadowHistoryStack;
    get childFrames(): ReadonlyMap<number, ShadowFrameChildRecord>;
    get wireStats(): ShadowFrameWireStats;
    getChildFrame(nodeId: number): ShadowFrameChildRecord | undefined;
    private setLoading;
    private recordHistory;
    private resetPageStateForNavigation;
    private loadHTMLInternal;
    /** Loads HTML into the worker's VirtualDocument and flushes mutations to the closed ShadowRoot. */
    loadHTML(html: string, url?: string): void;
    /** Cancels any in-flight navigation/subresource fetches and marks the frame idle. */
    stop(): void;
    /** Re-measures the host viewport container and syncs dimensions to the worker. */
    notifyViewportResize(): void;
    /** Explicitly sets the viewport dimensions, rescoping `@media` sheets and syncing to the worker. */
    setViewportSize(width: number, height: number, dpr?: number): void;
    /** Pushes a Chrome Web Store management event (`onInstalled`, `onUninstalled`, etc.) to the worker. */
    emitWebStoreEvent(event: string, detail: unknown): void;
    /**
     * Writes, removes (`value === null`), or clears (`key === null`) an entry in
     * the frame's partitioned `localStorage` for `targetOrigin` (defaults to the
     * frame's current origin), surviving guest `delete window.localStorage` and
     * persisting across subsequent navigations.
     */
    writeOriginLocalStorage(key: string | null, value: string | null, targetOrigin?: string): void;
    /** Reads a cached `localStorage` entry for `targetOrigin` on the host side. */
    readOriginLocalStorage(key: string, targetOrigin?: string): string | null;
    private sendViewportResize;
    private navigateInternal;
    /** Fetches HTML via `fetchHtml` and renders it inside the closed ShadowRoot. */
    navigate(url: string, init?: ShadowNavigateInit): Promise<void>;
    /** Alias for `navigate(url)` matching `Frame.go()`. */
    go(url: string, init?: ShadowNavigateInit): Promise<void>;
    /** Navigates backward in this ShadowFrame's history stack. */
    back(): Promise<void>;
    /** Navigates forward in this ShadowFrame's history stack. */
    forward(): Promise<void>;
    /** Reloads the current URL in this ShadowFrame. */
    reload(): Promise<void>;
    /** Evaluates JavaScript inside the worker's isolated StompRealm. */
    eval<T = unknown>(code: string, timeoutMs?: number): Promise<T>;
    /** Sends a binary wire `POST_MESSAGE` frame into this ShadowFrame's worker. */
    postMessage(data: unknown, targetOrigin?: string): void;
    /** Connects this popup ShadowFrame to its opener ShadowFrame for bidirectional OAuth/postMessage/close. */
    attachOpener(opener: ShadowFrame, popupId: string, hooks?: ShadowOpenerHooks): void;
    /** Marker of the last accepted ready-state bundle (`ENTRY_READY_STATE = 13`), or null. */
    getReadyStateMeta(): ReadyStatePayload | null;
    /** Reason the last ready-state bundle was dropped for the plain HTML entry, or null. */
    getReadyStateRejection(): string | null;
    /** Register a server-handshaken WebSocket handoff entry (from `ENTRY_WS_HANDOFF = 12`). */
    registerWsHandoff(payload: WsHandoffPayload): void;
    /** Atomically consume an unexpired WebSocket handoff matching `url`. */
    consumeWsHandoff(url: string, now?: number): WsHandoffPayload | null;
    dispose(): void;
    private clearAssetBlobCache;
    private drainAssetFetchQueue;
    /** Alias for `dispose()` matching `Frame.destroy()`. */
    destroy(): void;
    private storePreloadedEdgeResource;
    private hydrateEdgeBundleEntry;
    private flushManifestWaiters;
    private flushEdgeBundleWaiters;
    private getPreloadedEdgeResource;
    private waitForEdgeBundleResource;
    private lookupEdgeBundleResource;
    private seedEdgeBlobUrl;
    private loadAssetBlobUrl;
    private resolveResourceLoader;
    private enqueueBinaryFetch;
    private resolveBinaryResourceLoader;
    private nextSeq;
    private sendToWorker;
    private sendWsEventToWorker;
    private isChromeWebStoreUrl;
    private tryChromeWebStoreButtonFallback;
    private forwardEventToWorker;
    private handleWorkerInbound;
    private handleFetchResourceRequest;
    private handleFetchBinaryResourceRequest;
    private handleWsCommand;
    private buildSiblingFramesSnapshot;
    private broadcastSiblingFramesUpdate;
    private isBlankChildFrame;
    private mountVirtualizedChild;
    private loadVirtualizedChildContent;
}
/**
 * Creates a ShadowRoot-first virtualized viewport (`renderMode: 'shadow'`).
 */
export declare function createShadowFrame(container: HostElementLike, options?: ShadowFrameOptions): ShadowFrame;
