/**
 * The registrable domain of `host` (a host or a URL), or null for an IP, a
 * public suffix or a name with none: tldts `getDomain`, with the list's
 * private section (github.io is a suffix) when `privateDomains`, the ICANN
 * section alone by default as tldts has it
 */
export declare function getDomain(host: string, privateDomains?: boolean): string | null;
/**
 * The public suffix of `host`, or null for an IP: tldts `getPublicSuffix`,
 * with the private section when `privateDomains`
 */
export declare function getPublicSuffix(host: string, privateDomains?: boolean): string | null;
