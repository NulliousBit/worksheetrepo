import type { ExecutionMode } from '../realm/BytecodeEngine.js';
export type KernelMode = 'web' | 'native';
export type KernelState = 'idle' | 'booting' | 'running' | 'shutting-down' | 'stopped';
export interface KernelExecutionConfig {
    /** Enable AOT bytecode compilation passes (constant folding, dead-branch elimination). */
    aot: boolean;
    /** Enable Tier 2 JIT promotion for hot functions. */
    jit: boolean;
    /** Resolved StompVM/BytecodeEngine execution mode. */
    executionMode: ExecutionMode;
    /** Call + loop-backedge threshold before Tier 2 JIT promotion. */
    hotThreshold: number;
    /** Enable ESTG v1 binary cachedData serialization and reload. */
    cachedData: boolean;
}
export interface ShadowHostLike {
    shadowRoot?: unknown;
    attachShadow?: (init: {
        mode: 'open' | 'closed';
    }) => unknown;
}
export interface WebRenderDelegate {
    readonly kind: 'web-shadow-dom';
    attachShadow(host: ShadowHostLike, mode?: 'open' | 'closed'): unknown;
    getAttachedCount(): number;
}
export interface NativeRendererHandle {
    readonly name: string;
    readonly version?: string;
    mount?(): void | Promise<void>;
    paint?(frame: unknown): void;
    dispose?(): void | Promise<void>;
}
export interface NativeRenderDelegate {
    readonly kind: 'native-shell';
    readonly shellName: string;
    attachRenderer(renderer: NativeRendererHandle): void;
    getRenderer(): NativeRendererHandle | null;
    isAttached(): boolean;
}
export type KernelRenderDelegate = WebRenderDelegate | NativeRenderDelegate;
export interface SubsystemContext {
    readonly kernel: StompKernel;
    readonly mode: KernelMode;
    readonly execution: Readonly<KernelExecutionConfig>;
    readonly renderDelegate: KernelRenderDelegate;
    getSubsystem<T extends KernelSubsystem = KernelSubsystem>(name: string): T | undefined;
}
export interface KernelSubsystem {
    readonly name: string;
    readonly version?: string;
    readonly dependencies?: readonly string[];
    /** Optional list of kernel modes this subsystem runs in. Omit to run in all modes. */
    readonly modes?: readonly KernelMode[];
    init?(ctx: SubsystemContext): void | Promise<void>;
    start?(ctx: SubsystemContext): void | Promise<void>;
    stop?(ctx: SubsystemContext): void | Promise<void>;
    dispose?(ctx: SubsystemContext): void | Promise<void>;
    serializeState?(): unknown;
    restoreState?(state: unknown, ctx: SubsystemContext): void | Promise<void>;
}
export interface KernelEvent {
    type: 'register' | 'boot' | 'shutdown' | 'hot-reload' | 'hot-reload-rollback' | 'error';
    mode: KernelMode;
    subsystem?: string;
    timestamp: number;
    detail?: unknown;
}
export interface KernelOptions {
    mode?: KernelMode;
    execution?: Partial<KernelExecutionConfig>;
    nativeRenderer?: NativeRendererHandle;
    shellName?: string;
    onEvent?: (event: KernelEvent) => void;
}
export interface KernelStats {
    mode: KernelMode;
    state: KernelState;
    subsystemCount: number;
    activeSubsystems: string[];
    execution: KernelExecutionConfig;
    bootCount: number;
    hotReloadCount: number;
}
/** Resolves default-on AOT/JIT execution settings for StompKernel. */
export declare function resolveKernelExecutionConfig(input?: Partial<KernelExecutionConfig>): KernelExecutionConfig;
export declare class StompKernel {
    #private;
    readonly mode: KernelMode;
    readonly execution: Readonly<KernelExecutionConfig>;
    readonly renderDelegate: KernelRenderDelegate;
    constructor(options?: KernelOptions);
    get state(): KernelState;
    /** Registers a subsystem without starting it. */
    registerSubsystem<T extends KernelSubsystem>(subsystem: T): T;
    /** Looks up a registered subsystem by name. */
    getSubsystem<T extends KernelSubsystem = KernelSubsystem>(name: string): T | undefined;
    /** Lists all registered subsystem names. */
    listSubsystems(): string[];
    /** Returns runtime stats without mutating kernel state. */
    stats(): KernelStats;
    /** Boots all mode-compatible registered subsystems in topological dependency order. */
    boot(): Promise<void>;
    /** Stops and disposes all active subsystems in reverse boot order. */
    shutdown(): Promise<void>;
    /**
     * Hot-reloads a registered subsystem in place while preserving serialized
     * state. Automatically rolls back to the previous subsystem on failure.
     */
    hotReloadSubsystem<T extends KernelSubsystem>(name: string, nextSubsystem: T): Promise<T>;
}
export declare function createKernel(options?: KernelOptions): StompKernel;
