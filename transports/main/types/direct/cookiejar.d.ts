export declare class DirectCookieJar {
    private domains;
    setFromHeader(url: URL, rawHeader: string, fromScript?: boolean): void;
    getHeader(url: URL, forScript?: boolean): string;
    clear(): void;
}
