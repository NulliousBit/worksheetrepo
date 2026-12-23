/**
 * Turns what a user typed into an address bar into a URL, as Chrome's
 * omnibox does:
 *
 * - a URL with a scheme the omnibox navigates to (`https:`, `ftp:`,
 *   `view-source:`, `data:`, `about:` ...; see PASSED) is kept, the scheme
 *   and host in lower case and spaces in the path encoded
 *   (`HTTPS://EXAMPLE.COM` is `https://example.com/`);
 * - a host with an optional port and path (`example.com/a b`,
 *   `localhost:8080`, `192.168.0.1`) gets a scheme: `https://` for a public
 *   host, the default of Chrome's omnibox since Chrome 90, and `http://`
 *   for one Chrome does not upgrade (an IP address, `localhost`, a single
 *   label, a private top-level name such as `.local` or `.test`, an address
 *   with a port). Chrome falls back to `http://` when the https load fails;
 *   a proxied frame shows the error page instead, and the user can type the
 *   `http://` address;
 * - anything else (words, a scheme nothing handles) is a search:
 *   `template` with `%s` replaced by the encoded text.
 */
export default class SearchBuilder {
    template: string;
    constructor(template: string);
    query(input: string): string;
}
