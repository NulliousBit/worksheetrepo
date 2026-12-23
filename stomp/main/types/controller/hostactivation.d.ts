/**
 * The host page's own input (its address bar, its buttons, its keys). In
 * same-origin mode every proxied document is of the host's origin, so
 * Chrome's activation reaches all of them, where natively none has it (the
 * host is the browser's own window): each proxied document in the host's
 * frames is told it has one only through the proxy
 * (src/inject/dom/activation.ts). A frame of another origin (isolation
 * mode) is never reached, by Chrome or here. `also` hears of each input
 * walked for: the documents a Document-Isolation-Policy puts out of this
 * realm's reach are told by an agent that reaches them (./apart.ts).
 */
export declare function watchHostInput(name: string, also?: (now: number) => void): void;
/**
 * Tell every proxied document in the frames of `root` that this realm
 * reaches that the host's input at `now` was not its own
 */
export declare function markHostInput(root: Window, name: string, now: number): void;
