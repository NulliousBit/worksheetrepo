import { type PageBundleEntry } from './edgeBundleWire.js';
export declare const READY_STATE_VERSION = 1;
/** Largest DOM snapshot HTML a client accepts from a ready bundle. */
export declare const READY_MAX_SNAPSHOT_BYTES: number;
/** Largest hydration state payload a client accepts from a ready bundle. */
export declare const READY_MAX_STATE_BYTES: number;
export declare const READY_MAX_PAYLOAD_BYTES = 4096;
export type ReadyFiredBy = 'selector' | 'expr' | 'networkIdle' | 'load';
export interface ReadyStatePayload {
    version: 1;
    /** Name of the table rule that produced the snapshot (a label, not a URL). */
    rule: string;
    /** Every condition of the rule that held when the capture stopped. */
    firedBy: ReadyFiredBy[];
    elapsedMs: number;
    /** Number of elements in the snapshot. */
    nodeCount: number;
    /** The bundle carries a single-use secret (QR nonce, handed-off socket). */
    singleUse: boolean;
    /** Server clock when the snapshot was taken, epoch ms. */
    capturedAt: number;
    /** Lifetime the client may show the snapshot as live before a refetch. */
    ttlMs: number;
    /** Hex SHA-256 of `snapshotBytes || 0x00 || stateBytes`. */
    digest: string;
}
export declare function readyBundleDigest(snapshotBytes: Uint8Array, stateBytes: Uint8Array): Promise<string>;
export declare function encodeReadyStatePayload(p: ReadyStatePayload): Uint8Array;
/** Throws on anything that is not a well formed, bounded marker. */
export declare function decodeReadyStatePayload(bytes: Uint8Array): ReadyStatePayload;
export declare function buildReadyStateEntry(finalUrl: string, payload: ReadyStatePayload): PageBundleEntry;
export type ReadyBundleVerdict = {
    ok: true;
    meta: ReadyStatePayload;
} | {
    ok: false;
    reason: string;
};
/**
 * Client acceptance check: the marker parses, the snapshot and state are
 * within the caps, and their digest is the one the marker names. A bundle
 * that fails is dropped and the client loads the plain HTML entry instead.
 */
export declare function verifyReadyBundle(markerBytes: Uint8Array, snapshotBytes: Uint8Array, stateBytes: Uint8Array, now?: number): Promise<ReadyBundleVerdict>;
