export type BoundaryPrimitive = string | number | boolean | undefined | null | bigint | symbol;
export type WrappedFunction = (...args: BoundaryValue[]) => BoundaryValue;
export type BoundaryValue = BoundaryPrimitive | WrappedFunction;
export interface MembraneDebugEvent {
    readonly realmId: string;
    readonly direction: 'realm-to-host' | 'host-to-realm';
    readonly message: string;
    readonly stack?: string;
}
export type MembraneDebugHook = (event: MembraneDebugEvent) => void;
export interface MembraneRealmAdapter {
    readonly id: string;
    readonly TypeErrorCtor: ErrorConstructor;
    /**
     * Creates a non-constructible function inside this realm whose prototype
     * is this realm's own Function.prototype, preventing host/realm prototype
     * leakage across the callable boundary.
     */
    createWrappedFunction(invoke: (args: unknown[]) => unknown, name: string, length: number): WrappedFunction;
}
/** True if `value` is a JS primitive allowed to cross a ShadowRealm boundary directly. */
export declare function isBoundaryPrimitive(value: unknown): value is BoundaryPrimitive;
/** Extracts a safe primitive string message from an arbitrary thrown value without leaking the object. */
export declare function extractSafeErrorMessage(error: unknown): string;
/**
 * Default host realm adapter. Uses an arrow function so wrapped functions on
 * the host side are non-constructible and inherit the host Function.prototype.
 */
export declare function createHostMembraneAdapter(id?: string): MembraneRealmAdapter;
/**
 * Bidirectional callable boundary membrane between a host realm and a target
 * StompRealm.
 */
export declare class CallableMembrane {
    #private;
    constructor(host: MembraneRealmAdapter, realm: MembraneRealmAdapter, debugHook?: MembraneDebugHook);
    /** Marks the membrane disposed so all previously wrapped functions reject calls. */
    dispose(): void;
    /** Wraps a value leaving the realm for consumption by the host. */
    wrapForHost(value: unknown): BoundaryValue;
    /** Wraps a value leaving the host for consumption inside the realm. */
    wrapForRealm(value: unknown): BoundaryValue;
    /**
     * Converts an arbitrary error thrown in the realm into a host TypeError,
     * invoking the optional debug hook first so CDP can inspect the stack.
     */
    toHostError(error: unknown): TypeError;
    /** Converts an arbitrary error thrown in the host into a realm TypeError. */
    toRealmError(error: unknown): TypeError;
}
