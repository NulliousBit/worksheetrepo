import { type VirtualFetchTransport, type VirtualPage } from '../vdom/OfflineBrowser.js';
import type { KernelMode, KernelSubsystem, SubsystemContext } from './Kernel.js';
export declare const STOMP_HOMEPAGE_URL = "stomp://home";
export type TabState = 'active' | 'background' | 'frozen' | 'closed';
export interface StompHomepageOptions {
    title?: string;
    version?: string;
    mode?: KernelMode;
    aotEnabled?: boolean;
    jitEnabled?: boolean;
    bookmarks?: ReadonlyArray<{
        label: string;
        url: string;
    }>;
}
export interface TabRecord {
    readonly id: string;
    title: string;
    url: string;
    history: string[];
    historyIndex: number;
    state: TabState;
    frozen: boolean;
    frozenAt: number | null;
    readonly createdAt: number;
    lastActiveAt: number;
    page: VirtualPage | null;
    readonly canGoBack: boolean;
    readonly canGoForward: boolean;
}
export interface CreateTabOptions {
    url?: string;
    html?: string;
    title?: string;
    active?: boolean;
    loadPage?: boolean;
}
export interface NavigateOptions {
    html?: string;
    title?: string;
    loadPage?: boolean;
}
export interface FreezeBackgroundOptions {
    minIdleMs?: number;
    now?: number;
}
export interface TabManagerOptions {
    fetch?: VirtualFetchTransport;
    homepageOptions?: StompHomepageOptions;
    onChange?: (event: TabChangeEvent) => void;
}
export interface TabChangeEvent {
    type: 'create' | 'switch' | 'close' | 'navigate' | 'reload' | 'freeze' | 'unfreeze';
    tabId: string;
    url?: string;
}
/** Generates the built-in HTML document for stomp://home. */
export declare function generateStompHomepageHtml(options?: StompHomepageOptions): string;
export declare class TabManager implements KernelSubsystem {
    #private;
    readonly name = "tabs";
    readonly version = "1.0.0";
    constructor(options?: TabManagerOptions);
    get isDisposed(): boolean;
    get count(): number;
    init(ctx: SubsystemContext): void;
    /** Creates a new tab, defaulting to stomp://home with generated HTML. */
    createTab(options?: CreateTabOptions): Promise<TabRecord>;
    /** Switches focus to an existing tab, unfreezing it if previously frozen. */
    switchTab(tabId: string): TabRecord;
    /** Closes a tab, deterministically disposing its VirtualPage. */
    closeTab(tabId: string): boolean;
    /** Navigates a tab to a new URL, pushing a history entry and replacing its VirtualPage. */
    navigate(tabId: string, url: string, options?: NavigateOptions): Promise<TabRecord>;
    /** Reloads the current URL of a tab. */
    reload(tabId: string): Promise<TabRecord>;
    /** Navigates one step back in the tab's session history. */
    back(tabId: string): Promise<boolean>;
    /** Navigates one step forward in the tab's session history. */
    forward(tabId: string): Promise<boolean>;
    /**
     * Freezes eligible background tabs to reduce idle memory and CPU usage.
     * Returns the IDs of tabs frozen by this call.
     */
    freezeBackgroundTabs(options?: FreezeBackgroundOptions): string[];
    /** Returns the currently active tab, or null if no tabs exist. */
    getActiveTab(): TabRecord | null;
    /** Returns a tab snapshot by ID, or undefined if not found. */
    getTab(tabId: string): TabRecord | undefined;
    /** Lists all open tabs in creation order. */
    listTabs(): TabRecord[];
    /** Deterministically disposes every tab and its VirtualPage. */
    dispose(): void;
}
