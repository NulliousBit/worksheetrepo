import { type GroupKey, type PickParts, type Suggestion } from './rank.js';
/** the headers of the groups the default renderer draws; a group without one has none */
export declare const HEADERS: Partial<Record<GroupKey, string>>;
/** what picking a row does, at its right end */
export declare const HINTS: Partial<Record<string, string>>;
export interface OmniboxOptions {
    input: HTMLInputElement;
    /** emptied and refilled with the headers and rows; empty while closed */
    list: HTMLElement;
    /** the results page, `%s` the query (SearchBuilder's template) */
    search: string;
    /** what the default row opens for the text; SearchBuilder's query of `search` by default */
    toUrl?(text: string): string;
    /** the engine's name in the default row ("Search Brave for ..."); `search`'s engine's by default */
    engineName?: string;
    /** the rows of what the host knows (tabs, history, bookmarks), scored for the text */
    local(text: string): Suggestion[];
    /** the engine's completions (`controller.suggest(text, { engine, signal })`) */
    complete?(text: string, signal: AbortSignal): Promise<string[]>;
    /** rows of the host's from elsewhere, asked like the completions */
    remote?(text: string, signal: AbortSignal): Promise<Suggestion[]>;
    /** the empty box's rows */
    picks?(): PickParts;
    /**
     * Suggest for what was typed since the focus, not for the text the box
     * already shows (an address bar showing its page's address)
     */
    typedOnly?: boolean;
    /** open a row that has a URL and no action of its own */
    navigate(row: Suggestion): void;
    /** draw a row; the default draws an icon, the title, the subtitle and the hint */
    row?(row: Suggestion, text: string): HTMLElement;
    /** draw a group's header; the default draws HEADERS' */
    header?(key: GroupKey): HTMLElement | null;
    /** the class of the default renderer's rows (`omnibox-row`) */
    rowClass?: string;
    /** the list opened or closed */
    toggled?(open: boolean): void;
}
export interface Omnibox {
    /** rank again, after something a source reads has changed */
    refresh(): void;
    /** close the list until the text changes or the input is focused again (the form was submitted) */
    close(): void;
    /** whether the list is open */
    readonly open: boolean;
    destroy(): void;
}
/** the completions as rows of the engine's results */
export declare function completionRows(texts: string[], toUrl: (text: string) => string): Suggestion[];
export declare function attachOmnibox(o: OmniboxOptions): Omnibox;
