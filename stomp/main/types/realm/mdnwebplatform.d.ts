export declare class VirtualDOMException extends Error {
    readonly code: number;
    constructor(message?: string, name?: string);
}
export interface VirtualEventLike {
    readonly type: string;
    target: unknown;
    currentTarget: unknown;
    readonly timeStamp: number;
    readonly lengthComputable?: boolean;
    readonly loaded?: number;
    readonly total?: number;
}
export type VirtualEventListener = ((event: VirtualEventLike) => void) | {
    handleEvent(event: VirtualEventLike): void;
};
export interface VirtualTextEncoderEncodeIntoResult {
    read: number;
    written: number;
}
export declare class VirtualTextEncoder {
    readonly encoding = "utf-8";
    encode(input?: string): Uint8Array;
    encodeInto(source: string, destination: Uint8Array): VirtualTextEncoderEncodeIntoResult;
}
export interface VirtualTextDecoderOptions {
    fatal?: boolean;
    ignoreBOM?: boolean;
}
export interface VirtualTextDecodeOptions {
    stream?: boolean;
}
export declare class VirtualTextDecoder {
    #private;
    readonly encoding: string;
    readonly fatal: boolean;
    readonly ignoreBOM: boolean;
    constructor(label?: string, options?: VirtualTextDecoderOptions);
    decode(input?: ArrayBuffer | ArrayBufferView, options?: VirtualTextDecodeOptions): string;
}
export declare function virtualBtoa(data: string): string;
export declare function virtualAtob(data: string): string;
export interface VirtualStructuredCloneOptions {
    transfer?: Iterable<ArrayBuffer>;
}
export declare function virtualStructuredClone<T>(value: T, options?: VirtualStructuredCloneOptions): T;
export type VirtualURLSearchParamsInit = string | string[][] | Record<string, string> | VirtualURLSearchParams | Iterable<[string, string]>;
export declare class VirtualURLSearchParams {
    #private;
    constructor(init?: VirtualURLSearchParamsInit);
    get size(): number;
    append(name: string, value: string): void;
    delete(name: string, value?: string): void;
    get(name: string): string | null;
    getAll(name: string): string[];
    has(name: string, value?: string): boolean;
    set(name: string, value: string): void;
    sort(): void;
    toString(): string;
    entries(): IterableIterator<[string, string]>;
    keys(): IterableIterator<string>;
    values(): IterableIterator<string>;
    forEach(callback: (value: string, key: string, parent: VirtualURLSearchParams) => void, thisArg?: unknown): void;
    [Symbol.iterator](): IterableIterator<[string, string]>;
}
export declare class VirtualObjectURLRegistry {
    #private;
    constructor(origin?: string);
    createObjectURL(blob: VirtualBlob): string;
    revokeObjectURL(url: string): void;
    resolve(url: string): VirtualBlob | null;
    clear(): void;
    get size(): number;
}
export declare class VirtualURL {
    #private;
    constructor(url: string | VirtualURL | URL, base?: string | VirtualURL | URL);
    static canParse(url: string | VirtualURL | URL, base?: string | VirtualURL | URL): boolean;
    static parse(url: string | VirtualURL | URL, base?: string | VirtualURL | URL): VirtualURL | null;
    static createObjectURL(blob: VirtualBlob): string;
    static revokeObjectURL(url: string): void;
    static resolveObjectURL(url: string): VirtualBlob | null;
    get href(): string;
    set href(value: string);
    get origin(): string;
    get protocol(): string;
    set protocol(value: string);
    get username(): string;
    set username(value: string);
    get password(): string;
    set password(value: string);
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
    get searchParams(): VirtualURLSearchParams;
    get hash(): string;
    set hash(value: string);
    toString(): string;
    toJSON(): string;
}
/** Creates a realm-scoped VirtualURL constructor with its own object URL registry. */
export declare function createVirtualURLClass(origin?: string): {
    URL: typeof VirtualURL;
    registry: VirtualObjectURLRegistry;
};
export type VirtualBlobPart = string | ArrayBuffer | ArrayBufferView | VirtualBlob;
export interface VirtualBlobPropertyBag {
    type?: string;
    endings?: 'transparent' | 'native';
}
export declare class VirtualBlob {
    #private;
    constructor(blobParts?: Iterable<VirtualBlobPart>, options?: VirtualBlobPropertyBag);
    get size(): number;
    get type(): string;
    slice(start?: number, end?: number, contentType?: string): VirtualBlob;
    arrayBuffer(): Promise<ArrayBuffer>;
    bytes(): Promise<Uint8Array>;
    text(): Promise<string>;
    stream(): ReadableStream<Uint8Array>;
}
export interface VirtualFilePropertyBag extends VirtualBlobPropertyBag {
    lastModified?: number;
    webkitRelativePath?: string;
}
export declare class VirtualFile extends VirtualBlob {
    readonly name: string;
    readonly lastModified: number;
    readonly webkitRelativePath: string;
    constructor(fileBits: Iterable<VirtualBlobPart>, fileName: string, options?: VirtualFilePropertyBag);
}
export type VirtualHeadersInit = VirtualHeaders | Headers | Iterable<[string, string]> | Record<string, string>;
export declare class VirtualHeaders {
    #private;
    constructor(init?: VirtualHeadersInit);
    append(name: string, value: string): void;
    delete(name: string): void;
    get(name: string): string | null;
    getSetCookie(): string[];
    has(name: string): boolean;
    set(name: string, value: string): void;
    entries(): IterableIterator<[string, string]>;
    keys(): IterableIterator<string>;
    values(): IterableIterator<string>;
    forEach(callback: (value: string, key: string, parent: VirtualHeaders) => void, thisArg?: unknown): void;
    [Symbol.iterator](): IterableIterator<[string, string]>;
}
export type VirtualFormDataEntryValue = string | VirtualFile;
export declare class VirtualFormData {
    #private;
    append(name: string, value: string | VirtualBlob, filename?: string): void;
    delete(name: string): void;
    get(name: string): VirtualFormDataEntryValue | null;
    getAll(name: string): VirtualFormDataEntryValue[];
    has(name: string): boolean;
    set(name: string, value: string | VirtualBlob, filename?: string): void;
    entries(): IterableIterator<[string, VirtualFormDataEntryValue]>;
    keys(): IterableIterator<string>;
    values(): IterableIterator<VirtualFormDataEntryValue>;
    forEach(callback: (value: VirtualFormDataEntryValue, key: string, parent: VirtualFormData) => void, thisArg?: unknown): void;
    [Symbol.iterator](): IterableIterator<[string, VirtualFormDataEntryValue]>;
}
export type VirtualBodyInit = string | ArrayBuffer | ArrayBufferView | VirtualBlob | VirtualFormData | VirtualURLSearchParams | null;
declare class VirtualBodyMixin {
    #private;
    constructor(bytes: Uint8Array | null, getContentType: () => string);
    get body(): ReadableStream<Uint8Array> | null;
    get bodyUsed(): boolean;
    arrayBuffer(): Promise<ArrayBuffer>;
    bytes(): Promise<Uint8Array>;
    text(): Promise<string>;
    json(): Promise<unknown>;
    blob(): Promise<VirtualBlob>;
    formData(): Promise<VirtualFormData>;
}
export interface VirtualRequestInit {
    method?: string;
    headers?: VirtualHeadersInit;
    body?: VirtualBodyInit;
    cache?: RequestCache;
    credentials?: RequestCredentials;
    destination?: RequestDestination;
    duplex?: 'half';
    integrity?: string;
    isHistoryNavigation?: boolean;
    keepalive?: boolean;
    mode?: RequestMode;
    redirect?: RequestRedirect;
    referrer?: string;
    referrerPolicy?: ReferrerPolicy;
    signal?: AbortSignal | null;
}
export declare class VirtualRequest extends VirtualBodyMixin {
    readonly url: string;
    readonly method: string;
    readonly headers: VirtualHeaders;
    readonly cache: RequestCache;
    readonly credentials: RequestCredentials;
    readonly destination: RequestDestination;
    readonly duplex: 'half';
    readonly integrity: string;
    readonly isHistoryNavigation: boolean;
    readonly keepalive: boolean;
    readonly mode: RequestMode;
    readonly redirect: RequestRedirect;
    readonly referrer: string;
    readonly referrerPolicy: ReferrerPolicy;
    readonly signal: AbortSignal | null;
    constructor(input: string | VirtualURL | URL | VirtualRequest, init?: VirtualRequestInit);
    clone(): VirtualRequest;
}
export interface VirtualResponseInit {
    status?: number;
    statusText?: string;
    headers?: VirtualHeadersInit;
    url?: string;
    redirected?: boolean;
    type?: ResponseType;
}
export declare class VirtualResponse extends VirtualBodyMixin {
    readonly url: string;
    readonly type: ResponseType;
    readonly status: number;
    readonly statusText: string;
    readonly ok: boolean;
    readonly redirected: boolean;
    readonly headers: VirtualHeaders;
    constructor(body?: VirtualBodyInit, init?: VirtualResponseInit);
    clone(): VirtualResponse;
    static error(): VirtualResponse;
    static redirect(url: string | VirtualURL | URL, status?: number): VirtualResponse;
    static json(data: unknown, init?: VirtualResponseInit): VirtualResponse;
}
export type VirtualXHRResponseType = '' | 'arraybuffer' | 'blob' | 'document' | 'json' | 'text';
export type VirtualXHRTransport = (request: VirtualRequest) => Promise<VirtualResponse> | VirtualResponse;
export interface VirtualXMLHttpRequestOptions {
    transport?: VirtualXHRTransport;
    baseURL?: string;
}
declare class VirtualEventEmitter {
    #private;
    addEventListener(type: string, listener: VirtualEventListener | null): void;
    removeEventListener(type: string, listener: VirtualEventListener | null): void;
    dispatchEvent(event: VirtualEventLike): boolean;
}
export declare class VirtualXMLHttpRequestUpload extends VirtualEventEmitter {
    onloadstart: ((event: VirtualEventLike) => void) | null;
    onprogress: ((event: VirtualEventLike) => void) | null;
    onabort: ((event: VirtualEventLike) => void) | null;
    onerror: ((event: VirtualEventLike) => void) | null;
    onload: ((event: VirtualEventLike) => void) | null;
    ontimeout: ((event: VirtualEventLike) => void) | null;
    onloadend: ((event: VirtualEventLike) => void) | null;
}
export declare class VirtualXMLHttpRequest extends VirtualEventEmitter {
    #private;
    static readonly UNSENT = 0;
    static readonly OPENED = 1;
    static readonly HEADERS_RECEIVED = 2;
    static readonly LOADING = 3;
    static readonly DONE = 4;
    readonly UNSENT = 0;
    readonly OPENED = 1;
    readonly HEADERS_RECEIVED = 2;
    readonly LOADING = 3;
    readonly DONE = 4;
    readonly upload: VirtualXMLHttpRequestUpload;
    onreadystatechange: ((event: VirtualEventLike) => void) | null;
    onloadstart: ((event: VirtualEventLike) => void) | null;
    onprogress: ((event: VirtualEventLike) => void) | null;
    onabort: ((event: VirtualEventLike) => void) | null;
    onerror: ((event: VirtualEventLike) => void) | null;
    onload: ((event: VirtualEventLike) => void) | null;
    ontimeout: ((event: VirtualEventLike) => void) | null;
    onloadend: ((event: VirtualEventLike) => void) | null;
    timeout: number;
    withCredentials: boolean;
    constructor(options?: VirtualXMLHttpRequestOptions);
    get readyState(): number;
    get status(): number;
    get statusText(): string;
    get responseURL(): string;
    get responseType(): VirtualXHRResponseType;
    set responseType(value: VirtualXHRResponseType);
    get responseText(): string;
    get responseXML(): null;
    get response(): unknown;
    open(method: string, url: string | VirtualURL | URL, _async?: boolean, user?: string | null, password?: string | null): void;
    setRequestHeader(name: string, value: string): void;
    overrideMimeType(mime: string): void;
    getResponseHeader(name: string): string | null;
    getAllResponseHeaders(): string;
    send(body?: VirtualBodyInit): void;
    abort(): void;
}
/** Creates a realm-scoped VirtualXMLHttpRequest constructor bound to a default transport. */
export declare function createVirtualXMLHttpRequestClass(defaultOptions?: VirtualXMLHttpRequestOptions): typeof VirtualXMLHttpRequest;
export interface VirtualStorageEstimate {
    quota: number;
    usage: number;
    usageDetails?: Record<string, number>;
}
export interface VirtualStorageManagerOptions {
    quota?: number;
    usage?: number | (() => number);
    persisted?: boolean;
    allowPersist?: boolean;
}
export declare class VirtualStorageManager {
    #private;
    constructor(options?: VirtualStorageManagerOptions);
    estimate(): Promise<VirtualStorageEstimate>;
    persisted(): Promise<boolean>;
    persist(): Promise<boolean>;
}
export declare class VirtualClipboard {
    #private;
    readText(): Promise<string>;
    writeText(data: string): Promise<void>;
    read(): Promise<VirtualBlob[]>;
    write(items: Iterable<VirtualBlob | string>): Promise<void>;
}
export interface VirtualNavigatorOptions {
    userAgent?: string;
    language?: string;
    languages?: readonly string[];
    platform?: string;
    hardwareConcurrency?: number;
    onLine?: boolean;
    cookieEnabled?: boolean;
    maxTouchPoints?: number;
    vendor?: string;
    webdriver?: boolean;
    pdfViewerEnabled?: boolean;
    storage?: VirtualStorageManager;
    clipboard?: VirtualClipboard;
    onSendBeacon?: (url: string, data?: VirtualBodyInit) => boolean;
}
export declare class VirtualNavigator {
    #private;
    readonly userAgent: string;
    readonly appCodeName = "Mozilla";
    readonly appName = "Netscape";
    readonly appVersion: string;
    readonly product = "Gecko";
    readonly productSub = "20030107";
    readonly vendor: string;
    readonly vendorSub = "";
    readonly language: string;
    readonly languages: readonly string[];
    readonly platform: string;
    readonly hardwareConcurrency: number;
    readonly onLine: boolean;
    readonly cookieEnabled: boolean;
    readonly maxTouchPoints: number;
    readonly webdriver: boolean;
    readonly pdfViewerEnabled: boolean;
    readonly clipboard: VirtualClipboard;
    readonly storage: VirtualStorageManager;
    constructor(options?: VirtualNavigatorOptions);
    sendBeacon(url: string | VirtualURL | URL, data?: VirtualBodyInit): boolean;
}
export type VirtualOrientationType = 'landscape-primary' | 'landscape-secondary' | 'portrait-primary' | 'portrait-secondary';
export declare class VirtualScreenOrientation extends VirtualEventEmitter {
    #private;
    onchange: ((event: VirtualEventLike) => void) | null;
    constructor(type?: VirtualOrientationType, angle?: number);
    get type(): VirtualOrientationType;
    get angle(): number;
    lock(orientation: string): Promise<void>;
    unlock(): void;
}
export interface VirtualScreenOptions {
    width?: number;
    height?: number;
    availWidth?: number;
    availHeight?: number;
    availLeft?: number;
    availTop?: number;
    left?: number;
    top?: number;
    colorDepth?: number;
    pixelDepth?: number;
    orientationType?: VirtualOrientationType;
    orientationAngle?: number;
}
export declare class VirtualScreen {
    readonly width: number;
    readonly height: number;
    readonly availWidth: number;
    readonly availHeight: number;
    readonly availLeft: number;
    readonly availTop: number;
    readonly left: number;
    readonly top: number;
    readonly colorDepth: number;
    readonly pixelDepth: number;
    readonly orientation: VirtualScreenOrientation;
    constructor(options?: VirtualScreenOptions);
}
export type VirtualScrollRestoration = 'auto' | 'manual';
export interface VirtualHistoryOptions {
    url?: string;
    onNavigate?: (url: string, state: unknown) => void;
    onPopState?: (state: unknown, url: string) => void;
}
export declare class VirtualHistory {
    #private;
    constructor(options?: VirtualHistoryOptions);
    get length(): number;
    get scrollRestoration(): VirtualScrollRestoration;
    set scrollRestoration(value: VirtualScrollRestoration);
    get state(): unknown;
    get currentUrl(): string;
    pushState(data: unknown, _unused: string, url?: string | VirtualURL | URL | null): void;
    replaceState(data: unknown, _unused: string, url?: string | VirtualURL | URL | null): void;
    go(delta?: number): void;
    back(): void;
    forward(): void;
}
export type VirtualConsoleMethod = 'log' | 'info' | 'warn' | 'error' | 'debug' | 'trace' | 'dir' | 'dirxml' | 'table' | 'group' | 'groupCollapsed' | 'groupEnd' | 'time' | 'timeLog' | 'timeEnd' | 'count' | 'countReset' | 'assert' | 'clear';
export interface VirtualConsoleEntry {
    readonly method: VirtualConsoleMethod;
    readonly args: readonly unknown[];
    readonly timestamp: number;
    readonly groupDepth: number;
    readonly label?: string;
    readonly durationMs?: number;
    readonly count?: number;
    readonly stack?: string;
}
export interface VirtualConsoleOptions {
    onEntry?: (entry: VirtualConsoleEntry) => void;
    now?: () => number;
}
export declare class VirtualConsole {
    #private;
    constructor(options?: VirtualConsoleOptions);
    log(...args: unknown[]): void;
    info(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    error(...args: unknown[]): void;
    debug(...args: unknown[]): void;
    trace(...args: unknown[]): void;
    dir(item?: unknown, options?: unknown): void;
    dirxml(...args: unknown[]): void;
    table(tabularData?: unknown, properties?: readonly string[]): void;
    group(...label: unknown[]): void;
    groupCollapsed(...label: unknown[]): void;
    groupEnd(): void;
    time(label?: string): void;
    timeLog(label?: string, ...data: unknown[]): void;
    timeEnd(label?: string): void;
    count(label?: string): void;
    countReset(label?: string): void;
    assert(condition?: boolean, ...data: unknown[]): void;
    clear(): void;
}
export declare class VirtualPerformanceEntry {
    readonly name: string;
    readonly entryType: string;
    readonly startTime: number;
    readonly duration: number;
    constructor(name: string, entryType: string, startTime: number, duration: number);
    toJSON(): Record<string, unknown>;
}
export interface VirtualPerformanceMarkOptions {
    detail?: unknown;
    startTime?: number;
}
export declare class VirtualPerformanceMark extends VirtualPerformanceEntry {
    readonly detail: unknown;
    constructor(markName: string, markOptions?: VirtualPerformanceMarkOptions);
    toJSON(): Record<string, unknown>;
}
export interface VirtualPerformanceMeasureOptions {
    detail?: unknown;
    start?: string | number;
    duration?: number;
    end?: string | number;
}
export declare class VirtualPerformanceMeasure extends VirtualPerformanceEntry {
    readonly detail: unknown;
    constructor(measureName: string, startTime: number, duration: number, detail?: unknown);
    toJSON(): Record<string, unknown>;
}
export interface VirtualPerformanceOptions {
    timeOrigin?: number;
    now?: () => number;
}
export declare class VirtualPerformance {
    #private;
    readonly timeOrigin: number;
    constructor(options?: VirtualPerformanceOptions);
    now(): number;
    mark(markName: string, markOptions?: VirtualPerformanceMarkOptions): VirtualPerformanceMark;
    measure(measureName: string, startOrMeasureOptions?: string | VirtualPerformanceMeasureOptions, endMark?: string): VirtualPerformanceMeasure;
    getEntries(): VirtualPerformanceEntry[];
    getEntriesByName(name: string, type?: string): VirtualPerformanceEntry[];
    getEntriesByType(type: string): VirtualPerformanceEntry[];
    clearMarks(markName?: string): void;
    clearMeasures(measureName?: string): void;
    toJSON(): Record<string, unknown>;
}
export type VirtualErrorSink = (error: unknown) => void;
export declare function virtualReportError(error: unknown, sink?: VirtualErrorSink): void;
export declare function createVirtualReportError(sink: VirtualErrorSink): (error: unknown) => void;
export {};
