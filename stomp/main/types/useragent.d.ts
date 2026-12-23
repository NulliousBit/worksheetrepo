export interface UserAgentBrand {
    brand: string;
    version: string;
}
/** One coherent Chrome identity for JavaScript and the network stack. */
export interface UserAgentIdentity {
    userAgent: string;
    appVersion: string;
    major: string;
    fullVersion: string;
    platform: string;
    mobile: boolean;
    brands: UserAgentBrand[];
    fullVersionList: UserAgentBrand[];
    uaPlatform: 'Linux' | 'Android';
    platformVersion: string;
    architecture: string;
    bitness: string;
    model: string;
    wow64: false;
    formFactors: ['Desktop' | 'Mobile'];
}
/**
 * Resolve the configured Chrome UA without consulting the host browser. An
 * Android UA selects Chrome for Android; every other Chrome UA selects the
 * Linux desktop identity. The model is deliberately unknown, never the host's.
 */
export declare function userAgentIdentity(userAgent: string): UserAgentIdentity;
