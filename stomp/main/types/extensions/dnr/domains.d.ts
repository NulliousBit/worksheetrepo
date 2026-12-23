/** CompareDomains: longer first, then lexicographic */
export declare function compareDomains(a: string, b: string): number;
/** url::DomainIs */
export declare function domainIs(host: string, domain: string): boolean;
/** GetLongestMatchingSubdomain over a sorted list */
export declare function longestMatchingSubdomain(host: string, domains: string[]): number;
/** DoesHostMatchDomainLists */
export declare function hostMatchesLists(host: string, included: string[] | undefined, excluded: string[] | undefined): boolean;
/** a rule's domain list as Chromium indexes it (CanonicalizeDomains: lowercased, sorted) */
export declare function sortedDomains(domains: string[]): string[];
/**
 * The key a domain entry is filed under in the matcher's domain buckets:
 * the entry without leading and trailing dots, so that every host the
 * entry can match (by DomainIs or by the binary search) has the key as one
 * of its label suffixes (hostSuffixes)
 */
export declare function bucketKey(domain: string): string;
/**
 * A domain bucket key as a small integer: FNV-1a over its characters from
 * the last to the first, so one pass over a host from its end yields the
 * key of each of its suffixes (suffixHashes)
 */
export declare function domainHash(domain: string): number;
/** domainHash of the host and each parent domain of it (hostSuffixes' strings); returns the count */
export declare function suffixHashes(host: string, out: Int32Array): number;
/** the host and each parent domain of it, longest first, trailing dots dropped */
export declare function hostSuffixes(host: string, out: string[]): string[];
