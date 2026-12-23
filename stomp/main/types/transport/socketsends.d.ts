import type { ProxyTransport, WebSocketDataType } from '@mercuryworkshop/proxy-transports';
type Transport = new (...args: any[]) => ProxyTransport;
type Send = (data: WebSocketDataType) => unknown;
/**
 * `Transport` with sends that settle when epoxy's own do: its `connect`
 * still opens the socket (its handshake, its handlers), and what the page
 * sends and its close go to epoxy's socket in order, each send answering the
 * promise of epoxy's. A transport that is not epoxy's (no
 * `client.connect_websocket`, or one that answers no socket) is left as it is.
 */
export declare function settledSends<T extends Transport>(Base: T): T;
/**
 * The serving side of a socket's port: `send` (a transport's) called for each
 * frame as it comes, and `sent` told once per frame, in the order they came,
 * when the transport's send settled (at once for a transport whose send
 * answers nothing). A send that fails is told too: the socket's error or
 * close follows it.
 */
export declare function acknowledgedSends(send: Send, sent: () => void): Send;
export {};
