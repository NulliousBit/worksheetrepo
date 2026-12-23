import { type IndexContext, type IndexedRule } from './indexRule.js';
import { type Rule } from './types.js';
/** a ruleset ready for the matcher: plain data, stored and sent as is */
export interface CompiledRuleset {
    format: 1;
    rules: IndexedRule[];
    ruleCount: number;
    regexCount: number;
    unsafeCount: number;
}
export interface StaticCompileResult {
    /** null when the ruleset fails the install */
    ruleset: CompiledRuleset | null;
    /** install warnings, as Chrome words them (the file name first) */
    warnings: string[];
    /** the install error, when there is one */
    error?: string;
    /** a ruleset over the indexing limit is ignored, not an error */
    ignored?: boolean;
}
/** the static ruleset limit: no ruleset bigger can ever be enabled whole */
export declare const STATIC_RULESET_LIMIT: number;
/**
 * Compile one static ruleset of a manifest's rule_resources at install
 * (the extension's install fails on `error`)
 */
export declare function compileStatic(json: unknown, options: IndexContext & {
    path: string;
    rulesetId?: number;
}): StaticCompileResult;
export interface DynamicCompileResult {
    ruleset?: CompiledRuleset;
    /** the rules as the extension gave them, for getDynamicRules / getSessionRules */
    source?: Rule[];
    error?: string;
}
export interface DynamicLimits {
    rules: number;
    unsafe: number;
    /** the regex rules this kind may hold: 1000 less the other kind's */
    regex: number;
    messages: {
        rules: string;
        unsafe: string;
        regex: string;
    };
}
/**
 * GetNewDynamicRules and IndexRules for an update of the dynamic or the
 * session rules: `current` less `removeRuleIds`, plus `addRules`
 */
export declare function compileUpdate(current: Rule[], removeRuleIds: number[] | undefined, addRules: unknown[] | undefined, limits: DynamicLimits, context: IndexContext & {
    /** session rules refuse every regex over the memory limit, dynamic ones only new ones */
    session?: boolean;
}): DynamicCompileResult;
