export interface VirtualQueuingStrategy<T = unknown> {
    highWaterMark?: number;
    size?: (chunk: T) => number;
}
export declare class VirtualByteLengthQueuingStrategy {
    readonly highWaterMark: number;
    constructor(init: {
        highWaterMark: number;
    });
    size(chunk: {
        byteLength?: number;
    } | ArrayBuffer | ArrayBufferView): number;
}
export declare class VirtualCountQueuingStrategy {
    readonly highWaterMark: number;
    constructor(init: {
        highWaterMark: number;
    });
    size(_chunk?: unknown): number;
}
export interface VirtualUnderlyingSource<R = unknown> {
    start?: (controller: VirtualReadableStreamDefaultController<R>) => void | PromiseLike<void>;
    pull?: (controller: VirtualReadableStreamDefaultController<R>) => void | PromiseLike<void>;
    cancel?: (reason?: unknown) => void | PromiseLike<void>;
}
export interface VirtualStreamPipeOptions {
    preventClose?: boolean;
    preventAbort?: boolean;
    preventCancel?: boolean;
    signal?: AbortSignal;
}
export interface VirtualReadableStreamReadResult<R> {
    value: R | undefined;
    done: boolean;
}
export declare class VirtualReadableStreamDefaultController<R = unknown> {
    private _stream;
    constructor(stream: VirtualReadableStream<R>);
    get desiredSize(): number | null;
    enqueue(chunk: R): void;
    close(): void;
    error(e?: unknown): void;
}
export declare class VirtualReadableStreamDefaultReader<R = unknown> {
    private _stream;
    private _closedDeferred;
    constructor(stream: VirtualReadableStream<R>);
    get closed(): Promise<void>;
    read(): Promise<VirtualReadableStreamReadResult<R>>;
    cancel(reason?: unknown): Promise<void>;
    releaseLock(): void;
}
export declare class VirtualReadableStream<R = unknown> {
    private _source;
    private _controller;
    private _reader;
    private _queue;
    private _queueTotalSize;
    private _highWaterMark;
    private _sizeAlgorithm;
    private _started;
    private _pulling;
    private _pullAgain;
    private _closeRequested;
    constructor(underlyingSource?: VirtualUnderlyingSource<R>, strategy?: VirtualQueuingStrategy<R>);
    static from<T>(asyncIterable: Iterable<T> | AsyncIterable<T>): VirtualReadableStream<T>;
    get locked(): boolean;
    getReader(): VirtualReadableStreamDefaultReader<R>;
    cancel(reason?: unknown): Promise<void>;
    pipeThrough<T>(transform: {
        writable: VirtualWritableStream<R>;
        readable: VirtualReadableStream<T>;
    }, options?: VirtualStreamPipeOptions): VirtualReadableStream<T>;
    pipeTo(destination: VirtualWritableStream<R>, options?: VirtualStreamPipeOptions): Promise<void>;
    tee(): [VirtualReadableStream<R>, VirtualReadableStream<R>];
    values(options?: {
        preventCancel?: boolean;
    }): AsyncIterableIterator<R>;
    [Symbol.asyncIterator](): AsyncIterableIterator<R>;
    private _finishClose;
    private _shouldCallPull;
    private _callPullIfNeeded;
}
export interface VirtualUnderlyingSink<W = unknown> {
    start?: (controller: VirtualWritableStreamDefaultController) => void | PromiseLike<void>;
    write?: (chunk: W, controller: VirtualWritableStreamDefaultController) => void | PromiseLike<void>;
    close?: () => void | PromiseLike<void>;
    abort?: (reason?: unknown) => void | PromiseLike<void>;
}
export declare class VirtualWritableStreamDefaultController {
    private _stream;
    private _abortController;
    constructor(stream: VirtualWritableStream<any>);
    get signal(): AbortSignal | null;
    error(e?: unknown): void;
}
export declare class VirtualWritableStreamDefaultWriter<W = unknown> {
    private _stream;
    private _closedDeferred;
    private _readyDeferred;
    constructor(stream: VirtualWritableStream<W>);
    get closed(): Promise<void>;
    get desiredSize(): number | null;
    get ready(): Promise<void>;
    write(chunk: W): Promise<void>;
    close(): Promise<void>;
    abort(reason?: unknown): Promise<void>;
    releaseLock(): void;
}
export declare class VirtualWritableStream<W = unknown> {
    private _sink;
    private _controller;
    private _writer;
    private _queue;
    private _queueTotalSize;
    private _highWaterMark;
    private _sizeAlgorithm;
    private _started;
    private _inFlight;
    private _closeDeferred;
    constructor(underlyingSink?: VirtualUnderlyingSink<W>, strategy?: VirtualQueuingStrategy<W>);
    get locked(): boolean;
    getWriter(): VirtualWritableStreamDefaultWriter<W>;
    abort(reason?: unknown): Promise<void>;
    close(): Promise<void>;
    private _advanceQueue;
}
export interface VirtualTransformer<I = unknown, O = unknown> {
    start?: (controller: VirtualTransformStreamDefaultController<O>) => void | PromiseLike<void>;
    transform?: (chunk: I, controller: VirtualTransformStreamDefaultController<O>) => void | PromiseLike<void>;
    flush?: (controller: VirtualTransformStreamDefaultController<O>) => void | PromiseLike<void>;
}
export declare class VirtualTransformStreamDefaultController<O = unknown> {
    private _readableController;
    private _writableError;
    constructor(readableController: VirtualReadableStreamDefaultController<O>, writableError: (reason?: unknown) => void);
    get desiredSize(): number | null;
    enqueue(chunk: O): void;
    error(reason?: unknown): void;
    terminate(): void;
}
export declare class VirtualTransformStream<I = unknown, O = unknown> {
    readonly readable: VirtualReadableStream<O>;
    readonly writable: VirtualWritableStream<I>;
    constructor(transformer?: VirtualTransformer<I, O>, writableStrategy?: VirtualQueuingStrategy<I>, readableStrategy?: VirtualQueuingStrategy<O>);
}
export declare class VirtualCryptoKey {
    readonly type: KeyType;
    readonly extractable: boolean;
    readonly algorithm: Record<string, unknown>;
    readonly usages: readonly KeyUsage[];
    constructor(hostKey: CryptoKey);
    get [Symbol.toStringTag](): string;
}
export declare class VirtualSubtleCrypto {
    get [Symbol.toStringTag](): string;
    digest(algorithm: AlgorithmIdentifier, data: BufferSource): Promise<ArrayBuffer>;
    generateKey(algorithm: AlgorithmIdentifier | RsaHashedKeyGenParams | EcKeyGenParams | AesKeyGenParams | HmacKeyGenParams, extractable: boolean, keyUsages: readonly KeyUsage[]): Promise<VirtualCryptoKey | {
        publicKey: VirtualCryptoKey;
        privateKey: VirtualCryptoKey;
    }>;
    importKey(format: KeyFormat, keyData: BufferSource | JsonWebKey, algorithm: AlgorithmIdentifier | RsaHashedImportParams | EcKeyImportParams | HmacImportParams | AesKeyAlgorithm, extractable: boolean, keyUsages: readonly KeyUsage[]): Promise<VirtualCryptoKey>;
    exportKey(format: KeyFormat, key: VirtualCryptoKey): Promise<ArrayBuffer | JsonWebKey>;
    sign(algorithm: AlgorithmIdentifier | RsaPssParams | EcdsaParams, key: VirtualCryptoKey, data: BufferSource): Promise<ArrayBuffer>;
    verify(algorithm: AlgorithmIdentifier | RsaPssParams | EcdsaParams, key: VirtualCryptoKey, signature: BufferSource, data: BufferSource): Promise<boolean>;
    encrypt(algorithm: AlgorithmIdentifier | RsaOaepParams | AesCtrParams | AesCbcParams | AesGcmParams, key: VirtualCryptoKey, data: BufferSource): Promise<ArrayBuffer>;
    decrypt(algorithm: AlgorithmIdentifier | RsaOaepParams | AesCtrParams | AesCbcParams | AesGcmParams, key: VirtualCryptoKey, data: BufferSource): Promise<ArrayBuffer>;
    deriveBits(algorithm: AlgorithmIdentifier | EcdhKeyDeriveParams | HkdfParams | Pbkdf2Params, baseKey: VirtualCryptoKey, length: number): Promise<ArrayBuffer>;
    deriveKey(algorithm: AlgorithmIdentifier | EcdhKeyDeriveParams | HkdfParams | Pbkdf2Params, baseKey: VirtualCryptoKey, derivedKeyType: AlgorithmIdentifier | AesDerivedKeyParams | HmacImportParams, extractable: boolean, keyUsages: readonly KeyUsage[]): Promise<VirtualCryptoKey>;
    wrapKey(format: KeyFormat, key: VirtualCryptoKey, wrappingKey: VirtualCryptoKey, wrapAlgorithm: AlgorithmIdentifier | RsaOaepParams | AesCtrParams | AesCbcParams | AesGcmParams): Promise<ArrayBuffer>;
    unwrapKey(format: KeyFormat, wrappedKey: BufferSource, unwrappingKey: VirtualCryptoKey, unwrapAlgorithm: AlgorithmIdentifier | RsaOaepParams | AesCtrParams | AesCbcParams | AesGcmParams, unwrappedKeyAlgorithm: AlgorithmIdentifier | RsaHashedImportParams | EcKeyImportParams | HmacImportParams | AesKeyAlgorithm, extractable: boolean, keyUsages: readonly KeyUsage[]): Promise<VirtualCryptoKey>;
}
export declare class VirtualCrypto {
    readonly subtle: VirtualSubtleCrypto;
    constructor();
    get [Symbol.toStringTag](): string;
    getRandomValues<T extends ArrayBufferView>(typedArray: T): T;
    randomUUID(): string;
}
export declare class VirtualMessageEvent<T = unknown> {
    readonly type: string;
    readonly data: T;
    readonly origin: string;
    readonly lastEventId: string;
    readonly source: VirtualMessagePort | null;
    readonly ports: readonly VirtualMessagePort[];
    readonly timeStamp: number;
    target: VirtualChannelEventTarget | null;
    currentTarget: VirtualChannelEventTarget | null;
    constructor(type: string, init?: {
        data?: T;
        origin?: string;
        lastEventId?: string;
        source?: VirtualMessagePort | null;
        ports?: readonly VirtualMessagePort[];
    });
}
export type VirtualChannelEventListener = ((event: VirtualMessageEvent) => void) | {
    handleEvent(event: VirtualMessageEvent): void;
};
declare class VirtualChannelEventTarget {
    private _listeners;
    addEventListener(type: string, listener: VirtualChannelEventListener | null, options?: boolean | {
        once?: boolean;
    }): void;
    removeEventListener(type: string, listener: VirtualChannelEventListener | null): void;
    dispatchEvent(event: VirtualMessageEvent): boolean;
}
export declare class VirtualMessagePort extends VirtualChannelEventTarget {
    private _peer;
    private _started;
    private _closed;
    private _queue;
    private _onmessage;
    onmessageerror: ((event: VirtualMessageEvent) => void) | null;
    get onmessage(): ((event: VirtualMessageEvent) => void) | null;
    set onmessage(handler: ((event: VirtualMessageEvent) => void) | null);
    private _deliverEvent;
    start(): void;
    postMessage(message: unknown, transfer?: VirtualMessagePort[]): void;
    close(): void;
}
export declare class VirtualMessageChannel {
    readonly port1: VirtualMessagePort;
    readonly port2: VirtualMessagePort;
    constructor();
}
export declare class VirtualBroadcastChannelHub {
    private _buckets;
    register(channel: VirtualBroadcastChannel): void;
    unregister(channel: VirtualBroadcastChannel): void;
    broadcast(sender: VirtualBroadcastChannel, payload: unknown): void;
    getChannelCount(origin: string, name?: string): number;
}
export interface VirtualBroadcastChannelOptions {
    origin: string;
    hub: VirtualBroadcastChannelHub;
}
export declare class VirtualBroadcastChannel extends VirtualChannelEventTarget {
    readonly name: string;
    readonly origin: string;
    private _hub;
    private _closed;
    onmessage: ((event: VirtualMessageEvent) => void) | null;
    onmessageerror: ((event: VirtualMessageEvent) => void) | null;
    constructor(name: string, options: VirtualBroadcastChannelOptions);
    postMessage(message: unknown): void;
    close(): void;
}
export declare function createBroadcastChannelConstructor(origin: string, hub: VirtualBroadcastChannelHub): new (name: string) => VirtualBroadcastChannel;
export {};
