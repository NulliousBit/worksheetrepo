/** the core module's member that looks up public suffixes (src/wasm/module.ts MEMBERS) */
export declare const SUFFIX = "suffix";
/**
 * tldts `getDomain(input, { allowPrivateDomains })`: the registrable
 * domain, or null; undefined when the module does not answer
 */
export declare function domainOf(input: string, privateDomains: boolean): string | null | undefined;
/**
 * tldts `getPublicSuffix(input, { allowPrivateDomains })`: the public
 * suffix, or null; undefined when the module does not answer
 */
export declare function publicSuffixOf(input: string, privateDomains: boolean): string | null | undefined;
/**
 * The public suffix list this thread's module was built from: its commit
 * in the publicsuffix/list repository and that commit's date
 * (rust/suffix/src/pins.env), or null when the thread holds no module
 */
export declare function suffixListPin(): {
    commit: string;
    date: string;
} | null;
