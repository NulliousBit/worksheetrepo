import { type CDPBridge, type CDPDomainModule } from '../CDPBridge.js';
export interface ExtensionSummaryAdapter {
    id: string;
    name: string;
    version?: string;
    manifestVersion?: number;
    enabled: boolean;
    type?: 'extension' | 'theme';
    description?: string;
    permissions?: string[];
    optionalPermissions?: string[];
    hostPermissions?: string[];
    requestedHosts?: string[];
    background?: 'none' | 'page' | 'service_worker';
    hasAction?: boolean;
    optionsUrl?: string | null;
    errorCount?: number;
    warnings?: string[];
    siteAccess?: Record<string, unknown>;
}
export interface ExtensionPermissionsInfo {
    permissions: string[];
    hostPermissions: string[];
    optionalPermissions?: string[];
    requestedHosts?: string[];
    siteAccess?: Record<string, unknown>;
}
export interface ExtensionLogEntry {
    extensionId: string;
    level: 'log' | 'info' | 'warn' | 'error' | 'debug';
    source: 'background' | 'popup' | 'content' | 'manifest' | string;
    message: string;
    timestamp: number;
    contextUrl?: string;
    stackTrace?: Array<{
        url: string;
        lineNumber: number;
        columnNumber: number;
        functionName: string;
    }>;
}
export interface ExtensionPopupInfo {
    extensionId: string;
    opened: boolean;
    popupUrl: string | null;
    width?: number;
    height?: number;
}
export type ExtensionManagerEvent = {
    type: 'extensionUpdated';
    extension: ExtensionSummaryAdapter;
} | {
    type: 'extensionRemoved';
    extensionId: string;
} | {
    type: 'backgroundLog';
    entry: ExtensionLogEntry;
};
export interface ExtensionManagerAdapter {
    list(): ExtensionSummaryAdapter[] | Promise<ExtensionSummaryAdapter[]>;
    get?(extensionId: string): ExtensionSummaryAdapter | null | undefined | Promise<ExtensionSummaryAdapter | null | undefined>;
    setEnabled(extensionId: string, enabled: boolean): void | boolean | Promise<void | boolean>;
    getPermissions?(extensionId: string): ExtensionPermissionsInfo | Promise<ExtensionPermissionsInfo>;
    reload(extensionId: string): {
        reloaded?: boolean;
        version?: string;
    } | void | Promise<{
        reloaded?: boolean;
        version?: string;
    } | void>;
    evaluateInRealm(extensionId: string, expression: string, options?: {
        context?: 'background' | 'popup' | 'options' | string;
        awaitPromise?: boolean;
    }): unknown | Promise<unknown>;
    openPopup?(extensionId: string, tabId?: number): ExtensionPopupInfo | {
        url?: string | null;
        width?: number;
        height?: number;
    } | null | Promise<ExtensionPopupInfo | {
        url?: string | null;
        width?: number;
        height?: number;
    } | null>;
    getBackgroundLogs?(extensionId: string, limit?: number): ExtensionLogEntry[] | Promise<ExtensionLogEntry[]>;
    subscribe?(listener: (event: ExtensionManagerEvent) => void): () => void;
}
export interface ExtensionsDomainOptions {
    targetId?: string;
    sessionId?: string;
    maxLogsPerExtension?: number;
}
export interface ExtensionsDomainRegistration {
    extensions: CDPDomainModule;
    notifyEvent: (event: ExtensionManagerEvent) => void;
    dispose: () => void;
}
export declare function registerExtensionsDomain(bridge: CDPBridge, manager: ExtensionManagerAdapter, options?: ExtensionsDomainOptions): ExtensionsDomainRegistration;
