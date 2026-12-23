/**
 * The omnibox's ranking (SystemYA src/systemya/omni/rank.ts, after Fracital's
 * src/libs/omni/rank.ts), kept pure (no stores, no DOM) so a test can run it
 * in node (test/suites/omnibox-unit.mjs). Sources (sources.ts) turn what
 * they know into scored Suggestions with the helpers here; rankAndGroup then
 * dedupes, caps each kind, orders the groups and puts the default row ("Go
 * to ..." or "Search ... for ...") first. topPicks builds the empty box's
 * list.
 */
/**
 * What a row is: a site (history or a bookmark), an open tab, a page of the
 * host's own, the default row's search, an engine's completion, or a kind
 * of the host's (capped at three rows like a tab).
 */
export type SuggestionKind = 'url' | 'tab' | 'page' | 'search' | 'completion' | (string & {});
/** A group's header: a kind, or one of the empty-box sections. */
export type GroupKey = SuggestionKind | 'default' | 'jump' | 'top';
export interface Suggestion {
    kind: SuggestionKind;
    /** Stable ("url:<canonical>", "tab:<id>", "completion:<text>"); unique among the rows. */
    id: string;
    /** A data value: the site's title, the completion's text. */
    title: string;
    /** A data value: the host, the about: address. */
    subtitle?: string;
    /** A favicon or artwork URL, a thumbnail data URI, or an icon node. */
    icon?: string | Node;
    /** Where picking it goes; absent for rows that act instead (switch to a tab). */
    url?: string;
    displayUrl?: string;
    run?: () => void;
    score: number;
    /** What Tab puts in the box; defaults to url, then title. */
    fill?: string;
    /** Shift+Delete on the highlighted row calls it (a history row forgets its page), and the box ranks again. */
    forget?: () => void;
}
export interface SuggestionGroup {
    key: GroupKey;
    rows: Suggestion[];
}
export interface Ranked {
    groups: SuggestionGroup[];
    /** Every row in display order (the default row first), for keyboard navigation. */
    rows: Suggestion[];
}
/** Lowercase, unaccented, single-spaced, without a web address's scheme, "www." and trailing slash. */
export declare const fold: (s: string) => string;
/** How well `text` matches the typed `q`: exact 1, prefix 0.85, word prefix 0.7, substring 0.5, else 0. Every word of a multi-word query must hit. */
export declare function matchScore(q: string, text: string): number;
export declare const hostOf: (url: string) => string;
/** The same page under one key: scheme, host (without "www."), path and query, without the hash or a trailing slash. */
export declare const canonicalUrl: (url: string) => string;
/** The best of matching the site's name ("youtube"), its host, the whole address and the title. */
export declare const urlMatch: (q: string, url: string, title?: string) => number;
/** What one visit is worth by its age (Firefox's frecency buckets). */
export declare const recencyWeight: (ageMs: number) => 1 | 0.5 | 0.1 | 0.7 | 0.3;
/** 0..1 from a frecency sum; three recent visits are about 0.5. */
export declare const saturate: (frecency: number) => number;
/** A site's score from how well it matches and how often it's visited lately. */
export declare const scoreUrl: (match: number, frecency: number) => number;
export interface HistoryEntry {
    url: string;
    title: string;
    icon?: string;
    at: number;
}
export interface FrecentSite {
    url: string;
    canonical: string;
    title: string;
    icon?: string;
    frecency: number;
    lastAt: number;
    visits: number;
}
/** History grouped by page, most frecent first. */
export declare function frecentSites(visits: HistoryEntry[], now?: number): FrecentSite[];
export interface RankOptions {
    /** The typed text reads as an address, not a search: its URL (SearchBuilder's rules, box.ts) is no results page of the engine. */
    urlLike: boolean;
    /** Where the default row goes: the address as typed, or the search engine's results. */
    defaultUrl: string;
}
/** The row that's always first: open what was typed. */
export declare const defaultRow: (query: string, opts: RankOptions) => Suggestion;
/** Dedupes, caps and orders candidates for a query; the default row is first, then groups by their best row. */
export declare function rankAndGroup(query: string, candidates: Suggestion[], opts: RankOptions): Ranked;
export interface PickParts {
    /** The host's own rows to go back to (SystemYA's games and last song), shown first, three at most. */
    jump?: Suggestion[];
    /** Most recent first; sites open in a tab are left out by the caller. */
    recentSites: Suggestion[];
    /** Most frecent first. */
    topSites: Suggestion[];
    openTabs: Suggestion[];
}
/** The empty box's list: what to go back to, the sites visited most, and the other open tabs. Empty when there's nothing. */
export declare function topPicks(parts: PickParts): Ranked;
