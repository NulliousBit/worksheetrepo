import type { IDBPDatabase } from 'idb';
import { CookieRecord } from '../transport/messages.js';
import { type JarDB, type RemoteJar } from './jarDB.js';
import Router from './Router.js';
export type SameSite = 'lax' | 'strict' | 'none';
/** a cookie as the jar stores it (and hands to the page through /cookies/get) */
export interface JarCookie {
    /** domain, path and name, so a re-set replaces */
    id: string;
    name: string;
    value: string;
    /** lowercase, no leading dot; the request host for a host-only cookie */
    domain: string;
    /** set without a Domain attribute: sent to exactly that host */
    hostOnly: boolean;
    path: string;
    secure: boolean;
    httpOnly: boolean;
    sameSite: SameSite;
    /**
     * set without a SameSite attribute (`sameSite` is then lax): the Cookie
     * Store API reports no sameSite for it once it is deleted
     */
    sameSiteDefault?: boolean;
    /**
     * set with Partitioned (CHIPS): kept apart from the unpartitioned cookie
     * of the same name, and per top-level site (see partitionKey)
     */
    partitioned?: boolean;
    /**
     * A Partitioned cookie's top-level site when it was set in a context
     * whose top-level site is not the cookie URL's own (a site framed by
     * another, or a top-level page's request to another site); none when it
     * is that site (src/partition.ts). The jar of every STomp before this
     * one has none on any cookie, which reads as set first-party, as it was.
     */
    partitionKey?: string;
    /** ms since the epoch; a session cookie has none */
    expires?: number;
    /** ms since the epoch; kept across re-sets (RFC 6265 5.3 step 11) */
    created: number;
    /**
     * Set by a Set-Cookie whose bytes are not UTF-8: `name` and `value` are
     * those bytes, a character each, where any other cookie's are text (a
     * script's, or a response's bytes decoded as UTF-8, as Chrome reads
     * them). Chrome shows no document.cookie at all while one is among the
     * cookies it would show, and an empty name or value for the part the
     * Cookie Store API cannot read as text
     */
    bytes?: boolean;
}
/**
 * A Cookie Store API write (`cookieStore.set`, or `delete` with an expiry
 * in the past) the inject validated with the browser's messages: always
 * Secure, a null domain for a host-only cookie
 */
export interface CookieStoreWrite {
    name: string;
    value: string;
    domain: string | null;
    path: string;
    sameSite: SameSite;
    partitioned: boolean;
    /** ms since the epoch, or null for a session cookie */
    expires: number | null;
}
/** the name the inject bundle imports the stored shape under */
export type FloatingCookie = JarCookie;
/** who is setting the cookie: a script cannot set or replace HttpOnly ones */
export type CookieSource = 'http' | 'script';
/**
 * The public suffix of a host (tldts `getPublicSuffix` with the private list,
 * so github.io counts), or null for an IP. Passed in rather than imported:
 * the inject bundles share this module for `BrowserCookieArray`, and a
 * static import of src/suffix.ts would carry tldts and its 100 KB list into
 * every worker.
 */
export type PublicSuffix = (host: string) => string | null;
export interface ParseOptions {
    source?: CookieSource;
    now?: number;
    /** the context's partition key (CookieRequestContext.partitionKey) */
    partitionKey?: string;
    /**
     * The response is to a request whose site for cookies is another site
     * and that is not a top-level navigation (a subresource or a frame's
     * document under another site's page): Chrome keeps no SameSite=Lax or
     * Strict cookie it sets
     */
    crossSite?: boolean;
}
/** what the jar needs to know about a request to apply SameSite */
export interface CookieRequestContext {
    /**
     * the request's sec-fetch-site. `none` (no initiator: the user typed the
     * URL) counts as same-site, like a browser does. Default: same-site, so
     * a caller that does not know gets every cookie, as before.
     */
    site?: 'same-origin' | 'same-site' | 'cross-site' | 'none';
    /** a top-level navigation: a cross-site one with a safe method gets Lax cookies too */
    navigation?: boolean;
    method?: string;
    /**
     * The request's top-level site when it is not the site of the URL
     * (src/partition.ts siteOf): the partition whose Partitioned cookies the
     * request carries. None (a first-party context, or a caller that does
     * not know) carries those set first-party.
     */
    partitionKey?: string;
}
/**
 * a part of a Cookie Store API cookie Chrome refuses as malformed: one with a
 * CTL character (a tab included) or a `;`
 */
export declare function malformedPart(text: string): boolean;
export declare function isIP(host: string): boolean;
/**
 * Whether cookies treat the URL as secure: https and wss, plus loopback over
 * http (localhost, *.localhost, 127.0.0.0/8, ::1), which Chrome calls
 * potentially trustworthy and lets set and receive Secure cookies.
 */
export declare function isSecureURL(url: URL): boolean;
/** RFC 6265 5.1.3: `host` is `domain` or a subdomain of it by label */
export declare function domainMatches(host: string, domain: string): boolean;
/** RFC 6265 5.1.4: the directory of the request path */
export declare function defaultPath(pathname: string): string;
/** RFC 6265 5.1.4: `/foo` covers `/foo` and `/foo/bar`, not `/foobar` */
export declare function pathMatches(requestPath: string, cookiePath: string): boolean;
/** RFC 6265bis 5.8.3: whether a stored cookie goes with a request to `url` */
export declare function cookieMatches(cookie: JarCookie, url: URL, context?: CookieRequestContext): boolean;
/** RFC 6265 5.4 step 2: longer paths first, then earlier creation */
export declare function compareCookies(a: JarCookie, b: JarCookie): number;
/**
 * RFC 6265bis 5.6, the part that needs no store: parse one Set-Cookie value
 * for a response from `url` and return the cookie to store, or null when a
 * browser would ignore it. `expires` at or before `now` means delete.
 */
export declare function parseCookie(header: string, url: URL, publicSuffix: PublicSuffix, { source, now, partitionKey, crossSite, }?: ParseOptions): JarCookie | null;
/**
 * The cookie a Cookie Store API write stores for a document at `url`, or
 * null when a browser would refuse it. The inject refuses everything below
 * first, with the browser's errors; this is the jar's own guard.
 */
export declare function storeCookie(write: CookieStoreWrite, url: URL, publicSuffix: PublicSuffix, now?: number, partitionKey?: string): JarCookie | null;
export declare class BrowserCookieArray extends Array<JarCookie> {
    toString(): string;
    /**
     * The Cookie header's value, as its bytes, a character each: a cookie's
     * text goes as its UTF-8, as the browser sends it, and one that is bytes
     * already as it is. (Headers holds no character past U+00FF: as text,
     * one a script wrote failed every request of its site.) The transport
     * worker hands the bytes to the transport as it takes them
     * (src/transport/serveTransport.ts fitHeaders)
     */
    header(): string;
}
export default class Cookies {
    #private;
    private db;
    /** called after the jar changed for a domain ('' for every host) */
    onChange?: (domain: string, receipt?: string) => void;
    constructor(db: JarDB, publicSuffix: PublicSuffix);
    /**
     * A document.cookie write the synchronous bridge could not carry (its
     * beacon was refused: the page's own beacons held the quota), sent with
     * fetch instead. Its sender, number and the oldest the sender has in
     * flight (`base`) ride in the URL and its arguments in the body: every
     * read of the jar waits for it from the moment its request arrives, so a
     * request the page makes after the write carries it, and a document's
     * writes are applied in the order it made them.
     */
    ordered(request: Request): Promise<Response>;
    /** the cookies a request to `url` carries, in Cookie header order */
    get(url: string | URL, context?: CookieRequestContext): Promise<BrowserCookieArray>;
    /** every stored cookie, or those a page of `origin` could receive */
    list(origin?: string): Promise<CookieRecord[]>;
    /** forget every cookie, or those a page of `origin` could receive */
    clear(origin?: string): Promise<void>;
    /**
     * Clear-Site-Data "cookies" in a response of `url`: the cookies of its
     * site (its registrable domain and every host under it), unpartitioned
     * or in the partition of the context that got the response
     * (`partitionKey`, none for a first-party one)
     */
    clearSite(url: URL, partitionKey?: string): Promise<void>;
    /** apply a Cookie Store API write of a document at `url` (in `partitionKey`'s partition) */
    store(write: CookieStoreWrite, url: URL | string, partitionKey?: string): Promise<void>;
    /**
     * Apply Set-Cookie values from a response (or a script, when `source` says
     * so) for `url`, the way RFC 6265bis 5.6 stores them; a Partitioned one in
     * `partitionKey`'s partition (CookieRequestContext.partitionKey), and a
     * response in a cross-site context sets no SameSite=Lax or Strict one
     * (ParseOptions.crossSite).
     */
    set(cookies: string | string[], url: URL | string, source?: CookieSource, partitionKey?: string, crossSite?: boolean, outcomes?: [string, JarCookie | null][], receipt?: string): Promise<void>;
}
/** hear every change of the jar (the emulated service workers' cookie change subscriptions) */
export declare function onJarChange(listener: (domain: string) => void): void;
/**
 * Settles once every change of the jar so far is posted to the windows, or
 * after `ms`. A navigation whose response changed the jar is answered then:
 * natively the jar has the cookies before the document is seen, and a
 * sibling frame that reads document.cookie at the frame's load must read
 * them (cookie-cache). The new document tells no other of the change (a
 * fetch's inject does, JAR_MARKER), so the message is their only word of
 * it, and it reached them after the frame had loaded when the answer went
 * out first.
 */
export declare function changesTold(ms: number): Promise<void>;
/**
 * The site pool is on for this worker (it is the hub's, or a slot's): the
 * jar is written by other origins' workers through the jar server, and a
 * write of theirs must be seen by the very next request, so nothing read
 * is kept from now on
 */
export declare function jarWrittenElsewhere(): void;
/**
 * This origin's jar database, opened once for every scope's jar (and from
 * the handshake's start, while the codec's transaction runs: createServer)
 */
export declare function openJarDB(): Promise<IDBPDatabase<unknown>>;
/**
 * The jar, opened once per scope (createServer shares it between the
 * controllers of a scope: a controller is a tab, and tabs share cookies).
 * With `remote` it is the host origin's jar, asked over the host's port
 * (the site pool: a slot's worker, src/server/jarDB.ts), and a change is
 * told to the other slots' workers and heard from them.
 */
export declare function openCookies(publicSuffix: PublicSuffix, remote?: RemoteJar): Promise<Cookies>;
/** the page-facing routes of a server, over the scope's jar */
export declare function registerCookies(router: Router, cookies: Cookies): Cookies;
/** the cookies page script may see: HttpOnly ones never reach it */
export declare function forScript<T extends {
    httpOnly: boolean;
}>(cookies: T[]): T[];
