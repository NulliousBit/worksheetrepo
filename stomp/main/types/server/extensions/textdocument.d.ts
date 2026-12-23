/** types Chrome downloads though they are text/* (net's kUnsupportedTextTypes) */
export declare const DOWNLOADED_TEXT: Set<string>;
/**
 * how Chrome shows a navigation of `mime` (its essence, lowercased): as a
 * JSON document, as plain text, or not as text at all (null: HTML, XML,
 * anything else)
 */
export declare function textDocumentKind(mime: string): 'json' | 'text' | null;
/**
 * the HTML of a text document Chrome would render from `body`, as UTF-8
 * bytes, streamed as the body comes (a large JSON answer is written as it
 * arrives, as Chrome parses it)
 */
export declare function textDocumentBody(body: ReadableStream<Uint8Array> | null, contentType: string | null, kind: 'json' | 'text'): ReadableStream<Uint8Array>;
