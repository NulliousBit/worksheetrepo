import { VirtualCookieJar } from './environment.js';
import { StompRealm, type StompRealmOptions } from './StompRealm.js';
export interface VirtualEventInit {
    bubbles?: boolean;
    cancelable?: boolean;
    isTrusted?: boolean;
}
export declare class VirtualEvent {
    readonly type: string;
    readonly bubbles: boolean;
    readonly cancelable: boolean;
    readonly isTrusted: boolean;
    target: unknown;
    currentTarget: unknown;
    defaultPrevented: boolean;
    readonly timeStamp: number;
    constructor(type: string, init?: VirtualEventInit);
    preventDefault(): void;
    stopPropagation(): void;
    stopImmediatePropagation(): void;
}
export type VirtualEventListener = ((event: any) => void) | {
    handleEvent(event: any): void;
};
export declare class VirtualEventTarget {
    #private;
    addEventListener(type: string, listener: VirtualEventListener | null, options?: boolean | {
        once?: boolean;
        capture?: boolean;
    }): void;
    removeEventListener(type: string, listener: VirtualEventListener | null): void;
    dispatchEvent(event: VirtualEvent): boolean;
}
export declare class VirtualDOMStringList implements Iterable<string> {
    #private;
    constructor(items: Iterable<string>);
    get length(): number;
    item(index: number): string | null;
    contains(value: string): boolean;
    [Symbol.iterator](): Iterator<string>;
}
export declare function compareIDBKeys(first: unknown, second: unknown): -1 | 0 | 1;
export declare class VirtualIDBKeyRange {
    readonly lower: unknown;
    readonly upper: unknown;
    readonly lowerOpen: boolean;
    readonly upperOpen: boolean;
    constructor(lower: unknown, upper: unknown, lowerOpen: boolean, upperOpen: boolean);
    static only(value: unknown): VirtualIDBKeyRange;
    static lowerBound(lower: unknown, open?: boolean): VirtualIDBKeyRange;
    static upperBound(upper: unknown, open?: boolean): VirtualIDBKeyRange;
    static bound(lower: unknown, upper: unknown, lowerOpen?: boolean, upperOpen?: boolean): VirtualIDBKeyRange;
    includes(key: unknown): boolean;
}
export declare class VirtualIDBVersionChangeEvent extends VirtualEvent {
    readonly oldVersion: number;
    readonly newVersion: number | null;
    constructor(type: string, init?: {
        oldVersion?: number;
        newVersion?: number | null;
    });
}
export type VirtualIDBCursorDirection = 'next' | 'nextunique' | 'prev' | 'prevunique';
export type VirtualIDBTransactionMode = 'readonly' | 'readwrite' | 'versionchange';
export type VirtualIDBTransactionDurability = 'default' | 'strict' | 'relaxed';
interface StoredRecord {
    key: unknown;
    value: unknown;
}
interface StoredIndexDef {
    name: string;
    keyPath: string | string[];
    unique: boolean;
    multiEntry: boolean;
}
interface StoredObjectStoreData {
    name: string;
    keyPath: string | string[] | null;
    autoIncrement: boolean;
    keyGenerator: number;
    records: StoredRecord[];
    indexes: Map<string, StoredIndexDef>;
}
interface StoredDatabaseData {
    name: string;
    version: number;
    stores: Map<string, StoredObjectStoreData>;
    connections: Set<VirtualIDBDatabase>;
}
export declare class VirtualIDBRequest<T = unknown> extends VirtualEventTarget {
    #private;
    source: VirtualIDBObjectStore | VirtualIDBIndex | VirtualIDBCursor | null;
    transaction: VirtualIDBTransaction | null;
    onsuccess: ((ev: VirtualEvent) => void) | null;
    onerror: ((ev: VirtualEvent) => void) | null;
    constructor(source?: VirtualIDBObjectStore | VirtualIDBIndex | VirtualIDBCursor | null, transaction?: VirtualIDBTransaction | null);
    get readyState(): 'pending' | 'done';
    get result(): T;
    get error(): Error | null;
}
export declare class VirtualIDBOpenDBRequest extends VirtualIDBRequest<VirtualIDBDatabase | undefined> {
    onupgradeneeded: ((ev: VirtualIDBVersionChangeEvent) => void) | null;
    onblocked: ((ev: VirtualIDBVersionChangeEvent) => void) | null;
}
interface CursorEntry {
    key: unknown;
    primaryKey: unknown;
    value: unknown;
}
export declare class VirtualIDBCursor {
    #private;
    readonly source: VirtualIDBObjectStore | VirtualIDBIndex;
    readonly direction: VirtualIDBCursorDirection;
    readonly request: VirtualIDBRequest<any>;
    constructor(source: VirtualIDBObjectStore | VirtualIDBIndex, store: VirtualIDBObjectStore, direction: VirtualIDBCursorDirection, request: VirtualIDBRequest<any>, entries: CursorEntry[], index: number, keyOnly: boolean);
    get key(): unknown;
    get primaryKey(): unknown;
    advance(count: number): void;
    continue(key?: unknown): void;
    continuePrimaryKey(key: unknown, primaryKey: unknown): void;
    update(value: unknown): VirtualIDBRequest;
    delete(): VirtualIDBRequest<undefined>;
}
export declare class VirtualIDBCursorWithValue extends VirtualIDBCursor {
    get value(): unknown;
}
export declare class VirtualIDBIndex {
    #private;
    readonly name: string;
    readonly objectStore: VirtualIDBObjectStore;
    readonly keyPath: string | string[];
    readonly multiEntry: boolean;
    readonly unique: boolean;
    constructor(objectStore: VirtualIDBObjectStore, def: StoredIndexDef);
    get(query: unknown): VirtualIDBRequest;
    getKey(query: unknown): VirtualIDBRequest;
    getAll(query?: unknown, count?: number): VirtualIDBRequest<unknown[]>;
    getAllKeys(query?: unknown, count?: number): VirtualIDBRequest<unknown[]>;
    getAllRecords(options?: {
        query?: unknown;
        count?: number;
        direction?: VirtualIDBCursorDirection;
    }): VirtualIDBRequest<Array<{
        key: unknown;
        primaryKey: unknown;
        value: unknown;
    }>>;
    count(query?: unknown): VirtualIDBRequest<number>;
    openCursor(query?: unknown, direction?: VirtualIDBCursorDirection): VirtualIDBRequest<VirtualIDBCursorWithValue | null>;
    openKeyCursor(query?: unknown, direction?: VirtualIDBCursorDirection): VirtualIDBRequest<VirtualIDBCursor | null>;
}
export declare class VirtualIDBObjectStore {
    #private;
    readonly transaction: VirtualIDBTransaction;
    constructor(transaction: VirtualIDBTransaction, data: StoredObjectStoreData);
    get name(): string;
    get keyPath(): string | string[] | null;
    get autoIncrement(): boolean;
    get indexNames(): VirtualDOMStringList;
    add(value: unknown, key?: unknown): VirtualIDBRequest;
    put(value: unknown, key?: unknown): VirtualIDBRequest;
    get(query: unknown): VirtualIDBRequest;
    getKey(query: unknown): VirtualIDBRequest;
    getAll(query?: unknown, count?: number): VirtualIDBRequest<unknown[]>;
    getAllKeys(query?: unknown, count?: number): VirtualIDBRequest<unknown[]>;
    getAllRecords(options?: {
        query?: unknown;
        count?: number;
        direction?: VirtualIDBCursorDirection;
    }): VirtualIDBRequest<Array<{
        key: unknown;
        primaryKey: unknown;
        value: unknown;
    }>>;
    delete(query: unknown): VirtualIDBRequest<undefined>;
    clear(): VirtualIDBRequest<undefined>;
    count(query?: unknown): VirtualIDBRequest<number>;
    createIndex(name: string, keyPath: string | string[], options?: {
        unique?: boolean;
        multiEntry?: boolean;
    }): VirtualIDBIndex;
    deleteIndex(name: string): void;
    index(name: string): VirtualIDBIndex;
    openCursor(query?: unknown, direction?: VirtualIDBCursorDirection): VirtualIDBRequest<VirtualIDBCursorWithValue | null>;
    openKeyCursor(query?: unknown, direction?: VirtualIDBCursorDirection): VirtualIDBRequest<VirtualIDBCursor | null>;
}
export declare class VirtualIDBTransaction extends VirtualEventTarget {
    #private;
    readonly db: VirtualIDBDatabase;
    readonly mode: VirtualIDBTransactionMode;
    readonly durability: VirtualIDBTransactionDurability;
    oncomplete: ((ev: VirtualEvent) => void) | null;
    onerror: ((ev: VirtualEvent) => void) | null;
    onabort: ((ev: VirtualEvent) => void) | null;
    constructor(db: VirtualIDBDatabase, dbData: StoredDatabaseData, storeNames: Iterable<string>, mode: VirtualIDBTransactionMode, durability?: VirtualIDBTransactionDurability);
    get objectStoreNames(): VirtualDOMStringList;
    get error(): Error | null;
    objectStore(name: string): VirtualIDBObjectStore;
    commit(): void;
    abort(): void;
}
export declare class VirtualIDBDatabase extends VirtualEventTarget {
    #private;
    onabort: ((ev: VirtualEvent) => void) | null;
    onclose: ((ev: VirtualEvent) => void) | null;
    onerror: ((ev: VirtualEvent) => void) | null;
    onversionchange: ((ev: VirtualIDBVersionChangeEvent) => void) | null;
    constructor(dbData: StoredDatabaseData);
    get name(): string;
    get version(): number;
    get objectStoreNames(): VirtualDOMStringList;
    createObjectStore(name: string, options?: {
        keyPath?: string | string[] | null;
        autoIncrement?: boolean;
    }): VirtualIDBObjectStore;
    deleteObjectStore(name: string): void;
    transaction(storeNames: string | Iterable<string>, mode?: 'readonly' | 'readwrite', options?: {
        durability?: VirtualIDBTransactionDurability;
    }): VirtualIDBTransaction;
    close(): void;
}
/** Shared origin-keyed storage registry for VirtualIDBFactory instances. */
export declare class IDBOriginRegistry {
    #private;
    getOriginMap(origin: string): Map<string, StoredDatabaseData>;
    clearOrigin(origin: string): void;
}
export declare class VirtualIDBFactory {
    #private;
    readonly origin: string;
    constructor(origin?: string, registry?: IDBOriginRegistry);
    open(name: string, version?: number): VirtualIDBOpenDBRequest;
    deleteDatabase(name: string): VirtualIDBOpenDBRequest;
    databases(): Promise<Array<{
        name: string;
        version: number;
    }>>;
    cmp(first: unknown, second: unknown): -1 | 0 | 1;
}
export interface VirtualCacheQueryOptions {
    ignoreSearch?: boolean;
    ignoreMethod?: boolean;
    ignoreVary?: boolean;
    cacheName?: string;
}
export type VirtualCacheFetch = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
interface StoredCacheEntry {
    request: Request;
    response: Response;
}
export declare class VirtualCache {
    #private;
    constructor(origin: string, entries: StoredCacheEntry[], fetchFn?: VirtualCacheFetch);
    match(request: RequestInfo | URL, options?: VirtualCacheQueryOptions): Promise<Response | undefined>;
    matchAll(request?: RequestInfo | URL, options?: VirtualCacheQueryOptions): Promise<Response[]>;
    add(request: RequestInfo | URL): Promise<void>;
    addAll(requests: Iterable<RequestInfo | URL>): Promise<void>;
    put(request: RequestInfo | URL, response: Response): Promise<void>;
    delete(request: RequestInfo | URL, options?: VirtualCacheQueryOptions): Promise<boolean>;
    keys(request?: RequestInfo | URL, options?: VirtualCacheQueryOptions): Promise<Request[]>;
}
/** Shared origin-keyed storage registry for VirtualCacheStorage instances. */
export declare class CacheOriginRegistry {
    #private;
    getOriginMap(origin: string): Map<string, StoredCacheEntry[]>;
    clearOrigin(origin: string): void;
}
export declare class VirtualCacheStorage {
    #private;
    readonly origin: string;
    constructor(origin?: string, options?: {
        registry?: CacheOriginRegistry;
        fetch?: VirtualCacheFetch;
    });
    match(request: RequestInfo | URL, options?: VirtualCacheQueryOptions): Promise<Response | undefined>;
    has(cacheName: string): Promise<boolean>;
    open(cacheName: string): Promise<VirtualCache>;
    delete(cacheName: string): Promise<boolean>;
    keys(): Promise<string[]>;
}
export interface VirtualCookieListItem {
    name: string;
    value: string;
    domain: string | null;
    path: string;
    expires: number | null;
    secure: boolean;
    sameSite: 'strict' | 'lax' | 'none';
}
export interface VirtualCookieInit {
    name: string;
    value: string;
    domain?: string | null;
    path?: string;
    expires?: number | Date | null;
    sameSite?: 'strict' | 'lax' | 'none';
}
export declare class VirtualCookieChangeEvent extends VirtualEvent {
    readonly changed: ReadonlyArray<VirtualCookieListItem>;
    readonly deleted: ReadonlyArray<VirtualCookieListItem>;
    constructor(type: string, init?: {
        changed?: VirtualCookieListItem[];
        deleted?: VirtualCookieListItem[];
    });
}
export declare class VirtualCookieStore extends VirtualEventTarget {
    #private;
    onchange: ((ev: VirtualCookieChangeEvent) => void) | null;
    constructor(url?: string, jar?: VirtualCookieJar);
    get(nameOrOptions?: string | {
        name?: string;
        url?: string;
    }): Promise<VirtualCookieListItem | null>;
    getAll(nameOrOptions?: string | {
        name?: string;
        url?: string;
    }): Promise<VirtualCookieListItem[]>;
    set(nameOrOptions: string | VirtualCookieInit, value?: string): Promise<void>;
    delete(nameOrOptions: string | {
        name: string;
        domain?: string | null;
        path?: string;
    }): Promise<void>;
}
export type VirtualPermissionState = 'granted' | 'denied' | 'prompt';
export interface VirtualPermissionDescriptor {
    name: string;
    [key: string]: unknown;
}
export declare class VirtualPermissionStatus extends VirtualEventTarget {
    #private;
    readonly name: string;
    onchange: ((ev: VirtualEvent) => void) | null;
    constructor(name: string, state: VirtualPermissionState);
    get state(): VirtualPermissionState;
}
export declare class VirtualPermissions {
    #private;
    readonly origin: string;
    constructor(origin?: string, options?: {
        initialStates?: Record<string, VirtualPermissionState>;
        defaultState?: VirtualPermissionState;
    });
    query(descriptor: VirtualPermissionDescriptor): Promise<VirtualPermissionStatus>;
    request(descriptor: VirtualPermissionDescriptor): Promise<VirtualPermissionStatus>;
    requestAll(descriptors: Iterable<VirtualPermissionDescriptor>): Promise<VirtualPermissionStatus[]>;
    /** Updates a permission state for this origin and notifies live PermissionStatus instances. */
    setPermission(name: string, state: VirtualPermissionState): void;
}
export type VirtualLockMode = 'exclusive' | 'shared';
export interface VirtualLockOptions {
    mode?: VirtualLockMode;
    ifAvailable?: boolean;
    steal?: boolean;
    signal?: AbortSignal;
}
export interface VirtualLockInfo {
    name: string;
    mode: VirtualLockMode;
    clientId: string;
}
export interface VirtualLockManagerSnapshot {
    held: VirtualLockInfo[];
    pending: VirtualLockInfo[];
}
export declare class VirtualLock {
    readonly name: string;
    readonly mode: VirtualLockMode;
    constructor(name: string, mode: VirtualLockMode);
}
interface HeldLockEntry {
    id: number;
    name: string;
    mode: VirtualLockMode;
    clientId: string;
}
interface PendingLockEntry {
    id: number;
    name: string;
    mode: VirtualLockMode;
    clientId: string;
    grant: () => void;
    abort: (reason: unknown) => void;
    signal?: AbortSignal;
    onAbort?: () => void;
}
interface OriginLockState {
    nextId: number;
    held: HeldLockEntry[];
    pending: PendingLockEntry[];
}
/** Shared origin-keyed registry for VirtualLockManager instances. */
export declare class LockOriginRegistry {
    #private;
    getOriginState(origin: string): OriginLockState;
}
export declare class VirtualLockManager {
    #private;
    readonly origin: string;
    readonly clientId: string;
    constructor(origin?: string, options?: {
        registry?: LockOriginRegistry;
        clientId?: string;
    });
    request<T>(name: string, callback: (lock: VirtualLock | null) => Promise<T> | T): Promise<T>;
    request<T>(name: string, options: VirtualLockOptions, callback: (lock: VirtualLock | null) => Promise<T> | T): Promise<T>;
    query(): Promise<VirtualLockManagerSnapshot>;
}
export type VirtualNavigationType = 'push' | 'replace' | 'reload' | 'traverse';
export interface VirtualNavigationResult {
    committed: Promise<VirtualNavigationHistoryEntry>;
    finished: Promise<VirtualNavigationHistoryEntry>;
}
export interface VirtualNavigationTransition {
    readonly navigationType: VirtualNavigationType;
    readonly from: VirtualNavigationHistoryEntry;
    readonly finished: Promise<void>;
}
export interface VirtualNavigationActivation {
    readonly from: VirtualNavigationHistoryEntry | null;
    readonly entry: VirtualNavigationHistoryEntry;
    readonly navigationType: VirtualNavigationType;
}
export declare class VirtualNavigationHistoryEntry extends VirtualEventTarget {
    #private;
    readonly id: string;
    readonly key: string;
    readonly url: string | null;
    readonly sameDocument: boolean;
    ondispose: ((ev: VirtualEvent) => void) | null;
    constructor(init: {
        id: string;
        key: string;
        url: string | null;
        index: number;
        sameDocument: boolean;
        state: unknown;
    });
    get index(): number;
    getState(): unknown;
}
export declare class VirtualNavigationCurrentEntryChangeEvent extends VirtualEvent {
    readonly navigationType: VirtualNavigationType | null;
    readonly from: VirtualNavigationHistoryEntry;
    constructor(type: string, init: {
        navigationType: VirtualNavigationType | null;
        from: VirtualNavigationHistoryEntry;
    });
}
export declare class VirtualNavigateEvent extends VirtualEvent {
    #private;
    readonly navigationType: VirtualNavigationType;
    readonly destination: {
        url: string;
        key: string | null;
        id: string | null;
        index: number;
        sameDocument: boolean;
        getState(): unknown;
    };
    readonly info: unknown;
    readonly canIntercept: boolean;
    readonly userInitiated: boolean;
    readonly hashChange: boolean;
    constructor(init: {
        navigationType: VirtualNavigationType;
        destination: {
            url: string;
            key: string | null;
            id: string | null;
            index: number;
            sameDocument: boolean;
            getState(): unknown;
        };
        info?: unknown;
        canIntercept?: boolean;
        hashChange?: boolean;
    });
    intercept(options?: {
        handler?: () => Promise<void> | void;
    }): void;
}
export declare class VirtualNavigation extends VirtualEventTarget {
    #private;
    readonly origin: string;
    onnavigate: ((ev: VirtualNavigateEvent) => void) | null;
    onnavigatesuccess: ((ev: VirtualEvent) => void) | null;
    onnavigateerror: ((ev: VirtualEvent) => void) | null;
    oncurrententrychange: ((ev: VirtualNavigationCurrentEntryChangeEvent) => void) | null;
    constructor(initialUrl?: string);
    entries(): VirtualNavigationHistoryEntry[];
    get currentEntry(): VirtualNavigationHistoryEntry | null;
    get canGoBack(): boolean;
    get canGoForward(): boolean;
    get transition(): VirtualNavigationTransition | null;
    get activation(): VirtualNavigationActivation | null;
    updateCurrentEntry(options: {
        state: unknown;
    }): void;
    navigate(url: string, options?: {
        state?: unknown;
        history?: 'auto' | 'push' | 'replace';
        info?: unknown;
    }): VirtualNavigationResult;
    reload(options?: {
        state?: unknown;
        info?: unknown;
    }): VirtualNavigationResult;
    traverseTo(key: string, options?: {
        info?: unknown;
    }): VirtualNavigationResult;
    back(options?: {
        info?: unknown;
    }): VirtualNavigationResult;
    forward(options?: {
        info?: unknown;
    }): VirtualNavigationResult;
}
export declare class VirtualMessageEvent extends VirtualEvent {
    readonly data: unknown;
    readonly origin: string;
    readonly source: unknown;
    readonly lastEventId: string;
    readonly ports: ReadonlyArray<VirtualMessagePort>;
    constructor(type: string, init?: {
        data?: unknown;
        origin?: string;
        source?: unknown;
        lastEventId?: string;
        ports?: VirtualMessagePort[];
    });
}
export declare class VirtualErrorEvent extends VirtualEvent {
    readonly message: string;
    readonly filename: string;
    readonly error: unknown;
    constructor(type: string, init?: {
        message?: string;
        filename?: string;
        error?: unknown;
    });
}
export declare class VirtualMessagePort extends VirtualEventTarget {
    #private;
    onmessageerror: ((ev: VirtualMessageEvent) => void) | null;
    get onmessage(): ((ev: VirtualMessageEvent) => void) | null;
    set onmessage(handler: ((ev: VirtualMessageEvent) => void) | null);
    postMessage(data: unknown): void;
    start(): void;
    close(): void;
}
export declare function createVirtualMessageChannel(): {
    port1: VirtualMessagePort;
    port2: VirtualMessagePort;
};
export interface VirtualWorkerExecutorContext {
    readonly scriptURL: string;
    readonly origin: string;
    readonly name: string;
    postMessage(data: unknown): void;
    onMessage(handler: (data: unknown) => void): void;
    close(): void;
}
export interface VirtualWorkerExecutorHandle {
    terminate(): void;
}
export type VirtualWorkerExecutor = (context: VirtualWorkerExecutorContext) => VirtualWorkerExecutorHandle | void | Promise<VirtualWorkerExecutorHandle | void>;
export interface VirtualWorkerOptions {
    name?: string;
    type?: 'classic' | 'module';
    /** Virtual origin of the creator document/worker. */
    origin?: string;
    /** Inline worker source code (bypasses scriptLoader/fetch when provided). */
    scriptSource?: string;
    /** Custom loader returning worker source text for a resolved script URL. */
    scriptLoader?: (url: string) => string | Promise<string>;
    /** Synchronous resolver for blob: URLs so immediate URL.revokeObjectURL() after new Worker(blobUrl) still loads. */
    resolveBlobUrl?: (url: string) => Blob | undefined;
    /** Snapshot of creator window.navigator fields to expose as self.navigator inside the worker. */
    navigatorSnapshot?: Record<string, unknown>;
    /** Proxied fetch function to wire into the worker StompRealm's network adapter. */
    fetchFn?: typeof fetch;
    /** Custom isolated execution hook instead of the default StompRealm backend. */
    executor?: VirtualWorkerExecutor;
    /** Extra options forwarded to the backing StompRealm. */
    realmOptions?: Omit<StompRealmOptions, 'origin' | 'url'>;
}
export declare class VirtualWorker extends VirtualEventTarget {
    #private;
    readonly scriptURL: string;
    readonly origin: string;
    readonly name: string;
    onmessage: ((ev: VirtualMessageEvent) => void) | null;
    onerror: ((ev: VirtualErrorEvent) => void) | null;
    onmessageerror: ((ev: VirtualMessageEvent) => void) | null;
    constructor(scriptURL: string | URL, options?: VirtualWorkerOptions);
    get terminated(): boolean;
    postMessage(data: unknown): void;
    terminate(): void;
}
export interface VirtualSharedWorkerExecutorContext {
    readonly scriptURL: string;
    readonly origin: string;
    readonly name: string;
    onConnect(handler: (port: VirtualMessagePort) => void): void;
}
export type VirtualSharedWorkerExecutor = (context: VirtualSharedWorkerExecutorContext) => VirtualWorkerExecutorHandle | void | Promise<VirtualWorkerExecutorHandle | void>;
interface SharedWorkerInstance {
    readonly key: string;
    readonly realm: StompRealm | null;
    readonly handle: VirtualWorkerExecutorHandle | null;
    connectHandlers: Array<(port: VirtualMessagePort) => void>;
    pendingPorts: VirtualMessagePort[];
    ready: boolean;
    terminated: boolean;
    terminate(): void;
}
/** Origin-partitioned registry for VirtualSharedWorker instances. */
export declare class SharedWorkerRegistry {
    #private;
    getKey(origin: string, scriptURL: string, name: string): string;
    get(key: string): SharedWorkerInstance | undefined;
    set(key: string, instance: SharedWorkerInstance): void;
    terminateAll(): void;
}
export interface VirtualSharedWorkerOptions {
    name?: string;
    type?: 'classic' | 'module';
    origin?: string;
    registry?: SharedWorkerRegistry;
    scriptSource?: string;
    scriptLoader?: (url: string) => string | Promise<string>;
    executor?: VirtualSharedWorkerExecutor;
    realmOptions?: Omit<StompRealmOptions, 'origin' | 'url'>;
}
export declare class VirtualSharedWorker extends VirtualEventTarget {
    #private;
    readonly port: VirtualMessagePort;
    readonly scriptURL: string;
    readonly origin: string;
    readonly name: string;
    onerror: ((ev: VirtualErrorEvent) => void) | null;
    constructor(scriptURL: string | URL, options?: VirtualSharedWorkerOptions);
}
export interface OriginWebPlatformOptions {
    url: string;
    idbRegistry?: IDBOriginRegistry;
    cacheRegistry?: CacheOriginRegistry;
    lockRegistry?: LockOriginRegistry;
    sharedWorkerRegistry?: SharedWorkerRegistry;
    cookieJar?: VirtualCookieJar;
    fetch?: VirtualCacheFetch;
    initialPermissions?: Record<string, VirtualPermissionState>;
}
export declare function createOriginWebPlatformAPIs(options: OriginWebPlatformOptions): {
    origin: string;
    indexedDB: VirtualIDBFactory;
    caches: VirtualCacheStorage;
    cookieStore: VirtualCookieStore;
    permissions: VirtualPermissions;
    locks: VirtualLockManager;
    navigation: VirtualNavigation;
    createWorker: (scriptURL: string | URL, workerOpts?: Omit<VirtualWorkerOptions, "origin">) => VirtualWorker;
    createSharedWorker: (scriptURL: string | URL, workerOpts?: Omit<VirtualSharedWorkerOptions, "origin" | "registry">) => VirtualSharedWorker;
};
export {};
