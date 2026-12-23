import { ScopedStyleEngine, type ComputedStyleResult, type MatchedRule, type ViewportMediaEnv } from './ScopedCSS.js';
import { VirtualDocument, VirtualElement, VirtualEvent } from './VirtualDOM.js';
export interface VirtualFetchResponse {
    ok: boolean;
    status: number;
    text(): Promise<string>;
}
export type VirtualFetchTransport = (url: string, init?: {
    signal?: AbortSignal;
    headers?: Record<string, string>;
}) => Promise<VirtualFetchResponse>;
export interface VirtualPageOptions {
    html?: string;
    fetch?: VirtualFetchTransport;
    allowHostNetwork?: boolean;
    loadStylesheets?: boolean;
    viewport?: Partial<ViewportMediaEnv>;
    instanceId?: string;
    resolveUrl?: (rawUrl: string, baseUrl?: string) => string;
}
export interface VirtualPage {
    readonly url: string;
    readonly origin: string;
    readonly instanceId: string;
    readonly document: VirtualDocument;
    readonly styles: ScopedStyleEngine;
    readonly isDisposed: boolean;
    querySelector(selector: string): VirtualElement | null;
    querySelectorAll(selector: string): VirtualElement[];
    getElementById(id: string): VirtualElement | null;
    getElementsByClassName(classNames: string): VirtualElement[];
    getElementsByTagName(tagName: string): VirtualElement[];
    getComputedStyle(element: VirtualElement): ComputedStyleResult;
    getMatchedRules(element: VirtualElement): MatchedRule[];
    dispatchEvent(target: VirtualElement | VirtualDocument, event: VirtualEvent): boolean;
    addStyleSheet(css: string, baseUrl?: string): number;
    serialize(): string;
    dispose(): void;
}
export declare function createVirtualPage(url: string, options?: VirtualPageOptions): Promise<VirtualPage>;
