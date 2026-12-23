/**
 * Deterministic, reversible, self-verifying token obfuscation.
 * Output is always lowercase `[a-z][a-z][a-z2-7]+` (a valid CSS identifier and
 * a valid lowercase HTML attribute suffix). Idempotent on already-obfuscated
 * tokens of the same key.
 */
export declare function obfuscateToken(value: string, key: string): string;
/**
 * Reverses `obfuscateToken` for `key`. Returns `null` if `token` was not
 * produced by `obfuscateToken` with `key`.
 */
export declare function deobfuscateToken(token: string, key: string): string | null;
export declare function obfuscateId(value: string, key: string): string;
export declare function deobfuscateId(value: string, key: string): string;
/** True when `name` is a valid HTML custom element tag name (contains `-`, starts with ASCII letter, not reserved). */
export declare function isCustomElementTag(name: string): boolean;
/**
 * Deterministic, reversible custom element tag name obfuscation.
 * Output is always `<p0><p1>-<base32>` (valid lowercase custom element name).
 * Idempotent on already-obfuscated tags of the same key.
 */
export declare function obfuscateTagName(tag: string, key: string): string;
/**
 * Reverses `obfuscateTagName`. Preserves all-uppercase input (e.g. `element.tagName`
 * / `node.nodeName` in HTML documents).
 */
export declare function deobfuscateTagName(tag: string, key: string): string;
/** Obfuscate custom element open/close tag names (and `is="..."`) in an HTML string or streaming chunk. */
export declare function obfuscateHTMLTags(html: string, key: string, state?: {
    rawTag: string | null;
}): string;
/** Reverse `obfuscateHTMLTags` for HTML readback (`innerHTML`, `outerHTML`, `getHTML`, `XMLSerializer`). */
export declare function deobfuscateHTMLTags(html: string, key: string): string;
export declare function obfuscateClassList(value: string, key: string): string;
export declare function deobfuscateClassList(value: string, key: string): string;
export declare function isDataAttr(name: string, markerPrefix?: string): boolean;
/** True when `name` is a `data-*` attribute or a known framework custom attribute to randomize. */
export declare function isObfuscatedAttrName(name: string, markerPrefix?: string): boolean;
export declare function obfuscateAttrName(name: string, key: string, markerPrefix?: string): string;
export declare function deobfuscateAttrName(name: string, key: string): string;
export declare function obfuscateExportParts(value: string, key: string): string;
export declare function deobfuscateExportParts(value: string, key: string): string;
/** Rewrite `#id`, `.class`, `[id=...]`, `[name=...]`, `[class=...]`, and `[data-...]` in a CSS selector list. */
export declare function obfuscateSelector(selector: string, key: string, markerPrefix?: string): string;
/** Reverse `obfuscateSelector` back to original selectors. */
export declare function deobfuscateSelector(selector: string, key: string): string;
/**
 * Rewrite selectors across a full CSS stylesheet (or rule), leaving
 * declaration values, hex colors, strings, comments, `@keyframes`, and
 * `@font-face` untouched while recursing into `@media`/`@supports`/`@layer`/
 * `@container`/`@scope` and native CSS Nesting blocks.
 */
export declare function obfuscateCSS(css: string, key: string, markerPrefix?: string): string;
/** Reverse `obfuscateCSS` back to original selectors for CSSOM / `<style>` readback. */
export declare function deobfuscateCSS(css: string, key: string): string;
export interface DynamicAttrFilter {
    attr: 'id' | 'name' | 'class';
    op: '^=' | '$=' | '*=' | '|=';
    value: string;
    caseInsensitive: boolean;
}
/**
 * For JS DOM queries (`querySelector`, `querySelectorAll`, `matches`,
 * `closest`): if a selector contains prefix/suffix/substring attribute
 * matchers on `id`, `name`, or `class` (e.g. `div[id^="div-gpt-"]`), relax
 * them to `[id]`/`[name]`/`[class]` and return the filters to verify against
 * decoded values.
 */
export declare function prepareDynamicSelector(selector: string, key: string, markerPrefix?: string): {
    selector: string;
    filters: DynamicAttrFilter[];
};
export declare function matchDynamicFilter(actual: string | null, filter: DynamicAttrFilter): boolean;
