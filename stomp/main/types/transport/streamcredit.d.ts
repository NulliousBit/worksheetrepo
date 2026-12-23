/** the extension's id in an INFO, and its packet's type */
export declare const STREAM_CREDIT = 226;
/** holyWisp's stream-limit INFO extension (u32 LE max_streams; 0 = unlimited) */
export declare const STREAM_LIMIT = 227;
/** holyWisp's upload-credit INFO extension and packet type (u32 LE initial_window / u64 LE limit) */
export declare const UPLOAD_CREDIT = 228;
/** whether `packet` is an INFO on stream 0 whose extensions name stream credit */
export declare function namesStreamCredit(packet: Uint8Array): boolean;
/**
 * Parse holyWisp's `0xE3` stream-limit extension from a server INFO packet on
 * stream 0. Returns the positive `max_streams` cap, or `null` when the
 * extension is absent, malformed, or advertises 0 (unlimited).
 */
export declare function serverStreamLimit(packet: Uint8Array): number | null;
/**
 * Whether this realm's Wisp connection has stream credit, as its INFOs said
 * (each StreamCreditWatch's, the carrier host's rider's or the realm's own
 * carrier's): a body read here on a connection without it is bounded by
 * boundedBody.ts, since nothing else holds its stream back. False until a
 * connection's INFOs said otherwise (Wisp v1 has none).
 *
 * It is the newest connection's whose opening is over, of those still
 * open: a realm's transport can be replaced (the controller's
 * setTransport, the same worker) or reconnect, and a connection to a relay
 * without credit (Wisp v1 sends no INFO at all) took the credit the one
 * before it had, and its paused bodies were all in epoxy's memory
 * (paused-body-memory's `switch-v1-chunked`). A connection still opening
 * decides nothing, so a body of the one before it read meanwhile is judged
 * by its own.
 */
export declare const relayCredit: {
    on: boolean;
};
/** a Wisp connection's stream credit, from the INFOs of its opening */
export declare class StreamCreditWatch {
    #private;
    /** when its opening ended, in `settles` order (0: not yet) */
    settled: number;
    constructor();
    /** both INFOs named it */
    get on(): boolean;
    /** a packet of the relay's on stream 0 (its first is its INFO, or v1's CONTINUE) */
    fromServer(packet: Uint8Array): void;
    /** a packet of the client's (epoxy's): its first is its INFO, if any */
    fromClient(packet: Uint8Array): void;
    /** the connection ended: it decides nothing more */
    end(): void;
}
/**
 * `read` and `write`, a Wisp connection's packets each way, with their
 * INFOs watched for stream credit (`relayCredit`): a carrier this realm
 * opened itself, which no rider's pace (riderPace.ts) watches
 */
export declare function watchCredit(read: ReadableStream<ArrayBuffer>, write: WritableStream<Uint8Array>): {
    read: ReadableStream<ArrayBuffer>;
    write: WritableStream<Uint8Array>;
};
