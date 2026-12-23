/**
 * Registers `fn` so `Function.prototype.toString` reports
 * `function <name>() { [native code] }`, and optionally updates its `name`
 * and `length` descriptors when configurable.
 */
export declare function markNative<T extends Function>(fn: T, name?: string, length?: number): T;
/**
 * Marks a constructor, its own static members, its `prototype` methods and
 * accessors, and its inherited virtual prototype methods as `[native code]`,
 * and sets `[Symbol.toStringTag]` on `ctor.prototype`.
 */
export declare function markNativePrototype(ctor: unknown, tagName: string): void;
/**
 * Sets `[Symbol.toStringTag]: tagName` (non-enumerable, configurable) on `obj`
 * and marks all own methods and accessors on `obj` as `[native code]`.
 */
export declare function markNativeObject(obj: unknown, tagName: string): void;
/**
 * Installs a hooked `Function.prototype.toString` onto `target`'s `Function`
 * prototype (and the host `Function.prototype` when bridged functions inherit
 * from it), delegating unregistered functions to the original `toString`.
 */
export declare function installNativeToString(target: Record<string, unknown>): void;
/**
 * Returns the spoofed `[native code]` string for `fn` if registered via
 * `markNative`, or `undefined` otherwise.
 */
export declare function nativeToStringFor(fn: unknown): string | undefined;
