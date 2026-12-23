import GenericCodec from './Codecs.js';
export declare class SIVCodec extends GenericCodec {
    #private;
    static generateKey(): string;
    /** whether `key` is one generateKey makes: 128 lower-case hex digits */
    static validKey(key: unknown): key is string;
    encode(input: string): string;
    /** the text `input` seals; empty for what is no seal, so nothing reads a URL out of it */
    decode(input: string): string;
}
