import { type BytecodeRuntimeStats, type ExecutionMode } from './BytecodeEngine.js';
import { RealmEnvironment, type RealmEnvironmentOptions } from './environment.js';
import { type ConsoleLevel, type IsolationMode, type StompRewriter } from './StompRealm.js';
export interface StompVMContextOptions extends RealmEnvironmentOptions {
    /** Optional context name for diagnostics. */
    name?: string;
    /** Isolation backend selection. Defaults to `'auto'`. */
    isolationMode?: IsolationMode;
    /** Expose virtualized environment globals (`fetch`, `location`, timers, storage). Defaults to false for bare node:vm compatibility unless network/origin/csp is configured, or explicitly set. */
    exposeEnvironment?: boolean;
    /** Freeze realm intrinsics on context creation. */
    freezeIntrinsics?: boolean;
    /** Optional console hook for CDP integration. */
    consoleHook?: (level: ConsoleLevel, args: unknown[]) => void;
}
export interface StompVMScriptOptions {
    filename?: string;
    rewriter?: StompRewriter;
    /** Optional ESTG v1 binary cachedData buffer produced by `createCachedData()`. */
    cachedData?: Uint8Array | ArrayBuffer;
    /** When true, eagerly builds and caches an ESTG v1 binary buffer (plus V8 cachedData in Node). */
    produceCachedData?: boolean;
    /** Call + loop-backedge threshold before Tier 2 JIT promotion (default 20). */
    hotThreshold?: number;
    /** Execution engine mode: `'tiered'` (default), `'bytecode'` (zero eval/CSP safe), or `'native'`. */
    executionMode?: ExecutionMode;
}
export interface StompVMRunOptions {
    filename?: string;
    timeout?: number;
}
export type StompVMContext = Record<string, unknown>;
/** Checks whether `obj` has been contextualized by `createContext()`. */
export declare function isContext(obj: unknown): obj is StompVMContext;
/**
 * Contextualizes `sandbox` (or a fresh object if omitted) with an isolated
 * realm backend (fresh `Object`, `Array`, `Promise`, `Uint8Array`, etc.) and
 * a virtualized `RealmEnvironment`.
 */
export declare function createContext(sandbox?: Record<string, unknown>, options?: StompVMContextOptions): StompVMContext;
/** Returns the virtualized `RealmEnvironment` attached to a StompVM context. */
export declare function getContextEnvironment(ctx: StompVMContext): RealmEnvironment | undefined;
/**
 * Deterministically disposes a StompVM context, cancelling all timers,
 * microtasks, animation frames, in-flight fetches, and tracked sockets.
 */
export declare function disposeContext(ctx: StompVMContext): void;
/**
 * Compiles JS once (keyed by content hash) and runs it across StompVM contexts
 * or the current host context.
 */
export declare class Script {
    #private;
    readonly filename: string;
    readonly contentHash: string;
    readonly cacheHit: boolean;
    readonly cachedDataProduced: boolean;
    readonly cachedDataRejected: boolean;
    readonly executionMode: ExecutionMode;
    constructor(code: string, options?: StompVMScriptOptions);
    /** Produces a portable ESTG v1 binary cachedData buffer (embedding V8 cachedData in Node). */
    createCachedData(): Uint8Array;
    /** Execution telemetry for AOT passes, Tier 1 IC hits, Tier 2 JIT promotions, and cachedData. */
    stats(): BytecodeRuntimeStats;
    /** Runs the compiled script inside an existing StompVM context. */
    runInContext(contextifiedObject: StompVMContext, options?: StompVMRunOptions): unknown;
    /** Creates a fresh context from `sandbox` and runs the compiled script in it. */
    runInNewContext(sandbox?: Record<string, unknown>, options?: StompVMRunOptions & StompVMContextOptions): unknown;
    /** Runs the compiled script in the current host global context. */
    runInThisContext(options?: StompVMRunOptions): unknown;
}
/** Compiles and runs `code` inside an existing StompVM context. */
export declare function runInContext(code: string, contextifiedObject: StompVMContext, options?: StompVMRunOptions & StompVMScriptOptions): unknown;
/** Compiles and runs `code` inside a new StompVM context. */
export declare function runInNewContext(code: string, sandbox?: Record<string, unknown>, options?: StompVMRunOptions & StompVMScriptOptions & StompVMContextOptions): unknown;
/** Compiles and runs `code` inside the current host global context. */
export declare function runInThisContext(code: string, options?: StompVMRunOptions & StompVMScriptOptions): unknown;
/** Convenience namespace matching `node:vm` shape. */
export declare const StompVM: {
    readonly Script: typeof Script;
    readonly createContext: typeof createContext;
    readonly isContext: typeof isContext;
    readonly getContextEnvironment: typeof getContextEnvironment;
    readonly disposeContext: typeof disposeContext;
    readonly runInContext: typeof runInContext;
    readonly runInNewContext: typeof runInNewContext;
    readonly runInThisContext: typeof runInThisContext;
};
