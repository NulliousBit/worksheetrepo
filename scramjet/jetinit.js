/*
Backend Script built by Nulli (heavily vibecoded init script)
Based on https://github.com/Fracital/powerMouse/wiki/Install-into-an-existing-app#:~:text=main.js%2C%20loaded%20from%20index.html%20with%20%3Cscript%20type%3D%22module%22%20src%3D%22/main.js%22%3E%3C/script%3E%3A
@mercuryworkshop/epoxy-transport@$(npm view @sysce/stomp@nightly "devDependencies[@mercuryworkshop/epoxy-transport]") is recommended instead of normal epoxy
*/

async function createController() {
    const appRoot = new URL("../", import.meta.url);
    const { resolveWispUrl } = await import(
        new URL("transports/init.js", appRoot).href
    );

    async function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = resolve;
            script.onerror = () => reject(
                new Error(`Failed to load ${src}`)
            );
            document.head.appendChild(script);
        });
    }

    const registration = await navigator.serviceWorker.register(
        new URL("scramjet/sw.js", appRoot).href,
        {
            scope: appRoot.pathname,
            updateViaCache: "none"
        }
    );

    await navigator.serviceWorker.ready;

    if (!navigator.serviceWorker.controller) {
        await new Promise(resolve => {
            navigator.serviceWorker.addEventListener(
                "controllerchange",
                resolve,
                { once: true }
            );
        });
    }

    const serviceworker =
        navigator.serviceWorker.controller ?? registration.active;

    await loadScript(new URL("scramjet/scramjet/scramjet.js", appRoot).href);
    await loadScript(new URL("scramjet/controller/controller.api.js", appRoot).href);

    const { Controller } = window.$scramjetController;

    const { default: LibcurlClient } = await import(
        new URL("transports/libcurltransport/index.mjs", appRoot).href
    );

    const transport = new LibcurlClient({
        wisp: resolveWispUrl("magic.unblock.blog")
    });

    const controller = new Controller({
        serviceworker,
        transport,

        config: {
            scramjetPath: new URL("scramjet/scramjet/scramjet.js", appRoot).href,
            injectPath: new URL("scramjet/controller/controller.inject.js", appRoot).href,
            wasmPath: new URL("scramjet/scramjet/scramjet.wasm", appRoot).href
        }
    });

    await controller.wait();

    return controller;
}

export { createController };
