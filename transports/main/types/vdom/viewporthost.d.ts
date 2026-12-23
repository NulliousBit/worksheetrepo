import { LayoutGeometryCache, MutationRing, type MutationCommand } from './MutationRing.js';
import { VirtualDocument } from './VirtualDOM.js';
export interface ForwardedViewportEvent {
    type: string;
    nodeId: number;
    relatedTargetNodeId?: number | null;
    bubbles: boolean;
    cancelable: boolean;
    value?: string;
    checked?: boolean;
    key?: string;
    code?: string;
    keyCode?: number;
    charCode?: number;
    which?: number;
    location?: number;
    repeat?: boolean;
    isComposing?: boolean;
    detail?: number;
    clientX?: number;
    clientY?: number;
    screenX?: number;
    screenY?: number;
    pageX?: number;
    pageY?: number;
    movementX?: number;
    movementY?: number;
    button?: number;
    buttons?: number;
    pointerId?: number;
    pointerType?: string;
    isPrimary?: boolean;
    pressure?: number;
    ctrlKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
    deltaX?: number;
    deltaY?: number;
    deltaZ?: number;
    deltaMode?: number;
    pointerLockNodeId?: number | null;
    fullscreenNodeId?: number | null;
    selectionStart?: number;
    selectionEnd?: number;
    inputType?: string;
    data?: string | null;
    scrollTop?: number;
    scrollLeft?: number;
}
export interface LayoutSyncEntry {
    nodeId: number;
    x: number;
    y: number;
    width: number;
    height: number;
    scrollTop?: number;
    scrollLeft?: number;
}
export interface HostDOMStyleLike {
    setProperty(name: string, value: string, priority?: string): void;
    removeProperty(name: string): void;
    getPropertyValue?(name: string): string;
    cssText?: string;
}
export interface HostDOMNodeLike {
    readonly nodeType: number;
    textContent: string | null;
    parentNode: HostDOMNodeLike | null;
    appendChild<T extends HostDOMNodeLike>(child: T): T;
    insertBefore<T extends HostDOMNodeLike>(child: T, ref: HostDOMNodeLike | null): T;
    removeChild<T extends HostDOMNodeLike>(child: T): T;
}
export interface HostDOMElementLike extends HostDOMNodeLike {
    className: string;
    style: HostDOMStyleLike;
    setAttribute(name: string, value: string): void;
    setAttributeNS?(namespaceURI: string | null, qualifiedName: string, value: string): void;
    removeAttribute(name: string): void;
    removeAttributeNS?(namespaceURI: string | null, localName: string): void;
    getAttribute(name: string): string | null;
    hasAttribute?(name: string): boolean;
    getBoundingClientRect?: () => {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    scrollTop?: number;
    scrollLeft?: number;
    value?: string;
    checked?: boolean;
    readonly ownerDocument?: HostDocumentLike | null;
    attachShadow?: (init: {
        mode: 'closed';
    }) => HostShadowRootLike;
}
export interface HostShadowRootLike {
    readonly mode: 'closed' | 'open';
    adoptedStyleSheets?: CSSStyleSheet[];
    appendChild<T extends HostDOMNodeLike>(child: T): T;
    removeChild<T extends HostDOMNodeLike>(child: T): T;
    firstChild: HostDOMNodeLike | null;
    addEventListener(type: string, listener: (ev: any) => void, options?: boolean | AddEventListenerOptions): void;
    removeEventListener(type: string, listener: (ev: any) => void, options?: boolean | EventListenerOptions): void;
}
export interface MeasuredNodeLayout {
    x: number;
    y: number;
    width: number;
    height: number;
    top: number;
    left: number;
    right: number;
    bottom: number;
    clientWidth: number;
    clientHeight: number;
    scrollWidth: number;
    scrollHeight: number;
    scrollTop: number;
    scrollLeft: number;
    offsetWidth: number;
    offsetHeight: number;
}
export interface HostDocumentLike {
    readonly head?: HostDOMElementLike | null;
    createElement(tagName: string): HostDOMElementLike;
    createElementNS?(namespaceURI: string, qualifiedName: string): HostDOMElementLike;
    createTextNode(data: string): HostDOMNodeLike;
    createDocumentFragment?: () => HostDOMNodeLike;
    addEventListener?: (type: string, listener: (ev: any) => void, options?: boolean | AddEventListenerOptions) => void;
    removeEventListener?: (type: string, listener: (ev: any) => void, options?: boolean | EventListenerOptions) => void;
}
export interface HostElementLike {
    readonly ownerDocument?: HostDocumentLike | null;
    attachShadow(init: {
        mode: 'closed';
    }): HostShadowRootLike;
    dispatchEvent?: (event: unknown) => boolean;
}
export interface HostInteractEvent {
    type: string;
    instanceId: string;
    timestamp: number;
}
export interface HostOverlayRect {
    left?: number;
    top?: number;
    width?: number;
    height?: number;
}
export interface HostOverlayOptions {
    /** Optional virtual node id whose inert placeholder should be replaced inline. */
    replaceNodeId?: number;
    /** Optional explicit box geometry for overlay positioning. */
    rect?: HostOverlayRect;
    /**
     * When true, attach a nested closed ShadowRoot `ViewportHost` on the slot
     * immediately. When false (default), return a plain host `<div>` so callers
     * such as `DirectLoader.mountShadow()` can attach their own closed ShadowRoot
     * directly with zero `<iframe>` elements.
     */
    createViewport?: boolean;
    /** Optional ViewportHost options when `createViewport` is true. */
    viewportOptions?: Partial<ViewportHostOptions>;
}
export interface HostOverlayHandle {
    readonly slotId: string;
    readonly element: HostDOMElementLike;
    readonly viewport: ViewportHost | null;
    updateRect(rect: HostOverlayRect): void;
    dispose(): void;
}
export interface HostMediaPreferences {
    colorScheme?: 'light' | 'dark';
    reducedMotion?: 'no-preference' | 'reduce';
    forcedColors?: 'none' | 'active';
    prefersContrast?: 'no-preference' | 'more' | 'less' | 'custom';
    prefersReducedTransparency?: 'no-preference' | 'reduce';
    invertedColors?: 'none' | 'inverted';
    colorGamut?: 'srgb' | 'p3' | 'rec2020';
    hover?: 'hover' | 'none';
    anyHover?: 'hover' | 'none';
    pointer?: 'fine' | 'coarse' | 'none';
    anyPointer?: 'fine' | 'coarse' | 'none';
    dpr?: number;
    devicePixelRatio?: number;
}
export interface ViewportHostOptions {
    instanceId: string;
    baseUrl?: string;
    resolveUrl?: (rawUrl: string, baseUrl?: string) => string;
    loadAssetBlobUrl?: (absUrl: string, highPriority?: boolean) => Promise<string | null>;
    hostDocument?: HostDocumentLike;
    virtualDocument?: VirtualDocument;
    geometryCache?: LayoutGeometryCache;
    onLayoutSync?: (entries: LayoutSyncEntry[]) => void;
    onViewportResize?: (width: number, height: number, dpr?: number) => void;
    onEvent?: (event: ForwardedViewportEvent) => void;
    onMediaEvent?: (event: Record<string, unknown>) => void;
    onCanvasTransfer?: (nodeId: number, canvas: OffscreenCanvas) => void;
    /**
     * Invoked when a clamped UI interaction (`pointerdown`, `mousedown`,
     * `click`, `focusin`) hits the closed ShadowRoot boundary, allowing host
     * shells to update split-pane focus and dismiss menus without leaking guest
     * DOM targets.
     */
    onHostInteract?: (event: HostInteractEvent) => void;
    forwardedEvents?: string[];
    /** Custom DOM attribute for node IDs (disabled by default; when provided, writes this attribute onto created elements). */
    nodeIdAttr?: string;
    /** Custom class for the shadow root wrapper (default `'stomp-root'`). */
    rootClass?: string;
    /** Custom class for remapped `<html>` (default `'vdom-html'`). */
    htmlClass?: string;
    /** Custom class for remapped `<body>` (default `'vdom-body'`). */
    bodyClass?: string;
    /** Namespace `--foo` custom properties per viewport (default `true`). */
    namespaceCustomProps?: boolean;
    /** Remap CSS viewport units to container query units (default `true`). */
    scopeViewportUnits?: boolean;
    /** Host preferred color scheme for viewport-scoped `@media` evaluation. */
    colorScheme?: 'light' | 'dark';
    /** Host reduced motion preference for viewport-scoped `@media` evaluation. */
    reducedMotion?: 'no-preference' | 'reduce';
    /** Host forced colors preference for viewport-scoped `@media` evaluation. */
    forcedColors?: 'none' | 'active';
    /** Optional host contrast preference for viewport-scoped `@media` evaluation. */
    prefersContrast?: 'no-preference' | 'more' | 'less' | 'custom';
    /** Optional host reduced-transparency preference for viewport-scoped `@media` evaluation. */
    prefersReducedTransparency?: 'no-preference' | 'reduce';
    /** Optional host inverted-colors preference for viewport-scoped `@media` evaluation. */
    invertedColors?: 'none' | 'inverted';
    /** Optional host color gamut for viewport-scoped `@media` evaluation. */
    colorGamut?: 'srgb' | 'p3' | 'rec2020';
    /** Optional primary hover capability. */
    hover?: 'hover' | 'none';
    /** Optional any-hover capability. */
    anyHover?: 'hover' | 'none';
    /** Optional primary pointer capability. */
    pointer?: 'fine' | 'coarse' | 'none';
    /** Optional any-pointer capability. */
    anyPointer?: 'fine' | 'coarse' | 'none';
    /** Initial `overflow` CSS value for `rootEl` (default `'auto'`; child iframes with `scrolling="no"` pass `'hidden'`). */
    rootOverflow?: string;
    scheduleFrame?: (cb: () => void) => number;
    cancelFrame?: (id: number) => void;
}
export declare function filterHoistableFontFaces(fontFacesCss: string, skipUnresolvedHttp?: boolean): string;
export declare function bridgeDocumentToRing(doc: VirtualDocument, ring: MutationRing): () => void;
export declare class ViewportHost {
    readonly instanceId: string;
    baseUrl?: string;
    private readonly hostEl;
    private readonly shadowRoot;
    private readonly hostDoc;
    private readonly rootEl;
    private readonly nodes;
    private readonly nodeArray;
    private readonly nodeIds;
    private readonly textNodeIds;
    private readonly pendingAppends;
    private readonly pendingChildParent;
    private readonly appendListPool;
    private readonly sheets;
    private readonly rawSheets;
    private readonly sheetBaseUrls;
    private readonly sheetFontFaces;
    private readonly sheetProperties;
    private hostFontStyleEl;
    private readonly hostFontFaces;
    private readonly supersededFontFaces;
    private hostPropertyStyleEl;
    private readonly constructedSheets;
    private readonly dirtySheetIds;
    private readonly fallbackStyleNodes;
    private readonly resolvedBlobUrls;
    private readonly pinnedResolvedBlobUrls;
    private readonly inflightBlobFetches;
    private readonly failedBlobUrls;
    private readonly attrResolveGen;
    private readonly nodeAttrKeys;
    private readonly dirtyLayoutNodeIds;
    private readonly observedLayoutNodeIds;
    private readonly removedLayoutNodeIds;
    private readonly lastLayoutMetrics;
    private lastAdoptedSheets;
    private lastHostFontCss;
    private lastHostPropertyCss;
    private readonly pendingRemovedNodes;
    private readonly pendingMoveEvents;
    private readonly boundListeners;
    private pending;
    private readonly scheduleFrame;
    private readonly cancelFrame;
    private readonly resolveUrl?;
    private readonly loadAssetBlobUrl?;
    private readonly virtualDocument?;
    private readonly geometryCache?;
    private readonly onLayoutSync?;
    private readonly onViewportResize?;
    private readonly onEvent?;
    private readonly onMediaEvent?;
    private readonly onCanvasTransfer?;
    private readonly onHostInteract?;
    private readonly writeNodeIdAttr;
    private readonly nodeIdAttr;
    private readonly nodeIdAttrLower;
    private readonly rootClass;
    private readonly htmlClass;
    private readonly bodyClass;
    private readonly namespaceCustomProps;
    private readonly scopeViewportUnits;
    private readonly cssPrefix;
    private readonly rootRoles;
    private readonly defaultRootOverflow;
    private rootOverflowDirty;
    private rootOverflowX;
    private rootOverflowY;
    private readonly nodeTagNames;
    private readonly inertNodeIds;
    private readonly svgNodeIds;
    private readonly svgHrefMirrorNodeIds;
    private readonly mediaNodeIds;
    private readonly canvasNodeIds;
    private readonly transferredCanvases;
    private cachedMoveOrigin;
    private readonly boundMediaNodes;
    private readonly mediaSources;
    private readonly mediaSourceCleanups;
    private readonly mediaSourceBlobUrls;
    private readonly revokedBlobUrls;
    private readonly nodeAttachedMs;
    private readonly pendingMediaCommands;
    private readonly audioContexts;
    private hasUserGesture;
    private readonly sourceBuffers;
    private readonly childViewports;
    private readonly childContainers;
    private readonly hostOverlays;
    private readonly collapsedNodeIds;
    private hostOverlayLayer;
    private readonly sharedKeyframes;
    private readonly sharedFonts;
    private readonly scopeCssOptions;
    private readonly onScheduledFrame;
    private readonly onScheduledMoveFrame;
    private readonly onScheduledRescopeFrame;
    private drainPendingSheetRescopes;
    private readonly shadowRootNodeIds;
    private readonly nativeShadowRoots;
    private readonly shadowRootSheets;
    private readonly shadowRootStyleEls;
    private readonly sheetShadowRootIds;
    private pendingFrameId;
    private pendingMoveFrameId;
    private pendingRescopeFrameId;
    private readonly pendingSheetRescopes;
    private viewportActive;
    private lastInteractedNodeId;
    private lastFocusedNodeId;
    private readonly recentUserValues;
    private readonly forwardedKeyEvents;
    private readonly forwardedPointerEvents;
    private readonly recentOverOutInTurn;
    private clearOverOutScheduled;
    private sheetsDirty;
    private renderBlocked;
    private pendingFocusNodeId;
    private renderGateTimer;
    private lastRequestedPointerLockNodeId;
    private pendingPointerLockRequest;
    private observedNativePointerRawUpdate;
    private resizeObserver;
    private windowResizeCleanup;
    private lastReportedViewportW;
    private lastReportedViewportH;
    private lastReportedViewportDpr;
    private mediaEnv;
    private readonly mediaDependentSheetIds;
    private readonly sourceMediaAttrs;
    private hostColorScheme;
    private hasExplicitColorScheme;
    private hostReducedMotion;
    private hostForcedColors;
    private hostPrefersContrast?;
    private hostPrefersReducedTransparency?;
    private hostInvertedColors?;
    private hostColorGamut?;
    private hostHover?;
    private hostAnyHover?;
    private hostPointer?;
    private hostAnyPointer?;
    private hostDprOverride?;
    private disposed;
    constructor(hostElement: HostElementLike, options: ViewportHostOptions);
    private getHostDpr;
    private measureHostViewport;
    private buildMediaEnv;
    private rescopeMediaDependentState;
    private applyViewportDimensions;
    private reportViewportResize;
    /** Explicitly updates host media preferences and rescopes `@media`-dependent sheets and `:host` color-scheme. */
    setMediaPreferences(prefs: HostMediaPreferences): void;
    /** Handles `MEDIA_ENV_UPDATE` control messages by updating live media preferences. */
    handleMediaEnvUpdate(msg: Record<string, unknown>): boolean;
    /** Explicitly updates the viewport dimensions, rescoping `@media` sheets and notifying listeners. */
    setViewportSize(width: number, height: number, dpr?: number): void;
    /** Returns the last measured viewport dimensions. */
    get viewportSize(): {
        width: number;
        height: number;
        dpr: number;
    };
    notifyViewportResize(): void;
    private readonly microtaskCancels;
    get isDisposed(): boolean;
    get mountedNodeCount(): number;
    get appliedStyleSheetTexts(): string[];
    enqueue(commands: readonly MutationCommand[]): void;
    enqueueFromRing(ring: MutationRing): void;
    enqueueTransferable(buffer: ArrayBuffer): void;
    private scheduleFlush;
    private setNode;
    private setResolvedBlobUrl;
    observeLayout(nodeId: number): void;
    unobserveLayout(nodeId: number): void;
    clearAssetBlobCache(revoke?: boolean): void;
    /** Seeds a pre-resolved `blob:` URL (e.g. from `EdgeBundleClient`) into the asset cache. */
    preloadAssetBlobUrl(absUrl: string, blobUrl: string): void;
    resetForNavigation(newBaseUrl?: string): void;
    get isRenderBlocked(): boolean;
    setRenderBlocked(blocked: boolean, maxWaitMs?: number): void;
    applyFocusCommand(nodeId: number, focused: boolean): void;
    applyValueSync(nodeId: number, value: string): void;
    private getNode;
    private canInsertChild;
    private flushPendingParent;
    private flushPendingForNode;
    private flushAllPendingAppends;
    private applyBatchWithFragments;
    flush(): number;
    mountChildViewport(nodeId: number, options?: Partial<ViewportHostOptions>): ViewportHost | null;
    setRootOverflow(overflow: string): void;
    private computeChildViewportOverflow;
    private syncChildViewportOverflow;
    unmountChildViewport(nodeId: number): void;
    getChildViewport(nodeId: number): ViewportHost | undefined;
    /** Updates the base URL used to resolve subresource and CSS URLs. */
    setBaseUrl(url: string): void;
    private bumpAttrGen;
    private cleanupRemovedNodeId;
    private cleanupRemovedSubtree;
    private resolveAbsUrl;
    private isBlobUrlFailed;
    private markBlobUrlFailed;
    private makeCssUrlResolver;
    private fetchAssetBlobUrlDeduped;
    private fetchCssAssetBlobs;
    private scheduleSheetRescope;
    private rescopeOtherSheetsForSharedMaps;
    private applyShadowRootSheet;
    private rescopeSheet;
    private setSvgHrefAttr;
    private getHostFontFaceSet;
    private clearHostFontFaces;
    private syncHostFontFaces;
    private removeHostFontStyleEl;
    private syncHostFontStyles;
    private removeHostPropertyStyleEl;
    private syncHostPropertyStyles;
    private applyClassAttr;
    private removeClassAttr;
    private maybePromoteSvgTitle;
    private applyCommand;
    private applyStyledProp;
    private rewriteInlineStyleValue;
    private rewriteInlineStyleAttr;
    /**
     * Propagates the guest `<html>` / `<body>` overflow onto the scroll container
     * (`rootEl`), as a browser does for the viewport: the root element's value
     * wins unless it is `visible`, then the body's applies. A fullscreen page
     * with `overflow: hidden` (a WebGL game) never shows a scrollbar.
     */
    private syncRootOverflow;
    private syncStyleSheets;
    private getRootOrigin;
    private syncDirtyLayouts;
    private syncGeometryCache;
    private emitLayoutSync;
    private findNodeId;
    private dispatchForwardedEvent;
    private scheduleMoveFlush;
    private flushPendingMoveEvents;
    private shouldPreventNativeNavigation;
    private isHostEventInsideViewport;
    private isHostEditableElement;
    private isHostViewportVisible;
    private isPointerLockActive;
    private getActivePointerLockNodeId;
    private focusElementSafe;
    private isEditableShadowElement;
    private isNodeFocusedEditable;
    private hasFocusedEditableInShadow;
    private isDropdownOptionTarget;
    private ensureShadowTargetFocusable;
    private buildForwardedKeyEvent;
    private extractMoveDeltas;
    private enqueueMoveEvent;
    private buildForwardedPointerEvent;
    private markOverOutInTurn;
    private handleHostDocumentPointerEvent;
    private handleHostDocumentKeyEvent;
    private handleShadowEvent;
    private notifyAudioUserGesture;
    private revokeBlobUrlSafe;
    private cleanupHostAudioContext;
    private cleanupAudioContexts;
    private applyHostAudioParam;
    private connectAudioSourceChain;
    private notifyHostInteract;
    /**
     * Mounts a trusted host-owned ShadowRoot-ready overlay slot inside the
     * closed ShadowRoot (e.g. for DirectLoader.mountShadow in-page ad
     * replacement) with zero `<iframe>` elements.
     */
    mountHostOverlay(slotId: string, options?: HostOverlayOptions): HostOverlayHandle | null;
    getHostOverlay(slotId: string): HostOverlayHandle | null;
    unmountHostOverlay(slotId: string): boolean;
    /**
     * Collapses (hides with `display: none !important`) a mirrored guest node
     * inside the closed ShadowRoot (e.g. a blocked, overflowed, or replaced ad
     * slot) while keeping the node in its parent so later DOM mutations never
     * fail with NotFoundError.
     */
    collapseNode(nodeId: number): boolean;
    private extractBufferedRanges;
    private requestPointerLockForNode;
    private resolveMediaElement;
    private bindMediaElementListeners;
    private flushSourceBufferQueue;
    private queuePendingMediaCommand;
    handleMediaCommand(cmd: Record<string, unknown>): void;
    private replaceTransferredCanvas;
    applyCanvasBitmap(nodeId: number, bitmap: ImageBitmap): void;
    applyCanvasFrame(nodeId: number, width: number, height: number, pixels: Uint8Array): void;
    measureNodeLayout(nodeId: number): MeasuredNodeLayout | null;
    dispose(): void;
}
/**
 * Registers the `<stomp-viewport>` custom element on demand. Never invoked on
 * module import so implementors pay zero global side effects.
 */
export declare function registerStompViewportElement(tagName?: string): boolean;
