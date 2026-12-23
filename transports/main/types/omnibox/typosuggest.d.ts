/**
 * Dyslexia-friendly URL & domain typo detector and suggester.
 *
 * Pure module (zero DOM dependencies) shared by:
 * - the omnibox dropdown (`src/omnibox/`, `demo/public/pm/main.js`)
 * - the ShadowFrame navigation error page (`src/vdom/ShadowFrame.ts`)
 * - unit tests (`test/vdom/typoSuggest.test.mjs`)
 */
import type { Suggestion } from './rank.js';
export declare const POPULAR_SITES: readonly string[];
export interface TypoSuggestion {
    /** Suggested full URL (e.g. `https://krunk.io/`). */
    url: string;
    /** Clean display hostname (e.g. `krunk.io`). */
    host: string;
    /** What kind of correction produced this suggestion. */
    reason: 'punctuation' | 'tld' | 'fuzzy';
    /** Edit distance (0 for punctuation/TLD fixes, 1-2 for fuzzy matches). */
    distance: number;
}
export interface TypoSuggestOptions {
    /** Extra URLs or hostnames from bookmarks and browsing history. */
    extraSites?: Iterable<string>;
}
/**
 * Optimal String Alignment (restricted Damerau-Levenshtein) distance.
 * Counts insertions, deletions, substitutions, and adjacent transpositions
 * (e.g. `kurnk` -> `krunk`, `gogole` -> `google`) each as cost 1.
 */
export declare function damerauLevenshtein(a: string, b: string): number;
/**
 * Given a user-typed URL or domain (or failed navigation URL), returns a
 * suggested corrected URL if a punctuation typo, TLD typo, or close fuzzy
 * match against known sites / bookmarks / history is found.
 */
export declare function suggestUrlTypo(input: string, options?: TypoSuggestOptions): TypoSuggestion | null;
/**
 * Omnibox source helper: returns a high-priority `Did you mean <host>?`
 * suggestion row when the typed query looks like a mistyped URL or domain.
 */
export declare function typoRows(query: string, options?: TypoSuggestOptions): Suggestion[];
