import { type StompRealm } from '../realm/StompRealm.js';
import { VirtualMouseEvent, type VirtualMouseEventInit } from './mdnEvents.js';
import type { LayoutGeometryCache } from './MutationRing.js';
import { ScopedStyleEngine } from './ScopedCSS.js';
import { VirtualDocument, VirtualElement, VirtualEvent, type VirtualDOMRect, type VirtualEventInit, type VirtualGeometryMetrics } from './VirtualDOM.js';
import { type WorkerMediaBridge } from './WorkerGraphicsMediaApis.js';
export interface WorkerNavigateInfo {
    method?: string;
    body?: string | null;
    contentType?: string;
    target?: string;
    targetNodeId?: number;
}
export interface WorkerAdSlotInfo {
    element: VirtualElement;
    nodeId: number;
    selector: string;
    tagName: string;
    id: string;
    className: string;
}
export declare function detectAdSlotElement(el: VirtualElement): string | null;
export interface WorkerDialogRequest {
    type: 'alert' | 'confirm' | 'prompt';
    message: string;
    defaultValue?: string;
}
export type WorkerDialogHandler = (req: WorkerDialogRequest) => boolean | string | null | void;
export interface WorkerOpenRequest {
    url: string;
    target: string;
    features: string;
    noopener: boolean;
    noreferrer: boolean;
    popupId?: string;
}
export interface HostScreenMetadata {
    width?: number;
    height?: number;
    availWidth?: number;
    availHeight?: number;
    colorDepth?: number;
    pixelDepth?: number;
}
export interface PopupWindowProxy {
    readonly window: PopupWindowProxy;
    readonly self: PopupWindowProxy;
    readonly frames: PopupWindowProxy;
    readonly parent: PopupWindowProxy;
    readonly top: PopupWindowProxy;
    readonly opener: unknown;
    readonly length: number;
    readonly closed: boolean;
    location: {
        href: string;
        replace(url: string): void;
    };
    postMessage(message: unknown, targetOriginOrOptions?: string | {
        targetOrigin?: string;
        transfer?: unknown[];
    }, transfer?: unknown[]): void;
    close(): void;
    focus(): void;
    blur(): void;
    [key: string]: unknown;
}
export interface WorkerBinaryFetchResult {
    status: number;
    statusText: string;
    url: string;
    headers: Record<string, string>;
    body: Uint8Array;
    /** Optional live incremental body stream for streaming HTTP responses (SSE, chunked AI Mode, `_fmt:prog`). */
    bodyStream?: ReadableStream<Uint8Array>;
}
export type WorkerBinaryFetchFn = (url: string, init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string | Uint8Array;
    signal?: AbortSignal;
    stream?: boolean;
}) => Promise<WorkerBinaryFetchResult>;
export interface WorkerWebSocketBridge {
    open(wsId: number, url: string, protocols?: string | string[]): void;
    send(wsId: number, data: string | Uint8Array): void;
    close(wsId: number, code?: number, reason?: string): void;
    onEvent(cb: (ev: Record<string, unknown>) => void): () => void;
}
export interface WorkerDomBridgeOptions {
    doc: VirtualDocument;
    styleEngine: ScopedStyleEngine;
    geometryCache?: LayoutGeometryCache;
    syncLayout?: (nodeId: number) => VirtualGeometryMetrics | null;
    mediaBridge?: WorkerMediaBridge;
    url: string;
    origin: string;
    fetchFn?: typeof fetch;
    binaryFetchFn?: WorkerBinaryFetchFn;
    wsBridge?: WorkerWebSocketBridge;
    onNavigate?: (url: string, info?: WorkerNavigateInfo) => void;
    onFormSubmit?: (form: VirtualElement, submitter?: VirtualElement | null) => void;
    onUrlChange?: (url: string, meta?: {
        replace?: boolean;
    }) => void;
    onTitleChange?: (title: string) => void;
    onFlushMutations?: () => void;
    initialCookies?: string;
    onCookieChange?: (cookieStr: string, rawCookie?: string) => void;
    onAdSlot?: (slot: WorkerAdSlotInfo) => void;
    onOpen?: (req: WorkerOpenRequest) => void;
    onClose?: () => void;
    hasOpener?: boolean;
    onOpenerPostMessage?: (data: unknown, targetOrigin: string) => void;
    onPopupPostMessage?: (popupId: string, data: unknown, targetOrigin: string) => void;
    onPopupClose?: (popupId: string) => void;
    onPopupFocus?: (popupId: string) => void;
    onPopupNavigate?: (popupId: string, url: string) => void;
    onPostMessage?: (data: unknown, targetOrigin: string) => void;
    isChildFrame?: boolean;
    parentOrigin?: string;
    windowName?: string;
    referrer?: string;
    ancestorOrigins?: readonly string[];
    getSiblingFrames?: () => readonly {
        nodeId: number;
        name: string;
        origin: string;
    }[];
    onSiblingPostMessage?: (targetNodeId: number, targetFrameName: string, message: unknown, targetOriginOrOptions?: string | {
        targetOrigin?: string;
        transfer?: readonly unknown[];
    }, transfer?: readonly unknown[]) => void;
    onIFramePostMessage?: (nodeId: number, message: unknown, targetOriginOrOptions?: string | {
        targetOrigin?: string;
        transfer?: readonly unknown[];
    }, transfer?: readonly unknown[]) => boolean;
    onDocumentWriteClose?: (html: string) => void;
    onChildFrameDocumentWrite?: (nodeId: number, html: string) => void;
    onParentPostMessage?: (message: unknown, targetOriginOrOptions?: string | {
        targetOrigin?: string;
        transfer?: readonly unknown[];
    }, transfer?: readonly unknown[]) => void;
    createChildRealm?: (url: string, origin: string) => StompRealm | null;
    onBroadcast?: (channel: string, data: unknown) => void;
    onObserveLayout?: (nodeId: number, observe: boolean) => void;
    onDialog?: WorkerDialogHandler;
    opener?: unknown;
    parent?: unknown;
    top?: unknown;
    frameElement?: VirtualElement | null;
    getDefaultView?: () => unknown;
    innerWidth?: number;
    innerHeight?: number;
    devicePixelRatio?: number;
    colorScheme?: 'light' | 'dark';
    userAgent?: string;
    language?: string;
    languages?: readonly string[];
    platform?: string;
    hardwareConcurrency?: number;
    deviceMemory?: number;
    maxTouchPoints?: number;
    screen?: HostScreenMetadata;
}
export interface WorkerDomBridgeHandle {
    readonly document: VirtualDocument;
    readonly windowProxy?: unknown;
    setCurrentScript(script: VirtualElement | null): void;
    setViewport(width: number, height: number, dpr?: number): void;
    notifyLayoutChanged?(): void;
    setScroll?(x: number, y: number): void;
    setUrl(url: string): void;
    setHasOpener?(hasOpener: boolean): void;
    notifyPopupClosed?(popupId: string): void;
    notifyPopupNavigated?(popupId: string, url: string): void;
    dispatchPopupMessage?(popupId: string, data: unknown, sourceOrigin?: string): void;
    dispatchOpenerMessage?(data: unknown, sourceOrigin?: string): void;
    resolveBlobUrl?(url: string): Blob | undefined;
    dispatchBroadcast(channel: string, data: unknown): void;
    dispatchMessage(data: unknown, sourceOrigin?: string, source?: unknown, ports?: readonly unknown[]): void;
    getIFrameContentWindowById?(nodeId: number): unknown;
    getParentWindowProxy?(): unknown;
    getSiblingWindowProxy?(nodeId: number): unknown;
    handleForwardedEvent?(ev: Record<string, unknown>): boolean;
    dispose(): void;
}
export interface CustomElementConstructorLike {
    new (...args: unknown[]): VirtualElement & {
        connectedCallback?: () => void;
        disconnectedCallback?: () => void;
        attributeChangedCallback?: (name: string, oldValue: string | null, newValue: string | null) => void;
    };
    observedAttributes?: string[];
}
export interface ResizeObserverEntryLike {
    readonly target: VirtualElement;
    readonly contentRect: VirtualDOMRect;
    readonly borderBoxSize: ReadonlyArray<{
        readonly inlineSize: number;
        readonly blockSize: number;
    }>;
    readonly contentBoxSize: ReadonlyArray<{
        readonly inlineSize: number;
        readonly blockSize: number;
    }>;
}
export interface IntersectionObserverInitLike {
    root?: VirtualElement | VirtualDocument | null;
    rootMargin?: string;
    threshold?: number | number[];
}
export interface IntersectionObserverEntryLike {
    readonly target: VirtualElement;
    readonly boundingClientRect: VirtualDOMRect;
    readonly intersectionRect: VirtualDOMRect;
    readonly rootBounds: VirtualDOMRect;
    readonly isIntersecting: boolean;
    readonly intersectionRatio: number;
    readonly time: number;
}
export declare class BridgeDataTransferItem {
    readonly kind: 'string' | 'file';
    readonly type: string;
    private readonly _data;
    private readonly _file;
    constructor(kind: 'string', type: string, data: string);
    constructor(kind: 'file', type: string, file: File);
    getAsString(callback: ((data: string) => void) | null | undefined): void;
    getAsFile(): File | null;
}
export declare class BridgeDataTransferItemList {
    private readonly _items;
    private readonly _onChange?;
    constructor(onChange?: () => void);
    get length(): number;
    add(data: string | File, type?: string): BridgeDataTransferItem | null;
    remove(index: number): void;
    clear(): void;
    [Symbol.iterator](): IterableIterator<BridgeDataTransferItem>;
}
export declare class BridgeDataTransfer {
    dropEffect: 'none' | 'copy' | 'link' | 'move';
    effectAllowed: string;
    readonly items: BridgeDataTransferItemList;
    constructor();
    get types(): readonly string[];
    get files(): readonly File[];
    setData(format: string, data: string): void;
    getData(format: string): string;
    clearData(format?: string): void;
    setDragImage(_image: unknown, _x: number, _y: number): void;
}
export interface BridgeClipboardEventInit extends VirtualEventInit {
    clipboardData?: BridgeDataTransfer | unknown | null;
}
export declare class BridgeClipboardEvent extends VirtualEvent {
    readonly clipboardData: BridgeDataTransfer | unknown | null;
    constructor(type: string, init?: BridgeClipboardEventInit);
}
export interface BridgeDragEventInit extends VirtualMouseEventInit {
    dataTransfer?: BridgeDataTransfer | unknown | null;
}
export declare class BridgeDragEvent extends VirtualMouseEvent {
    readonly dataTransfer: BridgeDataTransfer | unknown | null;
    constructor(type: string, init?: BridgeDragEventInit);
}
/**
 * Installs a VirtualDocument-backed DOM and Web Platform global surface onto
 * `target` (a StompRealm global object or plain compartment object).
 * Never mutates host `globalThis` outside `target`.
 */
export declare function installWorkerDomGlobals(target: Record<string, unknown>, options: WorkerDomBridgeOptions): WorkerDomBridgeHandle;
/**
 * Convenience helper that binds a VirtualDocument + ScopedStyleEngine + Web
 * Platform globals into an existing StompRealm via `realm.installGlobals`.
 */
export declare function bindWorkerDomToRealm(realm: StompRealm, options: WorkerDomBridgeOptions): WorkerDomBridgeHandle;
