import type { ProxyTransport, RawHeaders, TransferrableResponse, WebSocketDataType } from '@mercuryworkshop/proxy-transports';
export declare const WISP_CONNECT: number;
export declare const WISP_DATA: number;
export declare const WISP_CONTINUE: number;
export declare const WISP_CLOSE: number;
export declare const WISP_INFO: number;
export declare const WISP_CREDIT: number;
export declare const STREAM_TCP: number;
export declare const STREAM_UDP: number;
export declare const STREAM_HTTP: number;
export declare const CLOSE_UNKNOWN: number;
export declare const CLOSE_VOLUNTARY: number;
export declare const CLOSE_NET_ERR: number;
export declare const CLOSE_BAD_VERSION: number;
export declare const CLOSE_BLOCKED: number;
export declare const EXT_UDP: number;
export declare const EXT_PASSWORD: number;
export declare const EXT_MOTD: number;
export declare const EXT_STREAM_CONFIRM: number;
export declare const EXT_LANES: number;
export declare const EXT_STREAM_CREDIT: number;
export declare const EXT_STREAM_LIMIT: number;
export declare const EXT_UPLOAD_CREDIT: number;
export declare const EXT_TRANSPARENT_HTTP: number;
export interface WispPipe {
    read: ReadableStream<ArrayBuffer | Uint8Array>;
    write: WritableStream<Uint8Array>;
    more?: () => Promise<unknown>;
}
export type WispCarrierFactory = () => WispPipe | Promise<WispPipe>;
export interface WispWebTransportConfig {
    url?: string;
    timeoutMs?: number;
    serverCertificateHashes?: Array<{
        algorithm: string;
        value: ArrayBuffer | Uint8Array;
    }>;
}
export interface WispClientOptions {
    wisp: string | WispCarrierFactory;
    wispV2?: boolean;
    webTransport?: boolean | WispWebTransportConfig;
    transparentHttp?: boolean;
    streamCreditWindow?: number;
    handshakeTimeoutMs?: number;
}
export interface WispCapabilities {
    v2: boolean;
    udp: boolean;
    streamConfirm: boolean;
    streamCredit: boolean;
    uploadCredit: boolean;
    uploadCreditWindow: number;
    transparentHttp: boolean;
    carrier: 'webtransport' | 'websocket' | 'pipe';
}
export interface WispStreamHandlers {
    onData: (chunk: Uint8Array) => void;
    onClose: (reason: number) => void;
    onOpen?: (() => void) | undefined;
}
export interface HolyWispTransportOptions {
    wisp: string | WispCarrierFactory;
    wisp_v2?: boolean;
    webTransport?: boolean | WispWebTransportConfig;
    transparentDomains?: string[];
    fallback?: ProxyTransport;
    handshakeTimeoutMs?: number;
    streamCreditWindow?: number;
    partition?: string;
    ech_dns?: string;
    ech_cache?: {
        load(): Promise<Array<{
            key: string;
            ech: Uint8Array | null;
            until: number;
            answer?: ArrayBuffer | null;
        }>>;
        put(entry: {
            key: string;
            ech: Uint8Array | null;
            until: number;
            answer?: ArrayBuffer | null;
        }): void;
    };
    wasmUrl?: string;
    wasmSimdUrl?: string;
    wasmBytes?: Uint8Array | ArrayBuffer;
}
export interface DedicatedUdpSocket {
    readonly carrier: 'webtransport' | 'websocket';
    send: (datagram: Uint8Array) => void;
    switchPort: (port: number) => void;
    close: () => void;
}
export interface WispClientLike {
    readonly ready: boolean;
    readonly capabilities: WispCapabilities;
    connect(): Promise<void>;
    openStream(type: number, host: string, port: number, handlers: WispStreamHandlers): number;
    sendStreamData(streamId: number, data: Uint8Array): Promise<void>;
    setStreamHandlers(streamId: number, handlers: WispStreamHandlers): boolean;
    closeStream(streamId: number, reason?: number): void;
    close(): void;
}
export declare const WispClient: new (opts: WispClientOptions) => WispClientLike;
export declare function compileDomainMatcher(patterns: readonly string[]): (hostname: string) => boolean;
export declare function openDedicatedUdp(endpointUrl: string, port: number, handlers: {
    onDatagram: (pkt: Uint8Array) => void;
    onClose?: (reason: string) => void;
}, opts?: {
    timeoutMs?: number;
    webTransport?: boolean;
}): Promise<DedicatedUdpSocket>;
export declare class HolyWispTransport implements ProxyTransport {
    #private;
    readonly fieldSupport: {
        httpVersion: boolean;
        partition?: boolean;
        httpsAnswer?: boolean;
    };
    readonly client: unknown;
    constructor(options: HolyWispTransportOptions);
    get ready(): boolean;
    get capabilities(): WispCapabilities;
    meta(): Record<string, unknown>;
    init(): Promise<void>;
    request(remote: URL, method: string, body: BodyInit | null, headers: RawHeaders, signal: AbortSignal | undefined): Promise<TransferrableResponse>;
    connect(url: URL, protocols: string[], requestHeaders: RawHeaders, onopen: (protocol: string, extensions: string) => void, onmessage: (data: WebSocketDataType) => void, onclose: (code: number, reason: string) => void, onerror: (error: string) => void): [
        (data: WebSocketDataType) => void,
        (code: number, reason: string) => void
    ];
    /** Underlying WispClient instance for sharing raw TCP/UDP streams on the same session. */
    getClient(): WispClientLike;
    /** Open a raw Wisp stream (`STREAM_TCP`, `STREAM_UDP`, or `STREAM_HTTP`) on this transport's session. */
    openStream(type: number, host: string, port: number, handlers: WispStreamHandlers): number;
    /** Open a raw Wisp TCP stream (`0x01`) on this transport's session. */
    openTcpStream(host: string, port: number, handlers: WispStreamHandlers): number;
    /** Open a raw Wisp UDP stream (`0x02`) for HTTP/3 or WebRTC-over-Wisp. */
    openUdpStream(host: string, port: number, handlers: WispStreamHandlers): number;
    sendStreamData(streamId: number, data: Uint8Array): Promise<void>;
    closeStream(streamId: number, reason?: number): void;
    close(): void;
}
export default HolyWispTransport;
