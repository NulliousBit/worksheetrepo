import { type CDPBridge, type CDPDomainModule } from '../CDPBridge.js';
export type VirtualWorkerRunningStatus = 'stopped' | 'starting' | 'running' | 'stopping';
export type VirtualWorkerStatus = 'new' | 'installing' | 'installed' | 'activating' | 'activated' | 'redundant';
export interface VirtualServiceWorkerVersion {
    versionId: string;
    registrationId: string;
    scriptURL: string;
    runningStatus: VirtualWorkerRunningStatus;
    status: VirtualWorkerStatus;
    controlledClients?: string[];
    targetId?: string;
    scriptLastModified?: number;
    scriptResponseTime?: number;
}
export interface VirtualServiceWorkerRegistration {
    registrationId: string;
    scopeURL: string;
    isDeleted?: boolean;
    updateViaCache?: 'imports' | 'all' | 'none';
    installing?: VirtualServiceWorkerVersion | null;
    waiting?: VirtualServiceWorkerVersion | null;
    active?: VirtualServiceWorkerVersion | null;
}
export interface ServiceWorkerFetchLogEntry {
    registrationId: string;
    versionId: string;
    scopeURL: string;
    requestId: string;
    url: string;
    method: string;
    outcome: 'responded' | 'fallback' | 'timeout' | 'error';
    status?: number;
    durationMs?: number;
    errorText?: string;
    timestamp: number;
}
export type ServiceWorkerRegistryEvent = {
    type: 'registrationUpdated';
    registrations: VirtualServiceWorkerRegistration[];
} | {
    type: 'versionUpdated';
    versions: VirtualServiceWorkerVersion[];
} | {
    type: 'fetchIntercepted';
    entry: ServiceWorkerFetchLogEntry;
};
export interface ServiceWorkerRegistryAdapter {
    listRegistrations(): VirtualServiceWorkerRegistration[] | Promise<VirtualServiceWorkerRegistration[]>;
    listVersions?(): VirtualServiceWorkerVersion[] | Promise<VirtualServiceWorkerVersion[]>;
    inspectWorker?(versionId: string): {
        targetId: string;
        versionId: string;
        scriptURL?: string;
        status?: string;
    } | Promise<{
        targetId: string;
        versionId: string;
        scriptURL?: string;
        status?: string;
    }>;
    unregister(scopeURL: string): void | Promise<void>;
    skipWaiting(scopeURL: string): void | Promise<void>;
    updateRegistration(scopeURL: string): void | Promise<void>;
    deliverPushMessage(origin: string, registrationId: string, data: string): void | Promise<void>;
    getFetchLog?(limit?: number): ServiceWorkerFetchLogEntry[] | Promise<ServiceWorkerFetchLogEntry[]>;
    subscribe?(listener: (event: ServiceWorkerRegistryEvent) => void): () => void;
}
export interface ServiceWorkerDomainOptions {
    targetId?: string;
    sessionId?: string;
    maxFetchLogEntries?: number;
}
export interface ServiceWorkerDomainRegistration {
    serviceWorker: CDPDomainModule;
    notifyEvent: (event: ServiceWorkerRegistryEvent) => void;
    dispose: () => void;
}
export declare function registerServiceWorkerDomain(bridge: CDPBridge, registry: ServiceWorkerRegistryAdapter, options?: ServiceWorkerDomainOptions): ServiceWorkerDomainRegistration;
