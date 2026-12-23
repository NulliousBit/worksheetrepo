import { type SelectorElement } from './SelectorEngine.js';
export declare const NODE_TYPE: {
    readonly ELEMENT_NODE: 1;
    readonly TEXT_NODE: 3;
    readonly COMMENT_NODE: 8;
    readonly DOCUMENT_NODE: 9;
    readonly DOCUMENT_FRAGMENT_NODE: 11;
};
export declare const EVENT_PHASE: {
    readonly NONE: 0;
    readonly CAPTURING_PHASE: 1;
    readonly AT_TARGET: 2;
    readonly BUBBLING_PHASE: 3;
};
export interface VirtualEventInit {
    bubbles?: boolean;
    cancelable?: boolean;
    composed?: boolean;
}
export interface VirtualCustomEventInit<T = unknown> extends VirtualEventInit {
    detail?: T;
}
export interface CallSiteLike {
    toString(): string;
}
export declare class VirtualEvent {
    readonly type: string;
    readonly bubbles: boolean;
    readonly cancelable: boolean;
    readonly composed: boolean;
    readonly timeStamp: number;
    readonly isTrusted: boolean;
    target: VirtualEventTarget | null;
    currentTarget: VirtualEventTarget | null;
    eventPhase: number;
    defaultPrevented: boolean;
    constructor(type: string, init?: VirtualEventInit);
    get cancelBubble(): boolean;
    set cancelBubble(value: boolean);
    stopPropagation(): void;
    stopImmediatePropagation(): void;
    preventDefault(): void;
    composedPath(): VirtualEventTarget[];
}
export declare class VirtualCustomEvent<T = unknown> extends VirtualEvent {
    readonly detail: T;
    constructor(type: string, init?: VirtualCustomEventInit<T>);
}
export interface VirtualToggleEventInit extends VirtualEventInit {
    oldState?: string;
    newState?: string;
}
export declare class VirtualToggleEvent extends VirtualEvent {
    readonly oldState: string;
    readonly newState: string;
    constructor(type: string, init?: VirtualToggleEventInit);
}
export type VirtualEventListener = ((event: VirtualEvent) => void) | {
    handleEvent(event: VirtualEvent): void;
};
export interface AddEventListenerOptionsLike {
    capture?: boolean;
    once?: boolean;
    passive?: boolean;
}
export declare class VirtualEventTarget {
    private listeners;
    private resolveStackUrl;
    addEventListener(type: string, listener: VirtualEventListener | null, options?: boolean | AddEventListenerOptionsLike): void;
    removeEventListener(type: string, listener: VirtualEventListener | null, options?: boolean | {
        capture?: boolean;
    }): void;
    dispatchEvent(event: VirtualEvent): boolean;
}
export interface VirtualMutationRecord {
    readonly type: 'childList' | 'attributes' | 'characterData';
    readonly target: VirtualNode;
    readonly addedNodes: readonly VirtualNode[];
    readonly removedNodes: readonly VirtualNode[];
    readonly previousSibling: VirtualNode | null;
    readonly nextSibling: VirtualNode | null;
    readonly attributeName: string | null;
    readonly attributeNamespace?: string | null;
    readonly oldValue: string | null;
}
export interface VirtualMutationObserverInit {
    childList?: boolean;
    attributes?: boolean;
    characterData?: boolean;
    subtree?: boolean;
    attributeOldValue?: boolean;
    characterDataOldValue?: boolean;
    attributeFilter?: string[];
}
export type VirtualMutationCallback = (records: VirtualMutationRecord[], observer: VirtualMutationObserver) => void;
export declare class VirtualMutationObserver {
    private readonly callback;
    private queue;
    private scheduled;
    private registrations;
    constructor(callback: VirtualMutationCallback);
    observe(target: VirtualNode, options?: VirtualMutationObserverInit): void;
    disconnect(): void;
    takeRecords(): VirtualMutationRecord[];
}
export interface VirtualDOMRect {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
    readonly top: number;
    readonly right: number;
    readonly bottom: number;
    readonly left: number;
}
export type DocumentMutationEvent = {
    kind: 'createElement';
    nodeId: number;
    tagName: string;
} | {
    kind: 'createText';
    nodeId: number;
    data: string;
} | {
    kind: 'setAttribute';
    nodeId: number;
    name: string;
    value: string;
} | {
    kind: 'removeAttribute';
    nodeId: number;
    name: string;
} | {
    kind: 'append';
    parentId: number;
    childId: number;
} | {
    kind: 'insertBefore';
    parentId: number;
    childId: number;
    refId: number;
} | {
    kind: 'remove';
    parentId: number;
    childId: number;
} | {
    kind: 'setText';
    nodeId: number;
    data: string;
} | {
    kind: 'setStyle';
    nodeId: number;
    name: string;
    value: string;
} | {
    kind: 'customElementDefined';
    nodeId: number;
};
export interface VirtualGeometryMetrics {
    x: number;
    y: number;
    width: number;
    height: number;
    top?: number;
    left?: number;
    right?: number;
    bottom?: number;
    clientWidth?: number;
    clientHeight?: number;
    scrollWidth?: number;
    scrollHeight?: number;
    offsetWidth?: number;
    offsetHeight?: number;
    offsetTop?: number;
    offsetLeft?: number;
    scrollTop?: number;
    scrollLeft?: number;
}
export type DocumentMutationSink = (event: DocumentMutationEvent) => void;
export type GeometryReader = (nodeId: number) => VirtualGeometryMetrics | null;
export interface CustomElementLifecycleHooks {
    onConnected?(el: VirtualElement): void;
    onDisconnected?(el: VirtualElement): void;
    onAttributeChanged?(el: VirtualElement, name: string, oldValue: string | null, newValue: string | null): void;
}
export interface VirtualShadowRootInit {
    mode: 'open' | 'closed';
    delegatesFocus?: boolean;
    slotAssignment?: 'named' | 'manual';
    clonable?: boolean;
    serializable?: boolean;
}
export declare abstract class VirtualNode extends VirtualEventTarget {
    readonly nodeId: number;
    abstract readonly nodeType: number;
    abstract readonly nodeName: string;
    protected constructor(ownerDocument: VirtualDocument | null, nodeId: number);
    get ownerDocument(): VirtualDocument | null;
    get parentNode(): VirtualNode | null;
    get childNodes(): VirtualNode[];
    get baseURI(): string;
    getRootNode(options?: {
        composed?: boolean;
    }): VirtualNode;
    get parentElement(): VirtualElement | null;
    get firstChild(): VirtualNode | null;
    get lastChild(): VirtualNode | null;
    get previousSibling(): VirtualNode | null;
    get nextSibling(): VirtualNode | null;
    get isConnected(): boolean;
    hasChildNodes(): boolean;
    contains(other: VirtualNode | null): boolean;
    get textContent(): string;
    set textContent(value: string);
    abstract cloneNode(deep?: boolean): VirtualNode;
    private assertSameDocument;
    appendChild<T extends VirtualNode>(node: T): T;
    private _reindexChildren;
    insertBefore<T extends VirtualNode>(node: T, referenceNode?: VirtualNode | null | undefined): T;
    removeChild<T extends VirtualNode>(child: T): T;
    replaceChild<T extends VirtualNode>(newChild: VirtualNode, oldChild: T): T;
    append(...nodes: (VirtualNode | string)[]): void;
    prepend(...nodes: (VirtualNode | string)[]): void;
    before(...nodes: (VirtualNode | string)[]): void;
    after(...nodes: (VirtualNode | string)[]): void;
    replaceWith(...nodes: (VirtualNode | string)[]): void;
    remove(): void;
}
export declare class VirtualText extends VirtualNode {
    readonly nodeType: 3;
    readonly nodeName = "#text";
    private _data;
    constructor(ownerDocument: VirtualDocument, nodeId: number, data: string);
    get data(): string;
    get nodeValue(): string;
    set nodeValue(value: string | null);
    set data(value: string);
    get assignedSlot(): VirtualElement | null;
    cloneNode(): VirtualText;
}
export declare class VirtualComment extends VirtualNode {
    readonly nodeType: 8;
    readonly nodeName = "#comment";
    private _data;
    constructor(ownerDocument: VirtualDocument, nodeId: number, data: string);
    get data(): string;
    get nodeValue(): string;
    set nodeValue(value: string | null);
    set data(value: string);
    cloneNode(): VirtualComment;
}
export declare class VirtualDocumentFragment extends VirtualNode {
    readonly nodeType: 11;
    readonly nodeName = "#document-fragment";
    constructor(ownerDocument: VirtualDocument, nodeId: number);
    get children(): VirtualElement[];
    get childElementCount(): number;
    get firstElementChild(): VirtualElement | null;
    get lastElementChild(): VirtualElement | null;
    querySelector(selector: string): VirtualElement | null;
    querySelectorAll(selector: string): VirtualElement[];
    cloneNode(deep?: boolean): VirtualDocumentFragment;
}
export declare class VirtualShadowRoot extends VirtualDocumentFragment {
    readonly mode: 'open' | 'closed';
    readonly host: VirtualElement;
    readonly delegatesFocus: boolean;
    readonly slotAssignment: 'named' | 'manual';
    readonly clonable: boolean;
    readonly serializable: boolean;
    private _adoptedStyleSheets;
    constructor(ownerDocument: VirtualDocument, nodeId: number, host: VirtualElement, init: VirtualShadowRootInit);
    get adoptedStyleSheets(): unknown[];
    set adoptedStyleSheets(value: unknown[]);
    get fullscreenElement(): VirtualElement | null;
    get pointerLockElement(): VirtualElement | null;
    get pictureInPictureElement(): VirtualElement | null;
    get styleSheets(): unknown[];
    get activeElement(): VirtualElement | null;
    getElementById(id: string): VirtualElement | null;
    get innerHTML(): string;
    set innerHTML(html: string);
}
export declare class VirtualTokenList implements Iterable<string> {
    private readonly element;
    constructor(element: VirtualElement);
    private getTokens;
    private setTokens;
    get length(): number;
    get value(): string;
    set value(v: string);
    item(index: number): string | null;
    contains(token: string): boolean;
    add(...tokens: string[]): void;
    remove(...tokens: string[]): void;
    toggle(token: string, force?: boolean): boolean;
    replace(oldToken: string, newToken: string): boolean;
    toString(): string;
    [Symbol.iterator](): Iterator<string>;
}
export interface StylePropertyEntry {
    value: string;
    important: boolean;
}
export declare class VirtualStyleDeclaration {
    private readonly element;
    private props;
    private syncing;
    constructor(element: VirtualElement);
    private syncToAttribute;
    get length(): number;
    item(index: number): string;
    get cssText(): string;
    set cssText(text: string);
    setProperty(name: string, value: string, priority?: string): void;
    getPropertyValue(name: string): string;
    getPropertyPriority(name: string): string;
    removeProperty(name: string): string;
    entries(): IterableIterator<[string, StylePropertyEntry]>;
    [key: string]: any;
}
export interface VirtualDocumentTimelineOptions {
    originTime?: number;
}
export declare class VirtualDocumentTimeline {
    readonly originTime: number;
    constructor(options?: VirtualDocumentTimelineOptions);
    get currentTime(): number | null;
}
export interface VirtualKeyframeEffectOptions {
    id?: string;
    duration?: number | 'auto';
    delay?: number;
    endDelay?: number;
    iterations?: number;
    iterationStart?: number;
    direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
    easing?: string;
    fill?: 'none' | 'forwards' | 'backwards' | 'both' | 'auto';
    composite?: 'replace' | 'add' | 'accumulate';
    pseudoElement?: string | null;
}
export declare class VirtualKeyframeEffect {
    target: VirtualElement | null;
    pseudoElement: string | null;
    composite: 'replace' | 'add' | 'accumulate';
    private _keyframes;
    private _timing;
    constructor(target: VirtualElement | null, keyframes: Record<string, unknown>[] | Record<string, unknown> | null, options?: number | VirtualKeyframeEffectOptions);
    getKeyframes(): Record<string, unknown>[];
    setKeyframes(keyframes: Record<string, unknown>[] | Record<string, unknown> | null): void;
    getTiming(): Record<string, unknown>;
    getComputedTiming(): Record<string, unknown>;
    updateTiming(timing?: Record<string, unknown>): void;
}
export declare class VirtualAnimation extends VirtualEventTarget {
    id: string;
    effect: VirtualKeyframeEffect | null;
    timeline: VirtualDocumentTimeline | null;
    startTime: number | null;
    currentTime: number | null;
    playbackRate: number;
    playState: 'idle' | 'running' | 'paused' | 'finished';
    replaceState: 'active' | 'removed' | 'persisted';
    onfinish: ((ev: VirtualEvent) => void) | null;
    oncancel: ((ev: VirtualEvent) => void) | null;
    onremove: ((ev: VirtualEvent) => void) | null;
    private _finishedPromise;
    private _resolveFinished;
    private _rejectFinished;
    private _readyPromise;
    private _finishTimer;
    private _cancelled;
    constructor(effect?: VirtualKeyframeEffect | null, timeline?: VirtualDocumentTimeline | null);
    private _scheduleAutoFinish;
    get finished(): Promise<VirtualAnimation>;
    get ready(): Promise<VirtualAnimation>;
    play(): void;
    pause(): void;
    finish(): void;
    cancel(): void;
    reverse(): void;
    persist(): void;
    commitStyles(): void;
    updatePlaybackRate(rate: number): void;
}
export declare class VirtualSVGAnimatedString {
    readonly [Symbol.toStringTag] = "SVGAnimatedString";
    private readonly el;
    constructor(el: VirtualElement);
    get baseVal(): string;
    set baseVal(value: string);
    get animVal(): string;
    toString(): string;
}
export declare class VirtualElement extends VirtualNode implements SelectorElement {
    readonly nodeType: 1;
    readonly localName: string;
    readonly tagName: string;
    readonly nodeName: string;
    readonly content: VirtualDocumentFragment | undefined;
    private readonly attrs;
    private _classList;
    private _svgClassName;
    private _style;
    private _dataset;
    private _liveValue;
    private _liveValueDirty;
    private _liveChecked;
    private _liveCheckedDirty;
    private _liveSelected;
    private _liveSelectedDirty;
    private _liveSelectedIndexExplicit;
    private _liveScrollTop;
    private _liveScrollLeft;
    private _liveScrollTopDirty;
    private _liveScrollLeftDirty;
    private _animations;
    constructor(ownerDocument: VirtualDocument, nodeId: number, tagName: string, namespaceURI?: string | null);
    get namespaceURI(): string | null;
    get shadowRoot(): VirtualShadowRoot | null;
    get slot(): string;
    set slot(value: string);
    get assignedSlot(): VirtualElement | null;
    attachShadow(init: VirtualShadowRootInit): VirtualShadowRoot;
    focus(): void;
    blur(): void;
    requestPointerLock(options?: unknown): Promise<void>;
    requestFullscreen(options?: unknown): Promise<void>;
    get id(): string;
    set id(value: string);
    get className(): any;
    set className(value: any);
    get value(): string;
    set value(val: string);
    get checked(): boolean;
    set checked(val: boolean);
    get selected(): boolean;
    set selected(val: boolean);
    get disabled(): boolean;
    set disabled(val: boolean);
    get hidden(): boolean;
    set hidden(val: boolean);
    get readOnly(): boolean;
    set readOnly(val: boolean);
    get type(): string;
    set type(val: string);
    get name(): string;
    set name(val: string);
    get href(): any;
    set href(val: any);
    get src(): string;
    set src(val: string);
    get alt(): string;
    set alt(val: string);
    get placeholder(): string;
    set placeholder(val: string);
    get tabIndex(): number;
    set tabIndex(val: number);
    get title(): string;
    set title(val: string);
    get options(): VirtualElement[];
    get selectedIndex(): number;
    set selectedIndex(val: number);
    private _collectFormElements;
    get elements(): VirtualHTMLFormControlsCollection;
    requestSubmit(submitter?: VirtualElement | null): void;
    get form(): VirtualElement | null;
    get classList(): VirtualTokenList;
    get style(): VirtualStyleDeclaration;
    set style(value: string | null);
    get dataset(): Record<string, string>;
    get _attrMap(): ReadonlyMap<string, string>;
    get attributes(): ReadonlyMap<string, string>;
    hasClass(token: string): boolean;
    getAttribute(name: string): string | null;
    hasAttribute(name: string): boolean;
    getAttributeNames(): string[];
    setAttribute(name: string, value: string): void;
    removeAttribute(name: string): void;
    toggleAttribute(name: string, force?: boolean): boolean;
    get children(): VirtualElement[];
    get childElementCount(): number;
    get firstElementChild(): VirtualElement | null;
    get lastElementChild(): VirtualElement | null;
    get previousElementSibling(): VirtualElement | null;
    get nextElementSibling(): VirtualElement | null;
    get innerText(): string;
    set innerText(value: string);
    get innerHTML(): string;
    set innerHTML(html: string);
    get outerHTML(): string;
    set outerHTML(html: string);
    insertAdjacentHTML(position: string, html: string): void;
    insertAdjacentElement(position: string, element: VirtualElement): VirtualElement | null;
    insertAdjacentText(position: string, text: string): void;
    matches(selector: string): boolean;
    closest(selector: string): VirtualElement | null;
    querySelector(selector: string): VirtualElement | null;
    querySelectorAll(selector: string): VirtualElement[];
    getElementsByClassName(classNames: string): VirtualElement[];
    getElementsByTagName(tagName: string): VirtualElement[];
    getBoundingClientRect(): VirtualDOMRect;
    get offsetWidth(): number;
    get offsetHeight(): number;
    get clientWidth(): number;
    get clientHeight(): number;
    get offsetTop(): number;
    get offsetLeft(): number;
    get scrollWidth(): number;
    get scrollHeight(): number;
    get scrollTop(): number;
    set scrollTop(value: number);
    get scrollLeft(): number;
    set scrollLeft(value: number);
    animate(keyframes: Record<string, unknown>[] | Record<string, unknown> | null, options?: number | VirtualKeyframeEffectOptions): VirtualAnimation;
    getAnimations(options?: {
        subtree?: boolean;
    }): VirtualAnimation[];
    cloneNode(deep?: boolean): VirtualElement;
    private _capturedPointers;
    get popover(): 'auto' | 'manual' | null;
    set popover(value: string | null);
    showPopover(options?: {
        source?: VirtualElement | null;
    }): void;
    hidePopover(): void;
    togglePopover(options?: boolean | {
        force?: boolean;
        source?: VirtualElement | null;
    }): boolean;
    setPointerCapture(pointerId: number): void;
    releasePointerCapture(pointerId: number): void;
    hasPointerCapture(pointerId: number): boolean;
    checkVisibility(options?: {
        checkOpacity?: boolean;
        checkVisibilityCSS?: boolean;
        opacityProperty?: boolean;
        visibilityProperty?: boolean;
        contentVisibilityAuto?: boolean;
    }): boolean;
}
export interface VirtualDocumentOptions {
    url?: string;
}
export declare class VirtualDocument extends VirtualNode {
    readonly nodeType: 9;
    readonly nodeName = "#document";
    url: string;
    origin: string;
    readyState: 'loading' | 'interactive' | 'complete';
    adoptedStyleSheets: unknown[];
    private nextNodeId;
    private _timeline;
    private readonly idIndex;
    private readonly nodesById;
    private readonly detachedNodesById;
    private readonly detachedStrongFallback;
    private readonly detachedRegistry;
    private mutationSink;
    private geometryReader;
    private customElementHooks;
    _onFocusChange: ((nodeId: number, focused: boolean) => void) | null;
    _onValueChange: ((nodeId: number, value: string) => void) | null;
    _suppressHostFocusSync: boolean;
    _suppressHostValueSync: boolean;
    private _templateContentsOwnerDoc;
    private _lastEmittedTitle;
    private readonly pendingRemovedFromHost;
    private disposed;
    constructor(options?: VirtualDocumentOptions);
    get baseURI(): string;
    get isDisposed(): boolean;
    get timeline(): VirtualDocumentTimeline;
    getAnimations(): VirtualAnimation[];
    get activeElement(): VirtualElement | null;
    get pointerLockElement(): VirtualElement | null;
    get fullscreenElement(): VirtualElement | null;
    get fullscreenEnabled(): boolean;
    exitPointerLock(): void;
    exitFullscreen(): Promise<void>;
    private allocateId;
    private registerDetachedNode;
    private promoteNodeToConnected;
    private demoteNodeToDetached;
    setShadowAdoptedStyleSheetsHook(cb: ((sr: VirtualShadowRoot) => void) | null): void;
    _createShadowRoot(host: VirtualElement, init: VirtualShadowRootInit): VirtualShadowRoot;
    setMutationSink(sink: DocumentMutationSink | null): void;
    setGeometryReader(reader: GeometryReader | null): void;
    setCustomElementHooks(hooks: CustomElementLifecycleHooks | null): void;
    getNodeById(nodeId: number): VirtualNode | null;
    get documentElement(): VirtualElement | null;
    get children(): VirtualElement[];
    get childElementCount(): number;
    get firstElementChild(): VirtualElement | null;
    get lastElementChild(): VirtualElement | null;
    get head(): VirtualElement | null;
    get body(): VirtualElement | null;
    get title(): string;
    set title(value: string);
    createElement(tagName: string): VirtualElement;
    createElementNS(namespaceURI: string | null, qualifiedName: string): VirtualElement;
    importNode<T extends VirtualNode>(node: T, deep?: boolean): T;
    adoptNode<T extends VirtualNode>(node: T): T;
    createTextNode(data: string): VirtualText;
    createComment(data: string): VirtualComment;
    createDocumentFragment(): VirtualDocumentFragment;
    createMutationObserver(callback: VirtualMutationCallback): VirtualMutationObserver;
    getElementById(id: string): VirtualElement | null;
    getElementsByClassName(classNames: string): VirtualElement[];
    getElementsByTagName(tagName: string): VirtualElement[];
    querySelector(selector: string): VirtualElement | null;
    querySelectorAll(selector: string): VirtualElement[];
    parseHTML(html: string): this;
    serialize(): string;
    cloneNode(deep?: boolean): VirtualDocument;
    dispose(): void;
}
export declare function serializeNode(node: VirtualNode): string;
export declare function serializeChildren(node: VirtualNode): string;
export declare function parseHTMLFragment(html: string, doc: VirtualDocument, contextNamespace?: string | null): VirtualDocumentFragment;
export declare function parseHTMLDocument(html: string, url?: string): VirtualDocument;
export declare class VirtualRadioNodeList implements Iterable<VirtualElement> {
    private readonly _getItems;
    [index: number]: VirtualElement;
    constructor(source: readonly VirtualElement[] | (() => readonly VirtualElement[]));
    get length(): number;
    item(index: number): VirtualElement | null;
    get value(): string;
    set value(val: string);
    forEach(callback: (value: VirtualElement, key: number, parent: VirtualRadioNodeList) => void, thisArg?: unknown): void;
    entries(): IterableIterator<[number, VirtualElement]>;
    keys(): IterableIterator<number>;
    values(): IterableIterator<VirtualElement>;
    [Symbol.iterator](): IterableIterator<VirtualElement>;
}
export declare class VirtualHTMLFormControlsCollection implements Iterable<VirtualElement> {
    private readonly _getItems;
    [index: number]: VirtualElement;
    [name: string]: unknown;
    constructor(source: readonly VirtualElement[] | (() => readonly VirtualElement[]));
    get length(): number;
    item(index: number): VirtualElement | null;
    namedItem(name: string): VirtualElement | VirtualRadioNodeList | null;
    [Symbol.iterator](): IterableIterator<VirtualElement>;
}
export declare function installGlobalEventHandlerProperties(proto: object, force?: boolean): void;
