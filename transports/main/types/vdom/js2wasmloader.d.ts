/**
 * Singleton loader and ABI bridge for the Rust/OXC `js2wasm.wasm` compiler
 * (`rust/js2wasm/`).
 *
 * Powers both:
 * - `compileJsWithRust(source, scriptUrl)` -> MVP WebAssembly binary + debug info
 * - `liftScopesWithRust(source, scriptId)` -> AST scope-lifted JS + metadata
 */
import type { WasmDebugInfo } from './JsToWasm.js';
export interface RustCompileResult {
    wasmBinary: Uint8Array;
    functionCount: number;
    staticStringCount: number;
    initialHeapTop: number;
    debugInfo: WasmDebugInfo;
}
export interface RustLiftResult {
    code: string;
    lifted: boolean;
    fnIds: string[];
    reason?: string;
}
/**
 * Explicitly initialize the Rust/OXC `js2wasm.wasm` module from preloaded bytes
 * or a compiled `WebAssembly.Module` (recommended for browser/worker callers).
 */
export declare function initJs2Wasm(input: Uint8Array | ArrayBuffer | WebAssembly.Module): void;
/**
 * Releases the live `js2wasm.wasm` instance (and its grown linear memory) while
 * keeping the compiled `WebAssembly.Module` cached for fast re-instantiation.
 */
export declare function resetJs2WasmInstance(): void;
export declare function compileJsWithRust(source: string, scriptUrl: string): RustCompileResult;
export declare function liftScopesWithRust(source: string, scriptId: string): RustLiftResult;
