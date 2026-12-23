import { type CDPBridge, type CDPDomainModule } from '../CDPBridge.js';
export interface VirtualNodeAdapter {
    nodeId?: number;
    nodeType: number;
    nodeName: string;
    localName?: string;
    nodeValue?: string | null;
    textContent?: string | null;
    parentNode?: VirtualNodeAdapter | null;
    childNodes?: Iterable<VirtualNodeAdapter> | ArrayLike<VirtualNodeAdapter>;
    attributes?: Record<string, string> | Map<string, string> | Iterable<[string, string]>;
    style?: Record<string, string>;
    outerHTML?: string;
    getAttribute?(name: string): string | null | undefined;
    setAttribute?(name: string, value: string): void;
    removeAttribute?(name: string): void;
    remove?(): void;
    removeChild?(child: VirtualNodeAdapter): unknown;
    querySelector?(selector: string): VirtualNodeAdapter | null;
    querySelectorAll?(selector: string): Iterable<VirtualNodeAdapter> | ArrayLike<VirtualNodeAdapter>;
}
export interface VirtualCSSRuleAdapter {
    styleSheetId?: string;
    selectorText: string;
    style: Record<string, string>;
    origin?: 'injected' | 'user-agent' | 'inspector' | 'regular';
    media?: string;
}
export interface VirtualStyleSheetAdapter {
    styleSheetId: string;
    sourceURL?: string;
    origin?: 'injected' | 'user-agent' | 'inspector' | 'regular';
    text: string;
    setText?(text: string): void;
    rules?: VirtualCSSRuleAdapter[];
}
export type VirtualDocumentMutationEvent = {
    type: 'documentUpdated';
} | {
    type: 'childNodeInserted';
    parentNode: VirtualNodeAdapter;
    previousNode?: VirtualNodeAdapter | null;
    node: VirtualNodeAdapter;
} | {
    type: 'childNodeRemoved';
    parentNode: VirtualNodeAdapter;
    node: VirtualNodeAdapter;
} | {
    type: 'attributeModified';
    node: VirtualNodeAdapter;
    name: string;
    value: string;
} | {
    type: 'attributeRemoved';
    node: VirtualNodeAdapter;
    name: string;
};
export interface VirtualDocumentAdapter {
    documentURL?: string;
    baseURL?: string;
    url?: string;
    URL?: string;
    root?: VirtualNodeAdapter;
    documentElement?: VirtualNodeAdapter | null;
    nodeType?: number;
    nodeName?: string;
    childNodes?: Iterable<VirtualNodeAdapter> | ArrayLike<VirtualNodeAdapter>;
    querySelector?(selector: string, root?: VirtualNodeAdapter): VirtualNodeAdapter | null;
    querySelectorAll?(selector: string, root?: VirtualNodeAdapter): Iterable<VirtualNodeAdapter> | ArrayLike<VirtualNodeAdapter>;
    getOuterHTML?(node: VirtualNodeAdapter): string;
    setAttributeValue?(node: VirtualNodeAdapter, name: string, value: string): void;
    removeAttribute?(node: VirtualNodeAdapter, name: string): void;
    removeNode?(node: VirtualNodeAdapter): void;
    getComputedStyle?(node: VirtualNodeAdapter): Record<string, string> | Array<{
        name: string;
        value: string;
    }>;
    getMatchedRules?(node: VirtualNodeAdapter): VirtualCSSRuleAdapter[];
    getStyleSheets?(): VirtualStyleSheetAdapter[];
    getStyleSheetText?(styleSheetId: string): string | null | undefined;
    setStyleSheetText?(styleSheetId: string, text: string): void;
    subscribe?(listener: (event: VirtualDocumentMutationEvent) => void): () => void;
}
export interface CDPNode {
    nodeId: number;
    backendNodeId: number;
    nodeType: number;
    nodeName: string;
    localName: string;
    nodeValue: string;
    childNodeCount?: number;
    children?: CDPNode[];
    attributes?: string[];
    documentURL?: string;
    baseURL?: string;
}
export interface CDPCSSProperty {
    name: string;
    value: string;
    important?: boolean;
    text?: string;
}
export interface CDPCSSStyle {
    styleSheetId?: string;
    cssProperties: CDPCSSProperty[];
    shorthandEntries: Array<{
        name: string;
        value: string;
    }>;
    cssText: string;
}
export interface CDPSourceRange {
    startLine: number;
    startColumn: number;
    endLine: number;
    endColumn: number;
}
export interface CDPStyleDeclarationEdit {
    styleSheetId: string;
    range?: CDPSourceRange;
    text: string;
}
export interface DomCssDomainOptions {
    targetId?: string;
    sessionId?: string;
}
export interface DomCssRegistration {
    dom: CDPDomainModule;
    css: CDPDomainModule;
    notifyMutation: (event: VirtualDocumentMutationEvent) => void;
    dispose: () => void;
}
export declare function registerDomCssDomains(bridge: CDPBridge, doc: VirtualDocumentAdapter, options?: DomCssDomainOptions): DomCssRegistration;
