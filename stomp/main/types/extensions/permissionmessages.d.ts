/** one line of the dialog, with the lines below it (the sites of "a number of websites") */
export interface PermissionMessage {
    message: string;
    details: string[];
}
/**
 * The warnings of a manifest. `registry(host)` is the host's ICANN public
 * suffix ('' when it has none), which joins google.com and google.de into
 * one site as Chrome does and tells `*.co.uk` reaches every site
 */
export declare function permissionMessages(manifest: Record<string, unknown>, registry: (host: string) => string): PermissionMessage[];
