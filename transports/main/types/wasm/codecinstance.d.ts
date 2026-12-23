import type { CodecBackend } from './codec.js';
/**
 * The instance of the module whose bytes are `text` (base64url), as the
 * backend of the bundle `build`, or null when they are no module's bytes
 */
export declare function codecInstance(text: string, build: string, WasmModule: typeof WebAssembly.Module, WasmInstance: typeof WebAssembly.Instance, exportsOf: () => unknown, bufferOf: () => unknown, Bytes: typeof Uint8Array): CodecBackend | null;
