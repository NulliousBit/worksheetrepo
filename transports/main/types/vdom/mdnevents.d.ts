import { VirtualElement, VirtualEvent, VirtualEventTarget, type VirtualEventInit } from './VirtualDOM.js';
export interface VirtualEventModifierInit extends VirtualUIEventInit {
    ctrlKey?: boolean;
    shiftKey?: boolean;
    altKey?: boolean;
    metaKey?: boolean;
    modifierAltGraph?: boolean;
    modifierCapsLock?: boolean;
    modifierFn?: boolean;
    modifierFnLock?: boolean;
    modifierHyper?: boolean;
    modifierNumLock?: boolean;
    modifierScrollLock?: boolean;
    modifierSuper?: boolean;
    modifierSymbol?: boolean;
    modifierSymbolLock?: boolean;
}
export interface VirtualUIEventInit extends VirtualEventInit {
    view?: unknown | null;
    detail?: number;
    which?: number;
}
export declare class VirtualUIEvent extends VirtualEvent {
    private _view;
    private _detail;
    private _which;
    constructor(type: string, init?: VirtualUIEventInit);
    get view(): unknown | null;
    get detail(): number;
    get which(): number;
    initUIEvent(_type: string, _bubbles?: boolean, _cancelable?: boolean, view?: unknown | null, detail?: number): void;
}
export interface VirtualMouseEventInit extends VirtualEventModifierInit {
    screenX?: number;
    screenY?: number;
    clientX?: number;
    clientY?: number;
    pageX?: number;
    pageY?: number;
    offsetX?: number;
    offsetY?: number;
    layerX?: number;
    layerY?: number;
    movementX?: number;
    movementY?: number;
    button?: number;
    buttons?: number;
    relatedTarget?: VirtualEventTarget | null;
}
export declare class VirtualMouseEvent extends VirtualUIEvent {
    private _screenX;
    private _screenY;
    private _clientX;
    private _clientY;
    private _pageX;
    private _pageY;
    private _offsetX;
    private _offsetY;
    private _layerX;
    private _layerY;
    private _movementX;
    private _movementY;
    private _ctrlKey;
    private _shiftKey;
    private _altKey;
    private _metaKey;
    private _button;
    private _buttons;
    private _relatedTarget;
    private _modifiers;
    constructor(type: string, init?: VirtualMouseEventInit);
    get screenX(): number;
    get screenY(): number;
    get clientX(): number;
    get clientY(): number;
    get x(): number;
    get y(): number;
    get pageX(): number;
    get pageY(): number;
    get offsetX(): number;
    get offsetY(): number;
    get layerX(): number;
    get layerY(): number;
    get movementX(): number;
    get movementY(): number;
    get mozMovementX(): number;
    get mozMovementY(): number;
    get webkitMovementX(): number;
    get webkitMovementY(): number;
    get ctrlKey(): boolean;
    get shiftKey(): boolean;
    get altKey(): boolean;
    get metaKey(): boolean;
    get button(): number;
    get buttons(): number;
    get relatedTarget(): VirtualEventTarget | null;
    getModifierState(keyArg: string): boolean;
    initMouseEvent(type: string, bubbles?: boolean, cancelable?: boolean, view?: unknown | null, detail?: number, screenX?: number, screenY?: number, clientX?: number, clientY?: number, ctrlKey?: boolean, altKey?: boolean, shiftKey?: boolean, metaKey?: boolean, button?: number, relatedTarget?: VirtualEventTarget | null): void;
}
export interface VirtualKeyboardEventInit extends VirtualEventModifierInit {
    key?: string;
    code?: string;
    location?: number;
    repeat?: boolean;
    isComposing?: boolean;
    charCode?: number;
    keyCode?: number;
    keyIdentifier?: string;
}
export declare class VirtualKeyboardEvent extends VirtualUIEvent {
    static readonly DOM_KEY_LOCATION_STANDARD = 0;
    static readonly DOM_KEY_LOCATION_LEFT = 1;
    static readonly DOM_KEY_LOCATION_RIGHT = 2;
    static readonly DOM_KEY_LOCATION_NUMPAD = 3;
    readonly DOM_KEY_LOCATION_STANDARD = 0;
    readonly DOM_KEY_LOCATION_LEFT = 1;
    readonly DOM_KEY_LOCATION_RIGHT = 2;
    readonly DOM_KEY_LOCATION_NUMPAD = 3;
    private _key;
    private _code;
    private _location;
    private _ctrlKey;
    private _shiftKey;
    private _altKey;
    private _metaKey;
    private _repeat;
    private _isComposing;
    private _charCode;
    private _keyCode;
    private _keyIdentifier;
    private _modifiers;
    constructor(type: string, init?: VirtualKeyboardEventInit);
    get key(): string;
    get code(): string;
    get location(): number;
    get ctrlKey(): boolean;
    get shiftKey(): boolean;
    get altKey(): boolean;
    get metaKey(): boolean;
    get repeat(): boolean;
    get isComposing(): boolean;
    get charCode(): number;
    get keyCode(): number;
    get keyIdentifier(): string;
    getModifierState(keyArg: string): boolean;
    initKeyboardEvent(type: string, bubbles?: boolean, cancelable?: boolean, view?: unknown | null, key?: string, location?: number, ctrlKey?: boolean, altKey?: boolean, shiftKey?: boolean, metaKey?: boolean): void;
}
export interface VirtualInputEventInit extends VirtualUIEventInit {
    data?: string | null;
    isComposing?: boolean;
    inputType?: string;
    dataTransfer?: unknown | null;
    targetRanges?: readonly unknown[];
}
export declare class VirtualInputEvent extends VirtualUIEvent {
    readonly data: string | null;
    readonly isComposing: boolean;
    readonly inputType: string;
    readonly dataTransfer: unknown | null;
    private readonly _targetRanges;
    constructor(type: string, init?: VirtualInputEventInit);
    getTargetRanges(): unknown[];
}
export interface VirtualFocusEventInit extends VirtualUIEventInit {
    relatedTarget?: VirtualEventTarget | null;
}
export declare class VirtualFocusEvent extends VirtualUIEvent {
    readonly relatedTarget: VirtualEventTarget | null;
    constructor(type: string, init?: VirtualFocusEventInit);
}
export interface VirtualPointerEventInit extends VirtualMouseEventInit {
    pointerId?: number;
    width?: number;
    height?: number;
    pressure?: number;
    tangentialPressure?: number;
    tiltX?: number;
    tiltY?: number;
    twist?: number;
    altitudeAngle?: number;
    azimuthAngle?: number;
    pointerType?: string;
    isPrimary?: boolean;
    persistentDeviceId?: number;
    coalescedEvents?: readonly VirtualPointerEvent[];
    predictedEvents?: readonly VirtualPointerEvent[];
}
export declare class VirtualPointerEvent extends VirtualMouseEvent {
    readonly pointerId: number;
    readonly width: number;
    readonly height: number;
    readonly pressure: number;
    readonly tangentialPressure: number;
    readonly tiltX: number;
    readonly tiltY: number;
    readonly twist: number;
    readonly altitudeAngle: number;
    readonly azimuthAngle: number;
    readonly pointerType: string;
    readonly isPrimary: boolean;
    readonly persistentDeviceId: number;
    private readonly _coalescedEvents;
    private readonly _predictedEvents;
    constructor(type: string, init?: VirtualPointerEventInit);
    getCoalescedEvents(): VirtualPointerEvent[];
    getPredictedEvents(): VirtualPointerEvent[];
}
export interface VirtualWheelEventInit extends VirtualMouseEventInit {
    deltaX?: number;
    deltaY?: number;
    deltaZ?: number;
    deltaMode?: number;
}
export declare class VirtualWheelEvent extends VirtualMouseEvent {
    static readonly DOM_DELTA_PIXEL = 0;
    static readonly DOM_DELTA_LINE = 1;
    static readonly DOM_DELTA_PAGE = 2;
    readonly DOM_DELTA_PIXEL = 0;
    readonly DOM_DELTA_LINE = 1;
    readonly DOM_DELTA_PAGE = 2;
    readonly deltaX: number;
    readonly deltaY: number;
    readonly deltaZ: number;
    readonly deltaMode: number;
    readonly wheelDelta: number;
    readonly wheelDeltaX: number;
    readonly wheelDeltaY: number;
    constructor(type: string, init?: VirtualWheelEventInit);
}
export interface VirtualMessageEventInit<T = unknown> extends VirtualEventInit {
    data?: T;
    origin?: string;
    lastEventId?: string;
    source?: unknown | null;
    ports?: readonly unknown[];
    userActivation?: unknown | null;
}
export declare class VirtualMessageEvent<T = unknown> extends VirtualEvent {
    private _data;
    private _origin;
    private _lastEventId;
    private _source;
    private _ports;
    readonly userActivation: unknown | null;
    constructor(type: string, init?: VirtualMessageEventInit<T>);
    get data(): T;
    get origin(): string;
    get lastEventId(): string;
    get source(): unknown | null;
    get ports(): readonly unknown[];
    initMessageEvent(_type: string, _bubbles?: boolean, _cancelable?: boolean, data?: T, origin?: string, lastEventId?: string, source?: unknown | null, ports?: readonly unknown[]): void;
}
export interface VirtualErrorEventInit extends VirtualEventInit {
    message?: string;
    filename?: string;
    lineno?: number;
    colno?: number;
    error?: unknown;
}
export declare class VirtualErrorEvent extends VirtualEvent {
    readonly message: string;
    readonly filename: string;
    readonly lineno: number;
    readonly colno: number;
    readonly error: unknown;
    constructor(type: string, init?: VirtualErrorEventInit);
}
export interface VirtualPromiseRejectionEventInit extends VirtualEventInit {
    promise: Promise<unknown>;
    reason?: unknown;
}
export declare class VirtualPromiseRejectionEvent extends VirtualEvent {
    readonly promise: Promise<unknown>;
    readonly reason: unknown;
    constructor(type: string, init: VirtualPromiseRejectionEventInit);
}
export interface VirtualCloseEventInit extends VirtualEventInit {
    wasClean?: boolean;
    code?: number;
    reason?: string;
}
export declare class VirtualCloseEvent extends VirtualEvent {
    readonly wasClean: boolean;
    readonly code: number;
    readonly reason: string;
    constructor(type: string, init?: VirtualCloseEventInit);
}
export interface VirtualProgressEventInit extends VirtualEventInit {
    lengthComputable?: boolean;
    loaded?: number;
    total?: number;
}
export declare class VirtualProgressEvent extends VirtualEvent {
    readonly lengthComputable: boolean;
    readonly loaded: number;
    readonly total: number;
    constructor(type: string, init?: VirtualProgressEventInit);
}
export interface VirtualStorageEventInit extends VirtualEventInit {
    key?: string | null;
    oldValue?: string | null;
    newValue?: string | null;
    url?: string;
    storageArea?: unknown | null;
}
export declare class VirtualStorageEvent extends VirtualEvent {
    private _key;
    private _oldValue;
    private _newValue;
    private _url;
    private _storageArea;
    constructor(type: string, init?: VirtualStorageEventInit);
    get key(): string | null;
    get oldValue(): string | null;
    get newValue(): string | null;
    get url(): string;
    get storageArea(): unknown | null;
    initStorageEvent(_type: string, _bubbles?: boolean, _cancelable?: boolean, key?: string | null, oldValue?: string | null, newValue?: string | null, url?: string, storageArea?: unknown | null): void;
}
export interface VirtualHashChangeEventInit extends VirtualEventInit {
    oldURL?: string;
    newURL?: string;
}
export declare class VirtualHashChangeEvent extends VirtualEvent {
    readonly oldURL: string;
    readonly newURL: string;
    constructor(type: string, init?: VirtualHashChangeEventInit);
}
export interface VirtualPopStateEventInit extends VirtualEventInit {
    state?: unknown;
    hasUAVisualTransition?: boolean;
}
export declare class VirtualPopStateEvent extends VirtualEvent {
    readonly state: unknown;
    readonly hasUAVisualTransition: boolean;
    constructor(type: string, init?: VirtualPopStateEventInit);
}
export interface VirtualSubmitEventInit extends VirtualEventInit {
    submitter?: VirtualElement | null;
}
export declare class VirtualSubmitEvent extends VirtualEvent {
    readonly submitter: VirtualElement | null;
    constructor(type: string, init?: VirtualSubmitEventInit);
}
