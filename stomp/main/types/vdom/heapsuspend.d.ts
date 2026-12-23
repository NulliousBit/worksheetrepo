/**
 * AST Scope-Lifting, 2-Pass Cyclic Heap Graph Suspension, and Client Heap
 * Resurrection (`src/vdom/HeapSuspend.ts`).
 *
 * Enables real Edge SSR + Resumable Hydration:
 * 1. `liftScopesForSuspend(source, scriptId)` rewrites guest scripts using the
 *    Rust/OXC `js2wasm.wasm` AST pass so lexical variables live in explicit
 *    heap `ScopeFrame` objects (`{ __vdom_scope__: 1, $parent: parentScope, ...vars }`)
 *    and closures register into a deterministic function table
 *    (`__vdom_fn_table__`) tagged with `[SYM_CLOSURE] = { fnId, scope, boundThis }`.
 * 2. `suspendHeap(options)` performs a 2-pass object-ID graph walk over user
 *    globals, ScopeFrames, closures (including `BytecodeEngine` upvalue
 *    closures), DOM node references (`{ $tag: 'dom', id }`), DOM event listener
 *    tables, pending timers, cyclic Objects/Arrays, Map, Set, Date, RegExp,
 *    URL, TypedArray/ArrayBuffer, and Error.
 * 3. `resumeHeap(options)` performs a 2-pass resurrection into a fresh client
 *    realm without re-running boot scripts, restoring exact closure state,
 *    DOM node references, event listeners, and pending timers.
 */
import { VirtualDocument, VirtualElement } from './VirtualDOM.js';
export declare const SYM_CLOSURE: unique symbol;
export declare const STOMP_FN_TABLE_KEY = "__vdom_fn_table__";
export declare const STOMP_FN_SOURCES_KEY = "__stomp_fn_sources__";
export declare const STOMP_MAKE_CLOSURE_KEY = "__vdom_make_closure__";
export declare const STOMP_REGISTER_FN_KEY = "__vdom_register_fn__";
export declare const STOMP_CLOSURE_META_KEY = "__stomp_closure__";
export declare const STOMP_SCOPE_TAG_KEY = "__vdom_scope__";
export declare const SSR_NODE_ID_ATTR = "data-stomp-ssr-node";
export interface ClosureMeta {
    fnId: string;
    scope: Record<string, unknown> | null;
    boundThis?: unknown;
    name?: string;
}
export interface LiftScopesResult {
    code: string;
    lifted: boolean;
    fnIds: string[];
    reason?: string;
}
export type HeapValue = null | boolean | number | string | {
    $tag: 'undef';
} | {
    $tag: 'num';
    v: 'NaN' | 'Infinity' | '-Infinity' | '-0';
} | {
    $tag: 'bigint';
    v: string;
} | {
    $tag: 'sym';
    key?: string;
} | {
    $tag: 'dom';
    id: number;
} | {
    $tag: 'doc';
} | {
    $tag: 'win';
} | {
    $tag: 'ref';
    id: number;
};
export type HeapObjectRecord = {
    k: 'obj';
    props: Array<[string, HeapValue]>;
    isScope?: boolean;
    nullProto?: boolean;
    protoName?: string;
    protoRef?: HeapValue;
} | {
    k: 'arr';
    items: HeapValue[];
} | {
    k: 'map';
    entries: Array<[HeapValue, HeapValue]>;
} | {
    k: 'set';
    values: HeapValue[];
} | {
    k: 'date';
    ms: number;
} | {
    k: 'regexp';
    source: string;
    flags: string;
} | {
    k: 'url';
    href: string;
} | {
    k: 'err';
    name: string;
    message: string;
    stack?: string;
} | {
    k: 'buf';
    b64: string;
} | {
    k: 'ta';
    ctor: string;
    b64: string;
} | {
    k: 'closure';
    fnId: string;
    scope: HeapValue;
    boundThis?: HeapValue;
    name?: string;
    fnProto?: HeapValue;
} | {
    k: 'bc_closure';
    protoId: string;
    upvalues: HeapValue[];
};
export interface SerializedDomListener {
    /** Positive VirtualNode.nodeId, `0` for `document`, `-1` for `window`. */
    nodeId: number;
    type: string;
    listener: HeapValue;
    capture: boolean;
    once: boolean;
    passive: boolean;
    /** True when captured from an IDL `on*` `_eventHandlers` slot rather than `addEventListener`. */
    isHandler?: boolean;
}
export interface SerializedHeapTimer {
    kind: 'timeout' | 'interval';
    delayMs: number;
    remainingMs: number;
    callback: HeapValue;
    args: HeapValue[];
}
export interface SerializedHeapSnapshot {
    version: 1;
    objects: HeapObjectRecord[];
    globals: Record<string, HeapValue>;
    fnSources: Record<string, string>;
    domListeners: SerializedDomListener[];
    timers: SerializedHeapTimer[];
    truncated?: boolean;
    readyEventsFired?: {
        domContentLoaded: boolean;
        load: boolean;
    };
}
export interface TrackedTimerRecord {
    id: unknown;
    kind: 'timeout' | 'interval';
    delayMs: number;
    scheduledAt: number;
    callback: unknown;
    args: unknown[];
}
export interface SuspendHeapOptions {
    globalObject: Record<string, unknown>;
    document: VirtualDocument;
    baselineGlobalKeys: ReadonlySet<string>;
    pendingTimers?: readonly TrackedTimerRecord[];
    now?: number;
    maxObjects?: number;
}
export interface ResumeHeapOptions {
    globalObject: Record<string, unknown>;
    document: VirtualDocument;
    evalInRealm: (code: string, filename?: string) => unknown;
    heap: SerializedHeapSnapshot;
    scheduleTimer?: (kind: 'timeout' | 'interval', delayMs: number, callback: (...args: unknown[]) => void, args: unknown[]) => void;
}
export interface ResumeHeapResult {
    resurrectedObjects: number;
    resurrectedGlobals: number;
    resurrectedListeners: number;
    resurrectedTimers: number;
    registeredFunctions: number;
    truncated?: boolean;
}
/**
 * Install the deterministic function table and closure factory helpers into a
 * guest realm's `globalThis`. Safe to call multiple times (idempotent).
 */
export declare function installHeapSuspendRuntime(globalObj: Record<string, unknown>, evalInRealm?: (code: string, filename?: string) => unknown): void;
/**
 * Rust/OXC AST-driven scope-lifting transform for guest scripts.
 *
 * Lifts lexical variables in scopes that contain nested functions into explicit
 * heap ScopeFrame objects (`{ __vdom_scope__: 1, $parent: parentScope, ... }`) and
 * lowers every function/arrow expression into a deterministic registered
 * factory (`__vdom_register_fn__`) + closure wrapper (`__vdom_make_closure__`).
 */
export declare function liftScopesForSuspend(source: string, scriptId: string): LiftScopesResult;
/**
 * Perform a 2-pass cyclic heap graph walk and serialize user globals,
 * ScopeFrames, closures, DOM node refs, DOM event listeners, and pending timers.
 */
export declare function suspendHeap(options: SuspendHeapOptions): SerializedHeapSnapshot;
/**
 * Stamp `data-stomp-ssr-node="<nodeId>"` onto every element in `doc` (including
 * elements inside open/closed ShadowRoots) so client resurrection can map
 * serialized `{ $tag: 'dom', id }` references back to exact live `VirtualElement`
 * instances after parsing the SSR HTML snapshot.
 */
export declare function stampSsrNodeIds(doc: VirtualDocument): number;
/**
 * Build a map from server `ssrNodeId` -> live client `VirtualElement` by
 * scanning `data-stomp-ssr-node` attributes in the parsed client document
 * (including open/closed ShadowRoots) and stripping the internal attribute
 * from every element once mapped.
 */
export declare function buildSsrNodeMap(doc: VirtualDocument): Map<number, VirtualElement>;
/**
 * 2-pass client heap resurrection:
 * - Registers serialized `fnSources` into `__vdom_fn_table__` in the client realm.
 * - Pass 1: allocates all object/array/Map/Set/ScopeFrame/TypedArray/Date/RegExp
 *   shells using the guest realm's intrinsics and resolves `{ $tag: 'dom', id }`
 *   to live `VirtualElement`s.
 * - Pass 2: wires cyclic references, prototypes, instantiates closures bound to
 *   their resurrected `ScopeFrame`, populates user globals, re-attaches all DOM
 *   event listeners / `on*` handlers, and re-arms pending timers with remaining ms.
 */
export declare function resumeHeap(options: ResumeHeapOptions): ResumeHeapResult;
