import type { WispPipe } from './wispWebTransport.js';
export interface TcpProxyConfig {
    type: 'socks5' | 'socks4' | 'socks4a' | 'http' | 'https';
    host: string;
    port: number;
    username?: string;
    password?: string;
}
export interface WireGuardProxyConfig {
    type: 'wireguard';
    /** base64-encoded 32-byte Curve25519 private key */
    privateKey: string;
    /** base64-encoded 32-byte peer Curve25519 public key */
    peerPublicKey: string;
    /** peer UDP endpoint (`host:port` or `[ipv6]:port`) */
    endpoint: string;
    /** tunnel interface IP/CIDR (e.g. `10.66.66.2/32`) */
    address: string;
    /** optional base64-encoded 32-byte preshared key */
    presharedKey?: string;
    /** optional DNS server IP inside the tunnel */
    dns?: string;
    /** optional tunnel MTU (default 1280) */
    mtu?: number;
    /** optional PersistentKeepalive interval in seconds */
    keepalive?: number;
    /**
     * Optional ES module URL exporting `connect(config, openUdp)` that returns
     * a `WispPipe` backed by a userspace WireGuard + TCP/IP stack (e.g.
     * boringtun + smoltcp in WASM).
     */
    module?: string;
    /** Optional Wisp bridge URL (`ws://` / `wss://`) fronting this WireGuard peer */
    bridge?: string;
}
export type UpstreamProxyConfig = TcpProxyConfig | WireGuardProxyConfig;
export interface RawByteStream {
    read: ReadableStream<Uint8Array>;
    write: WritableStream<Uint8Array>;
}
/**
 * Parse a standard `wg-quick` INI configuration (`[Interface]` / `[Peer]`)
 * into a validated `WireGuardProxyConfig`.
 */
export declare function parseWireGuardConfig(ini: string): WireGuardProxyConfig;
/**
 * Parse a proxy URL string (`socks5://`, `socks5h://`, `socks4://`,
 * `socks4a://`, `http://`, `https://`, `wireguard://`) or structured
 * `UpstreamProxyConfig` into a normalized config object.
 */
export declare function parseProxyConfig(input: string | UpstreamProxyConfig): UpstreamProxyConfig;
export declare function buildHttpConnectRequest(proxy: TcpProxyConfig, targetHost: string, targetPort: number): Uint8Array;
/**
 * Wrap a raw Wisp carrier pipe so every TCP CONNECT from epoxy is tunneled
 * through a SOCKS5, SOCKS4/4a, or HTTP CONNECT proxy. UDP streams are closed
 * with 0x48 so traffic never leaks around the proxy.
 */
export declare function wrapWispPipeWithProxy(inner: WispPipe, proxy: TcpProxyConfig): WispPipe;
/**
 * Create a virtual Wisp v1 pipe for an `https://` proxy: every inner Wisp TCP
 * CONNECT opens an outer TLS stream to `proxy.host:proxy.port` via `openTls`
 * (backed by epoxy's rustls `connect_tls`), sends HTTP CONNECT, and bridges
 * decrypted inner bytes <-> Wisp DATA packets so epoxy performs full
 * TLS-in-TLS to the destination.
 */
export declare function createHttpsProxyWispPipe(openTls: (host: string, port: number) => Promise<RawByteStream>, proxy: TcpProxyConfig): WispPipe;
/**
 * Open a Wisp pipe backed by a WireGuard tunnel module (`config.module`) or
 * bridge. Never falls back to direct unproxied traffic.
 */
export declare function createWireGuardWispPipe(config: WireGuardProxyConfig, openUdp: (host: string, port: number) => Promise<RawByteStream>): Promise<WispPipe>;
