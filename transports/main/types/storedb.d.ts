import { type IDBPDatabase, type OpenDBCallbacks } from 'idb';
/** True when `error` indicates browser storage quota exhaustion (IDB, Cache API, Web Storage). */
export declare function isQuotaExceededError(error: unknown): boolean;
type QuotaReclaimer = () => Promise<void> | void;
/**
 * Register a cache evictor to run when an IndexedDB write hits
 * `QuotaExceededError`. Returns an unregister function.
 */
export declare function registerQuotaReclaimer(fn: QuotaReclaimer): () => void;
/**
 * Reclaim disposable origin storage (Cache API caches) under quota pressure.
 * Concurrent callers share one in-flight pass.
 */
export declare function reclaimStorageQuota(): Promise<boolean>;
/**
 * Open a database named for the realm's profile (`storeName(base)`),
 * returning a self-healing `IDBPDatabase` wrapper that reopens automatically
 * when the underlying connection is closing/closed/terminated and falls back
 * cleanly to an in-memory `IDBPDatabase` when IndexedDB is unavailable.
 */
export declare function openStoreDB<T = unknown>(base: string, version: number, callbacks?: OpenDBCallbacks<T>): Promise<IDBPDatabase<T>>;
export {};
