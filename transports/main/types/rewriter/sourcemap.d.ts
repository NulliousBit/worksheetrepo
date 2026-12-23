export interface SourceMapV3 {
    version: 3;
    file?: string;
    sourceRoot?: string;
    sources: string[];
    sourcesContent?: string[];
    names: string[];
    mappings: string;
}
/**
 * Builds a SourceMap v3 object mapping every generated line start and every
 * edit-stretch boundary in `generated` back to its UTF-16 line/column in
 * `original` using a single O(N) two-pointer merge.
 */
export declare function buildSourceMapV3(original: string, generated: string, apartMap: string, options?: {
    file?: string;
    sourceRoot?: string;
    sourceFile?: string;
    includeSourcesContent?: boolean;
}): SourceMapV3;
export declare function inlineSourceMapComment(map: SourceMapV3): string;
