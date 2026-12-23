import { CDPBridge, type CDPBridgeOptions } from './CDPBridge.js';
import { type DomCssRegistration, type VirtualDocumentAdapter } from './domains/domCss.js';
import { type ExtensionManagerAdapter, type ExtensionsDomainRegistration } from './domains/extensions.js';
import { type NetworkRuntimeAdapters, type NetworkRuntimeRegistration } from './domains/networkRuntime.js';
import { type ServiceWorkerDomainRegistration, type ServiceWorkerRegistryAdapter } from './domains/serviceWorker.js';
export { CDP_ERROR_CODES, CDPBridge, CDPProtocolError, type CDPBridgeOptions, type CDPDomainHandlerMap, type CDPDomainModule, type CDPErrorObject, type CDPEvent, type CDPMessage, type CDPMethodContext, type CDPMethodHandler, type CDPRequest, type CDPRequestId, type CDPResponse, type CDPSessionInfo, type CDPTargetInfo, type CDPTargetRegistration, type CDPTargetType, type CDPTransport, type MessagePortLike, type WebSocketLike, } from './CDPBridge.js';
export { registerDomCssDomains, type CDPCSSProperty, type CDPCSSStyle, type CDPNode, type CDPSourceRange, type CDPStyleDeclarationEdit, type DomCssDomainOptions, type DomCssRegistration, type VirtualCSSRuleAdapter, type VirtualDocumentAdapter, type VirtualDocumentMutationEvent, type VirtualNodeAdapter, type VirtualStyleSheetAdapter, } from './domains/domCss.js';
export { registerNetworkRuntimeDomains, type CDPExceptionDetails, type CDPFrame, type CDPFrameTree, type CDPRemoteObject, type CDPStorageCookie, type HolyWispStreamMetadata, type NetworkControllerAdapter, type NetworkLifecycleEvent, type NetworkResponseBody, type NetworkRuntimeAdapters, type NetworkRuntimeOptions, type NetworkRuntimeRegistration, type PageAdapter, type RealmAdapter, type RealmConsoleEvent, type RealmExceptionEvent, type StorageAdapter, } from './domains/networkRuntime.js';
export { registerServiceWorkerDomain, type ServiceWorkerDomainOptions, type ServiceWorkerDomainRegistration, type ServiceWorkerFetchLogEntry, type ServiceWorkerRegistryAdapter, type ServiceWorkerRegistryEvent, type VirtualServiceWorkerRegistration, type VirtualServiceWorkerVersion, type VirtualWorkerRunningStatus, type VirtualWorkerStatus, } from './domains/serviceWorker.js';
export { registerExtensionsDomain, type ExtensionLogEntry, type ExtensionManagerAdapter, type ExtensionManagerEvent, type ExtensionPermissionsInfo, type ExtensionPopupInfo, type ExtensionsDomainOptions, type ExtensionsDomainRegistration, type ExtensionSummaryAdapter, } from './domains/extensions.js';
export interface StompCDPAdapters extends NetworkRuntimeAdapters {
    document?: VirtualDocumentAdapter;
    serviceWorkers?: ServiceWorkerRegistryAdapter;
    extensions?: ExtensionManagerAdapter;
}
export interface StompCDPBundle {
    bridge: CDPBridge;
    domCss?: DomCssRegistration;
    networkRuntime?: NetworkRuntimeRegistration;
    serviceWorker?: ServiceWorkerDomainRegistration;
    extensions?: ExtensionsDomainRegistration;
    dispose: () => void;
}
export declare function createStompCDPBridge(adapters?: StompCDPAdapters, options?: CDPBridgeOptions & {
    targetId?: string;
    sessionId?: string;
}): StompCDPBundle;
