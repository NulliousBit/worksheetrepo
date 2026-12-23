import RemoteTransport from './RemoteTransport.js';
/**
 * The document's transport with raw wisp streams, for the WebRTC worker
 * (docs/webrtc-over-wisp.md): a subclass of its own, so that what every
 * document's inject carries (RemoteTransport) has none of it.
 */
export default class StreamTransport extends RemoteTransport {
    /**
     * A wisp UDP stream to `host:port`, or a TCP (TLS when `tls`) one, as a
     * port carrying StreamMessages; rejects when the transport cannot open
     * it.
     */
    stream(kind: 'udp' | 'tcp', host: string, port: number, tls?: boolean): Promise<MessagePort>;
}
