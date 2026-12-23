export declare const SNAPSHOT_MASK_PREFIX = "masked0\0";
export declare const SNAPSHOT_MASK_XOR = 165;
/**
 * Apply the `masked0\0` header and XOR `0xa5` mask synchronously to raw
 * serialized adblock engine bytes (prior to gzip compression).
 */
export declare function maskAdblockSnapshotSync(plainEngineBytes: Uint8Array): Uint8Array<ArrayBuffer>;
/**
 * Mask and gzip serialized adblock engine bytes into the exact format
 * consumed by `Blocker` (`adblock-snapshot.dat.gz`). If `input` is already
 * gzipped (magic bytes `1f 8b`), it is automatically gunzipped first so
 * bundlers can pass `adblock-snapshot.dat.gz` directly.
 */
export declare function maskAdblockSnapshot(input: Uint8Array): Promise<Uint8Array<ArrayBuffer>>;
/**
 * Reverse `maskAdblockSnapshot` (gunzip and strip `masked0\0` + XOR `0xa5`
 * when present), matching `Blocker`'s `gunzipped()` loader.
 */
export declare function unmaskAdblockSnapshot(bytes: Uint8Array<ArrayBuffer>): Promise<Uint8Array<ArrayBuffer>>;
