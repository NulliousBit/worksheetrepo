/**
 * The omnibox module (dist/omnibox.mjs, and dist/omnibox.js as the classic
 * script global `Omnibox`): a dropdown of ranked suggestions for any text
 * input, fed by the host's own sources and an engine's completions
 * (`controller.suggest()`). No proxied page loads it; it is in no inject
 * bundle and the controller bundles do not carry it.
 */
export { attachOmnibox, completionRows, HEADERS, HINTS, type Omnibox, type OmniboxOptions, } from './box.js';
export { visitHistory, type HistoryOptions, type Visit, type VisitHistory, } from './history.js';
export { canonicalUrl, defaultRow, fold, frecentSites, hostOf, matchScore, rankAndGroup, recencyWeight, scoreUrl, topPicks, urlMatch, type FrecentSite, type GroupKey, type HistoryEntry, type PickParts, type RankOptions, type Ranked, type Suggestion, type SuggestionGroup, type SuggestionKind, } from './rank.js';
export { bookmarkRows, historyPicks, historyRows, safeIcon, siteRow, tabRows, type Bookmark, type OpenTab, } from './sources.js';
export { SEARCH_ENGINES, searchEngine, type SearchEngine, } from '../bootstrapper/searchEngines.js';
export { damerauLevenshtein, POPULAR_SITES, suggestUrlTypo, typoRows, type TypoSuggestion, type TypoSuggestOptions, } from './typoSuggest.js';
