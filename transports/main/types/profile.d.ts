/** what separates a store's name from its profile's: a character no origin, site or STomp name has */
export declare const PROFILE_MARK = "|";
/** a profile's id: a short lower-case name */
export declare const PROFILE_PATTERN: RegExp;
/** `id` checked: '' for the default profile, else a valid id; a TypeError otherwise */
export declare function checkProfile(id: unknown): string;
/** the name of one of STomp's stores (a database, a cache, a key, a channel, a lock) in `profile` */
export declare function profileStoreName(base: string, profile: string): string;
/**
 * The key a proxied context's native stores are suffixed with (`name@<key>`,
 * the IndexedDB, Partition and Storage modules): its storage key
 * (Client.storageKey: origin and partition) in `profile`
 */
export declare const nativeStoreKey: typeof profileStoreName;
/**
 * The profile a store's name is of: '' for the default profile. A name the
 * default profile has never ends with the mark and an id: a site's own part
 * comes before `@<origin>`, and an origin has no `|`.
 */
export declare function profileOfName(name: string): string;
/**
 * The profile of this realm's stores. A worker's is in its script's URL
 * (`serviceWorker.js?profile=<id>`, `transportWorker.js?profile=<id>`,
 * which the controller and StompController.register add); a controller's
 * page is told it (useProfile). A proxied context never asks: its stores
 * are named by nativeStoreKey with its config's profile.
 */
export declare function realmProfile(): string;
/** the profile a service worker script's query names ('' for none) */
export declare function profileOfScript(search: string): string;
/**
 * Set this realm's profile. Once a store's name was made with one, another
 * is refused: one realm opens one profile's stores, never two.
 */
export declare function useProfile(id: string | undefined): string;
/**
 * Release this realm's active profile after its controller has been closed so
 * a replacement controller (e.g. live Tor toggle) can open another profile's
 * stores in the same page.
 */
export declare function releaseProfile(): void;
/** the name of one of STomp's stores in this realm's profile */
export declare function storeName(base: string): string;
/**
 * The service worker script URL of `profile`. The query's other parts stay
 * as they are written: URLSearchParams writes a bare hash
 * (`transportWorker.js?<hash>`, src/version.ts) back as `?<hash>=`, which
 * names no hash to a host that keeps the file for good under it (the demo's
 * askedByHash), so every reload revalidated the transport worker.
 */
export declare function profileScriptURL(script: URL, profile: string): URL;
/**
 * `db` (one of STomp's own databases, opened with the browser's API) closes
 * when it is deleted (a profile forgotten), so the deletion does not wait
 * for this realm to go; src/storeDB.ts does the same for idb's
 */
export declare function closeOnDelete(db: IDBDatabase, closed?: () => void): void;
