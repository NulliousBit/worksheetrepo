/** a zip of the files, by their paths (no directories, no ZIP64) */
export declare function writeZip(files: Record<string, Uint8Array>): Promise<Uint8Array>;
/**
 * An unpacked extension's files as a signed CRX3: its bytes, the new key
 * (null when one was given) and the id the key gives
 */
export declare function packExtension(files: Record<string, Uint8Array>, key?: string): Promise<{
    crx: Uint8Array;
    key: string | null;
    id: string;
}>;
