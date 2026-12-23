import { type WireEncodeOptions, type WireOpcode } from './WireProtocol.js';
export type WorkerTabState = 'ACTIVE' | 'BACKGROUND' | 'FROZEN' | 'DISPOSED';
export type WorkerIsolationMode = 'site' | 'ad';
export interface AcquireTabOptions {
    isolation?: WorkerIsolationMode;
    dedicated?: boolean;
    origin?: string;
}
/**
 * Extracts Chromium-style Schemeful Site (`scheme + eTLD+1`, e.g.
 * `https://krunk.io` or `https://foo.co.uk`) without importing `tldts`.
 */
export declare function extractSchemefulSite(url: string): string;
export interface MessagePortEventLike {
    readonly data: unknown;
    readonly ports?: readonly MessagePortLike[];
}
export interface MessagePortLike {
    postMessage(message: unknown, transfer?: Transferable[]): void;
    start?(): void;
    close(): void;
    onmessage?: ((event: any) => void) | null;
    addEventListener?(type: 'message', listener: (event: any) => void): void;
    removeEventListener?(type: 'message', listener: (event: any) => void): void;
}
export interface PoolWorkerMessageEvent {
    readonly siteKey: string;
    readonly data: unknown;
    readonly message: unknown;
    readonly ports: readonly MessagePortLike[];
    readonly transfer?: readonly Transferable[];
}
export interface PoolWorkerLike {
    postMessage(message: unknown, transfer?: Transferable[]): void;
    terminate(): void;
    onMessage?(listener: (event: PoolWorkerMessageEvent) => void): () => void;
    addEventListener?(type: 'message', listener: (event: PoolWorkerMessageEvent) => void): void;
    removeEventListener?(type: 'message', listener: (event: PoolWorkerMessageEvent) => void): void;
}
export interface WorkerChannelLink {
    readonly channelId: string;
    readonly tabIdA: string;
    readonly tabIdB: string;
    readonly originA: string;
    readonly originB: string;
    readonly portA: MessagePortLike;
    readonly portB: MessagePortLike;
    readonly closed: boolean;
    close(): void;
}
export interface SpawnChildFrameOptions {
    sameOriginShare?: boolean;
    sameSiteShare?: boolean;
    shareParentWorker?: boolean;
    isolation?: WorkerIsolationMode;
    dedicated?: boolean;
    siteKey?: string;
}
export interface ThreadedFrameHandle extends WorkerTabHandle {
    readonly parentTabId: string;
    readonly origin: string;
    readonly sameOrigin: boolean;
    readonly sharedWorker: boolean;
    readonly channel: WorkerChannelLink | null;
}
export interface WorkerPoolOptions {
    maxActiveWorkers?: number;
    /** Maximum number of idle (all-background) workers retained in the pool (default: 1). */
    maxIdleWorkers?: number;
    /** Idle TTL in ms after which an all-background worker is evicted (default: 15000). */
    idleEvictMs?: number;
    freezeAfterMs?: number;
    strictSiteIsolation?: boolean;
    workerFactory?: (siteKey: string, options?: AcquireTabOptions) => PoolWorkerLike;
    onStateChange?: (tabId: string, prevState: WorkerTabState, nextState: WorkerTabState) => void;
}
export interface WorkerTabHandle {
    readonly tabId: string;
    readonly siteKey: string;
    readonly origin: string;
    readonly isolation: WorkerIsolationMode;
    readonly state: WorkerTabState;
    readonly workerId: number | null;
    postMessage(message: unknown, transfer?: Transferable[]): boolean;
    activate(): void;
    background(): void;
    freeze(): void;
    dispose(): void;
}
export interface WorkerPoolStats {
    activeWorkers: number;
    maxActiveWorkers: number;
    totalTabs: number;
    activeTabs: number;
    backgroundTabs: number;
    frozenTabs: number;
    disposedTabs: number;
    spawnedWorkerCount: number;
    terminatedWorkerCount: number;
}
export declare class WorkerPool {
    static readonly extractSchemefulSite: typeof extractSchemefulSite;
    readonly maxActiveWorkers: number;
    readonly maxIdleWorkers: number;
    readonly idleEvictMs: number;
    readonly freezeAfterMs: number;
    readonly strictSiteIsolation: boolean;
    private readonly workerFactory;
    private readonly onStateChange?;
    private nextSlotId;
    private nextChannelId;
    private readonly slots;
    private readonly siteToSlot;
    private readonly tabs;
    private readonly channels;
    private spawnedWorkerCount;
    private terminatedWorkerCount;
    private disposedTabCount;
    private disposed;
    private readonly unregisterOomReclaimer;
    constructor(options?: WorkerPoolOptions);
    get isDisposed(): boolean;
    get activeWorkerCount(): number;
    get idleWorkerCount(): number;
    get activeChannelCount(): number;
    acquire(tabId: string, siteKey: string, options?: AcquireTabOptions): WorkerTabHandle;
    getTabState(tabId: string): WorkerTabState | null;
    getSlotTabCount(tabId: string): number;
    getWorker(tabId: string): PoolWorkerLike | null;
    /**
     * Re-tags a virgin `about:blank` tab's exclusive worker slot to `nextSiteKey`
     * in place without terminating and respawning the Web Worker thread.
     * Returns `true` if the worker was reused, or `false` if the caller should
     * perform a full cross-site migration (e.g. an existing slot for `nextSiteKey`
     * is already warm or the slot is shared).
     */
    retagVirginTab(tabId: string, nextSiteKey: string, nextOrigin?: string): boolean;
    /**
     * Terminates and evicts a crashed/unresponsive worker slot associated with
     * `tabId` so future tabs/navigations never reuse a dead worker thread.
     */
    evictDeadSlot(tabId: string): boolean;
    postWireFrame(tabId: string, opcode: WireOpcode, payload?: unknown, ports?: MessagePortLike[], opts?: WireEncodeOptions): boolean;
    connectTabs(tabIdA: string, tabIdB: string): WorkerChannelLink;
    disconnectChannel(channelId: string): void;
    spawnChildFrame(parentTabId: string, childTabId: string, childOrigin: string, options?: SpawnChildFrameOptions): ThreadedFrameHandle;
    getChildFrames(parentTabId: string): ThreadedFrameHandle[];
    broadcastToOrigin(origin: string, channelName: string, data: unknown, excludeTabId?: string): number;
    activate(tabId: string): void;
    background(tabId: string): void;
    /**
     * Immediately freezes and terminates idle (all-background) worker slots
     * beyond `maxToKeep` (default: 0, releasing all idle WASM virtual address
     * space). Returns the number of workers evicted.
     */
    evictIdleWorkers(maxToKeep?: number): number;
    freeze(tabId: string): void;
    release(tabId: string): void;
    postMessage(tabId: string, message: unknown, transfer?: Transferable[]): boolean;
    getStats(): WorkerPoolStats;
    dispose(): void;
    private assignSlot;
    private evictBackgroundSlot;
    private detachFromSlot;
    private isSlotIdle;
    private clearSlotIdleTimer;
    private scheduleSlotIdleEviction;
    private clearFreezeTimer;
    private createHandle;
    private createChannelLink;
    private createThreadedFrameHandle;
}
