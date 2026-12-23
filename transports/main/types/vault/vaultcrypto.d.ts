import { type EncryptedCipherPayload, type EncryptedFolderPayload, type PassphraseGeneratorOptions, type PasswordGeneratorOptions, type SymmetricKey, type TotpOptions, type TotpResult, type VaultCipher, type VaultCipherInput, type VaultFolder } from './types.js';
export declare function bytesToBase64(bytes: Uint8Array): string;
export declare function base64ToBytes(b64: string): Uint8Array;
/**
 * Derive the 32-byte Bitwarden Master Key via PBKDF2-SHA256.
 * Salt is the lowercased, trimmed email address in UTF-8.
 */
export declare function deriveMasterKey(password: string, email: string, iterations?: number): Promise<Uint8Array>;
/**
 * Derive the Bitwarden Master Password Hash (sent to the server for auth).
 * PBKDF2-SHA256(password = masterKey, salt = UTF8(masterPassword), iterations = 1) -> base64.
 */
export declare function deriveMasterPasswordHash(masterKey: Uint8Array, password: string, iterations?: number): Promise<string>;
/**
 * Stretch the 32-byte Master Key into a 64-byte SymmetricKey (32B enc + 32B mac).
 */
export declare function stretchMasterKey(masterKey: Uint8Array): Promise<SymmetricKey>;
/**
 * Generate a fresh random 64-byte SymmetricKey (32B AES-256 key + 32B HMAC-SHA256 key).
 */
export declare function generateSymmetricKey(): SymmetricKey;
/**
 * Create a SymmetricKey view from a 64-byte buffer.
 */
export declare function symmetricKeyFromBytes(bytes: Uint8Array): SymmetricKey;
/**
 * Overwrite key bytes in memory with zeros.
 */
export declare function zeroKey(key: SymmetricKey | Uint8Array | null | undefined): void;
/**
 * Encrypt raw bytes into a Bitwarden EncString type 2:
 * `2.<base64(iv)>|<base64(ciphertext)>|<base64(hmac)>`
 * using AES-256-CBC + HMAC-SHA256 over (iv || ciphertext).
 */
export declare function encryptBytes(plain: Uint8Array, key: SymmetricKey): Promise<string>;
/**
 * Decrypt a Bitwarden EncString type 2 (`2.<iv>|<ct>|<mac>`) back to raw bytes.
 * Verifies HMAC-SHA256 in constant time before decrypting.
 */
export declare function decryptBytes(encString: string, key: SymmetricKey): Promise<Uint8Array>;
export declare function encryptString(plain: string, key: SymmetricKey): Promise<string>;
export declare function decryptString(encString: string, key: SymmetricKey): Promise<string>;
export declare function wrapSymmetricKey(symKey: SymmetricKey, stretchedMasterKey: SymmetricKey): Promise<string>;
export declare function unwrapSymmetricKey(protectedKey: string, stretchedMasterKey: SymmetricKey): Promise<SymmetricKey>;
export declare function encryptCipher(cipher: VaultCipherInput, key: SymmetricKey): Promise<EncryptedCipherPayload>;
export declare function decryptCipher(encrypted: EncryptedCipherPayload, key: SymmetricKey): Promise<VaultCipher>;
export declare function encryptFolder(name: string, key: SymmetricKey): Promise<EncryptedFolderPayload>;
export declare function decryptFolder(encrypted: EncryptedFolderPayload & {
    id: string;
}, key: SymmetricKey): Promise<VaultFolder>;
export declare function base32Decode(input: string): Uint8Array;
/**
 * Pure WebCrypto RFC 6238 TOTP generator.
 * Supports SHA-1 / SHA-256 / SHA-512, 6 or 8 digits, configurable period (default 30s),
 * and both raw Base32 secrets and `otpauth://totp/...` URIs.
 */
export declare function generateTotp(secretOrUri: string, nowMs?: number, opts?: TotpOptions): Promise<TotpResult>;
export declare function generatePassword(opts?: PasswordGeneratorOptions): string;
export declare function generatePassphrase(opts?: PassphraseGeneratorOptions): string;
export declare function evaluatePasswordStrength(password: string): {
    score: number;
    label: 'weak' | 'fair' | 'good' | 'strong';
};
export declare const VaultCrypto: {
    deriveMasterKey: typeof deriveMasterKey;
    deriveMasterPasswordHash: typeof deriveMasterPasswordHash;
    stretchMasterKey: typeof stretchMasterKey;
    generateSymmetricKey: typeof generateSymmetricKey;
    symmetricKeyFromBytes: typeof symmetricKeyFromBytes;
    zeroKey: typeof zeroKey;
    encryptBytes: typeof encryptBytes;
    decryptBytes: typeof decryptBytes;
    encryptString: typeof encryptString;
    decryptString: typeof decryptString;
    wrapSymmetricKey: typeof wrapSymmetricKey;
    unwrapSymmetricKey: typeof unwrapSymmetricKey;
    encryptCipher: typeof encryptCipher;
    decryptCipher: typeof decryptCipher;
    encryptFolder: typeof encryptFolder;
    decryptFolder: typeof decryptFolder;
    base32Decode: typeof base32Decode;
    generateTotp: typeof generateTotp;
    generatePassword: typeof generatePassword;
    generatePassphrase: typeof generatePassphrase;
    evaluatePasswordStrength: typeof evaluatePasswordStrength;
    bytesToBase64: typeof bytesToBase64;
    base64ToBytes: typeof base64ToBytes;
};
