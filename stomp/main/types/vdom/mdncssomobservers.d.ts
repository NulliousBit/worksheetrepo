import { type ViewportMediaEnv } from './ScopedCSS.js';
import { VirtualEvent, VirtualEventTarget, type VirtualDOMRect, type VirtualElement } from './VirtualDOM.js';
export declare function camelToKebabCSS(name: string): string;
export declare function kebabToCamelCSS(name: string): string;
export declare class VirtualCSSStyleDeclaration {
    private _props;
    private _parentRule;
    private _onChange;
    [index: number]: string;
    [property: string]: unknown;
    constructor(parentRule?: VirtualCSSRule | null, initialCssText?: string, onChange?: (() => void) | null);
    get [Symbol.toStringTag](): string;
    get parentRule(): VirtualCSSRule | null;
    get length(): number;
    get cssFloat(): string;
    set cssFloat(value: string);
    get cssText(): string;
    set cssText(value: string);
    private _applyCssText;
    item(index: number): string;
    getPropertyValue(property: string): string;
    getPropertyPriority(property: string): string;
    setProperty(property: string, value: string | null, priority?: string): void;
    removeProperty(property: string): string;
    [Symbol.iterator](): IterableIterator<string>;
}
export declare class VirtualMediaList {
    private _items;
    constructor(mediaText?: string);
    get length(): number;
    get mediaText(): string;
    set mediaText(value: string);
    item(index: number): string | null;
    appendMedium(medium: string): void;
    deleteMedium(medium: string): void;
    toString(): string;
    [Symbol.iterator](): IterableIterator<string>;
}
export declare abstract class VirtualCSSRule {
    static readonly STYLE_RULE = 1;
    static readonly CHARSET_RULE = 2;
    static readonly IMPORT_RULE = 3;
    static readonly MEDIA_RULE = 4;
    static readonly FONT_FACE_RULE = 5;
    static readonly PAGE_RULE = 6;
    static readonly KEYFRAMES_RULE = 7;
    static readonly KEYFRAME_RULE = 8;
    static readonly NAMESPACE_RULE = 10;
    static readonly SUPPORTS_RULE = 12;
    abstract readonly type: number;
    parentRule: VirtualCSSRule | null;
    parentStyleSheet: VirtualCSSStyleSheet | null;
    abstract get cssText(): string;
}
export declare class VirtualCSSStyleRule extends VirtualCSSRule {
    readonly type = 1;
    selectorText: string;
    readonly style: VirtualCSSStyleDeclaration;
    readonly cssRules: VirtualCSSRule[];
    constructor(selectorText?: string, styleText?: string);
    get cssText(): string;
    insertRule(rule: string, index?: number): number;
    deleteRule(index: number): void;
}
export declare class VirtualCSSMediaRule extends VirtualCSSRule {
    readonly type = 4;
    readonly media: VirtualMediaList;
    readonly cssRules: VirtualCSSRule[];
    constructor(conditionText?: string, rules?: VirtualCSSRule[]);
    get conditionText(): string;
    set conditionText(value: string);
    get cssText(): string;
    insertRule(rule: string, index?: number): number;
    deleteRule(index: number): void;
}
export declare class VirtualCSSGenericRule extends VirtualCSSRule {
    readonly type: number;
    private _cssText;
    constructor(type: number, cssText: string);
    get cssText(): string;
}
export interface VirtualCSSStyleSheetInit {
    baseURL?: string | null;
    media?: string | VirtualMediaList;
    disabled?: boolean;
    title?: string | null;
    href?: string | null;
    ownerRule?: VirtualCSSRule | null;
}
export declare class VirtualCSSStyleSheet {
    readonly type = "text/css";
    readonly cssRules: VirtualCSSRule[];
    disabled: boolean;
    readonly href: string | null;
    readonly media: VirtualMediaList;
    readonly title: string | null;
    readonly ownerRule: VirtualCSSRule | null;
    readonly baseURL: string | null;
    constructor(options?: VirtualCSSStyleSheetInit);
    get rules(): VirtualCSSRule[];
    insertRule(rule: string, index?: number): number;
    deleteRule(index: number): void;
    addRule(selector?: string, style?: string, index?: number): number;
    removeRule(index?: number): void;
    replaceSync(text: string): void;
    replace(text: string): Promise<VirtualCSSStyleSheet>;
}
export declare const VirtualCSS: {
    escape(value: string): string;
    supports(conditionOrProperty: string, value?: string): boolean;
};
export interface VirtualViewportMediaEnv extends ViewportMediaEnv {
    reducedMotion?: 'reduce' | 'no-preference';
    devicePixelRatio?: number;
    pointer?: 'none' | 'coarse' | 'fine';
    hover?: 'none' | 'hover';
    forcedColors?: 'none' | 'active';
    prefersContrast?: 'no-preference' | 'more' | 'less' | 'custom';
    prefersReducedTransparency?: 'no-preference' | 'reduce';
    invertedColors?: 'none' | 'inverted';
    colorGamut?: 'srgb' | 'p3' | 'rec2020';
}
export declare function evaluateMediaQueryString(query: string, viewport?: Partial<VirtualViewportMediaEnv>): boolean;
export declare class VirtualMediaQueryListEvent extends VirtualEvent {
    readonly media: string;
    readonly matches: boolean;
    constructor(type: string, init?: {
        media?: string;
        matches?: boolean;
    });
}
export type VirtualMediaQueryListListener = (event: VirtualMediaQueryListEvent) => void;
export declare class VirtualMediaQueryList extends VirtualEventTarget {
    readonly media: string;
    private _matches;
    onchange: VirtualMediaQueryListListener | null;
    constructor(media: string, initialViewport?: Partial<VirtualViewportMediaEnv>);
    get matches(): boolean;
    addListener(callback: VirtualMediaQueryListListener | null): void;
    removeListener(callback: VirtualMediaQueryListListener | null): void;
    evaluate(viewport: Partial<VirtualViewportMediaEnv>): boolean;
}
export type VirtualFontFaceLoadStatus = 'unloaded' | 'loading' | 'loaded' | 'error';
export interface VirtualFontFaceDescriptors {
    style?: string;
    weight?: string;
    stretch?: string;
    unicodeRange?: string;
    variant?: string;
    featureSettings?: string;
    variationSettings?: string;
    display?: string;
    ascentOverride?: string;
    descentOverride?: string;
    lineGapOverride?: string;
    sizeAdjust?: string;
}
export declare class VirtualFontFace {
    family: string;
    readonly source: string | ArrayBuffer | ArrayBufferView;
    style: string;
    weight: string;
    stretch: string;
    unicodeRange: string;
    variant: string;
    featureSettings: string;
    variationSettings: string;
    display: string;
    ascentOverride: string;
    descentOverride: string;
    lineGapOverride: string;
    sizeAdjust: string;
    private _status;
    private _resolveLoaded;
    private _rejectLoaded;
    readonly loaded: Promise<VirtualFontFace>;
    constructor(family: string, source: string | ArrayBuffer | ArrayBufferView, descriptors?: VirtualFontFaceDescriptors);
    get status(): VirtualFontFaceLoadStatus;
    load(): Promise<VirtualFontFace>;
}
export declare class VirtualFontFaceSet extends VirtualEventTarget {
    private _faces;
    private _status;
    private _readyPromise;
    onloading: ((event: VirtualEvent) => void) | null;
    onloadingdone: ((event: VirtualEvent) => void) | null;
    onloadingerror: ((event: VirtualEvent) => void) | null;
    constructor(initialFaces?: Iterable<VirtualFontFace>);
    get size(): number;
    get status(): 'loading' | 'loaded';
    get ready(): Promise<VirtualFontFaceSet>;
    add(font: VirtualFontFace): this;
    delete(font: VirtualFontFace): boolean;
    clear(): void;
    has(font: VirtualFontFace): boolean;
    values(): IterableIterator<VirtualFontFace>;
    keys(): IterableIterator<VirtualFontFace>;
    entries(): IterableIterator<[VirtualFontFace, VirtualFontFace]>;
    forEach(callback: (value: VirtualFontFace, key: VirtualFontFace, set: VirtualFontFaceSet) => void, thisArg?: unknown): void;
    [Symbol.iterator](): IterableIterator<VirtualFontFace>;
    private _findMatching;
    check(font: string, _text?: string): boolean;
    load(font: string, _text?: string): Promise<VirtualFontFace[]>;
}
export interface VirtualIntersectionObserverInit {
    root?: VirtualElement | null;
    rootMargin?: string;
    scrollMargin?: string;
    threshold?: number | number[];
    delay?: number;
}
export declare class VirtualIntersectionObserverEntry {
    readonly time: number;
    readonly rootBounds: VirtualDOMRect | null;
    readonly boundingClientRect: VirtualDOMRect;
    readonly intersectionRect: VirtualDOMRect;
    readonly isIntersecting: boolean;
    readonly intersectionRatio: number;
    readonly target: VirtualElement;
    constructor(init: {
        time: number;
        rootBounds: VirtualDOMRect | null;
        boundingClientRect: VirtualDOMRect;
        intersectionRect: VirtualDOMRect;
        isIntersecting: boolean;
        intersectionRatio: number;
        target: VirtualElement;
    });
}
export type VirtualIntersectionObserverCallback = (entries: VirtualIntersectionObserverEntry[], observer: VirtualIntersectionObserver) => void;
export declare class VirtualIntersectionObserver {
    readonly root: VirtualElement | null;
    readonly rootMargin: string;
    readonly scrollMargin: string;
    readonly thresholds: readonly number[];
    readonly delay: number;
    private _callback;
    private _margins;
    private _targets;
    private _records;
    constructor(callback: VirtualIntersectionObserverCallback, options?: VirtualIntersectionObserverInit);
    observe(target: VirtualElement): void;
    unobserve(target: VirtualElement): void;
    disconnect(): void;
    takeRecords(): VirtualIntersectionObserverEntry[];
    notifyLayout(rects?: Map<VirtualElement, VirtualDOMRect> | ((el: VirtualElement) => VirtualDOMRect), rootRect?: VirtualDOMRect | null, options?: {
        defer?: boolean;
    }): void;
}
export interface VirtualResizeObserverSize {
    readonly inlineSize: number;
    readonly blockSize: number;
}
export interface VirtualResizeObserverOptions {
    box?: 'content-box' | 'border-box' | 'device-pixel-content-box';
}
export declare class VirtualResizeObserverEntry {
    readonly target: VirtualElement;
    readonly contentRect: VirtualDOMRect;
    readonly borderBoxSize: readonly VirtualResizeObserverSize[];
    readonly contentBoxSize: readonly VirtualResizeObserverSize[];
    readonly devicePixelContentBoxSize: readonly VirtualResizeObserverSize[];
    constructor(target: VirtualElement, contentRect: VirtualDOMRect, devicePixelRatio?: number);
}
export type VirtualResizeObserverCallback = (entries: VirtualResizeObserverEntry[], observer: VirtualResizeObserver) => void;
export declare class VirtualResizeObserver {
    private _callback;
    private _targets;
    constructor(callback: VirtualResizeObserverCallback);
    observe(target: VirtualElement, options?: VirtualResizeObserverOptions): void;
    unobserve(target: VirtualElement): void;
    disconnect(): void;
    notifyResize(targetOrMap: VirtualElement | Map<VirtualElement, Partial<VirtualDOMRect>>, rect?: Partial<VirtualDOMRect>, devicePixelRatio?: number): void;
}
export interface VirtualPerformanceEntry {
    readonly name: string;
    readonly entryType: string;
    readonly startTime: number;
    readonly duration: number;
    toJSON?(): Record<string, unknown>;
}
export declare function createVirtualPerformanceEntry(name: string, entryType: string, startTime: number, duration?: number): VirtualPerformanceEntry;
export declare class VirtualPerformanceObserverEntryList {
    private _entries;
    constructor(entries: VirtualPerformanceEntry[]);
    getEntries(): VirtualPerformanceEntry[];
    getEntriesByType(type: string): VirtualPerformanceEntry[];
    getEntriesByName(name: string, type?: string): VirtualPerformanceEntry[];
}
export interface VirtualPerformanceObserverInit {
    entryTypes?: string[];
    type?: string;
    buffered?: boolean;
}
export type VirtualPerformanceObserverCallback = (list: VirtualPerformanceObserverEntryList, observer: VirtualPerformanceObserver) => void;
export declare class VirtualPerformanceObserver {
    static readonly supportedEntryTypes: readonly string[];
    private _callback;
    private _observedTypes;
    private _records;
    private _mode;
    constructor(callback: VirtualPerformanceObserverCallback);
    observe(options: VirtualPerformanceObserverInit): void;
    disconnect(): void;
    takeRecords(): VirtualPerformanceEntry[];
    notifyEntries(entries: VirtualPerformanceEntry[], options?: {
        defer?: boolean;
    }): void;
}
