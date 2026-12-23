export interface HolyWispRuntimeManifest {
    v: 1;
    pid: number;
    version: string;
    ws_url?: string;
    wt_url?: string;
    http_url?: string;
    control_url?: string;
    auth_token?: string;
    capabilities?: string[];
}
export interface DiscoveredHolyWispRuntime {
    manifest: HolyWispRuntimeManifest;
    source: 'env-url' | 'env-file' | 'runtime-file';
    manifestPath: string | null;
    wsUrl: string | null;
    wtUrl: string | null;
    httpUrl: string | null;
    controlUrl: string | null;
    authToken: string | null;
    healthy: boolean;
}
export interface DiscoverHolyWispOptions {
    env?: Record<string, string | undefined>;
    platform?: string;
    homeDir?: string;
    timeoutMs?: number;
    fetch?: typeof globalThis.fetch;
    isPidAlive?: (pid: number) => boolean;
    readFile?: (filePath: string) => string | null;
    checkHealth?: boolean;
    checkPid?: boolean;
}
export interface HolyWispInfo {
    version?: string;
    pid?: number;
    ws_url?: string;
    wt_url?: string;
    http_url?: string;
    control_url?: string;
    capabilities?: string[];
    [key: string]: unknown;
}
export interface HolyWispHostEntry {
    host: string;
    ip: string;
    source?: string;
}
export interface HolyWispListenerEntry {
    id?: string;
    proto: string;
    ip: string;
    port: number;
    owner?: string;
    [key: string]: unknown;
}
export type HostSource = 'vibeos' | 'holywisp' | 'os';
export interface UnifiedHostRecord {
    host: string;
    ip: string;
    source: HostSource;
}
export type LoopbackProto = 'tcp' | 'udp' | 'http';
export type LoopbackBindIp = '127.0.0.1' | '::1' | '0.0.0.0' | '::';
export interface LoopbackHttpRequest {
    url: string;
    method: string;
    headers: Record<string, string>;
    body?: Uint8Array;
}
export type LoopbackHttpHandler = (req: LoopbackHttpRequest) => Promise<Response | null> | Response | null;
export interface LoopbackBindOptions {
    proto: LoopbackProto;
    ip: LoopbackBindIp;
    port: number;
    reuseAddr?: boolean;
    exclusiveAddrUse?: boolean;
    owner?: string;
    httpHandler?: LoopbackHttpHandler;
    onConnect?: (conn: unknown) => void;
}
export interface LoopbackBinding {
    id: string;
    proto: LoopbackProto;
    ip: LoopbackBindIp;
    port: number;
    reuseAddr: boolean;
    exclusiveAddrUse: boolean;
    owner?: string;
    httpHandler?: LoopbackHttpHandler;
    onConnect?: (conn: unknown) => void;
}
export interface LoopbackListenerInfo {
    id: string;
    proto: LoopbackProto;
    ip: LoopbackBindIp;
    port: number;
    reuseAddr: boolean;
    exclusiveAddrUse: boolean;
    owner?: string;
}
/**
 * Returns candidate paths for `holywisp/runtime.json` in priority order
 * for the given platform and environment.
 */
export declare function getHolyWispRuntimeCandidates(options?: {
    env?: Record<string, string | undefined>;
    platform?: string;
    homeDir?: string;
}): string[];
export declare function defaultIsPidAlive(pid: number): boolean;
/**
 * Discovers a running local `holyWisp` runtime via `HOLYWISP_URL`,
 * `HOLYWISP_RUNTIME_FILE`, or OS-standard `runtime.json` locations.
 * Verifies PID liveness and `GET <http_url>/health` so stale manifests
 * are ignored cleanly.
 */
export declare function discoverHolyWispRuntime(options?: DiscoverHolyWispOptions): Promise<DiscoveredHolyWispRuntime | null>;
export interface HolyWispControlClientOptions {
    baseUrl: string;
    authToken?: string | null;
    fetch?: typeof globalThis.fetch;
    timeoutMs?: number;
}
/**
 * Client for the holyWisp `/_hw/` control API with Bearer token authentication.
 */
export declare class HolyWispControlClient {
    #private;
    readonly baseUrl: string;
    readonly authToken: string | null;
    readonly timeoutMs: number;
    constructor(options: HolyWispControlClientOptions);
    getInfo(): Promise<HolyWispInfo>;
    listHosts(): Promise<HolyWispHostEntry[]>;
    upsertHost(host: string, ip: string, source?: string): Promise<HolyWispHostEntry | {
        ok: boolean;
    }>;
    deleteHost(host: string): Promise<{
        ok: boolean;
        deleted?: boolean;
    }>;
    listListeners(): Promise<HolyWispListenerEntry[]>;
}
export declare function normalizeHostname(host: string): string;
/**
 * Classifies whether a hostname or IP literal refers to loopback
 * (`localhost`, `*.localhost`, `127.0.0.0/8`, `::1`, `::ffff:127.0.0.0/8`).
 */
export declare function isLoopbackHost(host: string): boolean;
/**
 * Parses an `/etc/hosts` or Windows hosts file into `{ host, ip }` pairs.
 */
export declare function parseHostsFile(text: string): Array<{
    host: string;
    ip: string;
}>;
export declare function getSystemHostsPath(platform?: string, env?: Record<string, string | undefined>): string;
export declare function readSystemHostsFile(options?: {
    platform?: string;
    env?: Record<string, string | undefined>;
    path?: string;
}): Array<{
    host: string;
    ip: string;
}>;
/**
 * Unified hosts table merging `vibeos`, `holywisp`, and `os` entries with
 * deterministic precedence: `vibeos` > `holywisp` > `os`.
 * Tracks a monotonically increasing `version` counter on every mutation.
 */
export declare class UnifiedHostsTable {
    #private;
    get version(): number;
    set(host: string, ip: string, source?: HostSource): void;
    delete(host: string, source?: HostSource): boolean;
    replaceSource(source: HostSource, entries: Iterable<{
        host: string;
        ip: string;
    }> | Record<string, string>): number;
    loadHostsFileText(text: string, source?: HostSource): number;
    syncFromControlClient(client: HolyWispControlClient): Promise<number>;
    clear(source?: HostSource): void;
    resolve(host: string): string | null;
    resolveDetailed(host: string): UnifiedHostRecord | null;
    entries(): UnifiedHostRecord[];
    toRecord(): Record<string, string>;
}
/**
 * Lightweight shared loopback listener registry keyed by
 * `(proto, ip, port)` supporting `SO_REUSEADDR` / `SO_EXCLUSIVEADDRUSE`,
 * IPv4 `127.0.0.1` + IPv6 `::1` matching, and HTTP dispatch.
 */
export declare class LoopbackRouter {
    #private;
    bind(options: LoopbackBindOptions): LoopbackBinding;
    unlisten(idOrKey: string | {
        proto: LoopbackProto;
        ip: LoopbackBindIp;
        port: number;
    }): boolean;
    listListeners(): LoopbackListenerInfo[];
    match(proto: LoopbackProto, targetIp: string, port: number): LoopbackBinding | null;
    dispatchHttp(req: LoopbackHttpRequest, hostsTable?: UnifiedHostsTable): Promise<Response | null>;
}
