/**
 * The SHA-256 of `text`'s UTF-8 bytes in hex: the hash V8 names a script
 * by (CallSite.getScriptHash, src/inject/positionMaps.ts)
 */
export declare function sha256Hex(text: string): string;
/** the base64 digest of `text`'s UTF-8 bytes by `algorithm` (sha256, sha384, sha512) */
export declare function digest(algorithm: 'sha256' | 'sha384' | 'sha512', text: string): string;
/** the base64 digest of `bytes` by `algorithm` (sha256, sha384, sha512) */
export declare function digestBytes(algorithm: 'sha256' | 'sha384' | 'sha512', bytes: Uint8Array): string;
