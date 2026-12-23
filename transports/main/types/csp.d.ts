/** a policy: its directives as the page wrote them (first of each name) */
export interface Policy {
    /** the policy's text as the page wrote it */
    text: string;
    /** `enforce` (Content-Security-Policy) or `report` (Content-Security-Policy-Report-Only) */
    disposition: 'enforce' | 'report';
    /** where the policy came from: a response header, or a <meta> */
    source: 'header' | 'meta';
    /** directive name (lower case) to its sources */
    directives: Map<string, string[]>;
}
/**
 * The policies a worker judges its own requests by (its fetches,
 * XMLHttpRequests, EventSources, imports and workers, and the WebSockets
 * and WebTransport sessions no service worker sees), as its client is
 * handed them: its script's response's for a worker of a URL, its
 * creator's for a blob: or data: worker, natively (measured, Chrome 157).
 * Each is the page's text, its disposition and the URL 'self' means in it
 * (the creator's, for one inherited); `named` is how a violation names a
 * blob: or data: worker's URL.
 */
export interface WorkerPolicies {
    policies: [text: string, disposition: Policy['disposition'], self: string][];
    named?: 'blob' | 'data';
    /** a blob: worker's: the page's script its bootstrap imports */
    script?: string;
    /**
     * A blob: worker's: the browser policies its realm inherits from its
     * document (browserHeaders), whose violations are the inject's own: the
     * worker reports its requests by the page's policies itself
     */
    browser?: string[];
}
/** the directives a worker's requests are judged by (WorkerPolicies) */
export declare const WORKER_REQUEST_DIRECTIVES: string[];
/** whether `policy` says anything of a worker's requests (WORKER_REQUEST_DIRECTIVES, or what they fall back to) */
export declare const governsWorkerRequests: (policy: Policy) => boolean;
/**
 * The policies of a header value (comma-separated, each one a policy), or
 * of a <meta>'s content (one policy; Chrome splits it on commas too)
 */
export declare function parsePolicies(value: string | null, disposition: Policy['disposition'], source: Policy['source']): Policy[];
/** each fetch directive, and the directives it falls back to (CSP3 §6.8.3) */
export declare const FALLBACK: Record<string, string[]>;
/**
 * The directives the browser judges loads by that reach it from a page's
 * policy (see the top of this file). Scripts and styles are not among them:
 * the proxy's shell and its rewritten inline scripts would be judged too.
 */
export declare const BROWSER_DIRECTIVES: string[];
/**
 * The directives whose hosts the service worker applies to a document's
 * requests (src/server/contentPolicies.ts): those the browser judges loads
 * by, but frames (a navigation the parent's inject judges, which knows the
 * frame's embedder). A request one refuses is sent on to REFUSED_URL.
 */
export declare const WORKER_DIRECTIVES: string[];
/**
 * A URL the browser's copy of every page policy refuses for each of
 * BROWSER_DIRECTIVES (it allows only the proxy's origin and local schemes
 * there): where the worker sends a request the page's policy refuses, for
 * the browser to refuse and report. A port no browser connects to: nothing
 * leaves the machine even where no policy refused it after all.
 */
export declare const REFUSED_URL = "https://refused.invalid:1/";
/** the directive whose sources decide `effective` in `policy`, or null when none does */
export declare function governing(policy: Policy, effective: string): {
    name: string;
    sources: string[];
} | null;
/** the directives whose loads the inject copies to blob: URLs in every document (browserSources) */
export declare const BLOB_COPIES: string[];
/** the schemes whose URLs name no host: the browser judges their sources as written */
export declare const LOCAL: RegExp;
export declare const SCHEME: RegExp;
export declare const NETWORK: RegExp;
/**
 * The sources the browser gets for a fetch directive whose page sources
 * are `sources`: 'self' (every routed load is the proxy origin's, and the
 * proxy enforces their hosts) and the local schemes (and any other
 * non-network scheme) the page allows, as written
 */
export declare function browserSources(sources: string[], directive?: string): string[];
/**
 * The directives of a document's own navigations that reach the browser
 * as the fetch directives do ('self' and the page's other schemes; no
 * fallback): a <base> and a form submission the page's policy refuses are
 * sent to a refusal URL (DocumentClient.refusalURL), or a form's redirect
 * to REFUSED_URL by the worker, which the browser refuses and reports as
 * natively (a javascript: or mailto: action, which names no host, the
 * browser judges by itself)
 */
export declare const NAVIGATION_DIRECTIVES: string[];
/**
 * The policy the browser applies for `policy` (its text), or null when it
 * has nothing the browser can apply. Each directive the browser judges
 * loads by is written out for itself (a page's default-src or child-src
 * would otherwise reach directives the proxy relies on), the rest are left
 * out: report-uri and report-to (the browser would post the proxy's URLs),
 * and what the proxy applies another way. `slots`: the site pool's origins
 * when the document is shown from one (SLOT_DIRECTIVES). `matches`: the
 * source matching of src/cspSources.ts, handed in so this file does not
 * import it (the document bundle has it as a deferred part).
 */
export declare function browserPolicy(policy: Policy, matches: SourcesMatch, self?: URL, slots?: readonly string[]): string | null;
/**
 * How the page's `policies` require Trusted Types of a sink: `enforce`
 * where one enforced policy does, `report` where only report-only ones
 * do, else null
 */
export declare function trustedTypesRequired(policies: Policy[]): Policy['disposition'] | null;
/**
 * The directives the browser judges scripts and styles by, each written
 * out for itself; script-src stands for what only it decides of them
 * (eval, WebAssembly compilation), as the page wrote it
 */
export declare const CODE_DIRECTIVES: string[];
/** whether any of `policies` governs scripts or styles (the inject enforces those against the page's code) */
export declare function enforcesCode(policies: Policy[]): boolean;
/** the letters of a refused URL's host (./refusalName.ts namedRefusal) */
export declare const BASE32 = "abcdefghijklmnopqrstuvwxyz234567";
/** what ends such a host */
export declare const NAMED_REFUSAL = ".u.refused.invalid";
/** the URL a host of namedRefusal's (./refusalName.ts) names, or null for another host */
export declare function refusalNamed(host: string): string | null;
/**
 * A policy of a document's that judges the later hops of a navigation it
 * started (a form's form-action, a frame's parent's frame-src), as the
 * worker is told it (NavigationHintMessage `csp`): the directive, its
 * sources, the disposition, and the real URL of the document whose policy
 * it is ('self')
 */
export type HopPolicy = [string, string[], Policy['disposition'], string];
/** src/cspSources.ts sourcesMatch's shape */
export type SourcesMatch = (sources: string[], url: URL, self: URL, redirected?: boolean) => boolean;
/**
 * `text` (a browser policy) with a mark of its own: an unused scheme
 * source in its first directive, which matches nothing and makes the text
 * one the inject can name the page's policy by when the browser reports it
 * (two page policies can come out the same for the browser)
 */
export declare function markedPolicy(text: string, mark: string): string;
/**
 * A policy the browser applies (its marked text, empty when it gets
 * nothing of it), the page's text it stands for, and its disposition
 */
export type PolicyText = [string, string, Policy['disposition']];
/**
 * Whether the browser refuses a URL of `scheme` (`data:`) for
 * `directive` under any of `texts` (browser policies, each refusing or
 * reporting it)
 */
export declare function browserRefuses(texts: string[], directive: string, scheme: string): boolean;
/**
 * The page's policies of a response's `headers` as the browser gets them:
 * the header values (null for none), and each browser policy's text with
 * the page's text it stands for. `mark`: a prefix the policies' marks
 * share (markedPolicy), unique to the document. `self`: the document's real
 * URL (what the policies' 'self' means), for base-uri (browserPolicy).
 * `slots`: the site pool's origins, when the document is shown from one
 * (browserPolicy). `matches`: as browserPolicy's.
 */
export declare function browserHeaders(headers: Headers, mark: string, matches: SourcesMatch, self?: URL, slots?: readonly string[]): {
    enforce: string | null;
    report: string | null;
    texts: PolicyText[];
};
/**
 * The sandbox flags of `policies`' `sandbox` directives (lower case), each
 * narrowing the others, or null when none has one. Only an enforced header
 * policy sandboxes its document: Chrome ignores the directive in a meta and
 * in a report-only policy.
 */
export declare function policySandbox(policies: Policy[]): Set<string> | null;
/** the tokens of a sandbox value, as the browser parses them (ASCII case-insensitive) */
export declare function sandboxTokens(value: string): Set<string>;
/**
 * The sandbox the browser applies for a page's `value` (a frame's
 * attribute, a policy's directive): the page's flags but the top
 * navigation ones, with allow-same-origin and allow-scripts
 * (src/inject/dom/sandbox.ts)
 */
export declare function realSandbox(value: string): string;
/** a prefix for the marks of one document's policies (markedPolicy): a scheme name no page uses */
export declare function policyMark(): string;
/** a nonce for the proxy's own scripts in one document (ScriptFacts.nonce) */
export declare function policyNonce(): string;
/**
 * Whether code made from a string runs under all of `texts` (browser
 * policies): none refuses (or reports) it. Where one does, the inject makes
 * its own code with a script that carries the document's nonce.
 */
export declare function browserEvaluates(texts: string[]): boolean;
/** what the shell tells the client of its document's script policy (CSP_FACTS) */
export interface ScriptFacts {
    /** the nonce the proxy's own inline scripts carry, when a browser policy names one */
    nonce?: string;
    /**
     * Whether the shell's scripts that load by URL (the inject bundle, the
     * rewriter library) carry it too: only where a policy lets no script
     * through by URL ('strict-dynamic'), since a script's nonce is part of
     * what V8 keys its compiled code by, and every frame would compile its
     * own copy of the bundle (measured, frame-cost)
     */
    loadsByNonce?: boolean;
    /** false when a policy refuses code made from a string (browserEvaluates) */
    evaluates: boolean;
    /**
     * Whether the page's own policy governs scripts or styles, so the inject
     * enforces it against the page's code (the browser never gets those
     * directives, browserPolicy). A hint from the shell; the inject's live
     * check of pagePolicies() (metas included) is what decides.
     */
    code?: boolean;
    /**
     * The name of the inject's own Trusted Types policy. Never set in stage 2:
     * the inject's own writes carry no trusted value (the browser enforces no
     * Trusted Types of the page's, so STomp is never judged), so this would
     * only activate the inject's own policy needlessly (src/inject/trusted.ts).
     */
    tt?: string;
    /**
     * Whether the page's own policy has any Trusted Types directive, so the
     * inject enforces it against the page's own sinks and policy names
     * (src/inject/modules/TrustedTypes.ts); the live pagePolicies() check
     * (metas included) is what decides each case.
     */
    ttActive?: boolean;
    /** how the page's policy requires Trusted Types of a sink (enforce/report), from its require-trusted-types-for */
    rtt?: Policy['disposition'];
    /** a worker's: the policy of that name its bootstrap made (src/inject/trusted.ts) */
    policy?: unknown;
    /**
     * A top-level document's opener policy (src/coop.ts): its own, as the
     * page sent it ('' for none), and the one the browser got for its
     * window ('' or 'same-origin')
     */
    coop?: [string, string];
    /**
     * the document's own Document-Isolation-Policy isolates it: an agent
     * cluster apart from the documents of its origin that none isolates
     */
    dip?: boolean;
    /**
     * The site pool: a frame's document, whose parent may be of another
     * slot's origin, which it cannot reach. What the document that navigated
     * it told the worker: its parent's frame-src, which judges every
     * navigation of the frame (NavigationHint judgeFrame), and the real
     * origins of its ancestors, nearest first (ancestorOrigins)
     */
    framed?: {
        policies: HopPolicy[];
        ancestors?: string[];
    };
    /**
     * The document's report-to endpoints by name (its Reporting-Endpoints,
     * src/server/reportUploads.ts reportingEndpoints), which the shell gives
     * the client as `reportTo` (htmlShell.ts reportEndpoints); the client's
     * own facts never carry them
     */
    reportTo?: Record<string, string>;
}
/**
 * The script facts of a document whose browser policies are `texts`, whose
 * nonce is `nonce`, and whose own policies (headers' and the head's metas')
 * are `pagePolicies`
 */
export declare function scriptFacts(_texts: string[], _nonce: string, pagePolicies?: Policy[]): ScriptFacts;
