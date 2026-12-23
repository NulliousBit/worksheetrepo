import { type BufferInstance, type MemberName, type RouteImport } from './module.js';
/** the Assets key of the module that holds the members (src/config.ts) */
export declare const CORE = "core";
/**
 * What a thread is handed for a module. A dedicated worker shares its
 * owner's agent cluster and takes the compiled module. A service worker is
 * an agent cluster of its own: a WebAssembly.Module posted to it never
 * arrives (Chrome 152 fires `messageerror` for the whole message, which in
 * a handshake would lose the controller), so it takes the bytes and
 * compiles them itself, off the main thread like every compile.
 */
export type ModuleGiven = WebAssembly.Module | ArrayBuffer;
/**
 * How much linear memory an instance may hold between calls. wasm memory
 * never shrinks: an instance keeps what its largest script needed (10 to
 * 34 times the script's length; docs/rust-plan.md, Instance memory) until
 * it is dropped, and a new one costs 0.1 to 0.3 ms. One that ends a call
 * past the thread's limit is not kept, and the next call gets a new one
 * from the same compiled module.
 *
 * A page's library and a dedicated worker rewrite what the page evaluates,
 * mostly a few lines at a time, and there is one of them for every tab and
 * every worker: they keep at most 8 MB, which is what a script of 250 to
 * 300 KB leaves behind.
 */
export declare const PAGE_MEMORY_LIMIT: number;
/**
 * The service worker and the rewrite workers rewrite a site's scripts, one
 * large one after another, where a new instance costs 0.2 to 1.2 ms for
 * every MB it has to grow again (37% over the 28 corpus scripts): they
 * keep up to 64 MB, which every script up to 1.4 MB fits in, and a 12 MB
 * bundle costs its 200 MB for the one rewrite and then nothing.
 */
export declare const SERVING_MEMORY_LIMIT: number;
/**
 * The instances of the core a thread runs at a time: a rewrite made
 * during a rewrite (a `data:` stylesheet a stylesheet imports, a `data:`
 * module a module imports, each rewritten from inside the routing call of
 * the one around it) runs in an instance of its own, and so does one inside
 * that. Deeper than this the JavaScript rewriter has the piece, so a page
 * that nests them without end makes a thread hold four instances and no
 * more.
 */
export declare const INSTANCES = 4;
/** this thread keeps an instance that holds up to `bytes` (the service worker and the rewrite workers say so; a suite forces it low) */
export declare function setMemoryLimit(bytes: number): void;
/**
 * Drops all idle WASM instances held by this thread so V8/JSC can reclaim
 * their linear memory and guard-page virtual address space.
 */
export declare function evictIdleInstances(): number;
/**
 * `module` is this thread's copy of the artifact `name` (an Assets key); a
 * new one replaces the old and its instances (one in a call finishes the
 * call and is not kept)
 */
export declare function adoptModule(name: string, module: WebAssembly.Module): void;
/**
 * Every module of a handshake, as the message carries them: adopted at
 * once when compiled, once its bytes compiled otherwise (the same bytes
 * again are the module the thread has). Settles when all of them are in.
 */
export declare function adoptModules(given: Record<string, ModuleGiven> | undefined): Promise<void>;
/** modules on their way to this thread (`adopted` once they are adopted): heldModules() waits for them too */
export declare function modulesComing(adopted: Promise<void>): void;
/** whether this thread holds the module `name` at all (a member: the core), compiled or as bytes it can compile synchronously */
export declare function hasModule(name: string): boolean;
/**
 * The compiled module `name` itself, or null: for a caller that keeps
 * instances of its own (the blocker makes one per engine it loads, and
 * exchanges bytes with it where a BufferInstance exchanges text)
 */
export declare function moduleOf(name: string): WebAssembly.Module | null;
/** the modules this thread holds, once every compile it was asked for has settled (bytes not yet compiled count: a call compiles them synchronously) */
export declare function heldModules(): Promise<string[]>;
/**
 * `work` run with the member `name` of a core instance that is this call's
 * alone, `route` answering that member's routing import for as long as it
 * runs. The thread keeps the instance for the next call, of any member; a
 * call made during a call (a route that rewrites something itself, with
 * the same member or another) takes another, made when there is none, and
 * each route goes on answering its own call.
 *
 * Null when there is no instance, when INSTANCES calls are in hand already,
 * and when the call threw (a Rust panic aborts, and a route that throws
 * leaves the module's state half written): the caller does the work in
 * JavaScript this once, and whatever call is around this one goes on in an
 * instance of its own.
 *
 * An instance is only ever dropped here, after its own call returned: one
 * that threw, one whose module was replaced meanwhile, and one that ended
 * the call holding more than the thread's memory limit.
 */
export declare function withInstance<T>(name: MemberName, work: (instance: BufferInstance) => T, route?: RouteImport): T | null;
