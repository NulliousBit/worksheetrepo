export interface WasmOomRecoveryOptions {
    /** Optional caller-specific cleanup invoked on OOM before retrying. */
    onOom?: (error: unknown) => void | Promise<void>;
    /** Macrotask delay (ms) before retrying async instantiation (default: 0). */
    retryDelayMs?: number;
    /** Label included in the error if the retry also fails with OOM. */
    label?: string;
}
/**
 * Returns true when `error` indicates a WebAssembly memory allocation or
 * virtual-address-space exhaustion failure (`RangeError: WebAssembly.instantiate():
 * Out of memory`, `Cannot allocate Wasm memory for new instance`, etc.).
 */
export declare function isWasmOomError(error: unknown): boolean;
/**
 * Registers a synchronous cleanup callback (e.g. evicting idle WorkerPool
 * workers or cached WASM instances) invoked whenever a WASM OOM is caught.
 * Returns an unregister function.
 */
export declare function registerWasmOomReclaimer(reclaimer: () => void): () => void;
/**
 * Runs every registered OOM reclaimer to release idle WASM instances and
 * idle worker virtual address space. Returns the number of reclaimers invoked.
 */
export declare function reclaimWasmMemory(): number;
/**
 * Runs an async WebAssembly compile/instantiate operation. On a WASM OOM
 * (`RangeError` / `Out of memory` / `Cannot allocate Wasm memory`), invokes
 * `options.onOom` and all registered reclaimers, yields a macrotask so V8/JSC
 * can reclaim unmapped guard regions, and retries once before surfacing an
 * actionable `RangeError`.
 */
export declare function instantiateWithOomRecovery<T>(factory: () => Promise<T>, options?: WasmOomRecoveryOptions): Promise<T>;
/**
 * Synchronous counterpart of `instantiateWithOomRecovery` for
 * `new WebAssembly.Instance(...)` / `new WebAssembly.Module(...)` call sites.
 * Reclaims idle caches/workers synchronously and retries once on WASM OOM.
 */
export declare function instantiateSyncWithOomRecovery<T>(factory: () => T, options?: Pick<WasmOomRecoveryOptions, 'label'> & {
    onOom?: (error: unknown) => void;
}): T;
/**
 * Caps the number of concurrent `RewriteWorkers` on low-memory devices
 * (`navigator.deviceMemory <= 4`, such as 4 GB Chromebooks) so multiple
 * rewrite workers never exhaust WASM virtual address space.
 */
export declare function capRewriteWorkers(requested: number, deviceMemory?: number): number;
