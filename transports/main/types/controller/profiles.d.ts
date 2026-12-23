import { type Assets } from '../config.js';
/**
 * The query of `profile`'s service worker script: its profile and, for a
 * profile other than the default, a name its forgetting changes. Chrome
 * gives a scope registered again soon after it was unregistered the same
 * registration back, and with it the same running worker, whose memory
 * (the codec key, what it holds of the profile's stores) outlived the
 * forgotten stores. A script of another URL is a worker of its own: the
 * name is kept in the profile's localStorage keys, which forgetProfile
 * deletes, so the profile's next registration installs a new worker.
 */
export declare function profileWorker(profile: string): string;
/** the service worker script of `profile` in `scope` */
export declare function serviceWorkerScript(scope: URL | string, assets: Assets | undefined, profile: string): URL;
/** what forgetProfile found and what it could not delete */
export interface ForgottenProfile {
    /** the service worker registrations unregistered */
    registrations: number;
    databases: number;
    caches: number;
    /** keys of this origin's localStorage and this tab's sessionStorage */
    keys: number;
    /** directories of the origin private file system and the legacy one */
    directories: number;
    /** the names of the stores that are still there (a database still open elsewhere) */
    left: string[];
}
/**
 * Delete every store of profile `profile` on this origin (src/profile.ts):
 * its service worker registrations (unregistered first, so no worker of it
 * keeps a cookie or a page in memory for the next controller), its
 * IndexedDB databases and Cache Storage caches (STomp's and those the
 * proxied sites made), its keys of this origin's localStorage and of this
 * tab's sessionStorage, and its directories of the origin private file
 * system and the legacy one. The default profile cannot be forgotten this
 * way, and a profile whose controller is open should not be: its pages'
 * stores go under them. Run it on the origin whose stores they are: the
 * host's page in the same-origin mode, the controller frame's
 * (`RemoteController.forgetProfile`) in the isolated one.
 */
export declare function forgetProfile(profile: string): Promise<ForgottenProfile>;
