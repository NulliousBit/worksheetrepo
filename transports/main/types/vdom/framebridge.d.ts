export interface FramePortEventLike {
    readonly data: unknown;
    readonly ports?: readonly FramePortLike[];
}
export interface FramePortLike {
    postMessage(message: unknown, transfer?: Transferable[]): void;
    start?(): void;
    close(): void;
    onmessage?: ((event: any) => void) | null;
    addEventListener?(type: 'message', listener: (event: any) => void): void;
    removeEventListener?(type: 'message', listener: (event: any) => void): void;
}
export interface FramePostMessageEvent {
    readonly type: 'message';
    readonly data: unknown;
    readonly origin: string;
    readonly source: VirtualFrameProxy | null;
    readonly ports: readonly FramePortLike[];
    readonly lastEventId: string;
}
export type FrameMessageListener = (event: FramePostMessageEvent) => void;
export interface VirtualFrameProxyOptions {
    frameId: string;
    origin: string;
    port?: FramePortLike | null;
    parent?: VirtualFrameProxy | null;
    localOrigin?: string | null;
    onLocalDispatch?: (message: unknown, transfer?: Transferable[]) => void;
}
export interface FrameMessageRouterOptions {
    localFrameId?: string;
    localOrigin?: string | null;
}
export interface VirtualWindowNodeSpec {
    frameId: string;
    origin: string;
    port?: FramePortLike | null;
    localOrigin?: string | null;
    children?: VirtualWindowNodeSpec[];
}
export interface VirtualWindowHierarchy {
    readonly top: VirtualFrameProxy;
    readonly framesById: ReadonlyMap<string, VirtualFrameProxy>;
    getFrame(frameId: string): VirtualFrameProxy | null;
    addChild(parentFrameId: string, spec: VirtualWindowNodeSpec): VirtualFrameProxy;
    removeFrame(frameId: string): boolean;
    dispose(): void;
}
export declare class VirtualFrameProxy {
    readonly frameId: string;
    readonly origin: string;
    private readonly normalizedPeerOrigin;
    private readonly localOrigin;
    private port;
    private _parent;
    private readonly childFrames;
    private readonly onLocalDispatch?;
    private _closed;
    constructor(options: VirtualFrameProxyOptions);
    get closed(): boolean;
    get length(): number;
    get frames(): readonly VirtualFrameProxy[];
    get self(): VirtualFrameProxy;
    get window(): VirtualFrameProxy;
    get parent(): VirtualFrameProxy;
    get top(): VirtualFrameProxy;
    setParent(parent: VirtualFrameProxy | null): void;
    attachPort(port: FramePortLike | null): void;
    addChild(child: VirtualFrameProxy): void;
    removeChild(child: VirtualFrameProxy): boolean;
    postMessage(message: unknown, targetOrigin: string, transfer?: Transferable[]): void;
    close(): void;
    dispose(): void;
}
export declare class FrameMessageRouter {
    readonly localFrameId: string;
    readonly localOrigin: string | null;
    private readonly ports;
    private readonly listeners;
    private disposed;
    constructor(options?: FrameMessageRouterOptions);
    get isDisposed(): boolean;
    get peerCount(): number;
    attachPort(peerId: string, peerOrigin: string, port: FramePortLike, peerProxy?: VirtualFrameProxy): VirtualFrameProxy;
    detachPort(peerId: string): boolean;
    getPeer(peerId: string): VirtualFrameProxy | null;
    /**
     * Handles a WorkerPool control message (binary WireProtocol frame or plain
     * object fallback) for PORT_CONNECT / PORT_DISCONNECT. Returns true if the
     * message was handled as a port control message.
     */
    handleWorkerMessage(rawData: unknown, ports?: readonly FramePortLike[]): boolean;
    addEventListener(type: 'message', listener: FrameMessageListener): void;
    removeEventListener(type: 'message', listener: FrameMessageListener): void;
    onMessage(listener: FrameMessageListener): () => void;
    dispose(): void;
}
export declare function createVirtualWindowHierarchy(rootSpec?: VirtualWindowNodeSpec): VirtualWindowHierarchy;
