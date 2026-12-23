/**
 * The search engines `controller.suggest()` knows, by id: where a search
 * goes (`search`, a SearchBuilder template) and where its completions come
 * from (`suggest`, the engine's OpenSearch suggest endpoint, `%s` the
 * query). Startpage publishes no suggest endpoint, so DuckDuckGo's
 * completions stand in for it.
 */
export interface SearchEngine {
    id: string;
    name: string;
    /** the results page, `%s` the query (a SearchBuilder template) */
    search: string;
    /** the OpenSearch suggest endpoint, `%s` the query; it answers `[query, [completion, ...]]` */
    suggest: string;
}
export declare const SEARCH_ENGINES: readonly SearchEngine[];
/**
 * The engine `name` names: an id (`'brave'`), or a results template of one
 * (SearchBuilder's, `'https://search.brave.com/search?q=%s'`); null for
 * anything else.
 */
export declare function searchEngine(name: string): SearchEngine | null;
