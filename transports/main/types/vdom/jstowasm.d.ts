/**
 * Rust/OXC-powered JS-to-WASM AOT Transpiler + Linear-Memory Heap Snapshot &
 * Instant Restore Engine (`src/vdom/JsToWasm.ts`).
 *
 * Compiles JavaScript directly via the Rust + OXC `js2wasm.wasm` compiler
 * (`rust/js2wasm/`) into a valid MVP WebAssembly binary (`\0asm\x01\0\0\0`):
 *
 * - 64-bit NaN-boxed tagged values inside WASM `i64`:
 *   - Numbers (`f64` bit patterns)
 *   - `undefined`, `null`, `boolean`, `string` (heap ptr), `object` (heap ptr),
 *     `array` (heap ptr), `closure` (heap ptr), `dom` (`domNodeId`)
 * - Bump-allocated linear memory layout:
 *   - `0..1023`: Runtime header (`heapPtr`, `globalEnvPtr`, `listenerCount`,
 *     `stringInternPtr`, `shadowStackDepth`) + shadow call-stack (`128..511`)
 *     + scratch formatting buffer (`512..640`)
 *   - `1024..initialHeapTop`: Pre-baked interned static `STR` literals
 *   - `initialHeapTop..heapPtr`: Bump-allocated `STR`, `ENV`, `CLOSURE`, `OBJ`,
 *     and `ARR` heap objects (all 8-byte aligned)
 * - 1:1 JS debugging parity:
 *   - Compact debug metadata (`WasmDebugInfo`) + linear-memory shadow stack
 *     producing exact V8-style JS stack traces (`formatWasmStackTrace`).
 *   - Exact `Function.prototype.toString()` parity via `getWasmClosureHandle`.
 * - Hyper-optimized direct VDOM & global host bridging (`vdom_create_el`,
 *   `vdom_append_child`, `vdom_set_attr`, `vdom_set_text`, `vdom_get_by_id`,
 *   `vdom_add_listener`, `global_get`, `global_set`, `global_call`).
 * - Snapshot is a single flat `memcpy` of `memory.buffer[0..heapTop]` plus
 *   registered `(nodeId, eventType, closurePtr)` records and debug metadata.
 * - Restore reuses a compiled `WebAssembly.Module` cache, copies `heapBytes`
 *   straight into client linear memory, restores `heapTop`, and re-binds DOM
 *   listeners to `__vdom_invoke` without re-running `__vdom_main()`.
 */
import { fnv1a64UrlHash } from '../edgeBundleWire.js';
import { initJs2Wasm } from './js2wasmLoader.js';
import { VirtualDocument } from './VirtualDOM.js';
export interface WasmListenerRecord {
    nodeId: number;
    eventType: string;
    closurePtr: number;
}
export interface WasmDebugFunctionInfo {
    fnTableIdx: number;
    name: string;
    line: number;
    col: number;
    source: string;
}
export interface WasmDebugLocation {
    fnTableIdx: number;
    line: number;
    col: number;
}
export interface WasmDebugInfo {
    scriptUrl: string;
    functions: WasmDebugFunctionInfo[];
    locations: WasmDebugLocation[];
}
export interface WasmShadowStackFrame {
    fnTableIdx: number;
    locIdx: number;
}
export interface CompileJsToWasmOptions {
    scriptUrl?: string;
}
export interface CompiledWasmModule {
    wasmBinary: Uint8Array;
    wasmHash: bigint;
    functionCount: number;
    staticStringCount: number;
    initialHeapTop: number;
    compileMs: number;
    debugInfo: WasmDebugInfo;
}
export interface WasmClosureHandle {
    (...args: number[]): number;
    readonly closurePtr: number;
    readonly fnTableIdx: number;
    toString(): string;
}
export interface WasmDomHost {
    readonly document: VirtualDocument;
    readonly listeners: WasmListenerRecord[];
    readonly logs: string[];
    readonly globals: Record<string, unknown>;
    bindInstance(instance: WebAssembly.Instance, debugInfo?: WasmDebugInfo): void;
    bindListenerRecord(record: WasmListenerRecord): void;
    createImports(): WebAssembly.Imports;
}
export interface WasmRuntimeExports {
    memory: WebAssembly.Memory;
    __vdom_main: () => void;
    __vdom_invoke: (closurePtr: number, arg?: number) => number;
    __vdom_invoke_val: (closurePtr: number, arg: bigint) => bigint;
    __vdom_get_heap_top: () => number;
    __vdom_set_heap_top: (ptr: number) => void;
    __vdom_alloc_str: (byteLen: number) => number;
}
export interface WasmRuntimeInstance {
    readonly instance: WebAssembly.Instance;
    readonly exports: WasmRuntimeExports;
    readonly memory: WebAssembly.Memory;
    readonly wasmBinary: Uint8Array;
    readonly wasmHash: bigint;
    readonly listeners: WasmListenerRecord[];
    readonly domHost: WasmDomHost;
    readonly logs: string[];
    readonly debugInfo?: WasmDebugInfo;
    invoke(closurePtr: number, arg?: number): number;
    getHeapTop(): number;
    getWasmClosureHandle(closurePtr: number): WasmClosureHandle;
}
export interface WasmHeapSnapshot {
    version: 1;
    wasmBinary: Uint8Array;
    wasmHash: bigint;
    heapTop: number;
    heapBytes: Uint8Array;
    listeners: WasmListenerRecord[];
    debugInfo?: WasmDebugInfo;
}
export interface VirtualDomWasmHostOptions {
    onLog?: (message: string) => void;
    globals?: Record<string, unknown>;
}
/**
 * Format a shadow call-stack captured from WASM linear memory into an exact
 * V8-style JavaScript stack trace (`Error: msg\n    at fn (url:line:col)`).
 */
export declare function formatWasmStackTrace(errorName: string, message: string, frames: ReadonlyArray<WasmShadowStackFrame>, debugInfo?: WasmDebugInfo): string;
export declare function clearCompiledWasmModuleCache(): void;
export declare function createVirtualDomWasmHost(doc: VirtualDocument, options?: VirtualDomWasmHostOptions): WasmDomHost;
/**
 * Create a JS-callable handle for a WASM closure pointer with exact
 * `Function.prototype.toString()` parity returning the original JS source.
 */
export declare function getWasmClosureHandle(runtime: WasmRuntimeInstance, closurePtr: number): WasmClosureHandle;
/**
 * Compile guest JavaScript source directly to an executable WebAssembly binary
 * using the Rust + OXC `js2wasm.wasm` compiler.
 */
export declare function compileJsToWasm(source: string, options?: CompileJsToWasmOptions): CompiledWasmModule;
/**
 * Instantiate a compiled WASM module against a `VirtualDocument` or `WasmDomHost`
 * and execute its `__vdom_main()` boot entrypoint.
 */
export declare function runWasmRuntime(compiled: CompiledWasmModule | Uint8Array, domHostOrDoc: WasmDomHost | VirtualDocument): WasmRuntimeInstance;
/**
 * Snapshot a live WASM runtime with a single flat linear-memory `memcpy`
 * (`memory.buffer[0..heapTop]`) plus registered DOM listener pointers.
 */
export declare function snapshotWasmRuntime(runtime: WasmRuntimeInstance, listeners?: ReadonlyArray<WasmListenerRecord>): WasmHeapSnapshot;
/**
 * Instantly restore a WASM linear-memory heap snapshot into a fresh client
 * `WebAssembly.Instance` + `VirtualDocument` without re-running `__vdom_main()`.
 */
export declare function restoreWasmRuntime(snapshot: WasmHeapSnapshot, domHostOrDoc: WasmDomHost | VirtualDocument): WasmRuntimeInstance;
export { fnv1a64UrlHash as hashWasmModuleUrl, initJs2Wasm };
