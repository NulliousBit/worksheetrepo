import { initScopedCssWasm, initScopedCssWasmAsync, isScopedCssWasmReady, setScopedCssWasmEnabled } from './scopedCssWasm.js';
import { type Specificity } from './SelectorEngine.js';
import type { VirtualElement } from './VirtualDOM.js';
export { initScopedCssWasm, initScopedCssWasmAsync, isScopedCssWasmReady, setScopedCssWasmEnabled, };
export interface CSSDeclaration {
    property: string;
    value: string;
    important: boolean;
}
export interface CSSStyleRuleNode {
    type: 'style';
    selectorText: string;
    declarations: CSSDeclaration[];
    nestedRules?: CSSRuleNode[];
}
export interface CSSAtRuleNode {
    type: 'at-rule';
    name: string;
    prelude: string;
    block: CSSRuleNode[] | null;
    rawBlock: string | null;
    declarations: CSSDeclaration[] | null;
}
export type CSSRuleNode = CSSStyleRuleNode | CSSAtRuleNode;
export interface ScopeCSSOptions {
    instanceId: string;
    baseUrl?: string;
    resolveUrl?: (rawUrl: string, baseUrl?: string) => string;
    /** Custom class name replacing `html` type selectors (default `'vdom-html'`). */
    htmlClass?: string;
    /** Custom class name replacing `body` type selectors (default `'vdom-body'`). */
    bodyClass?: string;
    /** Shared per-viewport `@keyframes` map across stylesheets. */
    sharedKeyframes?: Map<string, string>;
    /** Shared per-viewport `@font-face` map across stylesheets. */
    sharedFonts?: Map<string, string>;
    /** Namespace `--foo` custom properties to `--vdom-<safeId>-foo` (default `false`). */
    namespaceCustomProps?: boolean;
    /** Remap viewport units (`vw`/`vh`/`vmin`/`vmax`/`dvw`/`dvh`) to container query units (default `false`). */
    scopeViewportUnits?: boolean;
    /** Remap `rem` units to `calc(N * var(--vdom-rem, 16px))` and emit `--vdom-rem` for root `font-size` (default `true`). */
    scopeRemUnits?: boolean;
    /** Optional URL resolver used specifically for `@font-face` declarations (defaults to `resolveUrl`). */
    resolveFontUrl?: (rawUrl: string, baseUrl?: string) => string;
    /** Omit `@font-face` rules from `css` (still returned in `fontFacesCss`) for ShadowRoot hoisting (default `false`). */
    hoistFontFaces?: boolean;
    /** Omit `@property` rules from `css` (still returned in `propertiesCss`) for ShadowRoot hoisting (default `false`). */
    hoistProperties?: boolean;
    /** When provided, evaluates `@media` rules against this viewport environment (unwrapping matching blocks and omitting non-matching blocks). */
    mediaEnv?: MediaQueryEnv;
    /**
     * Scope CSS for an inner component ShadowRoot (`attachShadow({ mode: 'open' })`):
     * keeps `:host` / `::slotted` selectors intact and does not treat `:host`
     * font-size as document `--vdom-rem`, while still namespacing custom
     * properties with the viewport prefix, rewriting URLs/units, and evaluating `@media`.
     */
    shadowRootMode?: boolean;
}
export interface ScopedCSSResult {
    css: string;
    fontFacesCss: string;
    propertiesCss: string;
    rules: CSSRuleNode[];
    imports: string[];
    keyframes: Map<string, string>;
    fonts: Map<string, string>;
    hasMediaRules: boolean;
}
export interface ViewportMediaEnv {
    width: number;
    height: number;
    colorScheme: 'light' | 'dark';
    mediaType: 'screen' | 'print';
}
export interface MediaQueryEnv extends ViewportMediaEnv {
    dpr?: number;
    devicePixelRatio?: number;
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
}
export interface MatchedRule {
    sheetId: number;
    selectorText: string;
    specificity: Specificity;
    order: number;
    declarations: CSSDeclaration[];
}
export declare function parseDeclarations(raw: string): CSSDeclaration[];
export declare function parseStylesheet(css: string): CSSRuleNode[];
export declare function rewriteCssUrls(value: string, baseUrl?: string, resolveUrl?: (rawUrl: string, baseUrl?: string) => string): string;
/**
 * Remaps `:root`, `html`, and `body` selectors to `.vdom-html` and
 * `.vdom-body` without corrupting class names, IDs, or attribute selectors,
 * neutralizes `:host-context(...)` so guest CSS cannot probe host ancestors,
 * and rewrites `:defined` / `:not(:defined)` for worker-upgraded custom elements.
 */
export declare function remapRootSelector(selectorText: string, htmlClass?: string, bodyClass?: string): string;
/**
 * Remaps `:host-context(html...)` and `:host-context(:root...)` selectors in
 * ShadowRoot CSS to `:host-context(.vdom-html...)` so dark-mode and attribute
 * selectors on `<html>` match inside the hosted viewport, while rewriting
 * `:defined` / `:not(:defined)` for worker-upgraded custom elements.
 */
export declare function remapShadowRootSelector(selectorText: string, htmlClass?: string, bodyClass?: string): string;
export declare function rewriteFontShorthandValue(value: string, fontMap: Map<string, string>): string;
export declare function rewriteFontFamilyValue(value: string, fontMap: Map<string, string>): string;
export declare function rewriteAnimationValue(value: string, keyframeMap: Map<string, string>): string;
export declare function makeSafeCssPrefix(instanceId: string): string;
export declare function namespaceCustomPropertyName(property: string, prefix: string): string;
export declare function namespaceCustomPropertiesInValue(value: string, prefix: string): string;
export declare function scopeViewportUnitsInValue(value: string): string;
/**
 * Resolves a root (`html` / `:root`) `font-size` CSS value to a value suitable
 * for `--vdom-rem`, avoiding cyclic `var(--vdom-rem)` references and
 * converting relative root units (`%`, `em`, `rem`) against the 16px browser
 * initial font size.
 */
export declare function resolveRootFontSizeForRem(rawValue: string): string | null;
/**
 * Rewrites CSS `rem` length tokens in a declaration value to
 * `calc(<num> * var(--vdom-rem, 16px))` (or `calc(<num> * <remBase>)` when
 * resolving root `font-size` itself), skipping quoted strings, `url(...)`, and
 * identifiers.
 */
export declare function scopeRemUnitsInValue(value: string, remBase?: string): string;
export declare function scopeCSS(css: string, options: ScopeCSSOptions): ScopedCSSResult;
export interface HostResetCSSOptions {
    rootClass?: string;
    htmlClass?: string;
    bodyClass?: string;
    colorScheme?: 'light' | 'dark' | 'inherit';
}
export declare function buildHostResetCSS(options?: HostResetCSSOptions): string;
export declare function evaluateMediaQuery(query: string, env: MediaQueryEnv): boolean;
export interface ComputedStyleResult {
    getPropertyValue(property: string): string;
    toObject(): Record<string, string>;
}
export declare class ScopedStyleEngine {
    readonly instanceId: string;
    private mediaEnv;
    private nextSheetId;
    private nextOrder;
    private sheetGeneration;
    private totalHasRules;
    private readonly mediaEvalCache;
    private readonly styleCache;
    private readonly sheets;
    constructor(instanceId: string, mediaEnv?: Partial<MediaQueryEnv>);
    setMediaEnv(env: Partial<MediaQueryEnv>): void;
    addStylesheet(css: string, options?: {
        baseUrl?: string;
        resolveUrl?: (rawUrl: string, baseUrl?: string) => string;
        namespaceCustomProps?: boolean;
        scopeViewportUnits?: boolean;
    }): {
        sheetId: number;
        scoped: ScopedCSSResult;
    };
    removeStylesheet(sheetId: number): boolean;
    getScopedStyleTexts(): string[];
    private evaluateMediaCached;
    private matchRulesInternal;
    getMatchedRules(element: VirtualElement): MatchedRule[];
    private matchHasRulesOnly;
    private buildOwnStyleMap;
    private computeStyleNode;
    getComputedStyle(element: VirtualElement): ComputedStyleResult;
    clear(): void;
}
