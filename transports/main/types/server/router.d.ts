import { RouteContext } from '../transport/messages.js';
export declare function json(status: number, data: unknown): Response;
export default class Router {
    private directory;
    routes: Map<RegExp, (request: Request, url: string, context?: RouteContext) => Promise<Response> | Response>;
    /** the host's page for a failed document (createServer sets it from the config) */
    errorPage?: (request: Request, status: number, message: string, context?: RouteContext) => Promise<Response | null>;
    /** the script that has the built-in page report its navigation (errorReportScript; createServer sets it) */
    errorReport?: (request: Request, context?: RouteContext) => string;
    constructor(directory: string);
    private resolveURL;
    match(fullURL: string): {
        url: string;
        handler: (request: Request, path: string, context?: RouteContext) => Promise<Response> | Response;
    } | null;
    willRoute(fullURL: string): boolean;
    tryRoute(request: Request, context?: RouteContext): Promise<Response>;
    route(request: Request, context?: RouteContext, matched?: {
        url: string;
        handler: (request: Request, path: string, context?: RouteContext) => Promise<Response> | Response;
    }): Promise<Response>;
}
export declare function jsonAPI(callback: (...args: any[]) => any): (request: Request) => Promise<Response>;
