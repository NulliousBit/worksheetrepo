import { type ActionState, type ClickResult, type CommandResult, type ExtensionAction, type ExtensionCommand, type ExtensionErrorEntry, type ExtensionInfo, type ExtensionMenuEntry, type ExtensionOptions, type ExtensionPrompt, type ExtensionsChange, type ExtensionShortcut, type ExtensionSource, type ExtensionView, type InstallOptions, type PackResult, type PopupHandle, type ThemeInfo } from '../extensions/types.js';
import { type TabLoad } from '../transport/messages.js';
/** a tab as the hub's host knows it */
export interface HubTab {
    id: number;
    url: string;
    title: string;
    active: boolean;
    /** a document is loading in it (the feed saw it commit, not load) */
    status?: 'loading';
    /** the tab whose page opened it (window.open, a link's target) */
    openerTabId?: number;
}
/** where a document is: its tab, its frame, and the frame's parent (-1 for a tab's top) */
export interface HubPlace {
    tabId: number;
    frameId: number;
    parentFrameId: number;
}
/** what the hub asks of its controller about tabs */
export interface HubTabs {
    list(): Promise<HubTab[]>;
    /** the tab (and frame: 0 for its top document, and its parent) a service worker client is in */
    ofClient(client: string): Promise<HubPlace | null>;
    /**
     * the frame id of a document that is no client of its own (an
     * about:blank frame its creator's runtime speaks for), by the key the
     * runtime keeps for its frame
     */
    localFrame(key: string): Promise<number>;
    create(url: string, active: boolean): Promise<number | null>;
    navigate(tabId: number, url: string): Promise<void>;
    reload(tabId: number): Promise<void>;
    back(tabId: number): Promise<void>;
    forward(tabId: number): Promise<void>;
    close(tabId: number): Promise<void>;
    activate(tabId: number): Promise<void>;
}
/** a controller's frame as a tab (Frame, RemoteFrame) */
export interface TabFrame {
    element: HTMLIFrameElement;
    url: string | null;
    title: string | null;
    go(url: string): unknown;
    reload(): unknown;
    back(): unknown;
    forward(): unknown;
}
/** what framesAsTabs needs of a controller */
export interface TabFrames<F extends TabFrame> {
    frames(): readonly F[];
    /** a frame was closed (`tabs.remove`): the controller forgets it */
    closed(frame: F): void;
    active(): F | null;
    activate(frame: F): void;
    tabIdOf(frame: F): number;
    /** the frame a service worker client's document is in */
    frameOf(client: string): F | null;
    /** whether the client is the frame's top document */
    isTop(frame: F, client: string): boolean;
    /** a nested document's frame id, as the worker keeps it (its requests' frame ids are the same) */
    frameIdOf?: (client: string) => Promise<unknown>;
    /** a frame's next document keeps the frame id of its last: the worker is told */
    sameFrame?: (next: string, previous: string) => void;
    /** the host's onOpen: a new tab opened from `opener` */
    open?: (url: string, opener: F) => void;
    /** a new tab with no tab to open it from: the host is told (a `tab` change) */
    request?: (url: string) => void;
    /** where the feed's events go (the hub, or the controller frame's over RPC); none: no feed */
    events?: (event: TabEvent) => void;
}
/**
 * What the host's frames did, for the hub's tabs and webNavigation events:
 * Chrome's tab strip and navigation stack, which only the host sees (the
 * tabs it opens, shows and closes, each top document's commit and load)
 */
export type TabEvent = {
    e: 'created';
    tabId: number;
    url: string;
    active: boolean;
    /** the tab whose page opened it */
    openerTabId?: number;
} | {
    e: 'activated';
    tabId: number;
} | {
    e: 'removed';
    tabId: number;
} | {
    e: 'commit';
    tabId: number;
    url: string;
    title: string;
    /** the page's icon as its report has it (told as Chrome tells it) */
    icon?: string | null;
    client: string;
    /** '' for a traversal: the entry's own (the hub keeps it) */
    transition: string;
    qualifiers?: string[];
    /** how the document was reached (TabLoad's `how`) */
    how?: string | null;
} | {
    e: 'history';
    tabId: number;
    url: string;
    fragment: boolean;
    how?: string | null;
} | {
    e: 'title';
    tabId: number;
    title: string;
} | {
    e: 'icon';
    tabId: number;
    icon: string;
}
/** the top document's DOMContentLoaded */
 | {
    e: 'dom';
    tabId: number;
}
/** its load event: the tab is complete */
 | {
    e: 'complete';
    tabId: number;
};
/** a top document's navigate report, as the feed reads it */
export interface TabReport {
    url: string;
    title: string;
    icon?: string | null;
    client?: string;
}
/** a controller's frames as the hub's tabs: the hub's calls, and the feed of what they did */
export interface FramesAsTabs<F extends TabFrame> extends HubTabs {
    /** the frames, or which one is shown, changed */
    changed(): void;
    /** a frame's top document reported (navigateReport), its load beside it */
    navigated(frame: F, report: TabReport, load?: TabLoad | null): void;
    /** a frame's top document's load moved on, and nothing else of it */
    loaded(frame: F, load: TabLoad): void;
    /** the host reloads the frame (its Frame.reload): the next document's transition */
    reloading(frame: F): void;
    /**
     * a nested document reported its client from `source`, its frame's
     * WindowProxy (the same object across the frame's documents): it keeps
     * the frame id of the last document reported from there
     */
    sameWindow(source: object, client: string): void;
    /** a frame's top document asked the host for a new tab (onOpen): the next tab is its */
    opening(frame: F, url: string): void;
}
/**
 * An array that calls `changed` (once a task) when it is written to: the
 * controllers' `frames`, which their hosts push to and splice
 */
export declare function watchedList<T>(list: T[], changed: () => void): T[];
/** a controller's frames as the hub's tabs, in both host modes */
export declare function framesAsTabs<F extends TabFrame>(host: TabFrames<F>): FramesAsTabs<F>;
/** what the hub needs of its controller */
export interface HubHost {
    /** the controller's address: the extensions' channels are named by it */
    channel(): string;
    /** the service worker's scope */
    scope(): string;
    /** the worker's extension backend (SWbound `extensions`) */
    command(command: ExtensionCommand, transfer?: Transferable[]): Promise<unknown>;
    route(url: string): Promise<string>;
    /** where the backgrounds' and offscreen documents' frames go */
    container(): HTMLElement;
    sandbox: string | null;
    tabs: HubTabs;
    /** tell the host's listeners */
    notify(change: ExtensionsChange): void;
}
/** an error the worker's RPC carried as text (`[ext:<code>] message`) */
/** an ExtensionError as a message that carries its code (extensionErrorOf reads it back) */
export declare function codedError(error: unknown): unknown;
export declare function extensionErrorOf(error: unknown): Error;
/** what `ExtensionsBackend.toolbar` carries */
export type ToolbarCall = 'pin' | 'setSiteAccess' | 'contextMenu' | 'runMenuCommand' | 'commands' | 'runCommand' | 'popupOpen' | 'views';
/** a host page's `contextMenu()` options */
export interface MenuOptions {
    /** the tab the menu is about (the active one) */
    tabId?: number | null;
    /** `toolbar`: the button's menu (with Pin / Unpin); `menu`: its row's in the extensions menu */
    source?: 'toolbar' | 'menu';
    /** developer mode is on: "Inspect popup" is in it */
    developerMode?: boolean;
    /** the browser in "Remove from Chrome" */
    browserName?: string;
}
/** what `controller.extensions` needs: the hub (local or over the frame's RPC) and routing */
export interface ExtensionsBackend {
    command<T>(command: ExtensionCommand, transfer?: Transferable[]): Promise<T>;
    actionState(id: string, tabId: number | null): Promise<ActionState>;
    actions(tabId: number | null): Promise<ExtensionAction[]>;
    click(id: string, tabId: number | null): Promise<ClickResult>;
    /** the toolbar's other calls (ExtensionHub.toolbarCall) */
    toolbar(call: ToolbarCall, args: unknown[]): Promise<unknown>;
    dispatch(id: string, name: string, args: unknown[]): Promise<void>;
    menus(id: string): Promise<Record<string, unknown>[]>;
    /** the popup of `url` the host mounts next is the extension's popup for the tab */
    expectPopup(id: string, tabId: number | null, url: string): Promise<void>;
    route(url: string): Promise<string>;
    /** the sandbox a popup's frame gets */
    sandbox: string | null;
    /** the tab the host shows now, when it says nothing else */
    activeTab(): number | null;
}
/** an install source as the worker's command */
export declare function installCommand(source: ExtensionSource, options?: InstallOptions): Promise<{
    command: ExtensionCommand;
    transfer: Transferable[];
}>;
/**
 * `controller.extensions`: install, list and manage Chrome extensions, and
 * show their toolbar buttons and popups. Every call is promise-based and
 * rejects with an ExtensionError whose `code` says what went wrong.
 */
export declare class Extensions {
    #private;
    /**
     * The theme shown now, or null for the default: a Chrome theme the
     * Chrome Web Store's page installed ("Add to Chrome" on a theme's
     * listing) or `install()` did. Its `theme` is manifest.theme's colors,
     * tints, properties and images under Chrome's own key names, each image
     * a blob: URL of this page (valid while the theme is installed).
     */
    theme(): Promise<ThemeInfo | null>;
    /** every installed theme, the one shown first (a theme a new one replaced stays, off, for a while, as in Chrome) */
    themes(): Promise<ThemeInfo[]>;
    /** Chrome's Reset to default: uninstall every theme (the store's pages hear management.onUninstalled) */
    resetTheme(): Promise<void>;
    /**
     * Hear the theme shown change: an install from the store's page or
     * `install()`, a theme turned on, its removal, resetTheme(). The
     * listener is called once soon with the theme shown now (after a
     * reload, the installed one), then with each change; null is the
     * default theme. Returns the unsubscribe.
     */
    onTheme(listener: (theme: ThemeInfo | null) => void): () => void;
    /**
     * Install an extension, or update it in place when one with its id is
     * installed: a .crx (2 or 3) or .zip as bytes, a Blob or a File; a
     * Chrome Web Store id or detail page URL (downloaded through the
     * transport); or an unpacked extension's files (a path map, or the
     * FileList of `<input webkitdirectory>`).
     */
    install(source: ExtensionSource, options?: InstallOptions): Promise<ExtensionInfo>;
    /** every installed extension, oldest first */
    list(): Promise<ExtensionInfo[]>;
    /** one installed extension, or null */
    get(id: string): Promise<ExtensionInfo | null>;
    enable(id: string): Promise<ExtensionInfo>;
    disable(id: string): Promise<ExtensionInfo>;
    /** uninstall: its files, its storage and its state go */
    remove(id: string): Promise<void>;
    /** download it again from the Chrome Web Store (one installed from there) */
    update(id: string): Promise<ExtensionInfo>;
    /**
     * Show Chrome's dialog when the Chrome Web Store's page asks to install
     * an extension ("Add to Chrome") or to remove one ("Remove from
     * Chrome"): the handler draws it and answers true for its accept
     * button (Add extension, Remove). The page asked on a click of its own
     * button, and the worker made the request (the name, the icon, Chrome's
     * permission warnings) and checked the page is the store's. Without a
     * handler the store's install and removal end as cancelled. Returns the
     * unsubscribe.
     */
    onPrompt(handler: (prompt: ExtensionPrompt) => boolean | Promise<boolean>): () => void;
    /** hear installs, updates, removals, action and menu changes, notifications; returns the unsubscribe */
    onChange(listener: (change: ExtensionsChange) => void): () => void;
    /** the toolbar button of one extension, for a tab (its defaults without one) */
    action(id: string, tabId?: number | null): Promise<ActionState>;
    /** every enabled extension's toolbar button, for a tab */
    actions(tabId?: number | null): Promise<ExtensionAction[]>;
    /**
     * What Chrome does on a click of the button: `popup` when the extension
     * has one (show it with `openPopup` or `mountPopup`), `clicked` once
     * action.onClicked went to its background, `disabled` when it is off
     */
    clickAction(id: string, tabId?: number | null): Promise<ClickResult>;
    /**
     * Reload it, as the extensions page's reload does: its background starts
     * again and hears runtime.onInstalled with reason `update`, its content
     * scripts already in pages lose their extension; its errors stay
     */
    reload(id: string): Promise<ExtensionInfo>;
    /** Chrome's developer mode: errors are collected only while it is on, and all go as it goes off. The host sets it at boot and on each toggle. */
    setDeveloperMode(on: boolean): Promise<void>;
    /** its errors as the extensions page's Errors view lists them, oldest first */
    errors(id: string): Promise<ExtensionErrorEntry[]>;
    /** clear its errors, or those of the ids given */
    clearErrors(id: string, ids?: number[]): Promise<void>;
    /** Collect errors on or off (off for a packed extension, on for an unpacked one until set) */
    setCollectErrors(id: string, on: boolean): Promise<ExtensionInfo>;
    /**
     * Site access on exactly these sites, as the extensions page's list of
     * sites sets it: each a match pattern (`https://example.com/*`,
     * `*://*.example.com/*`; anything else is refused, "Invalid host.", as
     * Chrome refuses it); none is "On click". `setSiteAccess(id, 'all')`
     * gives it every site it asks for again.
     */
    setSiteHosts(id: string, hosts: string[]): Promise<ExtensionInfo>;
    /**
     * Set a command's shortcut (`Ctrl+Shift+Y`; '' clears it). A shortcut
     * Chrome would refuse clears the command's, as the extensions API does;
     * another command that held it loses it. Answers the commands as they
     * are now.
     */
    setShortcut(id: string, name: string, shortcut: string): Promise<ExtensionShortcut[]>;
    /** In Chrome or Global: Chrome keeps it, and a key reaches STomp only from its own pages either way */
    setCommandScope(id: string, name: string, scope: 'chrome' | 'global'): Promise<ExtensionShortcut[]>;
    /** its pages to inspect: its background or service worker, its offscreen document, its pages open in tabs */
    views(id: string): Promise<ExtensionView[]>;
    /**
     * Chrome's Pack extension: an unpacked extension (its files, as
     * install() takes them, or an installed extension's id) as a CRX3
     * signed with the PKCS#8 PEM key given, or a new RSA-2048 key, which
     * comes back to keep (the id stays with it)
     */
    pack(source: ExtensionSource, options?: {
        key?: string;
    }): Promise<PackResult>;
    /**
     * Pin the extension's button to the toolbar, or unpin it (Chrome keeps
     * the order: a pinned one goes after the others). Chrome 157 pins an
     * extension with a button when it is installed. The extension hears
     * action.onUserSettingsChanged
     */
    pin(id: string, pinned?: boolean): Promise<ExtensionInfo>;
    /**
     * The extension's site access, as its menu's "This can read and change
     * site data" sets it for the tab's site: `click` (When you click the
     * extension), `site` (On <site>), `all` (On all sites). A withheld site
     * holds its content scripts and requests until a click on its button
     */
    setSiteAccess(id: string, access: 'click' | 'site' | 'all', tabId?: number | null): Promise<ExtensionInfo>;
    /**
     * The menu of the extension's button (right click, or its row's More
     * button in the extensions menu with `source: 'menu'`), entry by entry
     * as Chrome 157 makes it. Draw it, and on a choice do `home`,
     * `options`, `uninstall`, `manage`, `permissions`, `learnMore` and
     * `inspect` yourself; pass the rest to `runMenuCommand`
     */
    contextMenu(id: string, options?: MenuOptions): Promise<ExtensionMenuEntry[]>;
    /** carry out an entry of `contextMenu()`: pin, unpin, site:click, site:site, site:all, item */
    runMenuCommand(id: string, entry: ExtensionMenuEntry | string, tabId?: number | null): Promise<void>;
    /** every enabled extension's keyboard shortcuts (manifest `commands`) */
    commands(): Promise<ExtensionShortcut[]>;
    /**
     * Run a command, as its shortcut does: `_execute_action` acts as a click
     * of the button (`popup`: show it with `mountPopup`; a host closes an
     * open popup of the extension's instead, as Chrome does), any other
     * tells commands.onCommand (`command`)
     */
    runCommand(id: string, name: string, tabId?: number | null): Promise<CommandResult>;
    /**
     * Show the extension's popup in an element of the host's (an iframe it
     * placed): sized as the popup's document asks, clamped as Chrome clamps
     * it, closed when the popup calls window.close()
     */
    mountPopup(id: string, element: HTMLIFrameElement, tabId?: number | null): Promise<PopupHandle>;
    /**
     * Click the button and show what it opens: a popup in a new iframe the
     * runtime places at `at` (an element to anchor under, or a point),
     * appended to `parent` (default: the document's body). Null when the
     * click went to the background instead.
     */
    openPopup(id: string, options?: {
        tabId?: number | null;
        parent?: HTMLElement;
        at?: HTMLElement | {
            x: number;
            y: number;
        };
    }): Promise<PopupHandle | null>;
    /** the extension's options page: navigate a frame to `url` */
    options(id: string): Promise<ExtensionOptions>;
    /** an extension URL as an address bar shows it: `chrome-extension://<id>/...` */
    displayUrl(url: string): string;
    /** `chrome-extension://<id>/...` as the URL a frame navigates to (`frame.go`); any other URL as it is */
    resolveUrl(url: string): string;
    /** the extension a URL belongs to, or null */
    extensionOf(url: string): string | null;
    /** an extension's context menu items, as it created them */
    menus(id: string): Promise<Record<string, unknown>[]>;
    /** tell the extension its menu item was clicked (contextMenus.onClicked) */
    clickMenu(id: string, info: Record<string, unknown>, tabId?: number | null): Promise<void>;
    /** tell the extension the user clicked (or closed) one of its notifications */
    notificationEvent(id: string, notificationId: string, event: 'clicked' | 'closed' | 'buttonClicked', buttonIndex?: number): Promise<void>;
}
