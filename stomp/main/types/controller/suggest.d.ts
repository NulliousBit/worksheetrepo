/**
 * A search engine's completions for what was typed into the host's own
 * address bar (`controller.suggest()`), asked through the controller's
 * transport: the relay has no CORS, so a host needs no endpoint of its own.
 * The request is the host's, as Chrome's omnibox asks from its own process:
 * no page's cookies, partition, referrer or origin, and the fields Chrome
 * sends for a request of the browser's (src/server/passkeys.ts wellKnown,
 * measured on 152 and 156). It carries no cookies at all: a person's
 * engine account stays out of what they type before they search.
 */
import type { ProxyTransport } from '@mercuryworkshop/proxy-transports';
export interface SuggestOptions {
    /**
     * The engine: an id of SEARCH_ENGINES (`'google'`, `'duckduckgo'`,
     * `'bing'`, `'brave'`, `'startpage'`) or a SearchBuilder template of
     * one. Google when neither this nor `endpoint` is given.
     */
    engine?: string;
    /** an OpenSearch suggest endpoint of another engine, `%s` the query; wins over `engine` */
    endpoint?: string;
    /** at most this many completions (8, the most Chrome shows) */
    limit?: number;
    /** rejects the call with the signal's reason; a late answer is dropped */
    signal?: AbortSignal;
}
/**
 * The completions in an OpenSearch answer (`[query, [completion, ...]]`,
 * DuckDuckGo's `[{ phrase }]` too), trimmed and once each, without the
 * query itself; [] for anything else.
 */
export declare function parseSuggestions(json: unknown, query: string, limit?: number): string[];
/** the endpoint a call asks, its `%s` filled */
export declare function suggestUrl(text: string, options: SuggestOptions): URL;
/** what `signal` aborting does to `promise`: it rejects with the reason at once */
export declare function untilAborted<T>(promise: Promise<T>, signal: AbortSignal | undefined): Promise<T>;
/**
 * The engine's completions for `text`, through `transport`. Resolves to []
 * for an empty query or an answer that is no list of completions; rejects
 * when the request fails, the engine answers an error status, or `signal`
 * aborts.
 */
export declare function suggestThrough(transport: ProxyTransport, text: string, options?: SuggestOptions, userAgent?: string): Promise<string[]>;
