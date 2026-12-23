import { type DirectLocation } from './access.js';
import type { CachedResponse } from './cache.js';
export interface DirectFrameHandle {
    iframe: HTMLIFrameElement;
    readonly url: string;
    postMessage(data: unknown): void;
    destroy(): void;
}
export interface DirectFrameInitContext {
    url: string;
    isTop: boolean;
    frame: DirectFrameHandle;
}
export interface DirectErrorEvent {
    url: string;
    stage: 'fetch' | 'rewrite' | 'script' | 'mount';
    error: unknown;
}
export interface DirectHostBridge {
    apiName: string;
    obfuscateKey: string | null;
    frameBridge?: string;
    onFrameMessage?: (data: unknown, frame: DirectFrameHandle) => void;
    onOpen?: (url: string, target?: string, features?: string) => void;
    onNavigate?: (url: string, frame: DirectFrameHandle) => boolean | void;
    onFrameInit?: (win: Window, ctx: DirectFrameInitContext) => void;
    onError?: (err: DirectErrorEvent) => void;
    windowOrigins: WeakMap<Window, string>;
    windowLocations: WeakMap<Window, DirectLocation>;
    windowEvals: WeakMap<Window, (code: unknown) => unknown>;
    rawIframeNames: WeakMap<HTMLIFrameElement, string>;
    fetchRaw: (url: string, init?: {
        method?: string;
        headers?: Record<string, string>;
        body?: BodyInit | null;
        referrer?: string;
        origin?: string;
        signal?: AbortSignal;
    }) => Promise<CachedResponse>;
    fetchScript: (url: string, isModule?: boolean, signal?: AbortSignal) => Promise<string>;
    fetchScriptBlobUrl: (url: string, isModule?: boolean, signal?: AbortSignal) => Promise<string>;
    fetchStylesheet: (url: string, signal?: AbortSignal) => Promise<string>;
    fetchBlobUrl: (url: string, signal?: AbortSignal) => Promise<string>;
    rewriteScript: (code: string, url: string, isModule?: boolean) => string;
    rewriteCss: (css: string, baseUrl: string) => string;
    rewriteCssWithPending: (css: string, baseUrl: string) => {
        css: string;
        missing: string[];
    };
    rewriteInlineStyle: (val: string, baseUrl: string) => {
        value: string;
        missing: string[];
    };
    rewriteHtmlFragment: (html: string, baseUrl: string, deferTrailingInline?: boolean, deferAllInline?: boolean) => string;
    getCookie: (url: URL) => string;
    setCookie: (url: URL, value: string) => void;
    mountChild: (iframe: HTMLIFrameElement, url: string, topWin: Window, parentFrame: DirectFrameHandle, signal: AbortSignal) => Promise<void>;
    mountSrcdocChild: (iframe: HTMLIFrameElement, html: string, baseUrl: URL, topWin: Window, parentFrame: DirectFrameHandle, signal: AbortSignal) => Promise<void>;
    installBlankChild: (iframe: HTMLIFrameElement, parentUrl: URL, topWin: Window, parentFrame: DirectFrameHandle, signal: AbortSignal) => void;
}
export interface DirectShimControl {
    writeInitial(html: string): void;
    hydrateInitial(): void;
}
export declare function installDirectShim(win: Window & typeof globalThis & Record<string | symbol, unknown>, virtualUrl: URL, topWin: Window, host: DirectHostBridge, frame: DirectFrameHandle, signal: AbortSignal, referrer?: string): DirectShimControl;
