import { type StateHydratePayload } from '../edgeBundleWire.js';
import { StompRealm } from '../realm/StompRealm.js';
import { type ResumeHeapResult } from './HeapSuspend.js';
import { MutationRing } from './MutationRing.js';
import { ScopedStyleEngine } from './ScopedCSS.js';
import type { ForwardedViewportEvent } from './ViewportHost.js';
import { VirtualDocument } from './VirtualDOM.js';
import { type WireMessageTarget, type WireOpcode } from './WireProtocol.js';
import { type HostScreenMetadata, type WorkerBinaryFetchFn, type WorkerDialogHandler } from './WorkerDomBridge.js';
export interface MessagePortLike extends WireMessageTarget {
    postMessage(message: unknown, transfer?: Transferable[]): void;
    onmessage: ((event: {
        data: unknown;
    }) => void) | null;
    start?: () => void;
    close?: () => void;
}
export interface VdomWorkerInitMessage {
    type: 'INIT';
    tabId: string;
    url?: string;
    instanceId?: string;
    sharedBuffer?: SharedArrayBuffer;
    dialogBuffer?: SharedArrayBuffer;
    syncLayoutBuffer?: SharedArrayBuffer;
    html?: string;
    origin?: string;
    initialCookies?: string;
    initialLocalStorage?: Record<string, string>;
    hasOpener?: boolean;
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
    isChildFrame?: boolean;
    parentOrigin?: string;
    childFrameNodeId?: number;
    frameBridge?: string;
    windowName?: string;
    referrer?: string;
    ancestorOrigins?: readonly string[];
    siblingFrames?: readonly {
        nodeId: number;
        name: string;
        origin: string;
    }[];
}
export interface VdomWorkerSyncDialogInitMessage {
    type: 'SYNC_DIALOG_INIT';
    tabId?: string;
    dialogBuffer?: SharedArrayBuffer;
    syncLayoutBuffer?: SharedArrayBuffer;
}
export interface VdomWorkerSyncLayoutInitMessage {
    type: 'SYNC_LAYOUT_INIT';
    tabId?: string;
    syncLayoutBuffer?: SharedArrayBuffer;
}
export interface VdomWorkerLoadHtmlMessage {
    type: 'LOAD_HTML';
    url?: string;
    html: string;
    initialCookies?: string;
    initialLocalStorage?: Record<string, string>;
    ssrState?: StateHydratePayload;
}
export interface VdomWorkerEvalMessage {
    type: 'EVAL';
    code: string;
    requestId: string | number;
}
export interface VdomWorkerEventMessage {
    type: 'EVENT';
    event?: ForwardedViewportEvent & Record<string, unknown>;
    nodeId?: number;
    eventType?: string;
    bubbles?: boolean;
    cancelable?: boolean;
    composed?: boolean;
    value?: string;
    checked?: boolean;
    key?: string;
    code?: string;
    keyCode?: number;
    charCode?: number;
    button?: number;
    buttons?: number;
    clientX?: number;
    clientY?: number;
    screenX?: number;
    screenY?: number;
    pageX?: number;
    pageY?: number;
    ctrlKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
    repeat?: boolean;
    data?: string | null;
    inputType?: string;
    deltaX?: number;
    deltaY?: number;
    deltaZ?: number;
    deltaMode?: number;
    which?: number;
    detail?: number;
    movementX?: number;
    movementY?: number;
    pointerLockNodeId?: number | null;
    fullscreenNodeId?: number | null;
}
export interface VdomWorkerCanvasTransferMessage {
    type?: 'CANVAS_TRANSFER';
    opcode?: WireOpcode;
    nodeId: number;
    offscreen: OffscreenCanvas;
}
export interface VdomWorkerLayoutSyncMessage {
    type: 'LAYOUT_SYNC';
    entries: Array<{
        nodeId: number;
        x: number;
        y: number;
        width: number;
        height: number;
        scrollTop?: number;
        scrollLeft?: number;
    }>;
}
export interface VdomWorkerPortConnectMessage {
    type: 'PORT_CONNECT';
    port?: MessagePortLike;
    peerId?: string;
    peerOrigin?: string;
    targetOrigin?: string;
}
export interface VdomWorkerMediaEnvUpdateMessage {
    type: 'MEDIA_ENV_UPDATE';
    colorScheme?: 'light' | 'dark';
    reducedMotion?: 'no-preference' | 'reduce';
    forcedColors?: 'none' | 'active';
    width?: number;
    height?: number;
    dpr?: number;
    devicePixelRatio?: number;
}
export interface VdomWorkerDisposeMessage {
    type: 'DISPOSE';
}
export type VdomWorkerInboundMessage = VdomWorkerInitMessage | VdomWorkerSyncDialogInitMessage | VdomWorkerSyncLayoutInitMessage | VdomWorkerLoadHtmlMessage | VdomWorkerEvalMessage | VdomWorkerEventMessage | VdomWorkerLayoutSyncMessage | VdomWorkerPortConnectMessage | VdomWorkerCanvasTransferMessage | VdomWorkerMediaEnvUpdateMessage | VdomWorkerDisposeMessage;
export interface VdomPeerPayload {
    type?: 'STOMP_PEER_MSG';
    sourceTabId: string;
    sourceOrigin: string;
    targetOrigin: string;
    data: unknown;
}
export type VdomWorkerPostFn = (message: unknown, transfer?: Transferable[]) => void;
export interface VdomResourceRequestInit {
    kind?: 'script' | 'stylesheet' | 'fetch';
    method?: string;
    headers?: Record<string, string>;
    body?: string;
}
export type VdomResourceLoader = (url: string, init?: VdomResourceRequestInit) => Promise<string>;
export type VdomBinaryResourceLoader = WorkerBinaryFetchFn;
export interface VdomWorkerRuntimeOptions {
    /** Use binary LZ4 WireProtocol for all egress frames (default `true`). */
    useWireProtocol?: boolean;
    /** Subresource loader for external `<script src>`, `<link rel="stylesheet">`, and guest `fetch()`. */
    fetchResource?: VdomResourceLoader;
    /** Binary subresource loader preserving raw bytes, status, and headers for guest `fetch()`. */
    fetchBinaryResource?: VdomBinaryResourceLoader;
    /** Allow falling back to `WIRE_OP.CUSTOM` (`FETCH_RESOURCE` / `FETCH_BINARY_RESOURCE`) round-trips when loaders are omitted. */
    useWireFetch?: boolean;
    /** Synchronous dialog handler used in-process or when SharedArrayBuffer is unavailable. */
    onSyncDialog?: WorkerDialogHandler;
    /** Optional per-evaluation V8 timeout (ms) for bounded server-side SSR execution. */
    evalTimeoutMs?: number;
    /** Enable AST scope-lifting + closure table registration for Edge SSR heap suspension. */
    ssrSuspendMode?: boolean;
    /** Optional wall-clock deadline (epoch ms) for cooperative server-side SSR budget enforcement. */
    ssrDeadlineMs?: number;
    /** Called when server-side SSR execution exceeds its CPU/time budget. */
    onSsrBudgetExceeded?: () => void;
}
/**
 * Deterministic script identity key shared between server-side SSR execution
 * and client-side resumable hydration so already-executed boot scripts are
 * skipped on the client without double execution.
 */
export declare function computeSsrScriptKey(srcAttr: string, inlineCode: string, baseUrl: string): string;
export declare class VdomWorkerRuntime {
    private readonly wireTarget;
    private readonly useWireProtocol;
    private readonly fetchResourceCallback?;
    private readonly fetchBinaryResourceCallback?;
    private readonly useWireFetch;
    private readonly onSyncDialogCallback?;
    private readonly evalTimeoutMs?;
    private readonly ssrSuspendMode;
    private ssrDeadlineMs;
    private readonly onSsrBudgetExceeded?;
    private ssrBudgetExceeded;
    private ssrMutationCount;
    private readonly executedScriptKeys;
    private readonly skipScriptKeys;
    private pendingSsrState;
    private lastResumeResult;
    private dialogBuffer;
    private syncLayoutBuffer;
    private tabId;
    private instanceId;
    private url;
    private origin;
    private initialCookies;
    private suppressLocalStorageSync;
    private readonly originLocalStorage;
    private lastEmittedTitle;
    private lastEmittedIcon;
    private lastEmittedDescription;
    private lastEmittedThemeColor;
    private lastEmittedPageColorScheme;
    private ssrDomContentLoadedFired;
    private ssrLoadFired;
    private initialized;
    private disposed;
    private hasOpener;
    private hostMeta;
    private realm;
    private domBridge;
    private windowObject;
    private windowDispatchEvent;
    private doc;
    private styleEngine;
    private mutationRing;
    private geometryCache;
    private pendingMutationCount;
    private flushScheduled;
    private readonly pendingAdSlots;
    private isParsingHtml;
    private loadGeneration;
    private readonly currentScriptStack;
    private readonly iframeNodes;
    private readonly emittedShadowRoots;
    private isChildFrame;
    private parentOrigin;
    private childFrameNodeId;
    private frameBridge;
    private windowName;
    private referrer;
    private ancestorOrigins;
    private siblingFrames;
    private childRealmSeq;
    private widgetRelay;
    private readonly styleSheetIds;
    private readonly adoptedSheetBindings;
    private readonly loadedLinkUrls;
    private executedScripts;
    private orderedDynamicScripts;
    private preloadedBlockingScripts;
    private readonly preloadedResources;
    private lastViewportWidth;
    private lastViewportHeight;
    private hasAuthoritativeViewport;
    private lastViewportDpr;
    private hostColorScheme;
    private hostReducedMotion;
    private hostForcedColors;
    private installedMatchMediaFn;
    private readonly activeMediaQueryLists;
    private resizeDispatchScheduled;
    private pendingResizeRafId;
    private pendingResizeUsesRaf;
    private readonly pendingWebStoreCalls;
    private readonly webStoreEventListeners;
    private importMap;
    private readonly moduleCache;
    private readonly modulePending;
    private nextInlineModuleId;
    private readonly pendingResourceFetches;
    private readonly pendingBinaryResourceFetches;
    private readonly pendingStreamFetches;
    private nextResourceReqId;
    private readonly peerPorts;
    private nextPeerId;
    private readonly mediaEventListeners;
    private readonly transferredCanvases;
    private readonly canvasTransferListeners;
    private readonly wsEventListeners;
    constructor(target: WireMessageTarget | VdomWorkerPostFn, options?: VdomWorkerRuntimeOptions);
    get realmInstance(): StompRealm | null;
    getExecutedScriptKeys(): string[];
    getDomMutationCount(): number;
    getSsrBudgetExceeded(): boolean;
    getLastResumeResult(): ResumeHeapResult | null;
    setSsrDeadline(deadlineMs: number): void;
    /**
     * Hydrate resumable SSR state (localStorage, sessionStorage, cookies,
     * window globals, skipped boot script keys, and 2-pass cyclic heap /
     * closures / DOM event listeners / pending timers) into this runtime.
     */
    applyHydrationState(state: StateHydratePayload): ResumeHeapResult | null;
    get isInitialized(): boolean;
    get isDisposed(): boolean;
    get currentTabId(): string;
    get currentOrigin(): string;
    get currentUrl(): string;
    get document(): VirtualDocument | null;
    get styles(): ScopedStyleEngine | null;
    get ring(): MutationRing | null;
    private send;
    handleMessage(raw: unknown, ports?: readonly MessagePortLike[]): void;
    private dispatchWireOpcode;
    private handleCanvasTransfer;
    private dispatchWsEvent;
    private handleCustomWireMessage;
    private decodeDataUrlBytes;
    private loadBinaryResource;
    private loadResource;
    private emitNavigate;
    private emitPageMeta;
    private emitTitleChange;
    private emitOpen;
    private bindRealmDomBridge;
    private callWebStoreApi;
    private cancelPendingResizeDispatch;
    private scheduleResizeDispatch;
    private notifyMediaQueryLists;
    private evaluateMediaQuery;
    private installMatchMedia;
    private extractConstructedSheetCss;
    private collectAllAdoptedSheetTargets;
    private syncAdoptedSheetForTargets;
    private syncSingleAdoptedSheet;
    private syncAdoptedStyleSheets;
    private installAdoptedStyleSheetsBridge;
    private installLinkRelListSupportsPatch;
    private installWebStoreApi;
    private handleInit;
    private handleLoadHtml;
    private loadHtmlInternal;
    private parseImportMapElement;
    private matchSpecifierInMap;
    private resolveModuleSpecifier;
    private loadAndEvaluateModule;
    private evaluateModuleSource;
    private runModuleScriptElement;
    private launchAsyncModuleScript;
    private executeDeferredScripts;
    private reportGuestScriptError;
    private preloadResource;
    private startPreloadScript;
    private resolveCssImports;
    private executeParsedScripts;
    private runScriptElement;
    private fireDocumentReadyEvents;
    private isDynamicJsonpScriptUrl;
    private maybeExecuteDynamicScript;
    private maybeLoadStylesheetLink;
    private handleEval;
    private submitFormElement;
    private handleLayoutSync;
    private handleEvent;
    private handlePortConnect;
    private deliverPeerPayload;
    postToPeer(peerId: string, data: unknown, targetOrigin?: string): boolean;
    addStylesheet(css: string, baseUrl?: string): number;
    private drainPendingAdSlots;
    flushMutations(): number;
    private pushMutation;
    private onDocumentMutation;
    private inspectInsertedNode;
    private ensureShadowRootEmitted;
    private ensureParentShadowRootEmitted;
    private isInsideNoscript;
    private walkInsertedSubtree;
    private emitChildFrameCreate;
    private emitChildFrameNavigate;
    private syncStyleElement;
    private teardownSession;
    private applySeedLocalStorage;
    private seedRealmLocalStorage;
    private handleGuestLocalStorageChange;
    dispose(): void;
}
