export interface RestrictedLocationProxy {
    href: string;
    replace(url: string): void;
}
export interface RestrictedWindowProxyOptions {
    getCallerOrigin: () => string;
    getTargetOrigin: () => string;
    isSameOrigin?: () => boolean;
    getSameOriginWindow?: () => Record<string, unknown> | null;
    sameOriginTarget?: Record<string, unknown>;
    getParent?: () => unknown;
    getTop?: () => unknown;
    getOpener?: () => unknown;
    getLength?: () => number;
    getNamedOrIndexedChild?: (prop: string) => unknown;
    isClosed?: () => boolean;
    navigateFn: (url: string) => void;
    closeFn?: () => void;
    focusFn?: () => void;
    blurFn?: () => void;
    postMessageFn?: (message: unknown, targetOriginOrOptions?: string | {
        targetOrigin?: string;
        transfer?: unknown[];
    }, transfer?: unknown[]) => void;
}
/**
 * Creates a WHATWG-compliant `SecurityError` DOMException (with `code === 18`).
 */
export declare function createSecurityError(callerOrigin: string, targetOrigin: string, prop?: string): Error;
/**
 * Creates a WHATWG cross-origin `Location` proxy that exposes only the `href`
 * setter, `replace(url)`, and `then: undefined`. All other reads, writes, and
 * introspection traps throw `SecurityError`.
 */
export declare function createRestrictedLocationProxy(getCallerOrigin: () => string, getTargetOrigin: () => string, navigateFn: (url: string) => void): RestrictedLocationProxy;
/**
 * Creates a dynamic `WindowProxy` that delegates to the live same-origin Window
 * when `isSameOrigin()` holds, and enforces WHATWG §7.2.3 cross-origin
 * restrictions (`SecurityError`) whenever cross-origin or sandboxed.
 */
export declare function createRestrictedWindowProxy(options: RestrictedWindowProxyOptions): Record<string, unknown>;
