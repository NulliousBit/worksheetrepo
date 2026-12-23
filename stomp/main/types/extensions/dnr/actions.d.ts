import type { IndexedHeader, IndexedTransform } from './indexRule.js';
import type { DnrAction } from './types.js';
/** GetModifiedQuery: null when the query is left as it is */
export declare function modifiedQuery(query: string, transform: IndexedTransform): string | null;
/**
 * GetTransformedURL: GURL::ReplaceComponents, as a URL put back together
 * from its parts and parsed again (a scheme can change across the special
 * and the others, which WHATWG's setters refuse and GURL allows). Null for
 * an invalid result
 */
export declare function transformUrl(url: URL, transform: IndexedTransform): string | null;
/** GetUpgradedUrl: http and ftp go to https, the rest of the URL kept */
export declare function upgradeUrl(url: URL): string | null;
/** a header list the request goes out with, in the order it has */
export interface HeaderList {
    get(name: string): string | null;
    has(name: string): boolean;
    set(name: string, value: string): void;
    delete(name: string): void;
}
/** a response's header lines, as net::HttpResponseHeaders keeps them (repeats and order) */
export type HeaderLines = [name: string, value: string][];
/** the first DNR operation on each header, for webRequest's conflicts with it (dnr_header_actions) */
export type HeaderOps = Map<string, {
    operation: IndexedHeader['operation'];
    extensionId: string;
}[]>;
export interface RequestHeaderResult {
    /** the actions that changed something, which count as matched */
    applied: DnrAction[];
    ops: HeaderOps;
    removed: Set<string>;
    set: Set<string>;
}
/** MergeOnBeforeSendHeadersResponses's DNR part: actions in their order, highest first */
export declare function applyRequestHeaders(headers: HeaderList, actions: DnrAction[]): RequestHeaderResult;
export interface ResponseHeaderResult {
    applied: DnrAction[];
    ops: HeaderOps;
    /** null when no header changed */
    lines: HeaderLines | null;
}
/** MergeOnHeadersReceivedResponses's DNR part, on the response's header lines */
export declare function applyResponseHeaders(original: HeaderLines, actions: DnrAction[], hidden?: (header: string) => boolean): ResponseHeaderResult;
