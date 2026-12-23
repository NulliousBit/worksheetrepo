/**
 * Browser-side STomp Page Bundle v1 client (`EdgeBundleClient`).
 *
 * Re-exports the shared wire codec from `../edgeBundleWire` and provides HTTP/3
 * POST (`/_pb`, `/stomp/pb`) and Wisp `0x05`/`0xE7` streaming with automatic
 * negative backoff when the edge endpoint is unavailable.
 */
import { ClientCacheManifest, type PageBundleDecodeResult, type PageBundleEntry, type PageBundleRequestInput } from '../edgeBundleWire.js';
export { applyCompressionFlags, buildBrowserIdentityHeaders, ClientCacheManifest, decodeDomSnapshotPayload, decodePageBundleFrame, decodePageBundleRequest, decodePageBundleStream, decodeStateHydratePayload, decodeTrailerPayload, decodeWasmHeapPayload, decodeWsHandoffPayload, deriveResponseKey, encodeDomSnapshotPayload, encodePageBundleFrame, encodePageBundleRequest, encodeStateHydratePayload, encodeTrailerPayload, encodeWasmHeapPayload, encodeWsHandoffPayload, ENTRY_DOM_SNAPSHOT, ENTRY_READY_STATE, ENTRY_STATE_HYDRATE, ENTRY_WASM_HEAP, ENTRY_WS_HANDOFF, fnv1a64UrlHash, inflatePageBundleEntry, normalizeWsHandoffUrl, PageBundleStreamDecoder, pbBrotliSupported, pbGzipSupported, pbNativeBrotliSupported, PB_ALT_ENDPOINT, PB_DEFAULT_ENDPOINT, PB_DEFAULT_FLAGS, PB_ENCODING_BROTLI, PB_ENCODING_GZIP, PB_ENCODING_RAW, PB_ENTRY_TYPE, PB_FLAG, PB_KEY_LEN, PB_MAX_REQ_BYTES, PB_RESP_XOR_MASK, PB_WIRE_VERSION, PB_WISP_EXT_TYPE, PB_WISP_STREAM_TYPE, xorMaskInPlace, type CachedManifestRecord, type DecodedPageBundleRequest, type DomSnapshotPayload, type EncodedPageBundleRequest, type PageBundleDecodeResult, type PageBundleEntry, type PageBundleEntryType, type PageBundleRequestInput, type PageBundleTrailerStats, type SerializedPendingTimer, type SsrExecutionStats, type StateHydratePayload, type WasmHeapWireListener, type WasmHeapWirePayload, type WsHandoffFrame, type WsHandoffPayload, type BrowserIdentityInput, } from '../edgeBundleWire.js';
export interface PreloadedResourceCacheLike {
    set(url: string, entry: {
        status: number;
        url: string;
        contentType: string;
        headers: Array<[string, string]>;
        body: Uint8Array;
        entryType: number;
    }): void;
}
export interface WispPageBundleStreamOptions {
    streamType: number;
    extType: number;
    signal?: AbortSignal;
}
export interface WispPageBundleTransport {
    openPageBundleStream(requestBytes: Uint8Array, options: WispPageBundleStreamOptions): Promise<ReadableStream<Uint8Array> | AsyncIterable<Uint8Array> | Uint8Array> | ReadableStream<Uint8Array> | AsyncIterable<Uint8Array> | Uint8Array;
}
export interface EdgeBundleClientOptions {
    /** HTTP/3 POST endpoint (defaults to `/_pb`; `/stomp/pb` is also supported). */
    endpoint?: string;
    fetchImpl?: typeof fetch;
    wispTransport?: WispPageBundleTransport;
    cacheManifest?: ClientCacheManifest;
    defaultFlags?: number;
    /**
     * Ask the edge for Brotli-packed entries (sets `PB_FLAG.BROTLI`). On by
     * default when native `DecompressionStream('brotli')` or `brotliDec.wasm`
     * is available; set `false` to opt out.
     */
    brotli?: boolean;
    /**
     * Ask the edge for Gzip-packed entries as fallback when Brotli is unavailable
     * (`PB_FLAG.GZIP`). On by default when `DecompressionStream('gzip')` exists;
     * set `false` to opt out.
     */
    gzip?: boolean;
    /**
     * Ask the edge for verified ready-state snapshots (`PB_FLAG.SSR`). On by
     * default so Discord QR and homepage shells paint on first bundle delivery;
     * set `false` to opt out.
     */
    readyState?: boolean;
    preloadedCache?: PreloadedResourceCacheLike;
    /** Negative backoff duration (ms) after 404/503/network error (default 60000; 0 disables). */
    backoffMs?: number;
}
/**
 * Browser-side STomp 1-RTT Page Bundle client supporting both obscured HTTP/3 POST
 * (`/_pb`, `/stomp/pb`) and Wisp `0x05`/`0xE7` stream transports.
 */
export declare class EdgeBundleClient {
    readonly endpoint: string;
    readonly cacheManifest: ClientCacheManifest;
    private readonly fetchImpl;
    private readonly wispTransport?;
    private readonly defaultFlags;
    private readonly brotli;
    private readonly gzip;
    private readonly readyState;
    private readonly preloadedCache?;
    private readonly backoffMs;
    private backoffUntil;
    constructor(options?: EdgeBundleClientOptions);
    private withCompressionFlags;
    private resolveRequestFlags;
    /** Whether HTTP `/_pb` is currently in negative backoff after a 404/503/network error. */
    isBackedOff(now?: number): boolean;
    resetBackoff(): void;
    fetchBundle(request: PageBundleRequestInput, onEntry?: (entry: PageBundleEntry) => void | Promise<void>): Promise<PageBundleDecodeResult>;
}
