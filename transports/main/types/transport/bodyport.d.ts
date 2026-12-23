/** bytes sent that the receiving reader has not taken yet, at most */
export declare const BODY_WINDOW: number;
/**
 * What the readers of the bodies this realm sent took, and when they last
 * took any (their credit): a carrier host's rider hands epoxy the wire's
 * packets at their pace (carrierClient.ts), and `waiters` hear each take
 */
export declare const bodiesTaken: {
    bytes: number;
    at: number;
    waiters: Set<() => void>;
};
/** a body on its way: the receiving end's port */
export interface PortBody {
    $stompBodyPort: MessagePort;
}
export declare function isPortBody(value: unknown): value is PortBody;
/**
 * the sending end: reads `body` and pushes it to the port it returns.
 * `encoded`: the transport's count of the bytes the body came as before it
 * was decoded (responseFacts.ts), sent with the body's end.
 * `owned`: no one else holds the stream's chunks (the transport's, a
 * response the proxy fetched), so their buffers are transferred; a page's
 * own stream (a response its service worker made, or one it may have
 * cloned, whose twin shares the chunks) is copied, as the browser copies
 * what it reads from it, so the page's buffers are never detached
 */
export declare function sendBody(body: ReadableStream<Uint8Array>, owned: boolean, encoded?: (() => number | undefined) | null): PortBody;
/**
 * the receiving end: the body as a stream. `settled` runs once, when the
 * body ended, failed or was cancelled; `encoded` with the sender's count of
 * the bytes it came as before decoding, before the stream ends (sendBody).
 */
export declare function receiveBody({ $stompBodyPort: port }: PortBody, settled?: (() => void) | null, encoded?: (count: number) => void): ReadableStream<Uint8Array>;
/**
 * A short body (by its Content-Length, INLINE_MAX at most) that the
 * transport has whole within INLINE_WAIT_MS of its headers crosses with
 * them, as one transferred buffer in the answer's own message: no port,
 * no data, end and credit messages, no stream on either side. One that is
 * not all there by then (a server that dribbles it, a connection that
 * stalls) streams on a port as any other, from where the read stopped.
 */
export declare const INLINE_MAX: number;
/** the answer's property that carries the inline body's count of the bytes it came as */
export declare const INLINE_ENCODED = "$stompEncoded";
/** whether the headers say a length short enough to try inline */
export declare function shortLength(headers: [string, string][]): boolean;
/**
 * `body` read whole into one buffer when it ends within INLINE_WAIT_MS and
 * INLINE_MAX bytes; else the body as a stream again, what was read first
 * (a failure of the read reaches that stream's reader, as it would have)
 */
export declare function readShort(body: ReadableStream<Uint8Array>): Promise<{
    whole: ArrayBuffer;
    rest?: undefined;
} | {
    whole: null;
    rest: ReadableStream<Uint8Array>;
}>;
/**
 * a response's body that came on a port, and the sender's count of the
 * bytes it came as before decoding, read once it has ended (sendBody's
 * `encoded`; responseFacts.ts)
 */
export declare function receiveCounted(body: PortBody, settled?: (() => void) | null): {
    body: ReadableStream<Uint8Array>;
    encodedBytes: () => number | undefined;
};
