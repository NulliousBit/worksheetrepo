export declare const ANCHOR_NONE = 0;
export declare const ANCHOR_BOUNDARY = 1;
export declare const ANCHOR_SUBDOMAIN = 2;
export type Anchor = 0 | 1 | 2;
/** Chromium's IsSeparator: any ASCII but letters, digits, `_ - . %`; `^` is one */
export declare function isSeparator(code: number): boolean;
/** a URL's spec and its host's place in it (GURL's parsed host component) */
export interface UrlInfo {
    spec: string;
    lower: string;
    hostBegin: number;
    hostEnd: number;
}
export declare function urlInfo(url: URL): UrlInfo;
export declare function lowerAscii(text: string): string;
/** a urlFilter, parsed and prepared once (UrlFilterParser and UrlPattern) */
export interface UrlPattern {
    /** the subpatterns between the wildcards, empty ones left out */
    subs: string[];
    /** which of them hold a `^` */
    fuzzy: boolean[];
    left: Anchor;
    right: Anchor;
}
/**
 * UrlFilterParser: the anchors and the pattern between them. The pattern
 * is lowercased by the caller when it is case-insensitive. Returns the
 * pattern text too, for the n-gram index
 */
export declare function parseUrlFilter(filter: string): {
    pattern: string;
    left: Anchor;
    right: Anchor;
};
export declare function preparePattern(pattern: string, left: Anchor, right: Anchor): UrlPattern;
/** UrlPattern::MatchesUrl (IsCaseSensitiveMatch) on text, which is the spec or its lowercase */
export declare function matchPattern(pattern: UrlPattern, text: string, hostBegin: number, hostEnd: number): boolean;
/** url_pattern_index's n-gram size */
export declare const NGRAM_SIZE = 5;
/**
 * Every n-gram of the pattern that crosses no `*` or `^`, lowercased, hashed
 * (ngramHash), in order
 */
export declare function patternNgrams(pattern: string): number[];
/** every n-gram of a lowercased spec, hashed, in order (the matcher's probes); returns the count */
export declare function textNgrams(lower: string, out: Int32Array): number;
