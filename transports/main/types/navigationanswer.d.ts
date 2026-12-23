/**
 * How Chrome takes a navigation answered with `status` and these headers:
 * `nothing` for a 204 or a 205 (no document, no download), `download` for
 * an attachment or a type it does not show, null for a document. A type it
 * may show (text, images, audio and video, the types above, or none, which
 * it sniffs) counts as a document.
 */
export declare function navigationAnswer(status: number, contentType: string | null, disposition: string | null): 'nothing' | 'download' | null;
