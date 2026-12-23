export interface CrxParts {
    zip: Uint8Array;
    /** the id the CRX3 header declares (32 letters a-p) */
    crxId: string | null;
    /** the CRX2 public key */
    publicKey: Uint8Array | null;
}
/** an extension id: 32 letters a-p */
export declare const EXTENSION_ID: RegExp;
/** Chrome's id alphabet over the first 16 bytes of a hash */
export declare function idFromBytes(bytes: Uint8Array): string;
/** the id of a public key (manifest `key`, a CRX2 key) */
export declare function idFromKey(key: Uint8Array): Promise<string>;
/**
 * The id of an extension that carries no key, from a text of its own (its
 * name and file name): stable across reinstalls of the same package, as
 * Chrome's unpacked ids are stable for one path
 */
export declare function idFromText(text: string): Promise<string>;
/** whether the bytes start as a .crx does */
export declare function isCrx(bytes: Uint8Array): boolean;
/** split a .crx into its zip and what its header says of the id; a plain .zip passes through */
export declare function parseCrx(bytes: Uint8Array): CrxParts;
