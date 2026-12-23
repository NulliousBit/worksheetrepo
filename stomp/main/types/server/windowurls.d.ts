/**
 * `read`: the real URL a route of this directory stands for, null for one
 * of its routes it cannot read, undefined for a URL that is not its
 */
export declare function addWindowRoutes(directory: string, read: (url: string) => string | null | undefined): void;
export declare function windowURL(url: string): URL | null;
