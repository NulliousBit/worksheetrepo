/**
 * Singleton loader and single-call linear-memory ABI bridge for the pure-Rust
 * `scopedCss.wasm` stylesheet scoper (`rust/scoped_css/`).
 *
 * - In Node: loads `scopedCss.wasm` synchronously via `fs.readFileSync` on first use.
 * - In browsers / workers: supports eager async loading (`initScopedCssWasmAsync`)
 *   or synchronous init from preloaded bytes / `WebAssembly.Module` (`initScopedCssWasm`).
 * - Before WASM is ready, `scopeCssWithWasm` returns `null` so `ScopedCSS.ts`
 *   transparently falls back to the TypeScript implementation.
 */
import type { CSSRuleNode, ScopeCSSOptions, ScopedCSSResult } from './ScopedCSS.js';
/**
 * Enable or disable the Rust WASM fast path (useful for A/B benchmarking or tests).
 */
export declare function setScopedCssWasmEnabled(enabled: boolean): void;
/**
 * Returns true if `scopedCss.wasm` is instantiated and ready for synchronous calls.
 */
export declare function isScopedCssWasmReady(): boolean;
/**
 * Synchronously initialize `scopedCss.wasm` from preloaded bytes or a compiled
 * `WebAssembly.Module`.
 */
export declare function initScopedCssWasm(input?: Uint8Array | ArrayBuffer | WebAssembly.Module): boolean;
/**
 * Asynchronously fetch and instantiate `scopedCss.wasm` in browser/worker
 * environments. Safe to call multiple times; deduplicates in-flight loads.
 */
export declare function initScopedCssWasmAsync(url?: string): Promise<boolean>;
export declare function scopeCssWithWasm(css: string, options: ScopeCSSOptions, prefix: string, defaultResolveUrl: (rawUrl: string, baseUrl?: string) => string, isUnsafeCssUrl: (rawUrl: string) => boolean, parseStylesheetFallback: (rawCss: string) => CSSRuleNode[]): ScopedCSSResult | null;
