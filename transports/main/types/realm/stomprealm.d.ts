import { RealmEnvironment, type RealmEnvironmentOptions, type RealmEnvironmentStats } from './environment.js';
import { type BoundaryValue, type MembraneDebugHook, type WrappedFunction } from './membrane.js';
export type IsolationMode = 'auto' | 'vm' | 'iframe' | 'compartment';
export type ConsoleLevel = 'log' | 'info' | 'warn' | 'error' | 'debug';
export interface StompRewriterContext {
    readonly type: 'script' | 'module';
    readonly specifier?: string;
}
export interface StompRewriterOutput {
    readonly code: string;
    /** True when the rewriter already lowered free globals to `__vdom_env__.<name>`, skipping `with(Proxy) + eval`. */
    readonly prelowered?: boolean;
    /** True when the rewriter already lowered ESM `export`/`import` syntax into `__stomp_exports__`. */
    readonly moduleLowered?: boolean;
}
export type StompRewriterResult = string | StompRewriterOutput;
export type StompRewriter = (sourceText: string, context: StompRewriterContext) => StompRewriterResult;
export declare function normalizeRewriterResult(result: StompRewriterResult): StompRewriterOutput;
export type StompModuleLoader = (specifier: string, origin: string) => Promise<string | Record<string, unknown>> | string | Record<string, unknown>;
export interface StompRealmOptions extends RealmEnvironmentOptions {
    /** Optional realm identifier used in diagnostics and CDP introspection. */
    id?: string;
    /** Optional callback invoked whenever guest `localStorage` mutates (`setItem`, `removeItem`, `clear`, or named property writes). */
    onLocalStorageChange?: LocalStorageChangeHook;
    /** Optional JS/module rewriter hook (e.g. Estrogen or rust/rwjs). */
    rewriter?: StompRewriter;
    /** Optional module loader for `importValue`. Falls back to virtual `fetch`. */
    moduleLoader?: StompModuleLoader;
    /** Optional debug hook notified before cross-realm errors become host TypeError. */
    debugHook?: MembraneDebugHook;
    /** Optional console observer for CDP `Runtime.consoleAPICalled`. */
    consoleHook?: (level: ConsoleLevel, args: unknown[]) => void;
    /** Isolation backend selection. Defaults to `'auto'`. */
    isolationMode?: IsolationMode;
    /** Freeze realm intrinsics (`Object.prototype`, `Array.prototype`, etc.) on creation. */
    freezeIntrinsics?: boolean;
    /** Expose virtualized environment globals (`fetch`, `location`, timers, storage) inside the realm. Defaults to true. */
    exposeEnvironment?: boolean;
    /** Maximum compiled entries kept in the content-hash cache. Defaults to 256. */
    maxCacheEntries?: number;
    /** Allow classic compartment scripts and Function() bodies to run sloppy unless they opt into 'use strict'. Defaults to false. */
    allowSloppyScripts?: boolean;
    /** Enable static lexical pre-lowering in compartment mode to avoid `with(Proxy)` deopts. Defaults to true. */
    prelowerCompartment?: boolean;
    /** Optional per-evaluation V8 timeout (ms) in Node `vm` mode (e.g. bounded server-side SSR). */
    evalTimeoutMs?: number;
}
export interface StompRealmStats {
    readonly id: string;
    readonly disposed: boolean;
    readonly isolationMode: Exclude<IsolationMode, 'auto'>;
    readonly origin: string;
    readonly evaluations: number;
    readonly imports: number;
    readonly cacheHits: number;
    readonly cacheMisses: number;
    readonly cacheSize: number;
    readonly l1CacheSize: number;
    readonly environment: RealmEnvironmentStats;
}
/** Minimal typing for Node's built-in `node:vm` module accessed dynamically. */
export interface NodeVMLike {
    createContext(sandbox?: Record<string, unknown>, options?: Record<string, unknown>): Record<string, unknown>;
    isContext(obj: unknown): boolean;
    Script: new (code: string, options?: {
        filename?: string;
        cachedData?: Uint8Array | ArrayBuffer;
    }) => {
        runInContext(context: Record<string, unknown>, options?: {
            timeout?: number;
        }): unknown;
        runInThisContext(options?: {
            timeout?: number;
        }): unknown;
        createCachedData?: () => Uint8Array;
    };
}
/** Synchronously loads `node:vm` in Node >=22 without static imports or side effects. */
export declare function tryGetNodeVM(): NodeVMLike | null;
/** Fast deterministic 64-bit FNV-1a hex content hash (zero crypto/WASM overhead). */
export declare function hashContent(input: string): string;
export type StorageEventDispatcher = (key: string | null, oldValue: string | null, newValue: string | null, url: string) => void;
export type LocalStorageChangeHook = (key: string | null, oldValue: string | null, newValue: string | null, url: string) => void;
/** Internal execution backend shared by StompRealm and StompVM. */
export interface RealmBackend {
    readonly mode: Exclude<IsolationMode, 'auto'>;
    readonly globalObject: Record<string, unknown>;
    readonly TypeErrorCtor: ErrorConstructor;
    readonly SyntaxErrorCtor: ErrorConstructor;
    compileRaw?(code: string, filename?: string, prelowered?: boolean): unknown;
    runCompiled?(compiled: unknown): unknown;
    evalRaw(code: string, filename?: string, prelowered?: boolean): unknown;
    createWrappedFunction(invoke: (args: unknown[]) => unknown, name: string, length: number): WrappedFunction;
    installEnvironment(env: RealmEnvironment, consoleHook?: (level: ConsoleLevel, args: unknown[]) => void, onLocalStorageChange?: LocalStorageChangeHook): StorageEventDispatcher | void;
    freezeIntrinsics(): void;
    dispose(): void;
}
export type CompartmentStackSanitizer = (rawStack: string) => string;
/** Creates an isolated execution backend for a StompRealm or StompVM context. */
export declare function createRealmBackend(mode?: IsolationMode, initialSandbox?: Record<string, unknown>, allowSloppyScripts?: boolean, prelowerCompartment?: boolean, evalTimeoutMs?: number): RealmBackend;
/**
 * Full TC39 ShadowRealm-compliant execution primitive with virtualized host
 * environment, strict callable boundary, content-hash compile cache, and
 * deterministic `dispose()`.
 */
export declare class StompRealm {
    #private;
    readonly id: string;
    readonly environment: RealmEnvironment;
    constructor(options?: StompRealmOptions);
    get disposed(): boolean;
    /**
     * TC39 ShadowRealm.prototype.evaluate(sourceText).
     * Evaluates `sourceText` inside the isolated realm and returns a primitive
     * or wrapped callable function.
     */
    evaluate(sourceText: string): BoundaryValue;
    /**
     * TC39 ShadowRealm.prototype.importValue(specifier, bindingName).
     * Always returns a host Promise resolving to a primitive or wrapped callable.
     */
    importValue(specifier: string, bindingName: string): Promise<BoundaryValue>;
    /** Returns live stats for CDP Runtime inspection and cache telemetry. */
    stats(): StompRealmStats;
    /**
     * Direct reference to the realm's backing global object for trusted host
     * runtimes (e.g. VdomWorkerRuntime, ResumableRuntime heap suspension).
     */
    get globalThis(): Record<string, unknown>;
    /**
     * Installs host-provided globals onto the realm's global object.
     * Only callable by trusted host code holding the StompRealm instance
     * (for example, VdomWorkerRuntime binding a VirtualDocument).
     */
    installGlobals(installer: Record<string, unknown> | ((globalObject: Record<string, unknown>) => void)): void;
    /** Deterministic teardown: cancels all timers, aborts fetches, clears caches. */
    dispose(): void;
}
