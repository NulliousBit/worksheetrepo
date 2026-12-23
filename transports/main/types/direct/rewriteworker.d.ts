export interface SyncRewriter {
    rewrite(code: string, isModule?: boolean): string;
    dispose(): void;
}
export interface AsyncRewriter {
    rewriteBytes(bytes: Uint8Array, isModule: boolean): Promise<string>;
    dispose(): void;
}
/**
 * Ultra-thin synchronous `core.wasm` JS rewriter used for `eval`, `Function`,
 * inline `<script>`, and fallback when Web Workers are unavailable.
 */
export declare function createDirectSyncRewriter(module: WebAssembly.Module, apiName: string): SyncRewriter;
/**
 * Spawns a lazy multi-core pool of Blob Web Workers backed by an already-compiled
 * `WebAssembly.Module` (up to 4 workers, dispatched to least-loaded worker).
 * Returns `null` if `Worker` or `Blob` is unavailable or blocked by CSP.
 */
export declare function createDirectRewriteWorker(module: WebAssembly.Module, apiName: string): AsyncRewriter | null;
