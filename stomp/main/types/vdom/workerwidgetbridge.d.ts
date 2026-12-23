import { VirtualMessagePort } from '../realm/mdnIndexedDbAndWorkers.js';
export declare const WIDGET_BRIDGE_KIND: {
    readonly FRAME_POST_MESSAGE: "WIDGET_FRAME_POST_MESSAGE";
    readonly PORT_MESSAGE: "WIDGET_PORT_MESSAGE";
    readonly PORT_CLOSE: "WIDGET_PORT_CLOSE";
};
export type WidgetBridgeDirection = 'parent-to-child' | 'child-to-parent' | 'sibling-to-sibling';
export interface WidgetFramePostMessageEnvelope {
    readonly kind: typeof WIDGET_BRIDGE_KIND.FRAME_POST_MESSAGE;
    readonly type: typeof WIDGET_BRIDGE_KIND.FRAME_POST_MESSAGE;
    readonly direction: WidgetBridgeDirection;
    readonly nodeId: number;
    readonly targetNodeId?: number;
    readonly targetFrameName?: string;
    readonly data: unknown;
    readonly sourceOrigin: string;
    readonly targetOrigin: string;
    readonly portIds: readonly string[];
}
export interface WidgetPortMessageEnvelope {
    readonly kind: typeof WIDGET_BRIDGE_KIND.PORT_MESSAGE;
    readonly type: typeof WIDGET_BRIDGE_KIND.PORT_MESSAGE;
    readonly direction: WidgetBridgeDirection;
    readonly nodeId: number;
    readonly targetNodeId?: number;
    readonly targetFrameName?: string;
    readonly portId: string;
    readonly data: unknown;
    readonly portIds: readonly string[];
}
export interface WidgetPortCloseEnvelope {
    readonly kind: typeof WIDGET_BRIDGE_KIND.PORT_CLOSE;
    readonly type: typeof WIDGET_BRIDGE_KIND.PORT_CLOSE;
    readonly direction: WidgetBridgeDirection;
    readonly nodeId: number;
    readonly targetNodeId?: number;
    readonly targetFrameName?: string;
    readonly portId: string;
}
export type WidgetBridgeEnvelope = WidgetFramePostMessageEnvelope | WidgetPortMessageEnvelope | WidgetPortCloseEnvelope;
export interface ParsedPostMessageArgs {
    readonly targetOrigin: string;
    readonly transfer: readonly unknown[];
}
export interface WidgetPortMessageEventLike {
    readonly data?: unknown;
    readonly ports?: readonly unknown[];
}
export interface WidgetPortLike {
    postMessage(data: unknown, transfer?: unknown[]): void;
    start?(): void;
    close?(): void;
    addEventListener?(type: string, listener: (ev: any) => void): void;
    removeEventListener?(type: string, listener: (ev: any) => void): void;
    onmessage?: ((ev: any) => void) | null;
}
export interface PresentationElementLike {
    readonly attributes?: ArrayLike<{
        name: string;
        value: string;
    }>;
    getAttribute?(name: string): string | null;
    setAttribute(name: string, value: string): void;
    removeAttribute?(name: string): void;
    readonly style: {
        cssText?: string;
        getPropertyValue?(name: string): string;
        setProperty(name: string, value: string, priority?: string): void;
        removeProperty?(name: string): string | void;
    };
}
export interface WidgetPostMessageRelayOptions {
    readonly ownerId: string;
    readonly sendEnvelope: (envelope: WidgetBridgeEnvelope) => void;
}
export declare function normalizeOrigin(input: string): string;
export declare function parsePostMessageArgs(targetOriginOrOptions: string | {
    targetOrigin?: string;
    transfer?: readonly unknown[];
} | undefined, transferArg?: readonly unknown[]): ParsedPostMessageArgs;
export declare function matchesTargetOrigin(targetOrigin: string, senderOrigin: string, receiverOrigin: string): boolean;
export declare function safeCloneWidgetPayload(value: unknown): unknown;
export declare function isWidgetPortLike(value: unknown): value is WidgetPortLike;
/**
 * Preserves the `#fragment` (`location.hash`) from `requestedUrl` onto
 * `finalUrl` when `finalUrl` (typically from an HTTP response URL) lacks one.
 * Required by hCaptcha (`hcaptcha.html#frame=checkbox&...`) and hash-routed
 * widget frames.
 */
export declare function preserveUrlFragment(requestedUrl: string, finalUrl: string): string;
/**
 * Normalizes an HTML `width` or `height` presentation attribute (e.g. `"304"`,
 * `"304px"`, `"100%"`, `"0"`) into a CSS length string.
 */
export declare function normalizeDimensionAttr(raw: string): string | null;
/**
 * Syncs a single iframe HTML presentation attribute (`width`, `height`,
 * `frameborder`, `scrolling`) onto the replacement container's CSS style
 * without clobbering an explicit inline `style` declaration.
 */
export declare function syncIframePresentationAttribute(targetEl: PresentationElementLike, attrName: string, value: string | null, explicitInlineStyle?: string | null): void;
/**
 * Copies presentation and identity attributes from a replaced `<template>`
 * iframe placeholder onto its mounted `<div data-stomp-child-viewport>`
 * container so widget geometry (`width`, `height`, inline `style`, `class`,
 * `id`, `frameborder`) is preserved verbatim.
 */
export declare function copyIframePresentationAttributes(sourceEl: PresentationElementLike, targetEl: PresentationElementLike): void;
export declare function isWidgetBridgeEnvelope(value: unknown): value is WidgetBridgeEnvelope;
/**
 * Bidirectional `postMessage` + `MessageChannel`/`MessagePort` relay between
 * a parent worker and its virtualized child iframe workers.
 *
 * Works identically across real Web Workers and in-process runtimes because
 * transferred `VirtualMessagePort` instances are bridged via structured wire
 * envelopes (`WIDGET_PORT_MESSAGE` / `WIDGET_PORT_CLOSE`).
 */
export declare class WidgetPostMessageRelay {
    private readonly ownerId;
    private readonly sendEnvelope;
    private readonly portsById;
    private portSeq;
    private disposed;
    constructor(options: WidgetPostMessageRelayOptions);
    get activePortCount(): number;
    sendFramePostMessage(params: {
        direction: WidgetBridgeDirection;
        nodeId: number;
        targetNodeId?: number;
        targetFrameName?: string;
        message: unknown;
        sourceOrigin: string;
        targetOriginOrOptions?: string | {
            targetOrigin?: string;
            transfer?: readonly unknown[];
        };
        transfer?: readonly unknown[];
    }): void;
    /**
     * Materializes local `VirtualMessagePort`s for an incoming
     * `WIDGET_FRAME_POST_MESSAGE` envelope. The returned array is passed as
     * `event.ports` to the receiving window's `'message'` listeners.
     */
    receiveFramePostMessage(envelope: WidgetFramePostMessageEnvelope, receiverOrigin: string): {
        readonly deliver: boolean;
        readonly data: unknown;
        readonly origin: string;
        readonly ports: readonly VirtualMessagePort[];
    };
    handlePortEnvelope(envelope: WidgetPortMessageEnvelope | WidgetPortCloseEnvelope): boolean;
    disposePeer(direction: WidgetBridgeDirection, nodeId: number): void;
    dispose(): void;
    private registerOutboundPorts;
    private materializeInboundPorts;
    private attachBridgedPort;
    private closeBridgedPort;
}
