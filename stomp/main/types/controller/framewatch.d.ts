/**
 * how long a controller frame that loaded has to answer: its script posts
 * its first message when it runs, before the frame's load event
 */
export declare const FRAME_ANSWER_MS = 5000;
/** how long it has to load at all */
export declare const FRAME_LOAD_MS = 60000;
/**
 * Watch the controller frame `element` until the returned stop() is
 * called (its first message came): `fail` gets a ControllerFrameError when
 * the browser reports the frame blocked, when it loaded and did not answer
 * within FRAME_ANSWER_MS, or when it did not load within FRAME_LOAD_MS.
 */
export declare function watchFrame(element: HTMLIFrameElement, fail: (error: Error) => void): () => void;
