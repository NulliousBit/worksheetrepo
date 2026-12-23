import { type HopPolicy } from './csp.js';
/** whether `url` is refused by the enforced (`enforce`) or report-only policies of `policies` for `directive`, after a redirect */
export declare function hopRefusals(policies: HopPolicy[], directive: string, url: URL): HopPolicy[];
/**
 * Whether a frame-ancestors source list lets a document be framed by an
 * ancestor of `origin` ("null" for an opaque one, which matches nothing);
 * `self`: the framed document's real URL
 */
export declare function ancestorAllowed(sources: string[], origin: string, self: URL): boolean;
/**
 * Whether `url` matches the source expression `source` of a policy whose
 * own origin is `self` (the page's real URL), as Chrome matches it; paths
 * are not compared after a redirect. Keywords that are not about URLs
 * (nonces, hashes, 'unsafe-*') match nothing.
 */
export declare function sourceMatches(source: string, url: URL, self: URL, redirected?: boolean): boolean;
/** whether `url` matches a directive's `sources` ('none' alone, or nothing, matches nothing; an extension's resource, everything) */
export declare function sourcesMatch(sources: string[], url: URL, self: URL, redirected?: boolean): boolean;
