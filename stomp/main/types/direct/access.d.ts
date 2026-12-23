export interface DirectLocation {
    href: string;
    origin: string;
    protocol: string;
    host: string;
    hostname: string;
    port: string;
    pathname: string;
    search: string;
    hash: string;
    assign(url: string): void;
    replace(url: string): void;
    reload(): void;
    toString(): string;
    valueOf(): DirectLocation;
}
export interface DirectAccessContext {
    win: Window & typeof globalThis;
    virtualUrl: URL;
    topWin: Window;
    /** Unbound `win.eval` so identity checks (`eval === rawEval`) match */
    rawEval: typeof eval;
    rewriteScript: (code: string, url: string, isModule?: boolean) => string;
    navigate: (url: string, replace?: boolean) => void;
    importDynamic: (base: string, specifier: string) => Promise<unknown>;
    apiName: string;
    /** Shared registry mapping every direct Window to its DirectLocation */
    windowLocations: WeakMap<Window, DirectLocation>;
    /** Shared registry mapping every direct Window to its wrapped eval */
    windowEvals: WeakMap<Window, (code: unknown) => unknown>;
    resolveFrameName?: (targetWin: Window, name: string) => Window | undefined;
    ensureChildWinShimmed?: (childWin: Window) => void;
}
export declare function createVirtualLocation(ctx: DirectAccessContext): DirectLocation;
export declare function createDirectAccess(ctx: DirectAccessContext, vLoc: DirectLocation): Record<string, unknown>;
