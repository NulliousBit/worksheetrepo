export interface BrowserParityContext {
    readonly target: Record<string, unknown>;
    readonly currentUrl: () => string;
    readonly documentProxy?: Record<string, unknown>;
    readonly documentProto?: object;
    readonly nodeProto?: object;
    readonly elementProto?: object;
    readonly htmlElementProto?: object;
    readonly navigatorObj?: object;
    readonly locationObj?: object;
    readonly historyObj?: object;
    readonly screenObj?: object;
    readonly performanceObj?: object;
}
export declare function installWorkerBrowserParityApis(ctx: BrowserParityContext): void;
