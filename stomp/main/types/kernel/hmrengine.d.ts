import type { BytecodeRuntimeStats, ExecutionMode } from '../realm/BytecodeEngine.js';
import type { KernelSubsystem, SubsystemContext } from './Kernel.js';
export interface HmrHotApi {
    readonly id: string;
    readonly data: Record<string, unknown>;
    accept(cb?: (nextExports: Record<string, unknown>) => void): void;
    dispose(cb: (data: Record<string, unknown>) => void): void;
}
export interface HmrSwapEvent {
    readonly id: string;
    readonly version: number;
    readonly previousExports: Record<string, unknown> | null;
    readonly exports: Record<string, unknown>;
    readonly state: Record<string, unknown>;
    readonly affectedModules: string[];
    readonly stats: BytecodeRuntimeStats;
    readonly cachedDataBytes: number;
}
export interface HmrRollbackEvent {
    readonly id: string;
    readonly version: number;
    readonly phase: 'compile' | 'runtime' | 'swap';
    readonly error: unknown;
    readonly rolledBack: boolean;
}
export interface HmrUpdateResult {
    readonly ok: boolean;
    readonly id: string;
    readonly version: number;
    readonly rolledBack: boolean;
    readonly affectedModules: string[];
    readonly exports?: Record<string, unknown>;
    readonly state?: Record<string, unknown>;
    readonly stats?: BytecodeRuntimeStats;
    readonly cachedDataBytes?: number;
    readonly error?: unknown;
}
export interface HmrLoadOptions {
    dependencies?: readonly string[];
    initialState?: Record<string, unknown>;
    globals?: Record<string, unknown>;
}
export interface HmrEngineOptions {
    executionMode?: ExecutionMode;
    hotThreshold?: number;
    produceCachedData?: boolean;
    debounceMs?: number;
    globals?: Record<string, unknown>;
    onHotSwap?: (event: HmrSwapEvent) => void;
    onRollback?: (event: HmrRollbackEvent) => void;
}
export interface HmrModuleSnapshot {
    readonly id: string;
    readonly version: number;
    readonly source: string;
    readonly dependencies: string[];
    readonly dependents: string[];
    readonly exports: Record<string, unknown>;
    readonly state: Record<string, unknown>;
    readonly stats: BytecodeRuntimeStats;
    readonly cachedDataBytes: number;
    readonly updatedAt: number;
}
/** Extracts static require() and import specifiers from JS source. */
export declare function extractModuleDependencies(source: string): string[];
export declare class HmrEngine implements KernelSubsystem {
    #private;
    readonly name = "hmr";
    readonly version = "1.0.0";
    constructor(options?: HmrEngineOptions);
    get isDisposed(): boolean;
    init(_ctx: SubsystemContext): void;
    stop(_ctx: SubsystemContext): void;
    /** Subscribes to live hot-swap notifications. Returns an unsubscribe function. */
    onHotSwap(listener: (event: HmrSwapEvent) => void): () => void;
    /** Subscribes to compile/runtime rollback notifications. Returns an unsubscribe function. */
    onRollback(listener: (event: HmrRollbackEvent) => void): () => void;
    /** Loads a module for the first time or updates it if already registered. */
    loadModule(id: string, source: string, options?: HmrLoadOptions): HmrUpdateResult;
    /** Incrementally recompiles and hot-swaps an existing module with rollback on error. */
    updateModule(id: string, nextSource: string, options?: HmrLoadOptions): HmrUpdateResult;
    /** Returns direct dependencies of a module. */
    getDependencies(id: string): string[];
    /** Returns direct dependents of a module. */
    getDependents(id: string): string[];
    /** Computes transitive affected modules (BFS starting at `id`). */
    getAffectedModules(id: string): string[];
    /** Returns a read-only snapshot of a loaded module. */
    getModule(id: string): HmrModuleSnapshot | undefined;
    /** Returns all registered module IDs. */
    listModules(): string[];
    /**
     * Watches a file on disk (Node only) and triggers `updateModule` on change.
     * Returns an unwatch function.
     */
    watchFile(filePath: string, onResult?: (result: HmrUpdateResult) => void): () => void;
    /** Stops watching a specific file. */
    unwatchFile(filePath: string): void;
    /** Deterministically disposes watchers, timers, VM contexts, and graph state. */
    dispose(): void;
}
