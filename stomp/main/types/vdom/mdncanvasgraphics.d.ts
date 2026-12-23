/**
 * MDN Canvas 2D Graphics and Geometry APIs for virtual DOM execution.
 * Implements DOMPointReadOnly, DOMPoint, DOMMatrixReadOnly, DOMMatrix,
 * ImageData, Path2D, CanvasGradient, CanvasPattern, TextMetrics, ImageBitmap,
 * CanvasRenderingContext2D (with real RGBA pixel rasterization),
 * HTMLCanvasElement, and OffscreenCanvas.
 *
 * Pure TypeScript with zero side effects on import and no Node-only imports.
 */
export interface VirtualDOMPointInit {
    x?: number;
    y?: number;
    z?: number;
    w?: number;
}
export interface VirtualDOMMatrix2DInit {
    a?: number;
    b?: number;
    c?: number;
    d?: number;
    e?: number;
    f?: number;
    m11?: number;
    m12?: number;
    m21?: number;
    m22?: number;
    m41?: number;
    m42?: number;
}
export interface VirtualDOMMatrixInit extends VirtualDOMMatrix2DInit {
    m13?: number;
    m14?: number;
    m23?: number;
    m24?: number;
    m31?: number;
    m32?: number;
    m33?: number;
    m34?: number;
    m43?: number;
    m44?: number;
    is2D?: boolean;
}
export type VirtualColorSpace = 'srgb' | 'display-p3';
export interface VirtualImageDataSettings {
    colorSpace?: VirtualColorSpace;
}
export interface VirtualContext2DAttributes {
    alpha: boolean;
    colorSpace: VirtualColorSpace;
    desynchronized: boolean;
    willReadFrequently: boolean;
}
export type VirtualCanvasFillRule = 'nonzero' | 'evenodd';
export type VirtualCanvasLineCap = 'butt' | 'round' | 'square';
export type VirtualCanvasLineJoin = 'miter' | 'round' | 'bevel';
export type VirtualCanvasTextAlign = 'start' | 'end' | 'left' | 'right' | 'center';
export type VirtualCanvasTextBaseline = 'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom';
export type VirtualCanvasDirection = 'ltr' | 'rtl' | 'inherit';
export type VirtualImageSmoothingQuality = 'low' | 'medium' | 'high';
export type VirtualCanvasStyle = string | VirtualCanvasGradient | VirtualCanvasPattern;
export interface VirtualCanvasPixelSource {
    readonly width: number;
    readonly height: number;
    getPixelBuffer(): Uint8ClampedArray;
}
export declare class VirtualDOMPointReadOnly {
    protected _x: number;
    protected _y: number;
    protected _z: number;
    protected _w: number;
    constructor(x?: number, y?: number, z?: number, w?: number);
    get x(): number;
    get y(): number;
    get z(): number;
    get w(): number;
    static fromPoint(other?: VirtualDOMPointInit): VirtualDOMPointReadOnly;
    matrixTransform(matrix?: VirtualDOMMatrixInit | VirtualDOMMatrixReadOnly): VirtualDOMPoint;
    toJSON(): {
        x: number;
        y: number;
        z: number;
        w: number;
    };
}
export declare class VirtualDOMPoint extends VirtualDOMPointReadOnly {
    constructor(x?: number, y?: number, z?: number, w?: number);
    get x(): number;
    set x(value: number);
    get y(): number;
    set y(value: number);
    get z(): number;
    set z(value: number);
    get w(): number;
    set w(value: number);
    static fromPoint(other?: VirtualDOMPointInit): VirtualDOMPoint;
}
export declare class VirtualDOMMatrixReadOnly {
    protected _m: Float64Array;
    protected _is2D: boolean;
    constructor(init?: string | number[] | VirtualDOMMatrixInit);
    get a(): number;
    get b(): number;
    get c(): number;
    get d(): number;
    get e(): number;
    get f(): number;
    get m11(): number;
    get m12(): number;
    get m13(): number;
    get m14(): number;
    get m21(): number;
    get m22(): number;
    get m23(): number;
    get m24(): number;
    get m31(): number;
    get m32(): number;
    get m33(): number;
    get m34(): number;
    get m41(): number;
    get m42(): number;
    get m43(): number;
    get m44(): number;
    get is2D(): boolean;
    get isIdentity(): boolean;
    static fromMatrix(other?: VirtualDOMMatrixInit): VirtualDOMMatrixReadOnly;
    static fromFloat32Array(array32: Float32Array): VirtualDOMMatrixReadOnly;
    static fromFloat64Array(array64: Float64Array): VirtualDOMMatrixReadOnly;
    protected _cloneMutable(): VirtualDOMMatrix;
    translate(tx?: number, ty?: number, tz?: number): VirtualDOMMatrix;
    scale(scaleX?: number, scaleY?: number, scaleZ?: number, originX?: number, originY?: number, originZ?: number): VirtualDOMMatrix;
    scale3d(scale?: number, originX?: number, originY?: number, originZ?: number): VirtualDOMMatrix;
    rotate(rotX?: number, rotY?: number, rotZ?: number): VirtualDOMMatrix;
    rotateFromVector(x?: number, y?: number): VirtualDOMMatrix;
    rotateAxisAngle(x?: number, y?: number, z?: number, angle?: number): VirtualDOMMatrix;
    skewX(sx?: number): VirtualDOMMatrix;
    skewY(sy?: number): VirtualDOMMatrix;
    multiply(other?: VirtualDOMMatrixInit): VirtualDOMMatrix;
    flipX(): VirtualDOMMatrix;
    flipY(): VirtualDOMMatrix;
    inverse(): VirtualDOMMatrix;
    transformPoint(point?: VirtualDOMPointInit): VirtualDOMPoint;
    toFloat32Array(): Float32Array;
    toFloat64Array(): Float64Array;
    toJSON(): {
        a: number;
        b: number;
        c: number;
        d: number;
        e: number;
        f: number;
        m11: number;
        m12: number;
        m13: number;
        m14: number;
        m21: number;
        m22: number;
        m23: number;
        m24: number;
        m31: number;
        m32: number;
        m33: number;
        m34: number;
        m41: number;
        m42: number;
        m43: number;
        m44: number;
        is2D: boolean;
        isIdentity: boolean;
    };
    toString(): string;
}
export declare class VirtualDOMMatrix extends VirtualDOMMatrixReadOnly {
    constructor(init?: string | number[] | VirtualDOMMatrixInit);
    get a(): number;
    set a(v: number);
    get b(): number;
    set b(v: number);
    get c(): number;
    set c(v: number);
    get d(): number;
    set d(v: number);
    get e(): number;
    set e(v: number);
    get f(): number;
    set f(v: number);
    get m11(): number;
    set m11(v: number);
    get m12(): number;
    set m12(v: number);
    get m13(): number;
    set m13(v: number);
    get m14(): number;
    set m14(v: number);
    get m21(): number;
    set m21(v: number);
    get m22(): number;
    set m22(v: number);
    get m23(): number;
    set m23(v: number);
    get m24(): number;
    set m24(v: number);
    get m31(): number;
    set m31(v: number);
    get m32(): number;
    set m32(v: number);
    get m33(): number;
    set m33(v: number);
    get m34(): number;
    set m34(v: number);
    get m41(): number;
    set m41(v: number);
    get m42(): number;
    set m42(v: number);
    get m43(): number;
    set m43(v: number);
    get m44(): number;
    set m44(v: number);
    static fromMatrix(other?: VirtualDOMMatrixInit): VirtualDOMMatrix;
    static fromFloat32Array(array32: Float32Array): VirtualDOMMatrix;
    static fromFloat64Array(array64: Float64Array): VirtualDOMMatrix;
    multiplySelf(other?: VirtualDOMMatrixInit): this;
    preMultiplySelf(other?: VirtualDOMMatrixInit): this;
    translateSelf(tx?: number, ty?: number, tz?: number): this;
    scaleSelf(scaleX?: number, scaleY?: number, scaleZ?: number, originX?: number, originY?: number, originZ?: number): this;
    scale3dSelf(scale?: number, originX?: number, originY?: number, originZ?: number): this;
    rotateSelf(rotX?: number, rotY?: number, rotZ?: number): this;
    rotateFromVectorSelf(x?: number, y?: number): this;
    rotateAxisAngleSelf(x?: number, y?: number, z?: number, angle?: number): this;
    skewXSelf(sx?: number): this;
    skewYSelf(sy?: number): this;
    invertSelf(): this;
    setMatrixValue(transformList: string): this;
}
export declare class VirtualImageData {
    readonly width: number;
    readonly height: number;
    readonly data: Uint8ClampedArray;
    readonly colorSpace: VirtualColorSpace;
    constructor(swOrData: number | Uint8ClampedArray, shOrSw: number, shOrSettings?: number | VirtualImageDataSettings, settings?: VirtualImageDataSettings);
}
export declare class VirtualImageBitmap implements VirtualCanvasPixelSource {
    private _width;
    private _height;
    private _data;
    private _closed;
    constructor(width: number, height: number, data: Uint8ClampedArray);
    get width(): number;
    get height(): number;
    getPixelBuffer(): Uint8ClampedArray;
    close(): void;
}
interface Point2D {
    x: number;
    y: number;
}
interface Subpath {
    points: Point2D[];
    closed: boolean;
}
type RadiusInput = number | VirtualDOMPointInit | Array<number | VirtualDOMPointInit>;
export declare class VirtualPath2D {
    private _subpaths;
    constructor(path?: VirtualPath2D | string);
    /** Internal helper for the 2D context rasterizer. */
    getSubpaths(): Subpath[];
    private _currentSubpath;
    private _lastPoint;
    addPath(path: VirtualPath2D, transform?: VirtualDOMMatrixInit): void;
    closePath(): void;
    moveTo(x: number, y: number): void;
    lineTo(x: number, y: number): void;
    bezierCurveTo(cp1x: number, cp1y: number, cp2x: number, cp2y: number, x: number, y: number): void;
    quadraticCurveTo(cpx: number, cpy: number, x: number, y: number): void;
    arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, counterclockwise?: boolean): void;
    arcTo(x1: number, y1: number, x2: number, y2: number, radius: number): void;
    ellipse(x: number, y: number, radiusX: number, radiusY: number, rotation: number, startAngle: number, endAngle: number, counterclockwise?: boolean): void;
    rect(x: number, y: number, w: number, h: number): void;
    roundRect(x: number, y: number, w: number, h: number, radii?: RadiusInput): void;
    private _parseSvgPath;
}
interface RGBA {
    r: number;
    g: number;
    b: number;
    a: number;
}
export declare function parseCssColor(input: string): RGBA | null;
export declare class VirtualCanvasGradient {
    readonly kind: 'linear' | 'radial' | 'conic';
    readonly params: number[];
    private _stops;
    constructor(kind: 'linear' | 'radial' | 'conic', params: number[]);
    addColorStop(offset: number, color: string): void;
    sample(x: number, y: number): RGBA;
}
export declare class VirtualCanvasPattern {
    readonly source: VirtualCanvasPixelSource;
    readonly repetition: string;
    private _transform;
    constructor(source: VirtualCanvasPixelSource, repetition: string);
    setTransform(matrix?: VirtualDOMMatrixInit): void;
    sample(x: number, y: number): RGBA;
}
export declare class VirtualTextMetrics {
    readonly width: number;
    readonly actualBoundingBoxLeft: number;
    readonly actualBoundingBoxRight: number;
    readonly fontBoundingBoxAscent: number;
    readonly fontBoundingBoxDescent: number;
    readonly actualBoundingBoxAscent: number;
    readonly actualBoundingBoxDescent: number;
    readonly emHeightAscent: number;
    readonly emHeightDescent: number;
    readonly hangingBaseline: number;
    readonly alphabeticBaseline: number;
    readonly ideographicBaseline: number;
    constructor(width: number, fontSize: number);
}
interface CanvasOwner extends VirtualCanvasPixelSource {
    width: number;
    height: number;
}
export declare class VirtualCanvasRenderingContext2D {
    readonly canvas: CanvasOwner;
    private _attributes;
    private _state;
    private _stack;
    private _path;
    constructor(canvas: CanvasOwner, options?: Partial<VirtualContext2DAttributes>);
    /** Called by owning canvas when width or height is resized. */
    _resetOnResize(): void;
    get fillStyle(): VirtualCanvasStyle;
    set fillStyle(value: VirtualCanvasStyle);
    get strokeStyle(): VirtualCanvasStyle;
    set strokeStyle(value: VirtualCanvasStyle);
    get lineWidth(): number;
    set lineWidth(value: number);
    get lineCap(): VirtualCanvasLineCap;
    set lineCap(value: VirtualCanvasLineCap);
    get lineJoin(): VirtualCanvasLineJoin;
    set lineJoin(value: VirtualCanvasLineJoin);
    get miterLimit(): number;
    set miterLimit(value: number);
    get lineDashOffset(): number;
    set lineDashOffset(value: number);
    get globalAlpha(): number;
    set globalAlpha(value: number);
    get globalCompositeOperation(): string;
    set globalCompositeOperation(value: string);
    get font(): string;
    set font(value: string);
    get textAlign(): VirtualCanvasTextAlign;
    set textAlign(value: VirtualCanvasTextAlign);
    get textBaseline(): VirtualCanvasTextBaseline;
    set textBaseline(value: VirtualCanvasTextBaseline);
    get direction(): VirtualCanvasDirection;
    set direction(value: VirtualCanvasDirection);
    get shadowBlur(): number;
    set shadowBlur(value: number);
    get shadowColor(): string;
    set shadowColor(value: string);
    get shadowOffsetX(): number;
    set shadowOffsetX(value: number);
    get shadowOffsetY(): number;
    set shadowOffsetY(value: number);
    get imageSmoothingEnabled(): boolean;
    set imageSmoothingEnabled(value: boolean);
    get imageSmoothingQuality(): VirtualImageSmoothingQuality;
    set imageSmoothingQuality(value: VirtualImageSmoothingQuality);
    get filter(): string;
    set filter(value: string);
    get letterSpacing(): string;
    set letterSpacing(value: string);
    get wordSpacing(): string;
    set wordSpacing(value: string);
    get fontKerning(): string;
    set fontKerning(value: string);
    get fontStretch(): string;
    set fontStretch(value: string);
    get fontVariantCaps(): string;
    set fontVariantCaps(value: string);
    get textRendering(): string;
    set textRendering(value: string);
    get lang(): string;
    set lang(value: string);
    save(): void;
    restore(): void;
    reset(): void;
    isContextLost(): boolean;
    getContextAttributes(): VirtualContext2DAttributes;
    private _transformPoint;
    private _ctmMatrix;
    scale(x: number, y: number): void;
    rotate(angle: number): void;
    translate(x: number, y: number): void;
    transform(a: number, b: number, c: number, d: number, e: number, f: number): void;
    setTransform(aOrMatrix?: number | VirtualDOMMatrixInit, b?: number, c?: number, d?: number, e?: number, f?: number): void;
    getTransform(): VirtualDOMMatrix;
    resetTransform(): void;
    setLineDash(segments: number[]): void;
    getLineDash(): number[];
    beginPath(): void;
    closePath(): void;
    moveTo(x: number, y: number): void;
    lineTo(x: number, y: number): void;
    bezierCurveTo(cp1x: number, cp1y: number, cp2x: number, cp2y: number, x: number, y: number): void;
    quadraticCurveTo(cpx: number, cpy: number, x: number, y: number): void;
    arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, counterclockwise?: boolean): void;
    arcTo(x1: number, y1: number, x2: number, y2: number, radius: number): void;
    ellipse(x: number, y: number, radiusX: number, radiusY: number, rotation: number, startAngle: number, endAngle: number, counterclockwise?: boolean): void;
    rect(x: number, y: number, w: number, h: number): void;
    roundRect(x: number, y: number, w: number, h: number, radii?: RadiusInput): void;
    private _appendLocalPath;
    clearRect(x: number, y: number, w: number, h: number): void;
    fillRect(x: number, y: number, w: number, h: number): void;
    strokeRect(x: number, y: number, w: number, h: number): void;
    private _resolveSubpaths;
    fill(pathOrRule?: VirtualPath2D | VirtualCanvasFillRule, maybeRule?: VirtualCanvasFillRule): void;
    stroke(path?: VirtualPath2D): void;
    clip(pathOrRule?: VirtualPath2D | VirtualCanvasFillRule, maybeRule?: VirtualCanvasFillRule): void;
    isPointInPath(xOrPath: number | VirtualPath2D, yOrX: number, ruleOrY?: VirtualCanvasFillRule | number, maybeRule?: VirtualCanvasFillRule): boolean;
    isPointInStroke(xOrPath: number | VirtualPath2D, yOrX: number, maybeY?: number): boolean;
    measureText(text: string): VirtualTextMetrics;
    fillText(text: string, x: number, y: number, maxWidth?: number): void;
    strokeText(text: string, x: number, y: number, maxWidth?: number): void;
    private _renderText;
    createImageData(swOrImageData: number | VirtualImageData, sh?: number, settings?: VirtualImageDataSettings): VirtualImageData;
    getImageData(sx: number, sy: number, sw: number, sh: number, settings?: VirtualImageDataSettings): VirtualImageData;
    putImageData(imageData: VirtualImageData, dx: number, dy: number, dirtyX?: number, dirtyY?: number, dirtyWidth?: number, dirtyHeight?: number): void;
    createLinearGradient(x0: number, y0: number, x1: number, y1: number): VirtualCanvasGradient;
    createRadialGradient(x0: number, y0: number, r0: number, x1: number, y1: number, r1: number): VirtualCanvasGradient;
    createConicGradient(startAngle: number, x: number, y: number): VirtualCanvasGradient;
    createPattern(image: VirtualCanvasPixelSource, repetition: string | null): VirtualCanvasPattern | null;
    drawImage(image: VirtualCanvasPixelSource, a: number, b: number, c?: number, d?: number, e?: number, f?: number, g?: number, h?: number): void;
    private _averageScale;
    private _sampleStyle;
    private _blendPixel;
    private _rasterizeFillSubpaths;
    private _rasterizeStrokeSegment;
    private _applyLineDash;
}
export declare function encodeRgbaToPng(width: number, height: number, rgba: Uint8ClampedArray): Uint8Array;
export declare class VirtualOffscreenCanvas implements VirtualCanvasPixelSource {
    private _width;
    private _height;
    private _pixels;
    private _ctx2d;
    constructor(width: number, height: number);
    get width(): number;
    set width(value: number);
    get height(): number;
    set height(value: number);
    getPixelBuffer(): Uint8ClampedArray;
    getContext(contextId: '2d', options?: Partial<VirtualContext2DAttributes>): VirtualCanvasRenderingContext2D;
    getContext(contextId: string, options?: Partial<VirtualContext2DAttributes>): VirtualCanvasRenderingContext2D | null;
    toDataURL(type?: string, _quality?: number): string;
    convertToBlob(options?: {
        type?: string;
        quality?: number;
    }): Promise<Blob>;
    transferToImageBitmap(): VirtualImageBitmap;
}
export declare class VirtualHTMLCanvasElement implements VirtualCanvasPixelSource {
    readonly tagName = "CANVAS";
    private _width;
    private _height;
    private _pixels;
    private _ctx2d;
    private _transferred;
    constructor(width?: number, height?: number);
    get width(): number;
    set width(value: number);
    get height(): number;
    set height(value: number);
    getPixelBuffer(): Uint8ClampedArray;
    getContext(contextId: '2d', options?: Partial<VirtualContext2DAttributes>): VirtualCanvasRenderingContext2D;
    getContext(contextId: string, options?: Partial<VirtualContext2DAttributes>): VirtualCanvasRenderingContext2D | null;
    toDataURL(type?: string, _quality?: number): string;
    toBlob(callback: (blob: Blob | null) => void, type?: string, _quality?: number): void;
    convertToBlob(options?: {
        type?: string;
        quality?: number;
    }): Promise<Blob>;
    transferToImageBitmap(): VirtualImageBitmap;
    transferControlToOffscreen(): VirtualOffscreenCanvas;
}
export {};
