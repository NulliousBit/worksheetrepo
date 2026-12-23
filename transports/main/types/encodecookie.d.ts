export declare function validCookie(cookie: string): boolean;
export declare function encodeCookie(cookie: string): string;
export declare function decodeCookie(cookie: string): string;
/** the most of an encoded answer one sync bridge cookie carries */
export declare const SYNC_CHUNK = 4000;
/**
 * The cookies that carry the service worker's answer to a synchronous
 * request, in the order to set them: the chunks, then the main cookie named
 * `id`, whose value is the number of chunks and the first piece, so a page
 * that sees it sees the whole answer. The count is that of the chunks left
 * once the first piece is cut (room is kept for a five-digit count); counted
 * from the whole length, it came out one short when the answer ran a
 * character or two past a multiple of the chunk size, and the page decoded a
 * cut answer ("Bad control character in string literal in JSON").
 */
export declare function splitAnswer(id: string, encoded: string): [string, string][];
/**
 * A real cookie of the proxy origin the worker sets to a new value each time
 * an emulated service worker wrote the jar (its Cookie Store API). A
 * document's emulated document.cookie keeps what it read until something
 * says the jar changed, and the worker's word for other changes is a message
 * a page spinning on the bridge never hears; this one a read sees at once,
 * as natively a cookie a service worker set is in document.cookie at once.
 * A STomp loaded through this one waits on exactly that: its bridge's
 * answers are cookies its service worker sets.
 */
export declare const JAR_TURN_COOKIE = "sync-jar-turn";
/**
 * The answer `splitAnswer` left in `cookies` (a `document.cookie` string) and
 * the names of the cookies that carried it, or null while it is not all there.
 */
export declare function joinAnswer(cookies: string, id: string): {
    value: string;
    names: string[];
} | null;
