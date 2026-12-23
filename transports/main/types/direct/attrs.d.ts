export declare const ATTR_SCRIPT_SRC = "data-d-s";
export declare const ATTR_SCRIPT_INLINE = "data-d-in";
export declare const ATTR_IMG_SRC = "data-d-i";
export declare const ATTR_SRCSET = "data-d-ss";
export declare const ATTR_SVG_IMAGE = "data-d-si";
export declare const ATTR_POSTER = "data-d-p";
export declare const ATTR_MEDIA_SRC = "data-d-v";
export declare const ATTR_LINK_HREF = "data-d-l";
export declare const ATTR_FRAME_SRC = "data-d-f";
export declare const ATTR_FRAME_SRCDOC = "data-d-sd";
export declare const ATTR_SCRIPT_MODULE = "data-d-m";
export declare const ATTR_RAW_NAME = "data-d-rn";
export declare const ATTR_SCRIPT_CURSRC = "data-d-cs";
export declare const INTERNAL_ATTRS: Set<string>;
export declare const SINGLE_IDREF_ATTRS: Set<string>;
export declare const LIST_IDREF_ATTRS: Set<string>;
export declare const SVG_URL_ATTRS: Set<string>;
export declare const JS_MIME_TYPES: Set<string>;
export declare function isJsScriptType(type: string | null | undefined): boolean;
export declare function isObfuscatedNameTag(tag: string | undefined): boolean;
export declare function isSafeFramePayload(val: string): boolean;
export declare function shortSafeFrameToken(raw: string, key: string): string;
export declare function transformSvgUrlAttr(val: string, key: string, encode: boolean): string;
export declare function isExternalUrl(raw: string): boolean;
export declare function resolveMaybe(raw: string, base: string): string | null;
export interface SrcsetCandidate {
    url: string;
    descriptor: string;
}
/**
 * Parses an HTML `srcset` attribute into `[url, descriptor]` candidates per
 * the HTML srcset microsyntax, handling comma-without-space after descriptors
 * (`a.jpg 1x,b.jpg 2x`) as well as commas inside `data:` URLs.
 */
export declare function parseSrcset(raw: string, baseUrl: string): SrcsetCandidate[];
