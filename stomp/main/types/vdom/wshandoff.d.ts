/**
 * Client-side adoption of server-handshaken WebSockets (`ENTRY_WS_HANDOFF = 12`)
 * over holyWisp TCP streams (`<32-hex-token>.ws-handoff.stomp.internal:443`).
 *
 * Wire framing over the Wisp TCP stream (bidirectional):
 *   `[opcode: u8][len: u32 LE][payload: len bytes]`
 *   where opcode:
 *     1 = text (UTF-8)
 *     2 = binary
 *     8 = close (`[code: u16 BE][reason UTF-8]`, or empty)
 *     9 = ping
 *    10 = pong
 */
import type { WsHandoffPayload } from '../edgeBundleWire.js';
export declare const WS_HANDOFF_SENTINEL_SUFFIX = ".ws-handoff.stomp.internal";
export declare const WS_HANDOFF_PORT = 443;
export declare const WS_HANDOFF_OP_TEXT = 1;
export declare const WS_HANDOFF_OP_BINARY = 2;
export declare const WS_HANDOFF_OP_CLOSE = 8;
export declare const WS_HANDOFF_OP_PING = 9;
export declare const WS_HANDOFF_OP_PONG = 10;
export type OpenTcpStreamFn = (host: string, port: number) => Promise<MessagePort>;
export interface DecodedHandoffWireFrame {
    opcode: number;
    payload: Uint8Array;
}
export declare function encodeHandoffWireFrame(opcode: number, payload: Uint8Array): ArrayBuffer;
export declare function encodeClosePayload(code?: number, reason?: string): Uint8Array;
export declare function decodeClosePayload(payload: Uint8Array): {
    code: number;
    reason: string;
};
export declare class HandoffWireStreamDecoder {
    private pending;
    push(chunk: Uint8Array): DecodedHandoffWireFrame[];
}
export interface AdoptWsHandoffResult {
    send: (data: string | ArrayBuffer | ArrayBufferView | Uint8Array | Blob) => void;
    close: (code?: number, reason?: string) => void;
}
/**
 * Adopt a pre-handshaken live WebSocket via holyWisp TCP stream.
 * If adoption fails (expired/rejected token or unsupported transport),
 * seamlessly invokes `fallback()` and forwards any queued sends/closes.
 */
export declare function adoptWsHandoff(handoff: WsHandoffPayload, openTcpStream: OpenTcpStreamFn, onopen: (protocol: string, extensions: string) => void, onmessage: (data: string | ArrayBuffer | Blob | Uint8Array) => void, onclose: (code: number, reason: string) => void, fallback: () => AdoptWsHandoffResult | null): AdoptWsHandoffResult;
