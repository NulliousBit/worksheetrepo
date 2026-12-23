import { VirtualDocument, VirtualDocumentFragment, VirtualElement, VirtualEvent, VirtualEventTarget, VirtualNode } from './VirtualDOM.js';
export declare class VirtualDOMException extends Error {
    static readonly INDEX_SIZE_ERR = 1;
    static readonly DOMSTRING_SIZE_ERR = 2;
    static readonly HIERARCHY_REQUEST_ERR = 3;
    static readonly WRONG_DOCUMENT_ERR = 4;
    static readonly INVALID_CHARACTER_ERR = 5;
    static readonly NO_DATA_ALLOWED_ERR = 6;
    static readonly NO_MODIFICATION_ALLOWED_ERR = 7;
    static readonly NOT_FOUND_ERR = 8;
    static readonly NOT_SUPPORTED_ERR = 9;
    static readonly INUSE_ATTRIBUTE_ERR = 10;
    static readonly INVALID_STATE_ERR = 11;
    static readonly SYNTAX_ERR = 12;
    static readonly INVALID_MODIFICATION_ERR = 13;
    static readonly NAMESPACE_ERR = 14;
    static readonly INVALID_ACCESS_ERR = 15;
    static readonly VALIDATION_ERR = 16;
    static readonly TYPE_MISMATCH_ERR = 17;
    static readonly SECURITY_ERR = 18;
    static readonly NETWORK_ERR = 19;
    static readonly ABORT_ERR = 20;
    static readonly URL_MISMATCH_ERR = 21;
    static readonly QUOTA_EXCEEDED_ERR = 22;
    static readonly TIMEOUT_ERR = 23;
    static readonly INVALID_NODE_TYPE_ERR = 24;
    static readonly DATA_CLONE_ERR = 25;
    readonly INDEX_SIZE_ERR = 1;
    readonly DOMSTRING_SIZE_ERR = 2;
    readonly HIERARCHY_REQUEST_ERR = 3;
    readonly WRONG_DOCUMENT_ERR = 4;
    readonly INVALID_CHARACTER_ERR = 5;
    readonly NO_DATA_ALLOWED_ERR = 6;
    readonly NO_MODIFICATION_ALLOWED_ERR = 7;
    readonly NOT_FOUND_ERR = 8;
    readonly NOT_SUPPORTED_ERR = 9;
    readonly INUSE_ATTRIBUTE_ERR = 10;
    readonly INVALID_STATE_ERR = 11;
    readonly SYNTAX_ERR = 12;
    readonly INVALID_MODIFICATION_ERR = 13;
    readonly NAMESPACE_ERR = 14;
    readonly INVALID_ACCESS_ERR = 15;
    readonly VALIDATION_ERR = 16;
    readonly TYPE_MISMATCH_ERR = 17;
    readonly SECURITY_ERR = 18;
    readonly NETWORK_ERR = 19;
    readonly ABORT_ERR = 20;
    readonly URL_MISMATCH_ERR = 21;
    readonly QUOTA_EXCEEDED_ERR = 22;
    readonly TIMEOUT_ERR = 23;
    readonly INVALID_NODE_TYPE_ERR = 24;
    readonly DATA_CLONE_ERR = 25;
    readonly code: number;
    constructor(message?: string, name?: string);
}
export interface VirtualDOMRectInit {
    x?: number;
    y?: number;
    width?: number;
    height?: number;
}
export interface VirtualDOMRectJSON {
    x: number;
    y: number;
    width: number;
    height: number;
    top: number;
    right: number;
    bottom: number;
    left: number;
}
export declare class VirtualDOMRectReadOnly {
    protected _x: number;
    protected _y: number;
    protected _width: number;
    protected _height: number;
    constructor(x?: number, y?: number, width?: number, height?: number);
    get x(): number;
    get y(): number;
    get width(): number;
    get height(): number;
    get top(): number;
    get right(): number;
    get bottom(): number;
    get left(): number;
    static fromRect(other?: VirtualDOMRectInit): VirtualDOMRectReadOnly;
    toJSON(): VirtualDOMRectJSON;
}
export declare class VirtualDOMRect extends VirtualDOMRectReadOnly {
    constructor(x?: number, y?: number, width?: number, height?: number);
    get x(): number;
    set x(value: number);
    get y(): number;
    set y(value: number);
    get width(): number;
    set width(value: number);
    get height(): number;
    set height(value: number);
    static fromRect(other?: VirtualDOMRectInit): VirtualDOMRect;
}
export declare class VirtualNodeList<T extends VirtualNode = VirtualNode> implements Iterable<T> {
    private readonly _getItems;
    [index: number]: T;
    constructor(source: readonly T[] | (() => readonly T[]));
    get length(): number;
    item(index: number): T | null;
    entries(): IterableIterator<[number, T]>;
    keys(): IterableIterator<number>;
    values(): IterableIterator<T>;
    forEach(callback: (value: T, key: number, parent: VirtualNodeList<T>) => void, thisArg?: unknown): void;
    [Symbol.iterator](): IterableIterator<T>;
}
export declare class VirtualHTMLCollection<T extends VirtualElement = VirtualElement> implements Iterable<T> {
    private readonly _getItems;
    [index: number]: T;
    constructor(source: readonly T[] | (() => readonly T[]));
    get length(): number;
    item(index: number): T | null;
    namedItem(name: string): T | null;
    [Symbol.iterator](): IterableIterator<T>;
}
export declare class VirtualAttr {
    readonly nodeType = 2;
    readonly name: string;
    readonly localName: string;
    readonly nodeName: string;
    readonly prefix: string | null;
    readonly namespaceURI: string | null;
    readonly specified = true;
    ownerElement: VirtualElement | null;
    private _value;
    constructor(name: string, value?: string, ownerElement?: VirtualElement | null, namespaceURI?: string | null);
    get value(): string;
    set value(next: string);
    get nodeValue(): string;
    set nodeValue(next: string);
    get textContent(): string;
    set textContent(next: string);
}
export declare class VirtualNamedNodeMap implements Iterable<VirtualAttr> {
    private readonly _element;
    private readonly _attrs;
    [index: number]: VirtualAttr;
    constructor(element?: VirtualElement | null);
    private _syncFromElement;
    get length(): number;
    item(index: number): VirtualAttr | null;
    getNamedItem(qualifiedName: string): VirtualAttr | null;
    getNamedItemNS(namespace: string | null, localName: string): VirtualAttr | null;
    setNamedItem(attr: VirtualAttr): VirtualAttr | null;
    setNamedItemNS(attr: VirtualAttr): VirtualAttr | null;
    removeNamedItem(qualifiedName: string): VirtualAttr;
    removeNamedItemNS(namespace: string | null, localName: string): VirtualAttr;
    [Symbol.iterator](): IterableIterator<VirtualAttr>;
}
export interface VirtualShadowRootInit {
    mode: 'open' | 'closed';
    delegatesFocus?: boolean;
    slotAssignment?: 'named' | 'manual';
    clonable?: boolean;
    serializable?: boolean;
}
export declare class VirtualShadowRoot extends VirtualDocumentFragment {
    readonly mode: 'open' | 'closed';
    readonly delegatesFocus: boolean;
    readonly slotAssignment: 'named' | 'manual';
    readonly clonable: boolean;
    readonly serializable: boolean;
    readonly host: VirtualElement;
    activeElement: VirtualElement | null;
    adoptedStyleSheets: unknown[];
    readonly styleSheets: unknown[];
    readonly fullscreenElement: VirtualElement | null;
    readonly pictureInPictureElement: VirtualElement | null;
    readonly pointerLockElement: VirtualElement | null;
    constructor(host: VirtualElement, init: VirtualShadowRootInit);
    get innerHTML(): string;
    set innerHTML(html: string);
    getHTML(): string;
    setHTMLUnsafe(html: string): void;
    getElementById(id: string): VirtualElement | null;
    getAnimations(): unknown[];
    elementFromPoint(_x: number, _y: number): VirtualElement | null;
    elementsFromPoint(_x: number, _y: number): VirtualElement[];
    getSelection(): null;
}
export declare class VirtualRange {
    static readonly START_TO_START = 0;
    static readonly START_TO_END = 1;
    static readonly END_TO_END = 2;
    static readonly END_TO_START = 3;
    readonly START_TO_START = 0;
    readonly START_TO_END = 1;
    readonly END_TO_END = 2;
    readonly END_TO_START = 3;
    private _startContainer;
    private _startOffset;
    private _endContainer;
    private _endOffset;
    constructor(doc?: VirtualDocument);
    get startContainer(): VirtualNode;
    get startOffset(): number;
    get endContainer(): VirtualNode;
    get endOffset(): number;
    get collapsed(): boolean;
    get commonAncestorContainer(): VirtualNode;
    private _checkOffset;
    setStart(node: VirtualNode, offset: number): void;
    setEnd(node: VirtualNode, offset: number): void;
    setStartBefore(node: VirtualNode): void;
    setStartAfter(node: VirtualNode): void;
    setEndBefore(node: VirtualNode): void;
    setEndAfter(node: VirtualNode): void;
    collapse(toStart?: boolean): void;
    selectNode(node: VirtualNode): void;
    selectNodeContents(node: VirtualNode): void;
    compareBoundaryPoints(how: number, sourceRange: VirtualRange): number;
    comparePoint(node: VirtualNode, offset: number): number;
    isPointInRange(node: VirtualNode, offset: number): boolean;
    intersectsNode(node: VirtualNode): boolean;
    deleteContents(): void;
    extractContents(): VirtualDocumentFragment;
    cloneContents(): VirtualDocumentFragment;
    insertNode(node: VirtualNode): void;
    surroundContents(newParent: VirtualNode): void;
    createContextualFragment(html: string): VirtualDocumentFragment;
    cloneRange(): VirtualRange;
    detach(): void;
    toString(): string;
    getClientRects(): VirtualDOMRect[];
    getBoundingClientRect(): VirtualDOMRect;
}
export type DOMParserSupportedType = 'text/html' | 'text/xml' | 'application/xml' | 'application/xhtml+xml' | 'image/svg+xml';
export declare class VirtualDOMParser {
    parseFromString(str: string, type: DOMParserSupportedType): VirtualDocument;
}
export declare class VirtualXMLSerializer {
    serializeToString(root: VirtualNode): string;
}
export declare class VirtualAbortSignal extends VirtualEventTarget {
    private _aborted;
    private _reason;
    onabort: ((event: VirtualEvent) => void) | null;
    get aborted(): boolean;
    get reason(): unknown;
    throwIfAborted(): void;
    static abort(reason?: unknown): VirtualAbortSignal;
    static timeout(milliseconds: number): VirtualAbortSignal;
    static any(signals: Iterable<VirtualAbortSignal>): VirtualAbortSignal;
}
export declare class VirtualAbortController {
    readonly signal: VirtualAbortSignal;
    constructor();
    abort(reason?: unknown): void;
}
export declare const VirtualNodeFilter: {
    readonly FILTER_ACCEPT: 1;
    readonly FILTER_REJECT: 2;
    readonly FILTER_SKIP: 3;
    readonly SHOW_ALL: 4294967295;
    readonly SHOW_ELEMENT: 1;
    readonly SHOW_ATTRIBUTE: 2;
    readonly SHOW_TEXT: 4;
    readonly SHOW_CDATA_SECTION: 8;
    readonly SHOW_ENTITY_REFERENCE: 16;
    readonly SHOW_ENTITY: 32;
    readonly SHOW_PROCESSING_INSTRUCTION: 64;
    readonly SHOW_COMMENT: 128;
    readonly SHOW_DOCUMENT: 256;
    readonly SHOW_DOCUMENT_TYPE: 512;
    readonly SHOW_DOCUMENT_FRAGMENT: 1024;
    readonly SHOW_NOTATION: 2048;
};
export type VirtualNodeFilterCallback = ((node: VirtualNode) => number) | {
    acceptNode(node: VirtualNode): number;
} | null;
export declare class VirtualTreeWalker {
    readonly root: VirtualNode;
    readonly whatToShow: number;
    readonly filter: VirtualNodeFilterCallback;
    currentNode: VirtualNode;
    private _active;
    constructor(root: VirtualNode, whatToShow?: number, filter?: VirtualNodeFilterCallback);
    private _filterNode;
    parentNode(): VirtualNode | null;
    private _traverseChildren;
    firstChild(): VirtualNode | null;
    lastChild(): VirtualNode | null;
    private _traverseSiblings;
    previousSibling(): VirtualNode | null;
    nextSibling(): VirtualNode | null;
    previousNode(): VirtualNode | null;
    nextNode(): VirtualNode | null;
}
