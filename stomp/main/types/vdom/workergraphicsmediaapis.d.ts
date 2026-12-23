import { type VirtualNodeFilterCallback } from './mdnDomCore.js';
import { VirtualMessageEvent } from './mdnEvents.js';
import { VirtualHTMLMediaElement, VirtualHTMLVideoElement } from './mdnHtmlElements.js';
import { VirtualEvent, VirtualEventTarget, type VirtualNode } from './VirtualDOM.js';
export { VirtualHTMLMediaElement, VirtualHTMLVideoElement };
export interface WorkerMediaBridge {
    sendMediaCommand(cmd: Record<string, unknown>, transfer?: Transferable[]): void;
    onMediaEvent(cb: (ev: Record<string, unknown>) => void): () => void;
    sendCanvasFrame?(nodeId: number, width: number, height: number, pixels: Uint8Array): void;
    presentBitmap?(nodeId: number, bitmap: ImageBitmap): void;
    onCanvasTransfer?(cb: (nodeId: number, offscreen: OffscreenCanvas) => void): () => void;
    getTransferredCanvas?(nodeId: number): OffscreenCanvas | null;
}
export type WorkerCanvasBridge = WorkerMediaBridge;
export interface WorkerGraphicsMediaApisOptions {
    url: string;
    origin: string;
    fetchFn?: typeof fetch;
    mediaBridge?: WorkerMediaBridge;
    canvasBridge?: WorkerCanvasBridge;
}
export interface WorkerGraphicsMediaApisHandle {
    dispose(): void;
}
/**
 * The view `data` starting `offset` elements in and holding at most `length`
 * elements (0 for the rest), as WebGL 2's `srcOffset` / `dstOffset` and
 * `srcLength` overloads read it. Element units are the view's own; a
 * DataView counts bytes.
 */
export declare function webGL2OffsetView(data: ArrayBufferView, offset: number, length?: number): ArrayBufferView;
/**
 * Gives `proto` own methods that apply the WebGL 2 offset overloads before
 * calling the inherited implementation. Arguments without an offset (or with
 * a PBO offset in place of a view) pass through untouched.
 */
export declare function installWebGL2OffsetOverloads(proto: object): void;
/**
 * `instanceof` for the guest's WebGLRenderingContext and
 * WebGL2RenderingContext. A browser's WebGL2 context is not a
 * WebGLRenderingContext (they are sibling interfaces), but
 * VirtualWebGL2RenderingContext extends the WebGL1 class, and a native
 * context from an OffscreenCanvas is an instance of neither virtual class.
 * Emscripten's GL.createContext keeps a context only when
 * `("webgl" == type) == (ctx instanceof WebGLRenderingContext)`, so either
 * mismatch makes every Emscripten game (krunk.io) fail to create its window.
 */
export declare function isWebGLContextOf(value: unknown, version: 1 | 2): boolean;
export declare function unwrapWebGLTexSource(source: unknown): unknown;
export declare function registerMediaSourceObjectUrl(ms: VirtualMediaSource, url: string): string;
export declare function resolveMediaSourceByUrl(url: string): VirtualMediaSource | undefined;
export interface VirtualTimeRanges {
    readonly length: number;
    start(index: number): number;
    end(index: number): number;
}
export declare class VirtualSourceBuffer extends VirtualEventTarget {
    private _mode;
    private _timestampOffset;
    private _appendWindowStart;
    private _appendWindowEnd;
    onupdatestart: ((ev: VirtualEvent) => void) | null;
    onupdate: ((ev: VirtualEvent) => void) | null;
    onupdateend: ((ev: VirtualEvent) => void) | null;
    onerror: ((ev: VirtualEvent) => void) | null;
    onabort: ((ev: VirtualEvent) => void) | null;
    readonly _sbId: number;
    private _updating;
    private _localUpdateStartPending;
    private _mimeType;
    private _ranges;
    private _totalBytes;
    private _bridge;
    private _msId;
    private _bridgeUnsub;
    get mode(): 'segments' | 'sequence';
    set mode(value: 'segments' | 'sequence');
    get timestampOffset(): number;
    set timestampOffset(value: number);
    get appendWindowStart(): number;
    set appendWindowStart(value: number);
    get appendWindowEnd(): number;
    set appendWindowEnd(value: number);
    constructor(mimeType?: string, bridge?: WorkerMediaBridge, msId?: number);
    get updating(): boolean;
    get buffered(): VirtualTimeRanges;
    get mimeType(): string;
    private _emit;
    appendBuffer(data: ArrayBuffer | ArrayBufferView): void;
    abort(): void;
    remove(start: number, end: number): void;
    changeType(type: string): void;
}
export declare class VirtualSourceBufferList extends VirtualEventTarget implements Iterable<VirtualSourceBuffer> {
    onaddsourcebuffer: ((ev: VirtualEvent) => void) | null;
    onremovesourcebuffer: ((ev: VirtualEvent) => void) | null;
    private _items;
    get length(): number;
    [Symbol.iterator](): Iterator<VirtualSourceBuffer>;
}
export declare class VirtualMediaSource extends VirtualEventTarget {
    static readonly canConstructInDedicatedWorker = true;
    static isTypeSupported(mimeType: string): boolean;
    readonly _msId: number;
    readonly sourceBuffers: VirtualSourceBufferList;
    readonly activeSourceBuffers: VirtualSourceBufferList;
    onsourceopen: ((ev: VirtualEvent) => void) | null;
    onsourceended: ((ev: VirtualEvent) => void) | null;
    onsourceclose: ((ev: VirtualEvent) => void) | null;
    private _readyState;
    private _duration;
    private _bridge;
    private _bridgeUnsub;
    private _endedFired;
    constructor(bridge?: WorkerMediaBridge);
    get readyState(): 'closed' | 'open' | 'ended';
    get duration(): number;
    set duration(value: number);
    addSourceBuffer(mimeType: string): VirtualSourceBuffer;
    removeSourceBuffer(sourceBuffer: VirtualSourceBuffer): void;
    endOfStream(error?: 'network' | 'decode'): void;
    setLiveSeekableRange(start: number, end: number): void;
    clearLiveSeekableRange(): void;
}
export interface VirtualEventSourceInit {
    withCredentials?: boolean;
}
export declare class VirtualEventSource extends VirtualEventTarget {
    static readonly CONNECTING = 0;
    static readonly OPEN = 1;
    static readonly CLOSED = 2;
    readonly CONNECTING = 0;
    readonly OPEN = 1;
    readonly CLOSED = 2;
    readonly url: string;
    readonly withCredentials: boolean;
    onopen: ((ev: VirtualEvent) => void) | null;
    onmessage: ((ev: VirtualMessageEvent) => void) | null;
    onerror: ((ev: VirtualEvent) => void) | null;
    private _readyState;
    private _abortController;
    private _lastEventId;
    private _origin;
    private _fetchFn;
    private _onCloseCallback?;
    constructor(url: string | URL, init?: VirtualEventSourceInit, baseUrl?: string, origin?: string, fetchFn?: typeof fetch, onCloseCallback?: (instance: VirtualEventSource) => void);
    get readyState(): 0 | 1 | 2;
    close(): void;
    private _isClosed;
    private _fireError;
    private _fireOpen;
    private _dispatchSseEvent;
    private _connect;
}
export declare class VirtualVisualViewport extends VirtualEventTarget {
    offsetLeft: number;
    offsetTop: number;
    pageLeft: number;
    pageTop: number;
    scale: number;
    onresize: ((ev: VirtualEvent) => void) | null;
    onscroll: ((ev: VirtualEvent) => void) | null;
    onscrollend: ((ev: VirtualEvent) => void) | null;
    private _getWidth;
    private _getHeight;
    constructor(getWidth: () => number, getHeight: () => number);
    get width(): number;
    get height(): number;
}
export declare class VirtualNodeIterator {
    readonly root: VirtualNode;
    readonly whatToShow: number;
    readonly filter: VirtualNodeFilterCallback;
    referenceNode: VirtualNode;
    pointerBeforeReferenceNode: boolean;
    private _active;
    constructor(root: VirtualNode, whatToShow?: number, filter?: VirtualNodeFilterCallback);
    private _accepts;
    private _following;
    private _preceding;
    nextNode(): VirtualNode | null;
    previousNode(): VirtualNode | null;
    detach(): void;
}
export declare class VirtualXPathResult {
    static readonly ANY_TYPE = 0;
    static readonly NUMBER_TYPE = 1;
    static readonly STRING_TYPE = 2;
    static readonly BOOLEAN_TYPE = 3;
    static readonly UNORDERED_NODE_ITERATOR_TYPE = 4;
    static readonly ORDERED_NODE_ITERATOR_TYPE = 5;
    static readonly UNORDERED_NODE_SNAPSHOT_TYPE = 6;
    static readonly ORDERED_NODE_SNAPSHOT_TYPE = 7;
    static readonly ANY_UNORDERED_NODE_TYPE = 8;
    static readonly FIRST_ORDERED_NODE_TYPE = 9;
    readonly ANY_TYPE = 0;
    readonly NUMBER_TYPE = 1;
    readonly STRING_TYPE = 2;
    readonly BOOLEAN_TYPE = 3;
    readonly UNORDERED_NODE_ITERATOR_TYPE = 4;
    readonly ORDERED_NODE_ITERATOR_TYPE = 5;
    readonly UNORDERED_NODE_SNAPSHOT_TYPE = 6;
    readonly ORDERED_NODE_SNAPSHOT_TYPE = 7;
    readonly ANY_UNORDERED_NODE_TYPE = 8;
    readonly FIRST_ORDERED_NODE_TYPE = 9;
    readonly resultType: number;
    readonly invalidIteratorState = false;
    private _numberValue;
    private _stringValue;
    private _booleanValue;
    private _nodes;
    private _iterIndex;
    constructor(resultType?: number, values?: {
        numberValue?: number;
        stringValue?: string;
        booleanValue?: boolean;
        nodes?: VirtualNode[];
    });
    get numberValue(): number;
    get stringValue(): string;
    get booleanValue(): boolean;
    get singleNodeValue(): VirtualNode | null;
    get snapshotLength(): number;
    iterateNext(): VirtualNode | null;
    snapshotItem(index: number): VirtualNode | null;
}
export interface VirtualMediaDeviceInfo {
    readonly deviceId: string;
    readonly kind: 'audioinput' | 'audiooutput' | 'videoinput';
    readonly label: string;
    readonly groupId: string;
    toJSON(): Record<string, string>;
}
export declare class VirtualMediaDevices extends VirtualEventTarget {
    ondevicechange: ((ev: VirtualEvent) => void) | null;
    enumerateDevices(): Promise<VirtualMediaDeviceInfo[]>;
    getUserMedia(_constraints?: unknown): Promise<never>;
    getDisplayMedia(_constraints?: unknown): Promise<never>;
    getSupportedConstraints(): Record<string, boolean>;
}
export declare class VirtualBatteryManager extends VirtualEventTarget {
    readonly charging = true;
    readonly chargingTime = 0;
    readonly dischargingTime: number;
    readonly level = 1;
    onchargingchange: ((ev: VirtualEvent) => void) | null;
    onchargingtimechange: ((ev: VirtualEvent) => void) | null;
    ondischargingtimechange: ((ev: VirtualEvent) => void) | null;
    onlevelchange: ((ev: VirtualEvent) => void) | null;
}
export declare class VirtualCredentialsContainer {
    get(_options?: unknown): Promise<null>;
    store(credential: unknown): Promise<unknown>;
    create(_options?: unknown): Promise<null>;
    preventSilentAccess(): Promise<void>;
}
export type VirtualServiceWorkerState = 'parsed' | 'installing' | 'installed' | 'activating' | 'activated' | 'redundant';
export declare class VirtualServiceWorker extends VirtualEventTarget {
    readonly scriptURL: string;
    private _state;
    onstatechange: ((ev: VirtualEvent) => void) | null;
    onerror: ((ev: VirtualEvent) => void) | null;
    constructor(scriptURL: string);
    get state(): VirtualServiceWorkerState;
    postMessage(message: unknown, transfer?: unknown[] | {
        transfer?: unknown[];
    }): void;
}
export declare class VirtualServiceWorkerRegistration extends VirtualEventTarget {
    readonly scope: string;
    installing: VirtualServiceWorker | null;
    waiting: VirtualServiceWorker | null;
    active: VirtualServiceWorker | null;
    readonly updateViaCache: 'imports' | 'all' | 'none';
    onupdatefound: ((ev: VirtualEvent) => void) | null;
    readonly navigationPreload: {
        enable: () => Promise<void>;
        disable: () => Promise<void>;
        setHeaderValue: (_value: string) => Promise<void>;
        getState: () => Promise<{
            enabled: boolean;
            headerValue: string;
        }>;
    };
    readonly pushManager: {
        getSubscription: () => Promise<null>;
        permissionState: () => Promise<"denied">;
        subscribe: () => Promise<never>;
    };
    constructor(scope: string, updateViaCache?: 'imports' | 'all' | 'none');
    update(): Promise<this>;
    unregister(): Promise<boolean>;
    showNotification(): Promise<void>;
    getNotifications(): Promise<unknown[]>;
}
export interface VirtualServiceWorkerContainerOptions {
    origin: string;
    getUrl?: () => string;
    fetchFn?: typeof fetch;
    getCaches?: () => unknown;
    getTarget?: () => Record<string, unknown>;
}
export declare class VirtualServiceWorkerContainer extends VirtualEventTarget {
    private _controller;
    oncontrollerchange: ((ev: VirtualEvent) => void) | null;
    onmessage: ((ev: VirtualMessageEvent) => void) | null;
    onmessageerror: ((ev: VirtualMessageEvent) => void) | null;
    private _origin;
    private _defaultScope;
    private _getUrl;
    private _fetchFn?;
    private _getCaches?;
    private _getTarget?;
    private _registrations;
    private _readyPromise;
    private _readyResolve;
    private _disposed;
    constructor(originOrOptions: string | VirtualServiceWorkerContainerOptions);
    get controller(): VirtualServiceWorker | null;
    get ready(): Promise<VirtualServiceWorkerRegistration>;
    private _urlInScope;
    private _findMatchingRegistration;
    private _setController;
    private _deliverClientMessage;
    register(scriptURL: string | URL, options?: {
        scope?: string;
        type?: 'classic' | 'module';
        updateViaCache?: 'imports' | 'all' | 'none';
    }): Promise<VirtualServiceWorkerRegistration>;
    getRegistration(clientURL?: string | URL): Promise<VirtualServiceWorkerRegistration | undefined>;
    getRegistrations(): Promise<VirtualServiceWorkerRegistration[]>;
    startMessages(): void;
}
export declare class VirtualNetworkInformation extends VirtualEventTarget {
    readonly effectiveType = "4g";
    readonly downlink = 10;
    readonly rtt = 50;
    readonly saveData = false;
    readonly type = "wifi";
    onchange: ((ev: VirtualEvent) => void) | null;
}
export declare function installWorkerGraphicsMediaApis(target: Record<string, unknown>, options: WorkerGraphicsMediaApisOptions, mediaBridge?: WorkerMediaBridge): WorkerGraphicsMediaApisHandle;
