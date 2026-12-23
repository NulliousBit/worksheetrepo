// This portion was heavily Vibe-Coded. I will completely overhaul this code once I have finished the Base.

const appRoot = new URL("../", self.location.href);
importScripts(new URL("scramjet/controller/controller.sw.js", appRoot).href);

addEventListener("fetch", (e) => {
    if ($scramjetController.shouldRoute(e)) {
        e.respondWith($scramjetController.route(e));
    }
});