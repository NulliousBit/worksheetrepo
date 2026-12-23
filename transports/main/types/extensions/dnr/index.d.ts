import type { HeaderLines } from './actions.js';
import { type StaticRulesetInfo } from './engine.js';
import type { DnrAction, DnrRequest, Rule } from './types.js';
export * from './types.js';
export { DnrEngine } from './engine.js';
export type { CommitInfo, DnrOutcome, DnrRequestState, EngineHooks, ExtensionInfo, ExtensionPermissions, ExtensionState, StaticRulesetInfo, TestMatchRequestDetails, } from './engine.js';
export { compileStatic, compileUpdate, STATIC_RULESET_LIMIT } from './compile.js';
export type { CompiledRuleset, StaticCompileResult } from './compile.js';
export { applyRequestHeaders, applyResponseHeaders } from './actions.js';
export type { HeaderList, HeaderLines, HeaderOps } from './actions.js';
export type { PageAccess } from './match.js';
export type { MatchedRuleInfo, MatchedRuleInfoDebug, RequestDetails, } from './tracker.js';
export { compileRE2 } from './re2.js';
export interface RulesetSource {
    /** the manifest's id */
    id: string;
    /** enabled by default; true when absent */
    enabled?: boolean;
    /** the parsed JSON of the ruleset's file */
    rules: unknown;
    /** the file name its warnings name (rules.json) */
    path?: string;
}
export interface CompiledRules {
    extensionId: string;
    rulesets: StaticRulesetInfo[];
    dynamic?: Rule[];
    session?: Rule[];
    /** install warnings, as Chrome words them */
    warnings: string[];
    /** the install error, when a ruleset fails it */
    error?: string;
}
export interface CompileOptions {
    extensionId?: string;
    extensionBase?: string;
    /** updateDynamicRules' rules */
    dynamic?: Rule[];
    /** updateSessionRules' rules */
    session?: Rule[];
}
/** one extension's static rulesets (and optionally its dynamic and session rules), compiled as Chrome installs them */
export declare function compile(rulesets: RulesetSource[], options?: CompileOptions): CompiledRules;
/**
 * The actions Chrome takes on `request` with `compiled`'s rules: one block,
 * collapse, redirect, upgradeScheme or allow, or the modifyHeaders ones,
 * highest first; none for no match. With `responseHeaders`, the
 * headersReceived stage runs too, as testMatchOutcome runs it
 */
export declare function match(request: DnrRequest & {
    responseHeaders?: HeaderLines;
}, compiled: CompiledRules): DnrAction[];
