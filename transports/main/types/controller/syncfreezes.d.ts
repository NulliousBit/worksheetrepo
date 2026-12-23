/** whether a waiting page stops its process's workers here; null: it could not tell */
export declare function syncFreezes(): Promise<boolean | null>;
export declare function measureSyncFreezesEarly(): void;
/** the early answer, or a new measurement */
export declare function takeSyncFreezes(): Promise<boolean | null>;
