/*
Backend Script built by Nulli (no AI used)
Based on https://github.com/Fracital/powerMouse/wiki/Install-into-an-existing-app#:~:text=main.js%2C%20loaded%20from%20index.html%20with%20%3Cscript%20type%3D%22module%22%20src%3D%22/main.js%22%3E%3C/script%3E%3A
@mercuryworkshop/epoxy-transport@$(npm view @sysce/stomp@nightly "devDependencies[@mercuryworkshop/epoxy-transport]") is recommended instead of normal epoxy
*/

const appRoot = new URL("../", import.meta.url);
const stompModulePath = "stomp/main".replace(/\/+$/, "");
const epoxyModulePath = "transports/epoxytransport".replace(/\/+$/, "");
const { SearchBuilder, StompController } = await import(
	new URL(`${stompModulePath}/controller.mjs`, appRoot).href
);
const { resolveWispUrl } = await import(
	new URL("transports/init.js", appRoot).href
);
const wispUrl = resolveWispUrl("magic.unblock.blog");


async function createController(){
const directory = new URL(`${stompModulePath}/`, appRoot).pathname;
const registration = await StompController.register(directory);

const controller = new StompController({
	serviceworker: registration,
	transport: {
		module: new URL(`${epoxyModulePath}/index.mjs`, appRoot).href,
		options: [{ wisp: wispUrl }],
	},
	directory,
	codec: 'xor',
	onOpen(url, frame) {},
	onRequest(info) {},
	errorPage: new URL("../error.html", import.meta.url).pathname,
});
await controller.wait();
return controller

}

export { createController };