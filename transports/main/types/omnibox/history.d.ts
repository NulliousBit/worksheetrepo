/**
 * A history of the pages a host's tabs reached (after SystemYA
 * src/systemya/omni/history.ts and Fracital's src/libs/browsingHistory.ts),
 * kept only in the browser's localStorage under `key` and never sent
 * anywhere. The newest `cap` visits are kept, newest first.
 *
 * A tab reports where it is again and again (on load, while its page is on
 * show), and its title comes after its address, so a report of the address
 * the tab's last visit already has updates that visit instead of adding one.
 */
import { type HistoryEntry } from './rank.js';
export interface Visit extends HistoryEntry {
    id: string;
}
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export interface HistoryOptions {
    /** the storage key; `omnibox:visits` by default */
    key?: string;
    /** the most visits kept (5000, Fracital's cap for a history kept only in the browser) */
    cap?: number;
    /** approximate max serialized character budget in storage (512 KiB by default) */
    maxBytes?: number;
    /** max length of a persisted data: icon URL (16 KiB by default) */
    maxIconLength?: number;
    /** where it is kept; the page's localStorage by default */
    store?: Store | null;
}
export interface VisitHistory {
    /** the visits, newest first; parsed again only when the stored copy changed */
    visits(): Visit[];
    /** `tab` (any key) is on `entry.url`; only web pages count */
    record(tab: unknown, entry: {
        url: string;
        title?: string;
        icon?: unknown;
    }, now?: number): void;
    /** forget every visit of the page `url` is */
    forget(url: string): void;
    /** forget every visit */
    clear(): void;
}
export declare function visitHistory(options?: HistoryOptions): VisitHistory;
export {};
