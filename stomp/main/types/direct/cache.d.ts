export interface CachedResponse {
    url: string;
    status: number;
    statusText: string;
    contentType: string;
    headers: Record<string, string>;
    bytes: Uint8Array;
    /** Lazily populated rewritten JS text (for script responses) */
    rewrittenJs?: string;
    /** Lazily created object URL for rewritten JS (enables V8 bytecode caching) */
    scriptBlobUrl?: string;
    /** Lazily populated rewritten CSS text (for stylesheet responses) */
    rewrittenCss?: string;
    /** Lazily created object URL (for images/fonts/blobs) */
    blobUrl?: string;
    size: number;
    expiresAt: number;
}
export interface DirectCacheStats {
    hits: number;
    misses: number;
    coalesced: number;
    jsRewrites: number;
    jsCacheHits: number;
    bytesCached: number;
    entries: number;
}
export declare class DirectCache {
    private entries;
    private inflight;
    private totalBytes;
    private maxBytes;
    private defaultTtlMs;
    private statsData;
    constructor(maxBytes?: number, defaultTtlMs?: number);
    get(url: string): CachedResponse | undefined;
    private evictToBudget;
    set(url: string, entry: CachedResponse, maxAgeMs?: number): void;
    /**
     * Accounts for lazily derived strings (`rewrittenJs`, `rewrittenCss`) added
     * to an existing cached entry so LRU eviction enforces `maxBytes` accurately.
     */
    addBytes(url: string, delta: number): void;
    /**
     * Coalesces concurrent GET requests for the same URL onto a single upstream
     * fetch so multiple slots requesting `gpt.js` at the same millisecond make
     * exactly 1 network request.
     */
    getOrFetch(url: string, fetcher: () => Promise<{
        entry: CachedResponse;
        cacheable: boolean;
        maxAgeMs?: number;
    }>): Promise<CachedResponse>;
    recordJsRewrite(hit: boolean): void;
    stats(): DirectCacheStats;
    delete(url: string): void;
    clear(): void;
}
/** Parse Cache-Control max-age (in ms) or reject no-store / no-cache / max-age=0 */
export declare function parseCacheControl(header: string | undefined): {
    cacheable: boolean;
    maxAgeMs?: number;
};
