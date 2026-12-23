import { type VaultCipher } from './types.js';
/**
 * Compute the registrable domain (eTLD+1) of a hostname.
 * Returns the full hostname for IP addresses and single-label hosts (e.g., localhost).
 */
export declare function getRegistrableDomain(hostname: string): string;
/**
 * Match saved login ciphers against a target URL using strict origin / eTLD+1
 * matching. Never leaks credentials across different registrable domains,
 * never matches HTTPS credentials onto insecure HTTP pages, and respects
 * `neverSaveHosts` and `UriMatchType`.
 */
export declare function matchCredentialsForUrl(targetUrl: string, ciphers: VaultCipher[], neverSaveHosts?: string[]): VaultCipher[];
export interface DetectedForm {
    form: HTMLFormElement | null;
    usernameInput: HTMLInputElement | null;
    passwordInput: HTMLInputElement | null;
    confirmPasswordInput: HTMLInputElement | null;
    isSignup: boolean;
}
/**
 * Detect login / signup forms inside a Document, ShadowRoot, or Element
 * (works for both Worker mode ShadowFrame/ViewportHost and SW/desktop frames).
 */
export declare function detectLoginForms(root: Document | ShadowRoot | Element): DetectedForm[];
/**
 * Fill username and/or password inputs cleanly, triggering React/Vue/native
 * `input` and `change` events.
 */
export declare function fillCredentials(target: {
    usernameInput?: HTMLInputElement | null;
    passwordInput?: HTMLInputElement | null;
}, credentials: {
    username?: string | null;
    password?: string | null;
}): boolean;
export interface FormWatcherCallbacks {
    getUrl: () => string;
    onFocusField?: (info: {
        input: HTMLInputElement;
        kind: 'username' | 'password';
        form: DetectedForm;
        rect: DOMRect;
    }) => void;
    onSubmitCredentials?: (creds: {
        url: string;
        username: string;
        password: string;
        isSignup: boolean;
    }) => void;
}
/**
 * Attach focus and credential-submission listeners to a Document, ShadowRoot,
 * or Element. Returns a cleanup function that removes all listeners.
 */
export declare function attachFormWatcher(root: Document | ShadowRoot | Element, callbacks: FormWatcherCallbacks): () => void;
export declare const AutofillEngine: {
    getRegistrableDomain: typeof getRegistrableDomain;
    matchCredentialsForUrl: typeof matchCredentialsForUrl;
    detectLoginForms: typeof detectLoginForms;
    fillCredentials: typeof fillCredentials;
    attachFormWatcher: typeof attachFormWatcher;
};
