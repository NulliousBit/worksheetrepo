import { VirtualRange } from '../vdom/mdnDomCore.js';
import { VirtualMouseEvent, VirtualProgressEvent, type VirtualMouseEventInit } from '../vdom/mdnEvents.js';
import { VirtualDocument, VirtualEvent, VirtualEventTarget, VirtualNode, type VirtualEventInit } from '../vdom/VirtualDOM.js';
import { VirtualReadableStream, VirtualWritableStream } from './mdnStreamsCrypto.js';
import { VirtualBlob, VirtualDOMException, VirtualFile } from './mdnWebPlatform.js';
type EventHandlerFn<E extends VirtualEvent = VirtualEvent> = ((event: E) => void) | null;
export type VirtualCompressionFormat = 'gzip' | 'deflate' | 'deflate-raw';
export interface VirtualCompressionOptions {
}
export declare class VirtualCompressionStream {
    readonly readable: VirtualReadableStream<Uint8Array>;
    readonly writable: VirtualWritableStream<BufferSource>;
    constructor(format: string, options?: VirtualCompressionOptions);
}
export declare class VirtualDecompressionStream {
    readonly readable: VirtualReadableStream<Uint8Array>;
    readonly writable: VirtualWritableStream<BufferSource>;
    constructor(format: string, options?: VirtualCompressionOptions);
}
export declare class VirtualFileReader extends VirtualEventTarget {
    static readonly EMPTY: 0;
    static readonly LOADING: 1;
    static readonly DONE: 2;
    readonly EMPTY: 0;
    readonly LOADING: 1;
    readonly DONE: 2;
    private _readyState;
    private _result;
    private _error;
    private _readToken;
    private _onloadstart;
    private _onprogress;
    private _onload;
    private _onabort;
    private _onerror;
    private _onloadend;
    get readyState(): 0 | 1 | 2;
    get result(): string | ArrayBuffer | null;
    get error(): VirtualDOMException | null;
    get onloadstart(): EventHandlerFn<VirtualProgressEvent>;
    set onloadstart(fn: EventHandlerFn<VirtualProgressEvent>);
    get onprogress(): EventHandlerFn<VirtualProgressEvent>;
    set onprogress(fn: EventHandlerFn<VirtualProgressEvent>);
    get onload(): EventHandlerFn<VirtualProgressEvent>;
    set onload(fn: EventHandlerFn<VirtualProgressEvent>);
    get onabort(): EventHandlerFn<VirtualProgressEvent>;
    set onabort(fn: EventHandlerFn<VirtualProgressEvent>);
    get onerror(): EventHandlerFn<VirtualProgressEvent>;
    set onerror(fn: EventHandlerFn<VirtualProgressEvent>);
    get onloadend(): EventHandlerFn<VirtualProgressEvent>;
    set onloadend(fn: EventHandlerFn<VirtualProgressEvent>);
    readAsArrayBuffer(blob: VirtualBlob): void;
    readAsText(blob: VirtualBlob, encoding?: string): void;
    readAsDataURL(blob: VirtualBlob): void;
    readAsBinaryString(blob: VirtualBlob): void;
    abort(): void;
    private _startRead;
}
export declare class VirtualFileList implements Iterable<VirtualFile> {
    [index: number]: VirtualFile | undefined;
    private _getFiles;
    constructor(source?: Iterable<VirtualFile> | (() => readonly VirtualFile[]));
    get length(): number;
    item(index: number): VirtualFile | null;
    [Symbol.iterator](): IterableIterator<VirtualFile>;
}
export declare class VirtualDataTransferItem {
    readonly kind: 'string' | 'file';
    readonly type: string;
    private _stringData;
    private _fileData;
    getAsString(callback: ((data: string) => void) | null): void;
    getAsFile(): VirtualFile | null;
    webkitGetAsEntry(): null;
    getAsFileSystemHandle(): Promise<null>;
}
export declare class VirtualDataTransferItemList implements Iterable<VirtualDataTransferItem> {
    [index: number]: VirtualDataTransferItem | undefined;
    private _items;
    constructor();
    get length(): number;
    add(data: VirtualFile): VirtualDataTransferItem | null;
    add(data: string, type: string): VirtualDataTransferItem | null;
    remove(index: number): void;
    clear(): void;
    [Symbol.iterator](): IterableIterator<VirtualDataTransferItem>;
}
export type VirtualDropEffect = 'none' | 'copy' | 'link' | 'move';
export type VirtualEffectAllowed = 'none' | 'copy' | 'copyLink' | 'copyMove' | 'link' | 'linkMove' | 'move' | 'all' | 'uninitialized';
export declare class VirtualDataTransfer {
    private _dropEffect;
    private _effectAllowed;
    private _items;
    private _files;
    private _dragImage;
    private _dragElements;
    constructor();
    get dropEffect(): VirtualDropEffect;
    set dropEffect(value: VirtualDropEffect);
    get effectAllowed(): VirtualEffectAllowed;
    set effectAllowed(value: VirtualEffectAllowed);
    get items(): VirtualDataTransferItemList;
    get files(): VirtualFileList;
    get types(): readonly string[];
    getData(format: string): string;
    setData(format: string, data: string): void;
    clearData(format?: string): void;
    setDragImage(image: unknown, x: number, y: number): void;
    addElement(element: unknown): void;
}
export interface VirtualClipboardEventInit extends VirtualEventInit {
    clipboardData?: VirtualDataTransfer | null;
}
export declare class VirtualClipboardEvent extends VirtualEvent {
    readonly clipboardData: VirtualDataTransfer | null;
    constructor(type: string, init?: VirtualClipboardEventInit);
}
export interface VirtualDragEventInit extends VirtualMouseEventInit {
    dataTransfer?: VirtualDataTransfer | null;
}
export declare class VirtualDragEvent extends VirtualMouseEvent {
    readonly dataTransfer: VirtualDataTransfer | null;
    constructor(type: string, init?: VirtualDragEventInit);
}
export interface VirtualAnimationEventInit extends VirtualEventInit {
    animationName?: string;
    elapsedTime?: number;
    pseudoElement?: string;
}
export declare class VirtualAnimationEvent extends VirtualEvent {
    readonly animationName: string;
    readonly elapsedTime: number;
    readonly pseudoElement: string;
    constructor(type: string, init?: VirtualAnimationEventInit);
}
export interface VirtualTransitionEventInit extends VirtualEventInit {
    propertyName?: string;
    elapsedTime?: number;
    pseudoElement?: string;
}
export declare class VirtualTransitionEvent extends VirtualEvent {
    readonly propertyName: string;
    readonly elapsedTime: number;
    readonly pseudoElement: string;
    constructor(type: string, init?: VirtualTransitionEventInit);
}
export declare class VirtualBeforeUnloadEvent extends VirtualEvent {
    private _returnValue;
    constructor(type?: string, init?: VirtualEventInit);
    get returnValue(): string;
    set returnValue(value: string);
}
export interface VirtualPageTransitionEventInit extends VirtualEventInit {
    persisted?: boolean;
}
export declare class VirtualPageTransitionEvent extends VirtualEvent {
    readonly persisted: boolean;
    constructor(type: string, init?: VirtualPageTransitionEventInit);
}
export type VirtualSecurityPolicyViolationEventDisposition = 'enforce' | 'report';
export interface VirtualSecurityPolicyViolationEventInit extends VirtualEventInit {
    documentURI?: string;
    referrer?: string;
    blockedURI?: string;
    violatedDirective?: string;
    effectiveDirective?: string;
    originalPolicy?: string;
    sourceFile?: string;
    sample?: string;
    disposition?: VirtualSecurityPolicyViolationEventDisposition;
    statusCode?: number;
    lineNumber?: number;
    columnNumber?: number;
}
export declare class VirtualSecurityPolicyViolationEvent extends VirtualEvent {
    readonly documentURI: string;
    readonly referrer: string;
    readonly blockedURI: string;
    readonly violatedDirective: string;
    readonly effectiveDirective: string;
    readonly originalPolicy: string;
    readonly sourceFile: string;
    readonly sample: string;
    readonly disposition: VirtualSecurityPolicyViolationEventDisposition;
    readonly statusCode: number;
    readonly lineNumber: number;
    readonly columnNumber: number;
    constructor(type: string, init?: VirtualSecurityPolicyViolationEventInit);
}
export interface VirtualCustomElementCallbacks {
    connectedCallback?: () => void;
    disconnectedCallback?: () => void;
    adoptedCallback?: () => void;
    attributeChangedCallback?: (name: string, oldValue: string | null, newValue: string | null) => void;
}
export interface VirtualCustomElementConstructor {
    new (...args: unknown[]): object;
    prototype: VirtualCustomElementCallbacks & Record<string, unknown>;
    observedAttributes?: Iterable<string>;
}
export interface VirtualElementDefinitionOptions {
    extends?: string;
}
export declare class VirtualCustomElementRegistry {
    private _byName;
    private _byCtor;
    private _pending;
    private _upgraded;
    private _root;
    constructor(root?: VirtualNode | null);
    define(name: string, constructor: VirtualCustomElementConstructor, options?: VirtualElementDefinitionOptions): void;
    get(name: string): VirtualCustomElementConstructor | undefined;
    getName(constructor: VirtualCustomElementConstructor): string | null;
    whenDefined(name: string): Promise<VirtualCustomElementConstructor>;
    upgrade(root: VirtualNode): void;
    initialize(root: VirtualNode): void;
    private _upgradeElement;
}
export type VirtualSelectionType = 'None' | 'Caret' | 'Range';
export type VirtualSelectionDirection = 'none' | 'forward' | 'backward';
export declare class VirtualSelection {
    private _ranges;
    private _direction;
    private _document;
    constructor(doc?: VirtualDocument);
    get rangeCount(): number;
    get direction(): VirtualSelectionDirection;
    get anchorNode(): VirtualNode | null;
    get anchorOffset(): number;
    get focusNode(): VirtualNode | null;
    get focusOffset(): number;
    get isCollapsed(): boolean;
    get type(): VirtualSelectionType;
    getRangeAt(index: number): VirtualRange;
    addRange(range: VirtualRange): void;
    removeRange(range: VirtualRange): void;
    removeAllRanges(): void;
    empty(): void;
    collapse(node: VirtualNode | null, offset?: number): void;
    setPosition(node: VirtualNode | null, offset?: number): void;
    collapseToStart(): void;
    collapseToEnd(): void;
    extend(node: VirtualNode, offset?: number): void;
    setBaseAndExtent(anchorNode: VirtualNode, anchorOffset: number, focusNode: VirtualNode, focusOffset: number): void;
    selectAllChildren(node: VirtualNode): void;
    containsNode(node: VirtualNode, allowPartialContainment?: boolean): boolean;
    deleteFromDocument(): void;
    getComposedRanges(): VirtualRange[];
    modify(alter?: string, direction?: string, granularity?: string): void;
    toString(): string;
}
export declare class VirtualReportBody {
    private _fields;
    constructor(fields?: Record<string, unknown>);
    toJSON(): Record<string, unknown>;
}
export declare class VirtualReport {
    readonly type: string;
    readonly url: string;
    readonly body: VirtualReportBody | null;
    constructor(type: string, url: string, body?: VirtualReportBody | Record<string, unknown> | null);
    toJSON(): {
        type: string;
        url: string;
        body: Record<string, unknown> | null;
    };
}
export type VirtualReportingObserverCallback = (reports: VirtualReport[], observer: VirtualReportingObserver) => void;
export interface VirtualReportingObserverOptions {
    types?: string[];
    buffered?: boolean;
}
export declare class VirtualReportingHub {
    private _observers;
    private _buffer;
    private _maxBufferSize;
    constructor(maxBufferSize?: number);
    report(type: string, url: string, body?: VirtualReportBody | Record<string, unknown> | null): VirtualReport;
    emit(report: VirtualReport): void;
    clearBuffer(): void;
}
export declare class VirtualReportingObserver {
    private _callback;
    private _types;
    private _buffered;
    private _hub;
    private _queue;
    private _scheduled;
    private _observing;
    constructor(callback: VirtualReportingObserverCallback, options?: VirtualReportingObserverOptions, hub?: VirtualReportingHub | null);
    observe(): void;
    disconnect(): void;
    takeRecords(): VirtualReport[];
}
export declare function createReportingObserverClass(hub: VirtualReportingHub): typeof VirtualReportingObserver;
export interface VirtualGeolocationCoordinatesInit {
    latitude: number;
    longitude: number;
    accuracy: number;
    altitude?: number | null;
    altitudeAccuracy?: number | null;
    heading?: number | null;
    speed?: number | null;
}
export declare class VirtualGeolocationCoordinates {
    readonly latitude: number;
    readonly longitude: number;
    readonly altitude: number | null;
    readonly accuracy: number;
    readonly altitudeAccuracy: number | null;
    readonly heading: number | null;
    readonly speed: number | null;
    constructor(init: VirtualGeolocationCoordinatesInit);
    toJSON(): {
        latitude: number;
        longitude: number;
        altitude: number | null;
        accuracy: number;
        altitudeAccuracy: number | null;
        heading: number | null;
        speed: number | null;
    };
}
export declare class VirtualGeolocationPosition {
    readonly coords: VirtualGeolocationCoordinates;
    readonly timestamp: number;
    constructor(coords: VirtualGeolocationCoordinates | VirtualGeolocationCoordinatesInit, timestamp?: number);
    toJSON(): {
        coords: ReturnType<VirtualGeolocationCoordinates['toJSON']>;
        timestamp: number;
    };
}
export declare class VirtualGeolocationPositionError {
    static readonly PERMISSION_DENIED: 1;
    static readonly POSITION_UNAVAILABLE: 2;
    static readonly TIMEOUT: 3;
    readonly PERMISSION_DENIED: 1;
    readonly POSITION_UNAVAILABLE: 2;
    readonly TIMEOUT: 3;
    readonly code: 1 | 2 | 3;
    readonly message: string;
    constructor(code: 1 | 2 | 3, message?: string);
}
export interface VirtualPositionOptions {
    enableHighAccuracy?: boolean;
    timeout?: number;
    maximumAge?: number;
}
export type VirtualPositionCallback = (position: VirtualGeolocationPosition) => void;
export type VirtualPositionErrorCallback = (error: VirtualGeolocationPositionError) => void;
export interface VirtualGeolocationConfig {
    permission?: 'granted' | 'denied';
    position?: VirtualGeolocationPosition | VirtualGeolocationCoordinatesInit | null;
}
export declare class VirtualGeolocation {
    private _permission;
    private _position;
    private _nextWatchId;
    private _watches;
    constructor(config?: VirtualGeolocationConfig);
    /** Configure virtual permission for isolated realm testing. */
    setPermission(permission: 'granted' | 'denied'): void;
    /** Update virtual position and notify active watchPosition listeners. */
    setPosition(position: VirtualGeolocationPosition | VirtualGeolocationCoordinatesInit | null): void;
    getCurrentPosition(successCallback: VirtualPositionCallback, errorCallback?: VirtualPositionErrorCallback | null, options?: VirtualPositionOptions): void;
    watchPosition(successCallback: VirtualPositionCallback, errorCallback?: VirtualPositionErrorCallback | null, options?: VirtualPositionOptions): number;
    clearWatch(watchId: number): void;
    private _deliverOnce;
    private _deliverNow;
}
export type VirtualNotificationPermission = 'default' | 'denied' | 'granted';
export type VirtualNotificationDirection = 'auto' | 'ltr' | 'rtl';
export interface VirtualNotificationAction {
    action: string;
    title: string;
    icon?: string;
}
export interface VirtualNotificationOptions {
    dir?: VirtualNotificationDirection;
    lang?: string;
    body?: string;
    navigate?: string;
    tag?: string;
    image?: string;
    icon?: string;
    badge?: string;
    vibrate?: number | number[];
    timestamp?: number;
    renotify?: boolean;
    silent?: boolean | null;
    requireInteraction?: boolean;
    data?: unknown;
    actions?: VirtualNotificationAction[];
}
export declare class VirtualNotification extends VirtualEventTarget {
    static permission: VirtualNotificationPermission;
    static readonly maxActions = 2;
    static requestPermission(deprecatedCallback?: (permission: VirtualNotificationPermission) => void): Promise<VirtualNotificationPermission>;
    readonly title: string;
    readonly dir: VirtualNotificationDirection;
    readonly lang: string;
    readonly body: string;
    readonly navigate: string;
    readonly tag: string;
    readonly image: string;
    readonly icon: string;
    readonly badge: string;
    readonly vibrate: readonly number[];
    readonly timestamp: number;
    readonly renotify: boolean;
    readonly silent: boolean | null;
    readonly requireInteraction: boolean;
    readonly data: unknown;
    readonly actions: readonly VirtualNotificationAction[];
    private _closed;
    private _onclick;
    private _onclose;
    private _onerror;
    private _onshow;
    constructor(title: string, options?: VirtualNotificationOptions);
    get onclick(): EventHandlerFn<VirtualEvent>;
    set onclick(fn: EventHandlerFn<VirtualEvent>);
    get onclose(): EventHandlerFn<VirtualEvent>;
    set onclose(fn: EventHandlerFn<VirtualEvent>);
    get onerror(): EventHandlerFn<VirtualEvent>;
    set onerror(fn: EventHandlerFn<VirtualEvent>);
    get onshow(): EventHandlerFn<VirtualEvent>;
    set onshow(fn: EventHandlerFn<VirtualEvent>);
    close(): void;
}
export declare function createNotificationClass(initialPermission?: VirtualNotificationPermission): typeof VirtualNotification;
export type VirtualWakeLockType = 'screen';
export declare class VirtualWakeLockSentinel extends VirtualEventTarget {
    readonly type: VirtualWakeLockType;
    private _released;
    private _onrelease;
    private _onReleaseHook;
    get released(): boolean;
    get onrelease(): EventHandlerFn<VirtualEvent>;
    set onrelease(fn: EventHandlerFn<VirtualEvent>);
    release(): Promise<void>;
}
export interface VirtualWakeLockConfig {
    allowed?: boolean;
}
export declare class VirtualWakeLock {
    private _allowed;
    private _active;
    constructor(config?: VirtualWakeLockConfig);
    setAllowed(allowed: boolean): void;
    request(type?: VirtualWakeLockType): Promise<VirtualWakeLockSentinel>;
    /** Release all active sentinels (for example on virtual visibilitychange). */
    releaseAll(): Promise<void>;
    get activeCount(): number;
}
export {};
