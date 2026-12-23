import { type ModuleSource } from '../wasm/module.js';
import { type SourceMapV3 } from './sourceMap.js';
export type { ModuleSource } from '../wasm/module.js';
export type { SourceMapV3 } from './sourceMap.js';
export interface RewriterNames {
    /** Access helper property name on global/Number.prototype (default: `$s$j`) */
    access?: string;
    /** Client identifier name (default: `$P$s`) */
    client?: string;
    /** Expression used to reach the runtime helper API (default: `0..<access>`) */
    api?: string;
    /** Stand-in marker property for location/eval (default: `$s$L`) */
    globalProxy?: string;
    /** Stand-in name marker property (default: `$s$N`) */
    globalName?: string;
    /** Temporary parameter names `[target, prop, value]` (default: `['t$t', 't$p', 't$v']`) */
    temps?: [target: string, prop: string, value: string];
}
export interface RewriterPasses {
    /** Rewrite static `import`/`export ... from` and dynamic `import()` (default: true) */
    imports?: boolean;
    /** Also pass bare ESM specifiers (`import "pkg"`) to `resolveImport` (default: false) */
    bareImports?: boolean;
    /** Route bare reads/writes/refs and static member accesses of `routedGlobals` (default: true) */
    globals?: boolean;
    /** Rewrite direct `eval(...)` calls (default: true) */
    eval?: boolean;
    /** Rewrite `postMessage` calls/reads and `with` scoping (default: true) */
    postMessage?: boolean;
    /** Rewrite computed/index member access, `super`, `in`, spreads, destructuring (default: true) */
    memberAccess?: boolean;
    /** Insert `/*key.start.len*\/` marks on functions/methods/arrows (default: true) */
    functionMarks?: boolean;
    /** Strip `debugger;` statements (default: true) */
    stripDebugger?: boolean;
    /** Rewrite unshadowed CommonJS `require` references to `<api>.require` (default: false) */
    cjs?: boolean;
    /** Rewrite `import.meta` to `<api>.meta(url)` (default: false) */
    importMeta?: boolean;
    /**
     * Guard routed global reads and `typeof` with `typeof x < "u" ? x : void 0`
     * so undeclared host globals (such as `process`, `Buffer`, or `window` in a
     * Web Worker) never throw ReferenceError. Defaults to `true` when
     * `routedGlobals` is provided, else `false`.
     */
    safeGlobals?: boolean;
}
export interface ImportResolveMeta {
    moduleType?: string;
    url?: string;
}
export interface RewriterOptions {
    names?: RewriterNames;
    /** Global identifiers routed through `<api>.get` / `<api>.set1` (default: `['eval', 'location', 'top', client]`) */
    routedGlobals?: string[];
    passes?: RewriterPasses;
    /** Maximum WASM linear memory in bytes before recycling the instance (default: 64 MiB) */
    memoryLimit?: number;
    /** Resolve static ESM `import`/`export ... from` specifiers; return null to keep original */
    resolveImport?: (specifier: string, meta: ImportResolveMeta) => string | null;
    /** Resolve `//# sourceMappingURL=...` directives; return null to keep original */
    resolveSourceMap?: (url: string) => string | null;
}
export interface RewriteOptions {
    /** Source URL used for dynamic `import()` base resolution and `resolveImport` metadata */
    url?: string;
    /** Parse and rewrite as an ES module (default: false) */
    module?: boolean;
    /** Code inserted after directive prologue / hashbang */
    preamble?: string;
    /** Embed the original source holder statement (`FLAG_HOLDER`, default: false) */
    embedSource?: boolean;
    /** Emit a SourceMap v3: `true` / `'external'` returns `{ map }`, `'inline'` also appends `//# sourceMappingURL=data:...` */
    sourceMap?: boolean | 'external' | 'inline';
    /** Source filename placed in `map.sources[0]` (defaults to `url` or `'input.js'`) */
    sourceFile?: string;
    /** Generated filename placed in `map.file` */
    file?: string;
    /** Optional `sourceRoot` placed in the generated SourceMap v3 */
    sourceRoot?: string;
    /** Include `sourcesContent` in the generated SourceMap v3 (default: true) */
    includeSourcesContent?: boolean;
    /** Per-call override for `resolveImport` */
    resolveImport?: RewriterOptions['resolveImport'];
    /** Per-call override for `resolveSourceMap` */
    resolveSourceMap?: RewriterOptions['resolveSourceMap'];
}
export interface RewriteResult {
    code: string;
    map?: SourceMapV3;
    marks: number;
    key: string;
}
export interface JsRewriter {
    /** Rewrite a JavaScript source string and optionally return a SourceMap v3 */
    rewrite(code: string, options?: RewriteOptions): RewriteResult;
    /** Rewrite UTF-8 JavaScript bytes directly */
    rewriteBytes(bytes: Uint8Array, options?: RewriteOptions): Uint8Array;
    /** Check whether `code` parses as valid JS (or as a single expression when `singleExpression` is true) */
    parses(code: string, singleExpression?: boolean): boolean;
    /** Merge an import cycle of ES modules into one merged module plus facades, or null on failure */
    link(modules: string[]): string[] | null;
    /** Release the underlying WASM instance */
    dispose(): void;
}
/**
 * Compiles `wasm` (`core.wasm`) asynchronously and returns a standalone JS
 * rewriter instance suitable for browsers, Web Workers, and Node.js.
 */
export declare function createRewriter(wasm: ModuleSource, options?: RewriterOptions): Promise<JsRewriter>;
/**
 * Compiles `wasm` (`core.wasm`) synchronously from bytes or a precompiled
 * `WebAssembly.Module` and returns a standalone JS rewriter instance.
 */
export declare function createRewriterSync(wasm: BufferSource | WebAssembly.Module, options?: RewriterOptions): JsRewriter;
