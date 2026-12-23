/**
 * Server-Side JS Execution + DOM Snapshot & Resumable Client Handoff
 * (`src/vdom/ResumableRuntime.ts`).
 *
 * Runs initial page HTML + JS inside a bounded, in-process `VdomWorkerRuntime`
 * on the server (with exact requester viewport/DPR, AST scope-lifting, and V8
 * CPU/time budget enforcement), suspends the full cyclic JS heap + closures +
 * DOM node refs + event listeners + pending timers right after
 * `DOMContentLoaded`, and packs `ENTRY_DOM_SNAPSHOT` (9) + `ENTRY_STATE_HYDRATE`
 * (10) frames for 1-RTT Page Bundle v1 delivery.
 */
import { type DomSnapshotPayload, type PageBundleEntry, type StateHydratePayload } from '../edgeBundleWire.js';
import { type ResumeHeapResult } from './HeapSuspend.js';
import { computeSsrScriptKey, VdomWorkerRuntime, type VdomResourceLoader } from './vdomWorker.js';
export declare const DEFAULT_SSR_BUDGET_MS = 250;
export declare const DEFAULT_SSR_MAX_HTML_BYTES: number;
export declare const DEFAULT_SUBRESOURCE_MAX_WORKERS = 16;
export interface SsrViewportConfig {
    width: number;
    height: number;
    dpr: number;
    screenWidth?: number;
    screenHeight?: number;
    colorScheme?: 'dark' | 'light';
    reducedMotion?: 'no-preference' | 'reduce';
    forcedColors?: 'none' | 'active';
    prefersContrast?: 'no-preference' | 'more' | 'less' | 'custom';
    prefersReducedTransparency?: 'no-preference' | 'reduce';
    invertedColors?: 'none' | 'inverted';
    colorGamut?: 'srgb' | 'p3' | 'rec2020';
    hover?: 'hover' | 'none';
    anyHover?: 'hover' | 'none';
    pointer?: 'fine' | 'coarse' | 'none';
    anyPointer?: 'fine' | 'coarse' | 'none';
}
export interface SsrHostEnvConfig {
    userAgent?: string;
    language?: string;
    languages?: readonly string[];
    platform?: string;
    hardwareConcurrency?: number;
    deviceMemory?: number;
    maxTouchPoints?: number;
    userAgentData?: unknown;
    timeZone?: string;
}
export declare const DEFAULT_SSR_VIEWPORT: SsrViewportConfig;
export interface ServerSubresourceRecord {
    body: string | Uint8Array;
    contentType?: string;
    status?: number;
    headers?: Array<[string, string]>;
}
export interface ServerRenderOptions {
    url: string;
    html: string;
    subresources?: Map<string, ServerSubresourceRecord> | Record<string, string | ServerSubresourceRecord>;
    initialCookies?: string;
    /** Strict CPU/wall-clock execution budget in ms (default 250ms). */
    ssrBudgetMs?: number;
    /** Maximum serialized snapshot HTML size in bytes (default 4 MiB). */
    maxHtmlBytes?: number;
    /** Requester viewport dimensions + DPR propagated to window/screen/matchMedia/IntersectionObserver. */
    viewport?: Partial<SsrViewportConfig>;
    /** Optional host identity/locale environment forwarded into SSR INIT. */
    hostEnv?: SsrHostEnvConfig;
    /** Enable AST scope-lifting + 2-pass cyclic heap suspension (default true). */
    enableHeapSuspend?: boolean;
    /** Optional fallback loader for subresources not pre-bundled in `subresources`. */
    fetchResource?: VdomResourceLoader;
}
export interface ServerRenderResult {
    snapshot: DomSnapshotPayload;
    state: StateHydratePayload;
    snapshotEntry: PageBundleEntry;
    stateEntry: PageBundleEntry;
    fellBackToRaw: boolean;
    error?: string;
}
export interface FastSubresourceTask {
    url: string;
    entryType: number;
    priority?: number;
}
export interface FastSubresourceFetchResult<T> {
    completed: Array<{
        task: FastSubresourceTask;
        value: T;
        elapsedMs: number;
    }>;
    deferredLazy: Array<{
        task: FastSubresourceTask;
        reason: 'timeout' | 'error';
    }>;
    elapsedMs: number;
}
/**
 * Format requester viewport & DPR into encrypted Page Bundle request headers.
 */
export declare function buildViewportRequestHeaders(viewport: Partial<SsrViewportConfig>): Array<[string, string]>;
/**
 * Parse requester viewport dimensions, screen resolution & DPR from Page Bundle request headers.
 */
export declare function parseViewportRequestHeaders(headers: ReadonlyArray<readonly [string, string]>): SsrViewportConfig;
/**
 * Select the best URL from an HTML `srcset` attribute for a given viewport + DPR.
 */
export declare function selectSrcsetCandidate(srcset: string, viewport: SsrViewportConfig): string | null;
/**
 * Safely JSON-clone arbitrary JS values with circular-reference protection,
 * stripping functions, symbols, and non-serializable DOM/host objects.
 */
export declare function safeJsonClone(value: unknown, maxDepth?: number, seen?: WeakSet<object>): unknown;
/**
 * Execute initial page HTML + JS server-side inside a bounded `VdomWorkerRuntime`,
 * suspend the cyclic JS heap + closures + DOM refs + event listeners + pending
 * timers right after `DOMContentLoaded`, and encode `ENTRY_DOM_SNAPSHOT` (9) +
 * `ENTRY_STATE_HYDRATE` (10) wire entries.
 */
export declare function renderPageServerSide(options: ServerRenderOptions): Promise<ServerRenderResult>;
/**
 * Client-side resumable hydration helper: loads a server-rendered
 * `DomSnapshotPayload` and `StateHydratePayload` directly into a
 * `VdomWorkerRuntime`, resurrecting storage, cookies, globals, cyclic heap
 * objects, lifted closures, DOM event listeners, and pending timers while
 * skipping already-executed boot scripts.
 */
export declare function hydrateResumableState(runtime: VdomWorkerRuntime, snapshot: DomSnapshotPayload, state: StateHydratePayload): ResumeHeapResult | null;
/**
 * High-concurrency parallel subresource fetcher with priority ordering and
 * tight per-asset + total fast-path deadlines so slow or below-the-fold assets
 * NEVER stall the 1-RTT bundle (spilling cleanly to client-side lazy loading).
 */
export declare function fetchSubresourcesFast<T>(tasks: readonly FastSubresourceTask[], fetcher: (task: FastSubresourceTask, signal: AbortSignal) => Promise<T>, options?: {
    maxWorkers?: number;
    perAssetTimeoutMs?: number;
    totalDeadlineMs?: number;
}): Promise<FastSubresourceFetchResult<T>>;
export { computeSsrScriptKey };
