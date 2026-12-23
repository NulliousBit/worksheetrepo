import { type CDPBridge, type CDPDomainModule } from '../CDPBridge.js';
export interface HolyWispStreamMetadata {
    transport: 'holywisp' | 'wisp' | 'webtransport' | 'direct' | string;
    streamId?: number;
    wispVersion?: number;
    muxChannel?: string;
    remoteAddress?: string;
    tlsCipher?: string;
    serverUrl?: string;
    rttMs?: number;
}
export interface NetworkResponseBody {
    body: string;
    base64Encoded: boolean;
}
export type NetworkLifecycleEvent = {
    type: 'requestWillBeSent';
    requestId: string;
    loaderId?: string;
    documentURL?: string;
    url: string;
    method: string;
    headers?: Record<string, string>;
    postData?: string;
    timestamp?: number;
    wallTime?: number;
    resourceType?: string;
    holyWisp?: HolyWispStreamMetadata;
} | {
    type: 'responseReceived';
    requestId: string;
    loaderId?: string;
    url: string;
    status: number;
    statusText?: string;
    headers?: Record<string, string>;
    mimeType?: string;
    protocol?: string;
    encodedDataLength?: number;
    timestamp?: number;
    resourceType?: string;
    body?: string;
    base64Encoded?: boolean;
    holyWisp?: HolyWispStreamMetadata;
} | {
    type: 'loadingFinished';
    requestId: string;
    timestamp?: number;
    encodedDataLength?: number;
    body?: string;
    base64Encoded?: boolean;
    holyWisp?: HolyWispStreamMetadata;
} | {
    type: 'loadingFailed';
    requestId: string;
    timestamp?: number;
    resourceType?: string;
    errorText: string;
    canceled?: boolean;
    holyWisp?: HolyWispStreamMetadata;
};
export interface NetworkControllerAdapter {
    getResponseBody?(requestId: string): NetworkResponseBody | null | undefined | Promise<NetworkResponseBody | null | undefined>;
    subscribe?(listener: (event: NetworkLifecycleEvent) => void): () => void;
}
export interface RealmConsoleEvent {
    type: 'log' | 'debug' | 'info' | 'error' | 'warning' | 'dir' | 'table' | 'trace' | 'clear';
    args: unknown[];
    executionContextId?: number;
    timestamp?: number;
}
export interface RealmExceptionEvent {
    text: string;
    exception?: unknown;
    lineNumber?: number;
    columnNumber?: number;
    url?: string;
    executionContextId?: number;
    timestamp?: number;
}
export interface RealmAdapter {
    evaluate(expression: string, options?: {
        contextId?: number;
        awaitPromise?: boolean;
    }): unknown | Promise<unknown>;
    getProperties?(target: unknown, options?: {
        ownProperties?: boolean;
        accessorPropertiesOnly?: boolean;
    }): Array<{
        name: string;
        value: unknown;
        writable?: boolean;
        configurable?: boolean;
        enumerable?: boolean;
    }>;
    subscribeConsole?(listener: (event: RealmConsoleEvent) => void): () => void;
    subscribeException?(listener: (event: RealmExceptionEvent) => void): () => void;
}
export interface CDPFrame {
    id: string;
    parentId?: string;
    loaderId?: string;
    name?: string;
    url: string;
    securityOrigin: string;
    mimeType: string;
}
export interface CDPFrameTree {
    frame: CDPFrame;
    childFrames?: CDPFrameTree[];
}
export interface PageAdapter {
    navigate(url: string, options?: {
        referrer?: string;
        transitionType?: string;
    }): {
        frameId: string;
        loaderId?: string;
        errorText?: string;
    } | Promise<{
        frameId: string;
        loaderId?: string;
        errorText?: string;
    }>;
    reload(options?: {
        ignoreCache?: boolean;
        scriptToEvaluateOnLoad?: string;
    }): void | Promise<void>;
    getFrameTree(): CDPFrameTree | Promise<CDPFrameTree>;
}
export interface CDPStorageCookie {
    name: string;
    value: string;
    domain?: string;
    path?: string;
    url?: string;
    expires?: number;
    httpOnly?: boolean;
    secure?: boolean;
    sameSite?: 'Strict' | 'Lax' | 'None';
}
export interface StorageAdapter {
    getCookies(options?: {
        browserContextId?: string;
        urls?: string[];
    }): CDPStorageCookie[] | Promise<CDPStorageCookie[]>;
    setCookie(cookie: CDPStorageCookie): boolean | void | Promise<boolean | void>;
    clearDataForOrigin(origin: string, storageTypes: string): void | Promise<void>;
}
export interface CDPRemoteObject {
    type: 'object' | 'function' | 'undefined' | 'string' | 'number' | 'boolean' | 'symbol' | 'bigint';
    subtype?: 'array' | 'null' | 'regexp' | 'date' | 'map' | 'set' | 'error' | 'promise';
    className?: string;
    value?: unknown;
    unserializableValue?: string;
    description?: string;
    objectId?: string;
}
export interface CDPExceptionDetails {
    exceptionId: number;
    text: string;
    lineNumber: number;
    columnNumber: number;
    url?: string;
    executionContextId?: number;
    exception?: CDPRemoteObject;
}
export interface NetworkRuntimeAdapters {
    network?: NetworkControllerAdapter;
    realm?: RealmAdapter;
    page?: PageAdapter;
    storage?: StorageAdapter;
}
export interface NetworkRuntimeOptions {
    targetId?: string;
    sessionId?: string;
    maxCachedBodies?: number;
}
export interface NetworkRuntimeRegistration {
    network?: CDPDomainModule;
    runtime?: CDPDomainModule;
    page?: CDPDomainModule;
    storage?: CDPDomainModule;
    emitNetworkEvent: (event: NetworkLifecycleEvent) => void;
    emitConsoleEvent: (event: RealmConsoleEvent) => void;
    emitExceptionEvent: (event: RealmExceptionEvent) => void;
    dispose: () => void;
}
export declare function registerNetworkRuntimeDomains(bridge: CDPBridge, adapters: NetworkRuntimeAdapters, options?: NetworkRuntimeOptions): NetworkRuntimeRegistration;
