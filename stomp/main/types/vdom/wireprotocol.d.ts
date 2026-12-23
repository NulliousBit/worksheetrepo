export declare const WIRE_MAGIC_0 = 83;
export declare const WIRE_MAGIC_1 = 87;
export declare const WIRE_VERSION = 1;
export declare const WIRE_HEADER_BYTES = 12;
export declare const WIRE_FLAG_HAS_PORTS: number;
export declare const WIRE_OP: {
    readonly INIT: 1;
    readonly READY: 2;
    readonly LOAD_HTML: 3;
    readonly EVAL: 4;
    readonly EVAL_RESULT: 5;
    readonly MUTATIONS: 6;
    readonly EVENT: 7;
    readonly CHILD_FRAME_CREATE: 8;
    readonly CHILD_FRAME_NAVIGATE: 9;
    readonly CHILD_FRAME_REMOVE: 10;
    readonly PORT_CONNECT: 11;
    readonly PORT_DISCONNECT: 12;
    readonly POST_MESSAGE: 13;
    readonly BROADCAST: 14;
    readonly PING: 15;
    readonly PONG: 16;
    readonly DISPOSE: 17;
    readonly ERROR: 18;
    readonly NAVIGATE: 19;
    readonly LAYOUT_SYNC: 20;
    readonly SYNC_DIALOG: 21;
    readonly MEDIA_CMD: 22;
    readonly MEDIA_EVENT: 23;
    readonly CANVAS_FRAME: 24;
    readonly SYNC_LAYOUT: 25;
    readonly CANVAS_TRANSFER: 26;
    readonly WS_CMD: 27;
    readonly WS_EVENT: 28;
    readonly CUSTOM: 127;
};
export type WireOpcode = (typeof WIRE_OP)[keyof typeof WIRE_OP];
export declare const SYNC_DIALOG_BUFFER_BYTES = 65536;
export declare const SYNC_DIALOG_HEADER_BYTES = 64;
export declare const SYNC_DIALOG_IDX_STATE = 0;
export declare const SYNC_DIALOG_IDX_RESULT_LEN = 1;
export declare const SYNC_DIALOG_IDX_TYPE = 2;
export declare const SYNC_DIALOG_STATE: {
    readonly WAITING: 0;
    readonly OK: 1;
    readonly CANCEL: 2;
};
export declare const SYNC_DIALOG_TYPE: {
    readonly ALERT: 0;
    readonly CONFIRM: 1;
    readonly PROMPT: 2;
};
export declare const SYNC_LAYOUT_BUFFER_BYTES = 16384;
export declare const SYNC_LAYOUT_HEADER_BYTES = 64;
export declare const SYNC_LAYOUT_IDX_STATE = 0;
export declare const SYNC_LAYOUT_IDX_LEN = 1;
export declare const SYNC_LAYOUT_STATE: {
    readonly WAITING: 0;
    readonly READY: 1;
    readonly ERROR: 2;
};
export interface WireEncodeOptions {
    /** Sequence number (0-65535) for request/response correlation. */
    seq?: number;
    /** Set WIRE_FLAG_HAS_PORTS in header. */
    hasPorts?: boolean;
}
export interface WireFrame<T = unknown> {
    opcode: WireOpcode;
    seq: number;
    flags: number;
    payload: T;
    wireBytes: number;
    rawBytes: number;
}
export interface WireMessageTarget {
    postMessage(message: unknown, transfer?: Transferable[]): void;
}
/**
 * Encodes an opcode + structured payload into a single transferable binary
 * ArrayBuffer (zero JSON, zero compression overhead).
 */
export declare function encodeWireFrame(opcode: WireOpcode, payload?: unknown, opts?: WireEncodeOptions): ArrayBuffer;
/**
 * Fast check whether an incoming `postMessage` value is a Stomp binary wire frame.
 */
export declare function isWireFrame(data: unknown): data is ArrayBuffer | Uint8Array;
/**
 * Decodes a binary wire frame (ArrayBuffer or Uint8Array) back into a typed
 * `WireFrame` object.
 */
export declare function decodeWireFrame<T = unknown>(input: ArrayBuffer | Uint8Array): WireFrame<T>;
/**
 * Encodes and posts a binary wire frame to any Worker or MessagePort target
 * using zero-copy ArrayBuffer transfer.
 */
export declare function sendWireFrame(target: WireMessageTarget, opcode: WireOpcode, payload?: unknown, ports?: MessagePort[], opts?: WireEncodeOptions): number;
