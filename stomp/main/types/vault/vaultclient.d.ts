import { CipherType, type KdfConfig, type PasswordHealthReport, type StorageLike, type VaultCipher, type VaultCipherInput, type VaultFolder, type VaultSettings, type VaultStatus } from './types.js';
export declare class VaultTwoFactorRequiredError extends Error {
    readonly providers: string[];
    constructor(providers: string[], message?: string);
}
export interface VaultClientOptions {
    serverUrl?: string;
    namespace?: string;
    profile?: string;
    fetchImpl?: typeof fetch;
    storage?: StorageLike;
    deviceId?: string;
    deviceName?: string;
    clientId?: string;
}
export declare class VaultClient {
    #private;
    constructor(options?: VaultClientOptions);
    getStatus(): VaultStatus;
    isUnlocked(): boolean;
    onChange(listener: (status: VaultStatus) => void): () => void;
    touchActivity(): void;
    setAutoLockMinutes(minutes: number): void;
    getSettings(): VaultSettings;
    updateSettings(patch: Partial<VaultSettings>): void;
    addNeverSaveHost(urlOrHost: string): void;
    removeNeverSaveHost(urlOrHost: string): void;
    isNeverSaveUrl(url: string): boolean;
    prelogin(email: string): Promise<KdfConfig>;
    register(params: {
        email: string;
        masterPassword: string;
        name?: string;
        masterPasswordHint?: string;
        kdfIterations?: number;
        serverUrl?: string;
    }): Promise<VaultStatus>;
    login(params: {
        email: string;
        masterPassword: string;
        twoFactorToken?: string;
        twoFactorProvider?: number;
        serverUrl?: string;
    }): Promise<VaultStatus>;
    setupLocalVault(masterPassword: string, email?: string, kdfIterations?: number): Promise<VaultStatus>;
    unlock(masterPassword: string): Promise<VaultStatus>;
    lock(): void;
    logout(): Promise<void>;
    refreshToken(): Promise<boolean>;
    sync(): Promise<{
        ciphers: VaultCipher[];
        folders: VaultFolder[];
    }>;
    getCiphers(): VaultCipher[];
    getFolders(): VaultFolder[];
    searchCiphers(query: string, type?: CipherType): VaultCipher[];
    createCipher(input: VaultCipherInput): Promise<VaultCipher>;
    updateCipher(id: string, patch: Partial<Omit<VaultCipher, 'id'>>): Promise<VaultCipher>;
    deleteCipher(id: string, soft?: boolean): Promise<void>;
    restoreCipher(id: string): Promise<VaultCipher>;
    createFolder(name: string): Promise<VaultFolder>;
    updateFolder(id: string, name: string): Promise<VaultFolder>;
    deleteFolder(id: string): Promise<void>;
    getPasswordHealth(): PasswordHealthReport;
    exportEncryptedJson(): string;
    importEncryptedJson(json: string): Promise<number>;
    destroy(): void;
}
