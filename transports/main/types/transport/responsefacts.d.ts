import type { ProxyTransport, TransferrableResponse } from '@mercuryworkshop/proxy-transports';
/**
 * When the steps of the connection a request went out on happened, in ms
 * after the transport was asked for it, with Chrome's meanings of what a
 * client over wisp can see: a lookup the request waited for (the HTTPS
 * record's), the wisp stream asked for, the TLS ClientHello written (the
 * QUIC Initial sent), the handshake done, the request's head written. A
 * connection that had carried a request before is `reused`, with only the
 * request's time.
 */
export interface ConnectionTimes {
    reused: boolean;
    dnsStart?: number;
    dnsEnd?: number;
    connectStart?: number;
    secureStart?: number;
    connectEnd?: number;
    requestStart?: number;
}
/** the steps of ConnectionTimes, in their order */
export declare const CONNECTION_STEPS: readonly ["dnsStart", "dnsEnd", "connectStart", "secureStart", "connectEnd", "requestStart"];
/** how many bytes a body came as before its Content-Encoding was decoded, once it has ended */
export type EncodedBytes = () => number | undefined;
/** how an answer came */
export interface ResponseFacts {
    /** the protocol as Chrome names it in resource timing, or null when the transport does not say */
    protocol: string | null;
    /** its connection's times, or null when the transport does not say */
    connection: ConnectionTimes | null;
    /** its body's bytes before decoding, or null when the transport does not count them */
    encodedBytes: EncodedBytes | null;
}
/**
 * The protocol a response came over as Chrome names it (nextHopProtocol),
 * from a transport's `httpVersion` ("1.1", "2", "3"), or null for none
 */
export declare function chromeProtocol(version: unknown): string | null;
/** a transport's `connection`, checked; null when it is not one */
export declare function connectionTimes(value: unknown): ConnectionTimes | null;
/** `times` moved `by` ms later (the time from the request's arrival to the transport's call) */
export declare function laterConnection(times: ConnectionTimes, by: number): ConnectionTimes;
/** a transport answer's `encodedBytes`, or null when it has none */
export declare function encodedBytesOf(response: object): EncodedBytes | null;
/**
 * `response` without its `encodedBytes` (a function, which no structured
 * clone carries), and that function
 */
export declare function withoutEncodedBytes<T extends object>(response: T): [Omit<T, 'encodedBytes'>, EncodedBytes | null];
/**
 * A copy of `response` with `changes`, keeping its `encodedBytes`: our
 * epoxy build makes it not enumerable, so that a host posting the answer on
 * as it is drops it instead of failing the clone, and a spread drops it too
 */
export declare function changedResponse<T extends object>(response: T, changes: Partial<T>): T;
/** what the transport said of the answer whose header list is `rawHeaders` */
export declare function factsOf(rawHeaders: unknown): ResponseFacts | undefined;
/** note what the transport says of `response` */
export declare function noteFacts(response: TransferrableResponse): void;
/**
 * `transport` as it is, but that what each of its answers says of itself is
 * noted (factsOf). Its own methods run on it, not on the wrapper: a class
 * with private fields refuses a `this` that is not itself.
 */
export declare function notingFacts(transport: ProxyTransport): ProxyTransport;
/** the description of CONNECTION_MARKER (messages.ts) for `times` */
export declare function connectionMark(times: ConnectionTimes): string;
/** CONNECTION_MARKER's description read back; null when it is not one */
export declare function readConnectionMark(text: string): ConnectionTimes | null;
