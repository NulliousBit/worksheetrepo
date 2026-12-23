import { type DnrAction, type DnrRequest } from './types.js';
/** MatchedRule */
export interface MatchedRule {
    ruleId: number;
    rulesetId: string;
}
/** MatchedRuleInfo, as getMatchedRules answers it */
export interface MatchedRuleInfo {
    rule: MatchedRule;
    timeStamp: number;
    tabId: number;
}
export interface RequestDetails {
    requestId: string;
    url: string;
    initiator?: string;
    method: string;
    frameId: number;
    documentId?: string;
    parentFrameId: number;
    tabId: number;
    type: string;
}
export interface MatchedRuleInfoDebug {
    rule: {
        ruleId: number;
        rulesetId: string;
    };
    request: RequestDetails;
}
export interface TrackerHooks {
    now?: () => number;
    /** whether the extension may read its matches (feedback, or activeTab for a tab) */
    canRecord: (extensionId: string, tabId: number) => boolean;
    /** onRuleMatchedDebug, for an extension listening */
    debug?: (extensionId: string, info: MatchedRuleInfoDebug) => void;
    /** IsValidTabId: a request of a tab that is gone counts as the unknown tab's */
    validTab?: (tabId: number) => boolean;
    /** the badge: setExtensionActionOptions({displayActionCountAsBadgeText}) */
    badge?: (extensionId: string, tabId: number, count: number) => void;
    useBadge?: (extensionId: string) => boolean;
}
export declare class ActionTracker {
    private hooks;
    private tracked;
    private pending;
    /** main frames' matches held for a tab not yet known, by extension and the navigation's key */
    private held;
    constructor(hooks: TrackerHooks);
    private now;
    /** ActionTracker::OnRuleMatched */
    onRuleMatched(action: DnrAction, request: DnrRequest): void;
    /**
     * ResetTrackedInfoForTab: a main frame commits in the tab. `from.held`:
     * the key its matches were held under (a navigation whose tab was told
     * only once it committed)
     */
    onMainFrameCommitted(tabId: number, extensionIds: Iterable<string>, from?: {
        held?: string;
    }): void;
    /** a main frame held for a tab that is never told */
    dropHeld(held: string): void;
    /** a navigation that never commits */
    clearPending(tabId: number): void;
    private transferToUnknown;
    /** ClearTabData: the tab closed */
    onTabRemoved(tabId: number): void;
    clearExtension(extensionId: string): void;
    /** TrimRulesFromNonActiveTabs */
    private trim;
    /** ActionTracker::GetMatchedRules */
    getMatchedRules(extensionId: string, tabId?: number, minTimeStamp?: number): MatchedRuleInfo[];
    actionCount(extensionId: string, tabId: number): number;
    /** IncrementActionCountForTab (setExtensionActionOptions' tabUpdate) */
    incrementActionCount(extensionId: string, tabId: number, increment: number): void;
}
