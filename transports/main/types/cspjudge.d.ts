/** whether a script or style directive's `sources` lets the page's inline code run without a nonce or hash */
export declare function inlineAllowed(sources: string[], directive: string): boolean;
/**
 * Whether the hosts of a script or style directive's `sources` are the
 * worker's to apply to the document's requests: a list that lets a load
 * through by a nonce, a hash or 'strict-dynamic' judges it by its element,
 * which the worker never sees (the inject gives a load the page's policy
 * allows by its host the document's nonce, ./inject/dom/policyChecks.ts
 * codeNonce)
 */
export declare function hostsApply(sources: string[]): boolean;
/** what `codeAllows` is asked of a piece of the page's own code */
export interface CodeItem {
    /** the real URL of an external script or style, or null for inline code */
    url?: URL | null;
    /** the page's own text of an inline script, style, handler or eval (for a hash) */
    text?: string | null;
    /** a script or style element's nonce attribute, as the page set it */
    nonce?: string | null;
    /** an external script's integrity attribute */
    integrity?: string | null;
    /** what 'self' means (the real URL of the document whose policy it is) */
    self?: URL;
    /** code made from a string that WebAssembly compilation allows under 'wasm-unsafe-eval' */
    wasm?: boolean;
    /** the element is the parser's or a document.write's (not DOM-inserted): 'strict-dynamic' does not propagate to it */
    parser?: boolean;
}
/**
 * Whether a script or style directive's `sources` let a specific piece of
 * the page's own code run, refuse or report, as Chrome judges it (measured,
 * Chrome 152 and 156). The browser never gets the page's script-src,
 * style-src or Trusted Types (browserPolicy); the inject enforces them
 * against the page's own code with this. `directive` is the effective
 * directive (CODE_DIRECTIVES); `script-src`/`style-src` stand for code made
 * from a string (eval, the Function constructor, a string timer, WebAssembly
 * compilation).
 */
export declare function codeAllows(sources: string[], directive: string, item?: CodeItem): boolean;
/** whether one of `sources` is a hash of `text` (its UTF-8 bytes; base64 or base64url) */
export declare function hashMatches(sources: string[], text: string): boolean;
/** whether one of `sources` is a hash an `integrity` attribute's metadata names */
export declare function integrityMatches(sources: string[], integrity: string): boolean;
