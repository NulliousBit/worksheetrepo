import type { ParseError } from './errors.js';
import type { RequestMethod, ResourceType, Rule, RuleActionType } from './types.js';
import { type Anchor } from './urlFilter.js';
export declare const ELEMENT_OTHER = 1;
export declare const ELEMENT_SCRIPT = 2;
export declare const ELEMENT_IMAGE = 4;
export declare const ELEMENT_STYLESHEET = 8;
export declare const ELEMENT_OBJECT = 16;
export declare const ELEMENT_XMLHTTPREQUEST = 32;
export declare const ELEMENT_OBJECT_SUBREQUEST = 64;
export declare const ELEMENT_SUBDOCUMENT = 128;
export declare const ELEMENT_PING = 256;
export declare const ELEMENT_MEDIA = 512;
export declare const ELEMENT_FONT = 1024;
export declare const ELEMENT_WEBSOCKET = 2048;
export declare const ELEMENT_WEBTRANSPORT = 4096;
export declare const ELEMENT_WEBBUNDLE = 8192;
export declare const ELEMENT_CSP_REPORT = 16384;
export declare const ELEMENT_MAIN_FRAME = 32768;
export declare const ELEMENT_ANY = 65535;
/** kDefaultFlatElementTypesMask: everything but main_frame (and the unused object subrequest) */
export declare const ELEMENT_DEFAULT: number;
export declare const ELEMENT_TYPES: Record<ResourceType, number>;
export declare const METHOD_CONNECT = 1;
export declare const METHOD_DELETE = 2;
export declare const METHOD_GET = 4;
export declare const METHOD_HEAD = 8;
export declare const METHOD_OPTIONS = 16;
export declare const METHOD_PATCH = 32;
export declare const METHOD_POST = 64;
export declare const METHOD_PUT = 128;
export declare const METHOD_OTHER_HTTP = 256;
export declare const METHOD_NON_HTTP = 512;
export declare const METHOD_ANY = 1023;
export declare const METHODS: Record<RequestMethod, number>;
/** GetRequestMethod: a request's method bit (an http(s) URL's method by name, NON_HTTP otherwise) */
export declare function methodBit(isHttp: boolean, method: string | undefined): number;
export declare const PARTY_FIRST = 1;
export declare const PARTY_THIRD = 2;
/** GetActionTypePriority */
export declare const ACTION_RANK: Record<RuleActionType, number>;
/** IsRuleSafe: the actions that count against no unsafe rule limit */
export declare const isSafeAction: (type: RuleActionType | undefined) => type is "block" | "allow" | "upgradeScheme" | "allowAllRequests";
/** ComputeIndexedRulePriority, with its 32 bit shift kept (priorities from 2^24 wrap) */
export declare const indexPriority: (priority: number, type: RuleActionType) => number;
/** a response header condition, values lowercased, empty value lists dropped as Chrome stores them */
export interface HeaderCondition {
    header: string;
    values?: string[];
    excludedValues?: string[];
}
/** a transform as Chrome stores it: empty components mean "clear", query params escaped */
export interface IndexedTransform {
    scheme?: string;
    host?: string;
    clearPort?: boolean;
    port?: string;
    clearPath?: boolean;
    path?: string;
    clearQuery?: boolean;
    query?: string;
    removeParams?: string[];
    addOrReplaceParams?: {
        key: string;
        value: string;
        replaceOnly: boolean;
    }[];
    clearFragment?: boolean;
    fragment?: string;
    username?: string;
    password?: string;
}
export interface IndexedHeader {
    header: string;
    operation: 'append' | 'set' | 'remove';
    value?: string;
}
/**
 * A rule as the matcher reads it. Plain data (structured-clone and JSON
 * safe), so a compiled ruleset is stored and sent as is
 */
export interface IndexedRule {
    id: number;
    /** the index priority: priority << 8 | the action's rank */
    priority: number;
    action: RuleActionType;
    matchCase?: boolean;
    /** urlFilter, anchors stripped, lowercased unless matchCase */
    pattern?: string;
    left?: Anchor;
    right?: Anchor;
    /** regexFilter as a JS RegExp source and flags (re2.ts) */
    regex?: string;
    regexFlags?: string;
    /** lowercased literals one of which a URL must contain for the regex to match, null for none known */
    regexAtoms?: string[] | null;
    /** lowercased literals a URL must contain every one of */
    regexRequired?: string[];
    regexSubstitution?: string;
    /** the regexFilter itself, for a substitution whose group spans the RegExp would get wrong (re2.ts exact) */
    regexFilter?: string;
    elementTypes: number;
    methods: number;
    /** PARTY_FIRST | PARTY_THIRD */
    party: number;
    initiatorDomains?: string[];
    excludedInitiatorDomains?: string[];
    requestDomains?: string[];
    excludedRequestDomains?: string[];
    topDomains?: string[];
    excludedTopDomains?: string[];
    tabIds?: number[];
    excludedTabIds?: number[];
    responseHeaders?: HeaderCondition[];
    excludedResponseHeaders?: HeaderCondition[];
    /** a header condition matches on a value that needs host access (Chromium main's restriction) */
    headerValuesNeedHostAccess?: boolean;
    redirectUrl?: string;
    transform?: IndexedTransform;
    requestHeaders?: IndexedHeader[];
    responseHeadersToModify?: IndexedHeader[];
}
/** what CreateIndexedRule knows of the ruleset a rule is in */
export interface IndexContext {
    /** the base extensionPath redirects resolve against, chrome-extension://<id>/ */
    extensionBase: string;
    /** session rules may use tabIds */
    session?: boolean;
}
export type IndexResult = {
    ok: true;
    rule: IndexedRule;
    regexSize?: number;
} | {
    ok: false;
    error: ParseError;
    detail?: string;
};
/** throws SchemaError when `value` is not a Rule */
export declare function checkSchema(value: unknown): asserts value is Rule;
export declare const isValidHeaderName: (name: string) => boolean;
export declare const isValidHeaderValue: (value: string) => boolean;
/** kDNRRequestHeaderAppendAllowList: the request headers append may touch, and the delimiter it joins with */
export declare const REQUEST_APPEND_DELIMITERS: Record<string, string>;
/** GURL validity, as near as WHATWG parsing gets */
export declare function parseUrl(text: string): URL | null;
/** base::EscapeQueryParamValue(text, use_plus=true): kQueryCharmap keeps A-Z a-z 0-9 !'()*-._~ */
export declare function escapeQueryParam(text: string): string;
/** IndexedRule::CreateIndexedRule */
export declare function indexRule(input: unknown, context: IndexContext): IndexResult;
/** IsBeforeRequestRule: a rule with no response header condition matches before the request goes out */
export declare const isBeforeRequestRule: (rule: IndexedRule) => boolean;
