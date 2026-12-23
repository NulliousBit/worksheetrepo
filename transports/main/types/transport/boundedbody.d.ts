import type { TransferrableResponse } from '@mercuryworkshop/proxy-transports';
/** what may wait for the reader (carrierHost.ts RIDER_QUEUE_MAX) */
export declare const HOLD_MAX: number;
/**
 * `body`, `response`'s, bounded as above when nothing else bounds it; as
 * it is when the relay holds its stream back, its protocol has windows of
 * its own, it is short, or it is not the transport's own (resumableBody's)
 */
export declare function boundedBody(response: TransferrableResponse, body: ReadableStream<Uint8Array>): ReadableStream<Uint8Array>;
