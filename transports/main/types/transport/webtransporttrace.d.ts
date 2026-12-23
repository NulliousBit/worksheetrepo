/** the stages, in the order a session goes through them */
export type Stage = 'setup' | 'carrier' | 'udp' | 'quic' | 'h3' | 'page';
/** printable ASCII only, cut to `max` */
export declare function clean(text: unknown, max?: number): string;
/** a URL as a line may name it: its origin only */
export declare function originOf(url: string | URL): string;
/** one session's stages, told once it is up or has failed */
export declare class StageTrace {
    #private;
    readonly id: number;
    constructor(title: string);
    /** milliseconds since the trace began */
    get ms(): number;
    /** a stage that went as it should, or what it found */
    step(stage: Stage, text: string): void;
    /** the stage that failed (the first one told is the one named) */
    fail(stage: Stage, why: string): void;
    get failed(): Stage | null;
    /** the line, once: `up` (the session is up) or failed at the stage told */
    tell(outcome?: string): void;
}
/** a trace when the verbose mode is on and the minute's budget allows one, else null */
export declare function startTrace(title: string): StageTrace | null;
/** `0x48 (destination blocked ...)` */
export declare function wispReason(reason: number): string;
/** the stage a stomp-h3 handshake rejection names, and what it says of it */
export declare function handshakeStage(error: string): {
    stage: Stage;
    why: string;
};
