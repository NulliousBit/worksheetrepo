/**
 * Rows of what a host knows, scored for the omnibox's ranker (after
 * SystemYA src/systemya/omni/sources.ts): its bookmarks, its history and
 * its open tabs. Each takes what it reads as an argument, so a host keeps
 * them wherever it likes.
 */
import { type HistoryEntry, type PickParts, type Suggestion } from './rank.js';
export interface Bookmark {
    url: string;
    title?: string;
    icon?: string | null;
}
export interface OpenTab {
    /** stable while the tab is open */
    id: string | number;
    url: string;
    title?: string;
    icon?: string | null;
    /** switch to the tab */
    activate(): void;
}
/**
 * Only icons this origin serves or holds: a site's own icon address would be
 * fetched by the host's page, outside the transport
 */
export declare const safeIcon: (icon: unknown) => string | undefined;
export declare const siteRow: (url: string, title: string | undefined, icon: string | undefined, score: number) => Suggestion;
export declare const bookmarkRows: (q: string, list: Bookmark[]) => Suggestion[];
/** the open tabs as "Switch to tab" rows; an open tab beats its page's history row */
export declare const tabRows: (q: string, tabs: OpenTab[]) => Suggestion[];
/** the history's sites, by frecency; `forget(url)` makes them removable with Shift+Delete */
export declare const historyRows: (q: string, visits: HistoryEntry[], forget?: (url: string) => void) => Suggestion[];
/** the empty box's sites: the latest and the most frecent, leaving out pages open in a tab */
export declare function historyPicks(visits: HistoryEntry[], openUrls?: string[]): Pick<PickParts, 'recentSites' | 'topSites'>;
