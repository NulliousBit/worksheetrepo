export interface RE2Options {
    /** RE2::Options::set_case_sensitive */
    caseSensitive: boolean;
    /** Chromium: set_never_capture(!requireCapturing) */
    requireCapturing: boolean;
    /** default 2048 (Chromium kRegexMaxMemKb << 10) */
    maxMem?: number;
}
export type RE2Result = {
    ok: true;
    source: string;
    flags: string;
    /** RE2::NumberOfCapturingGroups(); the RegExp has as many groups */
    groups: number;
    /** RE2::ProgramSize() */
    programSize: number;
    /** lowercase literals every match contains (AND) */
    required: string[];
    /** lowercase literals of which every match contains one (OR), null when unknown */
    anyOf: string[] | null;
    /**
     * whether the RegExp's match and group spans are RE2's on every
     * input; false when the pattern repeats a group that can match
     * empty or repeats a capturing group, where JS rules differ (an
     * empty iteration is refused, captures reset per iteration). Its
     * matches still agree; for spans pass an RE2Pattern to replaceFirst.
     */
    exact: boolean;
} | {
    ok: false;
    reason: 'syntaxError' | 'memoryLimitExceeded';
    error: string;
    /** RE2::ErrorCode */
    code: number;
};
/** a pattern to run on RE2's own program (exact spans, slower) */
export interface RE2Pattern {
    pattern: string;
    options: RE2Options;
}
/**
 * RE2::Init as Chromium runs it for a regexFilter, plus the JS translation.
 * `{ ok: false }` is what isRegexSupported reports as unsupported, with
 * `reason` as its UnsupportedRegexReason.
 */
export declare function compileRE2(pattern: string, options: RE2Options): RE2Result;
/** RE2::CheckRewriteString against a pattern with `groups` capturing groups */
export declare function checkRewriteString(rewrite: string, groups: number): boolean;
/** the spans of the leftmost-first match: [start0, end0, start1, end1, ...], -1 for a group that did not take part */
export declare function matchSpans(input: string, re: RegExp | RE2Pattern): number[] | null;
/** RE2::Replace: the first match replaced by `rewrite` (\0..\9, \\); null without a match */
export declare function replaceFirst(input: string, re: RegExp | RE2Pattern, rewrite: string): string | null;
