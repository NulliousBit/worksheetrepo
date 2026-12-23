/**
 * Shared STomp Page Bundle v1 binary wire codec (`src/edgeBundleWire.ts`).
 *
 * Used by both Worker mode (`src/vdom/EdgeBundleClient.ts`) and Service Worker
 * mode (`src/server/edgeBundle.ts`). Never imported by `src/inject/`.
 *
 * Matches the locked Page Bundle v1 little-endian XOR-obfuscated wire format
 * implemented by `rust/stomp-edge` (`libstomp_edge.so`) and `holyWisp`.
 */
export declare const PB_WIRE_VERSION = 1;
export declare const PB_KEY_LEN = 16;
export declare const PB_RESP_XOR_MASK = 90;
export declare const PB_MAX_REQ_BYTES: number;
export declare const PB_DEFAULT_ENDPOINT = "/_pb";
export declare const PB_ALT_ENDPOINT = "/stomp/pb";
export declare const PB_WISP_STREAM_TYPE = 5;
export declare const PB_WISP_EXT_TYPE = 231;
export declare const PB_FLAG: {
    readonly JS: number;
    readonly CSS: number;
    readonly FONTS: number;
    readonly ICONS: number;
    readonly SCOPE_CSS: number;
    readonly SSR: number;
    /** Client can decode `PB_ENCODING_BROTLI` entries (docs/page-bundle-compression.md). */
    readonly BROTLI: number;
    /** Client can decode `PB_ENCODING_GZIP` entries when Brotli is unavailable. */
    readonly GZIP: number;
};
export declare const PB_DEFAULT_FLAGS: number;
export declare const PB_ENTRY_TYPE: {
    readonly HTML: 1;
    readonly CSS: 2;
    readonly JS: 3;
    readonly FONT: 4;
    readonly ICON: 5;
    readonly CACHE_HIT_ACK: 6;
    readonly MANIFEST: 7;
    readonly DOM_SNAPSHOT: 9;
    readonly STATE_HYDRATE: 10;
    readonly WASM_HEAP: 11;
    readonly WS_HANDOFF: 12;
    /** Ready-state marker (see src/readyStateWire.ts). Id 0x08 stays free. */
    readonly READY_STATE: 13;
    readonly TRAILER: 255;
};
export declare const ENTRY_MANIFEST: 7;
export declare const ENTRY_DOM_SNAPSHOT: 9;
export declare const ENTRY_STATE_HYDRATE: 10;
export declare const ENTRY_WASM_HEAP: 11;
export declare const ENTRY_WS_HANDOFF: 12;
export declare const ENTRY_READY_STATE: 13;
export type PageBundleEntryType = (typeof PB_ENTRY_TYPE)[keyof typeof PB_ENTRY_TYPE];
export declare const PB_ENCODING_RAW = 0;
/** Payload is a Gzip stream. */
export declare const PB_ENCODING_GZIP = 1;
/** Payload is a Brotli stream. */
export declare const PB_ENCODING_BROTLI = 2;
/** Most bytes one entry may inflate to; a larger stream is a decompression bomb. */
export declare const PB_MAX_DECODED_ENTRY_BYTES: number;
export interface PageBundleRequestInput {
    url: string;
    method?: string;
    flags?: number;
    headers?: ReadonlyArray<readonly [string, string]> | Record<string, string>;
    cacheHashes?: ReadonlyArray<bigint>;
    body?: Uint8Array | string;
    /** Optional explicit 16-byte XOR key (defaults to cryptographically random). */
    key?: Uint8Array;
    /** Optional AbortSignal for HTTP POST / Wisp stream cancellation. */
    signal?: AbortSignal;
    /** Override transport mode for this request. */
    transport?: 'http' | 'wisp';
    /** Override endpoint for this HTTP request (defaults to client endpoint `/_pb`). */
    endpoint?: string;
    /** Skip appending client cache manifest hashes for this request. */
    bypassCacheManifest?: boolean;
}
export interface EncodedPageBundleRequest {
    bytes: Uint8Array;
    key: Uint8Array;
    responseKey: Uint8Array;
}
export interface PageBundleTrailerStats {
    totalEntries: number;
    edgeElapsedMs: number;
    skippedCached: number;
}
export interface PageBundleEntry {
    entryType: PageBundleEntryType | number;
    encoding: number;
    status: number;
    urlHash: bigint;
    finalUrl: string;
    contentType: string;
    headers: Array<[string, string]>;
    payload: Uint8Array;
    trailer?: PageBundleTrailerStats;
}
export interface DomSnapshotPayload {
    version: 1;
    html: string;
    title: string;
    finalUrl: string;
    themeColor?: string;
    colorScheme?: string;
    executedScripts: string[];
    inlineStyles: string[];
    ssrNodeCount: number;
}
export interface SerializedPendingTimer {
    kind: 'timeout' | 'interval';
    delayMs: number;
    remainingMs: number;
    callbackSource?: string;
    args?: unknown[];
}
export interface SsrExecutionStats {
    ssrMs: number;
    scriptsExecuted: number;
    domMutations: number;
    abortedByBudget?: boolean;
}
export interface StateHydratePayload {
    version: 1;
    executedScripts: string[];
    globals: Record<string, unknown>;
    storage: {
        localStorage: Record<string, string>;
        sessionStorage: Record<string, string>;
    };
    cookies: string[];
    pendingTimers: SerializedPendingTimer[];
    /** Optional 2-pass cyclic heap + AST-lifted closure + DOM listener snapshot. */
    heap?: unknown;
    stats: SsrExecutionStats;
}
export interface DecodedPageBundleRequest {
    key: Uint8Array;
    responseKey: Uint8Array;
    version: number;
    flags: number;
    url: string;
    method: string;
    headers: Array<[string, string]>;
    cacheHashes: bigint[];
    body: Uint8Array;
}
export interface WasmHeapWireListener {
    nodeId: number;
    eventType: string;
    closurePtr: number;
}
export interface WasmHeapWirePayload {
    version: 1;
    wasmBinary: Uint8Array;
    wasmHash: bigint;
    heapTop: number;
    heapBytes: Uint8Array;
    listeners: WasmHeapWireListener[];
    debugInfo?: unknown;
}
export interface WsHandoffFrame {
    opcode: number;
    /** UTF-8 text for opcode 1, or base64 for binary opcode 2. */
    data?: string;
    encoding?: 'base64';
    /** Close status code when opcode === 8. */
    code?: number;
    /** Close reason when opcode === 8. */
    reason?: string;
}
export interface WsHandoffPayload {
    token: string;
    url: string;
    origin: string;
    protocol: string;
    bufferedFrames: WsHandoffFrame[];
    ttlMs: number;
}
export interface PageBundleDecodeResult {
    entries: PageBundleEntry[];
    htmlEntry: PageBundleEntry | null;
    domSnapshotEntry: PageBundleEntry | null;
    stateHydrateEntry: PageBundleEntry | null;
    wasmHeapEntry: PageBundleEntry | null;
    wsHandoffEntries: PageBundleEntry[];
    trailer: PageBundleTrailerStats | null;
}
export interface CachedManifestRecord {
    hash: bigint;
    url?: string;
    entryType?: number;
    contentType?: string;
    updatedAt: number;
}
/**
 * Standard FNV-1a 64-bit hash over UTF-8 bytes of `url`.
 * Bit-exact with Rust `stomp_edge::wire::fnv1a_64_url`.
 */
export declare function fnv1a64UrlHash(url: string): bigint;
/**
 * Derive response XOR key `R[j] = K[j] ^ 0x5A`.
 */
export declare function deriveResponseKey(reqKey: Uint8Array): Uint8Array;
export declare function xorMaskInPlace(data: Uint8Array, key: Uint8Array, startOffset?: number): void;
/**
 * Encode a Page Bundle v1 request in little-endian wire format with 16-byte XOR masking.
 */
export declare function encodePageBundleRequest(req: PageBundleRequestInput): EncodedPageBundleRequest;
export declare function encodeTrailerPayload(stats: PageBundleTrailerStats): Uint8Array;
export declare function decodeTrailerPayload(bytes: Uint8Array): PageBundleTrailerStats;
export declare function encodeDomSnapshotPayload(snapshot: DomSnapshotPayload): Uint8Array;
export declare function decodeDomSnapshotPayload(bytes: Uint8Array): DomSnapshotPayload;
/**
 * Encode `ENTRY_MANIFEST` (`0x07`) payload as UTF-8 newline-separated URLs with `#hash` stripped.
 */
export declare function encodeManifestPayload(urls: ReadonlyArray<string>): Uint8Array;
/**
 * Decode `ENTRY_MANIFEST` (`0x07`) payload into normalized URLs with `#hash` stripped.
 */
export declare function decodeManifestPayload(bytes: Uint8Array): string[];
export declare function encodeStateHydratePayload(state: StateHydratePayload): Uint8Array;
export declare function decodeStateHydratePayload(bytes: Uint8Array): StateHydratePayload;
/**
 * Binary encoder for `PB_ENTRY_TYPE.WASM_HEAP` (`11`) linear-memory heap
 * snapshots. Little-endian layout with zero base64 overhead on WASM/heap bytes.
 */
export declare function encodeWasmHeapPayload(payload: WasmHeapWirePayload): Uint8Array;
/**
 * Binary decoder for `PB_ENTRY_TYPE.WASM_HEAP` (`11`) linear-memory heap
 * snapshots.
 */
export declare function decodeWasmHeapPayload(bytes: Uint8Array): WasmHeapWirePayload;
/**
 * Decode a Page Bundle v1 request from raw masked wire bytes.
 * Bit-exact with Rust `stomp_edge::wire::decode_request`.
 */
export declare function decodePageBundleRequest(buf: Uint8Array): DecodedPageBundleRequest;
/**
 * Encode one response frame as `u32 frame_len (LE) + masked_frame`.
 * Bit-exact with Rust `stomp_edge::wire::encode_response_frame`.
 */
export declare function encodePageBundleFrame(entry: {
    entryType: PageBundleEntryType | number;
    encoding?: number;
    status?: number;
    urlHash?: bigint;
    finalUrl?: string;
    contentType?: string;
    headers?: ReadonlyArray<readonly [string, string]>;
    payload?: Uint8Array;
}, responseKey: Uint8Array): Uint8Array;
/**
 * Decode one masked response frame body (without the 4-byte length prefix).
 */
export declare function decodePageBundleFrame(maskedFrame: Uint8Array, responseKey: Uint8Array): PageBundleEntry;
export declare function setBrotliDecWasmUrl(url: string | undefined): void;
export declare function resetBrotliDecWasmForTest(): void;
export declare function isBrotliDecWasmAvailable(): boolean;
export declare function isBrotliDecWasmReady(): boolean;
export declare function initBrotliDecWasm(input?: Uint8Array | ArrayBuffer | WebAssembly.Module): boolean;
export declare function initBrotliDecWasmAsync(url?: string): Promise<boolean>;
/**
 * Lazy-loaded WASM Brotli decoder fallback for realms lacking native
 * `DecompressionStream('brotli')` (e.g. Chromium).
 */
export declare function decompressBrotliWasm(compressed: Uint8Array, maxBytes?: number): Promise<Uint8Array>;
export type BrotliDecoderPreference = 'auto' | 'native' | 'wasm' | 'none';
export declare function setBrotliDecoderPreferenceForTest(pref: BrotliDecoderPreference): void;
/** Whether native `DecompressionStream('brotli')` works in this realm. */
export declare function pbNativeBrotliSupported(): boolean;
/** Whether native `DecompressionStream('gzip')` works in this realm. */
export declare function pbGzipSupported(): boolean;
/** Whether this realm can decode `PB_ENCODING_BROTLI` entries (native or lazy WASM). */
export declare function pbBrotliSupported(): boolean;
/**
 * Set `PB_FLAG.BROTLI` and `PB_FLAG.GZIP` on request flags when enabled and
 * decodable in the current realm, clearing unsupported bits.
 */
export declare function applyCompressionFlags(baseFlags: number, wantBrotli: boolean, wantGzip: boolean): number;
/**
 * Inflate a Gzip or Brotli entry back to a raw one. Raw entries pass through,
 * unknown encodings throw, and an entry expanding past `maxBytes` aborts.
 */
export declare function inflatePageBundleEntry(entry: PageBundleEntry, maxBytes?: number): Promise<PageBundleEntry>;
/**
 * Incremental streaming decoder for concatenated `u32 frame_len + masked_frame` chunks.
 */
export declare class PageBundleStreamDecoder {
    private readonly responseKey;
    private pending;
    constructor(responseKey: Uint8Array);
    push(chunk: Uint8Array): PageBundleEntry[];
    get pendingBytes(): number;
}
/**
 * Decode a Page Bundle v1 response stream, invoking `onEntry` as each frame arrives.
 */
export declare function decodePageBundleStream(source: ReadableStream<Uint8Array> | AsyncIterable<Uint8Array> | Uint8Array, responseKey: Uint8Array, onEntry?: (entry: PageBundleEntry) => void | Promise<void>): Promise<PageBundleDecodeResult>;
/** Normalize a WebSocket URL for handoff lookup (lowercase scheme/host, strip hash). */
export declare function normalizeWsHandoffUrl(raw: string): string | null;
export declare function encodeWsHandoffPayload(payload: WsHandoffPayload): Uint8Array;
export declare function decodeWsHandoffPayload(bytes: Uint8Array): WsHandoffPayload;
/**
 * LRU manifest tracking up to 2048 cached subresource URL hashes for 1-RTT cache skipping.
 */
export declare class ClientCacheManifest {
    readonly maxEntries: number;
    private readonly entries;
    constructor(maxEntries?: number);
    get size(): number;
    private toHash;
    has(urlOrHash: string | bigint): boolean;
    get(urlOrHash: string | bigint): CachedManifestRecord | undefined;
    add(url: string, meta?: {
        entryType?: number;
        contentType?: string;
    }): bigint;
    addHash(hash: bigint, meta?: {
        url?: string;
        entryType?: number;
        contentType?: string;
    }): void;
    touch(urlOrHash: string | bigint): boolean;
    delete(urlOrHash: string | bigint): boolean;
    clear(): void;
    /**
     * Return cached URL hashes ordered from most-recently-used to least-recently-used.
     */
    getHashes(limit?: number): bigint[];
}
export interface BrowserIdentityInput {
    userAgent?: string;
    acceptLanguage?: string;
    secChUa?: string;
    secChUaMobile?: string;
    secChUaPlatform?: string;
    colorScheme?: 'dark' | 'light';
    viewportWidth?: number;
    viewportHeight?: number;
    dpr?: number;
    screenWidth?: number;
    screenHeight?: number;
    includeInternalViewport?: boolean;
}
/**
 * Build upstream-faithful browser identity, Client Hints, and viewport headers
 * from explicit overrides or the active Window/Worker/ServiceWorker navigator/screen.
 */
export declare function buildBrowserIdentityHeaders(opts?: BrowserIdentityInput): Array<[string, string]>;
