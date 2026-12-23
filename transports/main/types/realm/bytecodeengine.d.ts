export type ExecutionMode = 'tiered' | 'bytecode' | 'native';
export type ExecutionTier = 'bytecode' | 'jit' | 'native';
export interface AOTOptimizationStats {
    readonly originalOps: number;
    readonly optimizedOps: number;
    readonly foldedConstants: number;
    readonly deadBranchesEliminated: number;
    readonly peepholeEliminated: number;
}
export interface BytecodeRuntimeStats {
    tier: ExecutionTier;
    aotOptimizedOps: number;
    jitPromotions: number;
    icHits: number;
    icMisses: number;
    cachedDataHits: number;
    cachedDataRejected: number;
    bytecodeSize: number;
    originalOps: number;
    optimizedOps: number;
}
export declare const ESTG_MAGIC: Uint8Array<ArrayBuffer>;
export declare const ESTG_VERSION = 1;
export declare const ESTG_HEADER_BYTES = 56;
export declare const IR_FLAG_HAS_AOT_HEADER: number;
export declare const OP: {
    readonly PUSH_CONST: 1;
    readonly PUSH_UNDEF: 2;
    readonly PUSH_NULL: 3;
    readonly PUSH_TRUE: 4;
    readonly PUSH_FALSE: 5;
    readonly POP: 6;
    readonly DUP: 7;
    readonly LOAD_LOCAL: 16;
    readonly STORE_LOCAL: 17;
    readonly LOAD_UPVALUE: 18;
    readonly STORE_UPVALUE: 19;
    readonly LOAD_GLOBAL: 20;
    readonly STORE_GLOBAL: 21;
    readonly LOAD_THIS: 22;
    readonly GET_PROP_IC: 32;
    readonly SET_PROP: 33;
    readonly GET_ELEM: 34;
    readonly SET_ELEM: 35;
    readonly MAKE_ARRAY: 36;
    readonly MAKE_OBJECT: 37;
    readonly MAKE_CLOSURE: 38;
    readonly ADD: 48;
    readonly SUB: 49;
    readonly MUL: 50;
    readonly DIV: 51;
    readonly MOD: 52;
    readonly POW: 53;
    readonly BIT_AND: 54;
    readonly BIT_OR: 55;
    readonly BIT_XOR: 56;
    readonly SHL: 57;
    readonly SHR: 58;
    readonly USHR: 59;
    readonly EQ: 64;
    readonly NEQ: 65;
    readonly STRICT_EQ: 66;
    readonly STRICT_NEQ: 67;
    readonly LT: 68;
    readonly LTE: 69;
    readonly GT: 70;
    readonly GTE: 71;
    readonly IN: 72;
    readonly INSTANCEOF: 73;
    readonly NEG: 80;
    readonly POS: 81;
    readonly NOT: 82;
    readonly BIT_NOT: 83;
    readonly TYPEOF: 84;
    readonly JUMP: 96;
    readonly JUMP_IF_FALSE: 97;
    readonly JUMP_IF_TRUE: 98;
    readonly LOOP_BACKEDGE: 99;
    readonly JUMP_IF_NOT_NULLISH: 100;
    readonly CALL: 112;
    readonly CALL_METHOD: 113;
    readonly CONSTRUCT: 114;
    readonly RETURN: 115;
    readonly THROW: 116;
    readonly TRY_ENTER: 117;
    readonly TRY_EXIT: 118;
    readonly FINALLY_ENTER: 119;
    readonly FINALLY_EXIT: 120;
    readonly FINALLY_END: 121;
    readonly HALT: 127;
};
export declare function sha256Bytes(input: string | Uint8Array): Uint8Array;
export type ConstantValue = number | string | boolean | null | undefined | {
    readonly funcIndex: number;
};
export interface UpvalueDescriptor {
    readonly isLocal: boolean;
    readonly index: number;
}
export interface FunctionBytecode {
    readonly name: string;
    readonly params: string[];
    readonly locals: string[];
    readonly upvalues: UpvalueDescriptor[];
    readonly freeGlobals: string[];
    readonly constants: ConstantValue[];
    readonly code: Uint8Array;
    readonly icSiteCount: number;
    readonly sourceMap: Array<[number, number, number]>;
    readonly jitSource: string;
}
export interface CompiledBytecodeModule {
    readonly filename: string;
    readonly sourceHash: Uint8Array;
    readonly sourceByteLen?: number;
    readonly functions: FunctionBytecode[];
    readonly aot: AOTOptimizationStats;
    readonly v8CachedData?: Uint8Array;
    readonly trustedSource?: string;
}
/**
 * Compiles JS source into a canonical AOT-optimized `ESTG` v1 bytecode module.
 * Returns `null` if the source uses syntax outside the bytecode subset (so
 * callers can seamlessly fall back to native `vm.Script`/compartment execution).
 */
export declare function compileToBytecode(source: string, filename?: string, v8CachedData?: Uint8Array): CompiledBytecodeModule | null;
export declare function serializeEstg(mod: CompiledBytecodeModule): Uint8Array;
export declare function deserializeEstg(raw: Uint8Array | ArrayBuffer, expectedSource: string): CompiledBytecodeModule | null;
export interface BytecodeEngineOptions {
    hotThreshold?: number;
    executionMode?: ExecutionMode;
    maxInstructions?: number;
}
export interface BytecodeExecuteOptions {
    timeoutMs?: number;
    maxInstructions?: number;
    compileJit?: (source: string) => (env: Record<string, unknown>) => unknown;
}
export declare class BytecodeEngine {
    #private;
    readonly module: CompiledBytecodeModule;
    readonly hotThreshold: number;
    readonly executionMode: ExecutionMode;
    readonly maxInstructions: number;
    constructor(module: CompiledBytecodeModule, options?: BytecodeEngineOptions, fromCache?: boolean);
    markCachedDataRejected(): void;
    stats(): BytecodeRuntimeStats;
    execute(env: Record<string, unknown>, options?: BytecodeExecuteOptions): unknown;
}
