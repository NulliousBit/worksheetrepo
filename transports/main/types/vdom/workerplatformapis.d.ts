import type { VirtualCookieJar } from '../realm/environment.js';
import { SharedWorkerRegistry, VirtualMessagePort, type CacheOriginRegistry, type IDBOriginRegistry, type LockOriginRegistry, type VirtualPermissionState } from '../realm/mdnIndexedDbAndWorkers.js';
import { VirtualRTCSignalingContext } from '../realm/mdnWebAudioRtc.js';
export interface WorkerPlatformApisOptions {
    url: string;
    origin: string;
    fetchFn?: typeof fetch;
    idbRegistry?: IDBOriginRegistry;
    cacheRegistry?: CacheOriginRegistry;
    lockRegistry?: LockOriginRegistry;
    sharedWorkerRegistry?: SharedWorkerRegistry;
    cookieJar?: VirtualCookieJar;
    signalingContext?: VirtualRTCSignalingContext;
    initialPermissions?: Record<string, VirtualPermissionState>;
    scriptLoader?: (url: string) => string | Promise<string>;
    resolveBlobUrl?: (url: string) => Blob | undefined;
    getNavigatorSnapshot?: () => Record<string, unknown>;
}
export interface WorkerPlatformApisHandle {
    dispose(): void;
}
export declare class VirtualMessageChannel {
    readonly port1: VirtualMessagePort;
    readonly port2: VirtualMessagePort;
    constructor();
}
export declare function installWorkerPlatformApis(target: Record<string, unknown>, options: WorkerPlatformApisOptions): WorkerPlatformApisHandle;
