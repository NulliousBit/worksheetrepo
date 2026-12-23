export interface NativePoolStats {
    threads: number;
    active: number;
    queued: number;
    completed: number;
    failed: number;
    rssKb: number;
    uptimeMs: number;
}
export interface NativeFetchInit {
    method?: string;
    headers?: Record<string, string>;
    body?: Uint8Array | string;
    timeoutMs?: number;
}
export interface NativeFetchRequest extends NativeFetchInit {
    url: string;
}
export interface NativeFetchWireRequest {
    url: string;
    method?: string;
    headers?: Record<string, string>;
    bodyBase64?: string;
    timeoutMs?: number;
}
export interface NativeFetchResult {
    ok: boolean;
    status: number;
    finalUrl: string;
    contentType: string;
    headers: Record<string, string>;
    bodyBase64: string;
    elapsedMs: number;
    workerTid: number;
    error: string | null;
}
export interface StompNativeBridge {
    readonly version: string;
    stats(): Promise<NativePoolStats>;
    runtime(): Promise<Record<string, unknown> | null>;
    fetch(request: NativeFetchWireRequest): Promise<NativeFetchResult>;
    batchFetch(requests: NativeFetchWireRequest[]): Promise<NativeFetchResult[]>;
}
export declare function decodeNativeBody(base64: string): Uint8Array;
export declare function hasNativeBridge(): boolean;
export declare function getNativeStats(): Promise<NativePoolStats | null>;
export declare function getNativeHolyWispRuntime(): Promise<Record<string, unknown> | null>;
export declare function nativeFetch(url: string, init?: NativeFetchInit): Promise<NativeFetchResult | null>;
export declare function nativeBatchFetch(requests: NativeFetchRequest[]): Promise<NativeFetchResult[] | null>;
