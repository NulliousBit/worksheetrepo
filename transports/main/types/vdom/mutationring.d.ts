export declare const MUTATION_OP: {
    readonly CREATE_EL: 1;
    readonly CREATE_TEXT: 2;
    readonly SET_ATTR: 3;
    readonly REMOVE_ATTR: 4;
    readonly APPEND: 5;
    readonly INSERT_BEFORE: 6;
    readonly REMOVE: 7;
    readonly SET_TEXT: 8;
    readonly SET_STYLE: 9;
    readonly SET_SHEET: 10;
};
export type MutationCommand = {
    op: typeof MUTATION_OP.CREATE_EL;
    nodeId: number;
    tagName: string;
} | {
    op: typeof MUTATION_OP.CREATE_TEXT;
    nodeId: number;
    text: string;
} | {
    op: typeof MUTATION_OP.SET_ATTR;
    nodeId: number;
    name: string;
    value: string;
} | {
    op: typeof MUTATION_OP.REMOVE_ATTR;
    nodeId: number;
    name: string;
} | {
    op: typeof MUTATION_OP.APPEND;
    parentId: number;
    childId: number;
} | {
    op: typeof MUTATION_OP.INSERT_BEFORE;
    parentId: number;
    childId: number;
    refId: number;
} | {
    op: typeof MUTATION_OP.REMOVE;
    parentId: number;
    childId: number;
} | {
    op: typeof MUTATION_OP.SET_TEXT;
    nodeId: number;
    text: string;
} | {
    op: typeof MUTATION_OP.SET_STYLE;
    nodeId: number;
    name: string;
    value: string;
} | {
    op: typeof MUTATION_OP.SET_SHEET;
    sheetId: number;
    cssText: string;
};
/**
 * Coalesces redundant attribute, text, style, and stylesheet writes within
 * contiguous non-structural runs while preserving exact ordering around
 * structural DOM mutations (`CREATE_*`, `APPEND`, `INSERT_BEFORE`, `REMOVE`).
 */
export declare function coalesceMutationBatch(commands: readonly MutationCommand[]): MutationCommand[];
export declare function encodeMutationCommand(cmd: MutationCommand): Uint8Array;
export declare function decodeMutationCommand(payload: Uint8Array): MutationCommand;
export declare function encodeMutationBatch(commands: readonly MutationCommand[]): ArrayBuffer;
export declare function decodeMutationBatch(buffer: ArrayBuffer): MutationCommand[];
export interface MutationRingOptions {
    capacityBytes?: number;
    useSharedArrayBuffer?: boolean;
    sharedBuffer?: SharedArrayBuffer;
}
export declare class MutationRing {
    readonly mode: 'sab' | 'transfer';
    readonly sharedBuffer: SharedArrayBuffer | null;
    private readonly header;
    private readonly ring;
    private readonly capacity;
    private fallbackCommands;
    private fallbackBytes;
    constructor(options?: MutationRingOptions);
    get droppedCount(): number;
    get pendingBytes(): number;
    push(cmd: MutationCommand): boolean;
    drain(): MutationCommand[];
    /**
     * Packs pending mutations into a transferable ArrayBuffer suitable for
     * `postMessage(buf, [buf])`. Works in both fallback and SAB modes.
     */
    flushTransferable(): ArrayBuffer | null;
}
export interface NodeGeometry {
    x: number;
    y: number;
    width: number;
    height: number;
    scrollTop: number;
    scrollLeft: number;
}
export interface LayoutGeometryCacheOptions {
    maxNodes?: number;
    useSharedArrayBuffer?: boolean;
    buffer?: ArrayBuffer | SharedArrayBuffer;
}
export declare class LayoutGeometryCache {
    readonly maxNodes: number;
    readonly buffer: ArrayBuffer | SharedArrayBuffer;
    readonly isShared: boolean;
    private readonly seq;
    private readonly floats;
    constructor(options?: LayoutGeometryCacheOptions);
    writeGeometry(nodeId: number, geom: NodeGeometry): boolean;
    readGeometry(nodeId: number): NodeGeometry | null;
    clearGeometry(nodeId: number): void;
}
