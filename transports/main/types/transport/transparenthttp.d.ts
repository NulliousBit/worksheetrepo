import type { ProxyTransport, RawHeaders, TransferrableResponse } from '@mercuryworkshop/proxy-transports';
export interface TransparentHttpOptions {
    /** Wisp server URL (`ws://` or `wss://`) */
    wisp: string;
    /**
     * Exact hostnames (`ads.example.com`) or wildcard suffixes (`*.rev.iq`,
     * `.rev.iq`) routed over transparent HTTP/S streams (0x04). Empty means off.
     */
    domains: string[];
    /** ms to wait for the Wisp v2 INFO handshake before falling back (10000) */
    handshakeTimeoutMs?: number;
}
/**
 * Compile domain patterns matching holyWisp's `hw_hostlist_match`:
 * `*.example.com` and `.example.com` match subdomains on a label boundary
 * (`a.example.com`, not `example.com`); bare names match literally.
 */
export declare function compileDomainMatcher(patterns: readonly string[]): (hostname: string) => boolean;
/**
 * Tracks hosts belonging to a popped-open ad-click tab (initial ad URL,
 * intermediate tracking redirects, and advertiser landing site) so 0xE5
 * transparent forwarding stays active across redirects and on-site browsing
 * until the user explicitly navigates away to an unrelated host.
 */
export declare class AdSessionTracker {
    #private;
    constructor(initialUrl?: string);
    get active(): boolean;
    get hosts(): ReadonlySet<string>;
    matchesUrl(rawUrl: string): boolean;
    recordRedirect(toUrl: string): void;
    recordPageNavigation(toUrl: string): boolean;
    checkUserNavigation(toUrl: string): boolean;
    exit(): void;
}
export declare function encodeTlvFrame(type: number, payload?: Uint8Array): Uint8Array;
export declare function encodeReqHead(method: string, path: string, headers: RawHeaders, flags: number): Uint8Array;
export interface ParsedRespHead {
    flags: number;
    status: number;
    proto: string;
    headers: RawHeaders;
}
export declare function parseRespHead(payload: Uint8Array): ParsedRespHead;
export declare function parseErrorFrame(payload: Uint8Array): {
    status: number;
    message: string;
};
/** Streaming TLV reassembler for frames split across or coalesced in DATA packets. */
export declare class TlvDecoder {
    #private;
    push(chunk: Uint8Array): {
        type: number;
        payload: Uint8Array;
    }[];
}
export default class TransparentHttpTransport implements ProxyTransport {
    #private;
    readonly base: ProxyTransport;
    constructor(base: ProxyTransport, options: TransparentHttpOptions);
    get fieldSupport(): {
        priority?: boolean;
        partition?: string;
        httpVersion?: boolean;
        acceptEncoding?: string;
    };
    get ready(): boolean;
    set ready(value: boolean);
    init(): Promise<void>;
    meta(): Promise<void>;
    /** WebSockets always stay on the underlying E2E encrypted transport. */
    connect(...args: Parameters<ProxyTransport['connect']>): [(data: import("@mercuryworkshop/proxy-transports").WebSocketDataType) => void, (code: number, reason: string) => void];
    /** Close the transparent Wisp socket (e.g. on bfcache restore / connectionLost). */
    close(): void;
    onConnectionLost(): void;
    request(remote: URL, method: string, body: BodyInit | null, headers: RawHeaders, signal: AbortSignal | undefined): Promise<TransferrableResponse>;
}
