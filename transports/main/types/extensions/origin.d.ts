/** `https://<id>.invalid` */
export declare function extensionOrigin(id: string): string;
/** the URL of a file of the extension */
export declare function extensionURL(id: string, path?: string): string;
/**
 * The header the worker gives a request to an extension's origin: the
 * origin of the document that asked, which web_accessible_resources'
 * `matches` judge (Chrome judges the request's initiator, which a page's
 * referrer policy does not hide; the transport never sends it on)
 */
export declare const EXTENSION_INITIATOR = "x-stomp-extension-initiator";
/** the extension a host is the origin of, or null */
export declare function extensionOfHost(host: string): string | null;
/** the extension a URL (emulated or chrome-extension:) belongs to, or null */
export declare function extensionOfURL(url: string): string | null;
/** `chrome-extension://<id>/<path>` as the emulated URL; anything else as it is */
export declare function resolveExtensionURL(url: string): string;
/** the emulated URL as `chrome-extension://<id>/<path>`, for an address bar; anything else as it is */
export declare function displayExtensionURL(url: string): string;
/** an emulated origin as Chrome's, `chrome-extension://<id>`; any other origin as it is */
export declare function displayExtensionOrigin(origin: string): string;
/**
 * The URL `chrome.runtime.getURL(path)` answers, as Chrome makes it
 * (measured, 157): `chrome-extension://<id>/` and the path without one
 * leading slash, parsed, so dot segments go and the query and fragment
 * stay (`https://x` is a path there, `//x` two slashes of one)
 */
export declare function chromeExtensionURL(id: string, path: unknown): string;
/** a path of the extension's, clean: no leading slash, no `..` past the root */
export declare function cleanPath(path: string): string;
