export declare const CDP_ERROR_CODES: {
    readonly PARSE_ERROR: -32700;
    readonly INVALID_REQUEST: -32600;
    readonly METHOD_NOT_FOUND: -32601;
    readonly INVALID_PARAMS: -32602;
    readonly INTERNAL_ERROR: -32603;
    readonly SESSION_NOT_FOUND: -32001;
    readonly BRIDGE_DISPOSED: -32002;
};
export type CDPRequestId = number | string;
export interface CDPRequest {
    jsonrpc?: '2.0';
    id: CDPRequestId;
    method: string;
    params?: Record<string, unknown>;
    sessionId?: string;
}
export interface CDPErrorObject {
    code: number;
    message: string;
    data?: unknown;
}
export interface CDPResponse {
    jsonrpc?: '2.0';
    id: CDPRequestId;
    result?: Record<string, unknown>;
    error?: CDPErrorObject;
    sessionId?: string;
}
export interface CDPEvent {
    jsonrpc?: '2.0';
    method: string;
    params?: Record<string, unknown>;
    sessionId?: string;
}
export type CDPMessage = CDPRequest | CDPResponse | CDPEvent;
export type CDPTargetType = 'page' | 'iframe' | 'worker' | 'service_worker' | 'extension' | 'other';
export interface CDPTargetInfo {
    targetId: string;
    type: CDPTargetType;
    title: string;
    url: string;
    attached: boolean;
    browserContextId?: string;
    metadata?: Record<string, unknown>;
}
export interface CDPSessionInfo {
    sessionId: string;
    targetId: string;
}
export interface CDPMethodContext {
    bridge: CDPBridge;
    method: string;
    domain: string;
    command: string;
    sessionId?: string;
    targetId?: string;
    emitEvent: (method: string, params?: Record<string, unknown>) => void;
}
export type CDPMethodHandler = (params: Record<string, unknown>, context: CDPMethodContext) => unknown | Promise<unknown>;
export type CDPDomainHandlerMap = Record<string, CDPMethodHandler>;
export interface CDPDomainModule {
    name?: string;
    methods: CDPDomainHandlerMap;
    dispose?: () => void;
}
export interface CDPTargetRegistration {
    targetId?: string;
    type: CDPTargetType;
    title?: string;
    url?: string;
    browserContextId?: string;
    metadata?: Record<string, unknown>;
    domains?: Record<string, CDPDomainHandlerMap | CDPDomainModule>;
}
export interface CDPTransport {
    send(message: CDPResponse | CDPEvent): void;
    onMessage(handler: (raw: unknown) => void): () => void;
    close?: () => void;
}
export interface MessagePortLike {
    postMessage(data: unknown): void;
    addEventListener?(type: 'message', listener: (event: {
        data?: unknown;
    }) => void): void;
    removeEventListener?(type: 'message', listener: (event: {
        data?: unknown;
    }) => void): void;
    on?(event: 'message', listener: (data: unknown) => void): void;
    off?(event: 'message', listener: (data: unknown) => void): void;
    start?(): void;
    close?(): void;
}
export interface WebSocketLike {
    readyState?: number;
    send(data: string): void;
    addEventListener?(type: 'message' | 'close', listener: (event: {
        data?: unknown;
    }) => void): void;
    removeEventListener?(type: 'message' | 'close', listener: (event: {
        data?: unknown;
    }) => void): void;
    on?(event: 'message' | 'close', listener: (...args: unknown[]) => void): void;
    off?(event: 'message' | 'close', listener: (...args: unknown[]) => void): void;
    close?(code?: number, reason?: string): void;
}
export interface CDPBridgeOptions {
    /** Include `"jsonrpc": "2.0"` on outgoing responses and events (default: true). */
    includeJsonRpcField?: boolean;
    /** Register built-in Target.* domain commands (default: true). */
    registerBuiltInTargetDomain?: boolean;
}
export declare class CDPProtocolError extends Error {
    readonly code: number;
    readonly data?: unknown;
    constructor(code: number, message: string, data?: unknown);
}
export declare class CDPBridge {
    private readonly includeJsonRpcField;
    private readonly rootDomains;
    private readonly targets;
    private readonly sessions;
    private readonly eventListeners;
    private readonly transports;
    private defaultTargetId;
    private discoverTargets;
    private nextTargetSeq;
    private nextSessionSeq;
    private disposed;
    constructor(options?: CDPBridgeOptions);
    get isDisposed(): boolean;
    registerDomain(name: string, domain: CDPDomainHandlerMap | CDPDomainModule, targetId?: string): () => void;
    unregisterDomain(name: string, targetId?: string): boolean;
    registerMethod(fullMethod: string, handler: CDPMethodHandler, targetId?: string): () => void;
    registerTarget(registration: CDPTargetRegistration): CDPTargetInfo;
    unregisterTarget(targetId: string): boolean;
    listTargets(): CDPTargetInfo[];
    setDefaultTarget(targetId: string | undefined): void;
    attachToTarget(targetId: string): CDPSessionInfo;
    detachFromTarget(sessionId: string): boolean;
    listSessions(): CDPSessionInfo[];
    dispatch(request: CDPRequest): Promise<CDPResponse>;
    handleRawMessage(raw: unknown): Promise<CDPResponse | null>;
    emitEvent(method: string, params?: Record<string, unknown>, sessionId?: string): void;
    onEvent(listener: (event: CDPEvent) => void): () => void;
    attachTransport(transport: CDPTransport): () => void;
    /**
     * Emits a target-scoped event to every session attached to `targetId`, or
     * falls back to `fallbackSessionId` when no target or sessions are attached.
     */
    emitTargetEvent(targetId: string | undefined, method: string, params?: Record<string, unknown>, fallbackSessionId?: string): void;
    detachTransport(transport: CDPTransport): boolean;
    attachMessagePort(port: MessagePortLike, options?: {
        closeOnDetach?: boolean;
    }): () => void;
    attachWebSocket(ws: WebSocketLike, options?: {
        closeOnDetach?: boolean;
    }): () => void;
    dispose(): void;
    private registerBuiltInTargetDomain;
    private getDomainStore;
    private resolveHandler;
    private makeSuccessResponse;
    private makeErrorResponse;
    private assertNotDisposed;
}
