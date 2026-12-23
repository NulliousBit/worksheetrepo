export interface CompartmentLowerOptions {
    allowSloppy?: boolean;
}
export interface CompartmentLowerResult {
    readonly code: string;
    readonly prelowered: boolean;
    readonly reason?: string;
}
export declare function clearCompartmentLowerCache(): void;
export declare function getCompartmentLowerCacheSize(): number;
export declare function initCompartmentLowererWasm(input: Uint8Array | ArrayBuffer | WebAssembly.Module): void;
export declare function isCompartmentLowererWasmReady(): boolean;
export declare function lowerCompartmentScript(code: string, options?: CompartmentLowerOptions): CompartmentLowerResult;
/**
 * Rewrites `typeof <expr>.all` / `typeof <expr>['all']` so fallback backends
 * (`node:vm`, hidden `iframe`, and `with(__scope__)`) still report `'undefined'`
 * when the guest `document` exposes `Number.NaN` for `document.all`.
 */
export declare function rewriteTypeofDocumentAll(code: string): string;
