/** the SharedWorker's name, the same in every page so they meet in one */
export declare const sharedWorkerName: (script: string) => string;
/** a port to the SharedWorker running `script` (a module), or null where there is none (Chrome on Android) or it cannot start */
export declare function startSharedWorker(script: string): MessagePort | null;
/**
 * The descriptor with a port to its SharedWorker as its first option's
 * `sharedWorker`, and that port to transfer with it; the descriptor as it
 * is without `sharedWorker`, where no SharedWorker starts, or where its
 * first option is no object (the transport then runs without one). A new
 * port, so a new SharedWorker connection, at each call: one for each
 * construction the controller asks for (the worker's, the page's after a
 * worker that failed, each setTransport).
 */
export declare function withSharedWorker<T extends {
    sharedWorker?: string;
    options?: unknown[];
}>(descriptor: T, base: string): {
    descriptor: T;
    transfer: MessagePort[];
};
