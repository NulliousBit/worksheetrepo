import { type HeaderLines } from './actions.js';
import type { IndexedRule } from './indexRule.js';
import type { DnrAction, DnrRequest, ResourceType } from './types.js';
import { type UrlInfo } from './urlFilter.js';
export declare const STAGE_BEFORE_REQUEST = 0;
export declare const STAGE_HEADERS_RECEIVED = 1;
export type Stage = 0 | 1;
/** PermissionsData::PageAccess */
export type PageAccess = 'allowed' | 'withheld' | 'denied';
export declare const actionGreater: (a: DnrAction, b: DnrAction) => boolean;
/** GetMaxPriorityAction: ties go to the second */
export declare function maxAction(a: DnrAction | null, b: DnrAction | null): DnrAction | null;
export declare const isAllow: (action: DnrAction) => boolean;
/** a ruleset as an extension's matcher holds it */
export interface LoadedRuleset {
    /** the public id: the manifest's, '_dynamic' or '_session' */
    id: string;
    /** Chrome's numeric ruleset id: the manifest ordinal from 1, 0 dynamic, -1 session */
    rank: number;
    rules: IndexedRule[];
    /** updateStaticRules' disabled rule ids (Chrome applies them to url rules only) */
    disabled?: Set<number>;
}
/** a request as the matcher reads it, computed once (RequestParams) */
export declare class Params {
    readonly url: URL;
    readonly info: UrlInfo;
    readonly host: string;
    readonly element: number;
    readonly method: number;
    readonly thirdParty: boolean;
    /** null for an opaque or absent initiator */
    readonly initiatorHost: string | null;
    readonly tabId: number;
    readonly topHost: string;
    readonly frame: string | null;
    readonly type: ResourceType;
    responseHeaders: HeaderLines | null;
    /** per extension: the highest priority allow action matched so far, across stages */
    readonly maxAllow: Map<string, DnrAction | null>;
    /** per extension: whether it may see the request's header values */
    readonly hostAccess: Map<string, boolean>;
    private grams;
    private gramCount;
    private suffixes;
    private suffixCount;
    private initiatorSuffixes;
    private initiatorSuffixCount;
    /** a visit mark no entry holds yet */
    epoch: number;
    constructor(request: Pick<DnrRequest, 'url' | 'initiator' | 'type' | 'method' | 'tabId' | 'frame'> & {
        /** the top-level frame or initiator host, as RequestParams works it out */
        topHost: string;
        /** a navigation's frame evaluated at commit: third party by origin */
        thirdParty?: boolean;
    });
    /** the URL's n-gram hashes; ngramCount of them */
    get ngrams(): Int32Array;
    get ngramCount(): number;
    /** domainHash of the host and its parent domains; hostSuffixCount of them */
    get hostSuffixes(): Int32Array;
    get hostSuffixCount(): number;
    get initiatorHostSuffixes(): Int32Array;
    get initiatorHostSuffixCount(): number;
}
/** an origin's host, or null for an opaque or absent one */
export declare function parseOrigin(origin: string | null | undefined): string | null;
/**
 * IsThirdPartyRequest: !SameDomainOrHost(url, initiator) with private
 * registries counted; an opaque or absent initiator is third party
 */
export declare function isThirdParty(host: string, initiatorHost: string | null): boolean;
export interface MatcherOptions {
    /** declarativeNetRequestWithHostAccess without declarativeNetRequest: every action needs host access */
    hostAccessAlwaysRequired?: boolean;
    /** Chromium main's kDeclarativeNetRequestRestrictResponseHeaderValueMatching (not in effect in Chrome 157) */
    restrictHeaderValueMatching?: boolean;
}
/** one extension's rulesets (CompositeMatcher) */
export declare class ExtensionMatcher {
    readonly id: string;
    readonly installTime: number;
    readonly options: MatcherOptions;
    private rulesets;
    private groups;
    /** added, not indexed yet: the next request indexes them, as a group */
    private pending;
    private epoch;
    constructor(id: string, installTime: number, options?: MatcherOptions);
    /** the rulesets, in the order Chrome's matcher holds them (session, static, dynamic) */
    list(): readonly LoadedRuleset[];
    /** AddOrUpdateRulesets: a ruleset of the same id is replaced (its frame state lost) and goes last */
    addOrUpdate(rulesets: LoadedRuleset[]): void;
    remove(ids: Iterable<string>): void;
    private drop;
    private reslot;
    setDisabled(rulesetId: string, disabled: Set<number>): void;
    hasRules(stage: Stage): boolean;
    /** index what changed now rather than on the next request */
    prepare(): void;
    /**
     * Indexes what was added since the last request, as one group; a group
     * most of whose rules are gone is rebuilt from the rest, and too many
     * groups (each costs a request its probes) are merged
     */
    private build;
    private embedderMatches;
    /** FindMatchAmongCandidates and DoesRuleMetadataMatchRequest, for one rule */
    private matches;
    private visit;
    private scan;
    private scanIndex;
    private actionFor;
    private modifyAction;
    /** the found modifyHeaders entries, kept for getModifyHeaders after getAction */
    private lastFound;
    private foundFor;
    /** CompositeMatcher::GetAction */
    getAction(p: Params, stage: Stage, access: PageAccess): {
        action: DnrAction | null;
        withheld: boolean;
    };
    /** CompositeMatcher::GetModifyHeadersActions: above the highest allow, highest first */
    getModifyHeaders(p: Params, stage: Stage): DnrAction[];
    /**
     * GetAllowAllRequestsAction for a committed frame, both stages when it
     * has response headers, per ruleset
     */
    private frameActions;
    /** RulesetMatcherBase::OnDidFinishNavigation */
    onNavigationCommitted(frame: string, parent: string | null, p: Params | null, withHeaders: Params | null, hostAccess: boolean): void;
    /** RulesetMatcherBase::OnRenderFrameCreated: a frame that loads before it commits takes its parent's */
    onFrameCreated(frame: string, parent: string): void;
    onFrameRemoved(frame: string): void;
    /** the rules of each stage, for limits and the reports */
    counts(): {
        beforeRequest: number;
        headersReceived: number;
    };
    /** how the rules were filed, for the measurements: per group, per stage */
    indexStats(): {
        rules: number;
        ngramBuckets: number;
        requestDomainBuckets: number;
        initiatorDomainBuckets: number;
        fallback: number;
        largestBucket: number;
    }[][];
}
/** the top-level frame or initiator host of a request (RequestParams' WebRequestInfo constructor) */
export declare function topHostOf(request: DnrRequest): string;
export declare const isMainFrame: (element: number) => element is 32768;
