export function resolveWispUrl(endpoint) {
    const configuredEndpoint = endpoint.trim();
    const websocketProtocol = location.protocol === "https:" ? "wss:" : "ws:";

    if (!configuredEndpoint) {
        throw new Error("The Wisp endpoint must not be empty.");
    }

    if (/^(ws|wss):\/\//i.test(configuredEndpoint)) {
        return new URL(configuredEndpoint).href;
    }

    if (/^(http|https):\/\//i.test(configuredEndpoint)) {
        const url = new URL(configuredEndpoint);
        url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
        return url.href;
    }

    const target = configuredEndpoint.startsWith("/") &&
        !configuredEndpoint.startsWith("//")
        ? configuredEndpoint
        : `//${configuredEndpoint.replace(/^\/\//, "")}`;

    return new URL(target, `${websocketProtocol}//${location.host}/`).href;
}
