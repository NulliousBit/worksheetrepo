export declare class VirtualAudioRtcDOMException extends Error {
    readonly code: number;
    constructor(message?: string, name?: string);
}
export interface VirtualAudioRtcEventInit {
    bubbles?: boolean;
    cancelable?: boolean;
}
export declare class VirtualAudioRtcEvent {
    readonly type: string;
    readonly bubbles: boolean;
    readonly cancelable: boolean;
    readonly timeStamp: number;
    target: unknown;
    currentTarget: unknown;
    defaultPrevented: boolean;
    constructor(type: string, init?: VirtualAudioRtcEventInit);
    preventDefault(): void;
    stopPropagation(): void;
    stopImmediatePropagation(): void;
}
export type VirtualEventListenerCallback = ((event: VirtualAudioRtcEvent) => void) | {
    handleEvent(event: VirtualAudioRtcEvent): void;
};
export declare class VirtualAudioRtcEventTarget {
    #private;
    addEventListener(type: string, callback: VirtualEventListenerCallback | null | undefined, options?: boolean | {
        once?: boolean;
        capture?: boolean;
    }): void;
    removeEventListener(type: string, callback: VirtualEventListenerCallback | null | undefined): void;
    dispatchEvent(event: VirtualAudioRtcEvent): boolean;
}
export type VirtualAutomationRate = 'a-rate' | 'k-rate';
export interface VirtualAudioParamMutation {
    value: number;
    method: string;
    time?: number;
    timeConstant?: number;
}
export declare class VirtualAudioParam {
    #private;
    readonly defaultValue: number;
    readonly minValue: number;
    readonly maxValue: number;
    constructor(defaultValue: number, minValue?: number, maxValue?: number, automationRate?: VirtualAutomationRate, onMutate?: (info: VirtualAudioParamMutation) => void);
    get automationRate(): VirtualAutomationRate;
    set automationRate(rate: VirtualAutomationRate);
    get value(): number;
    set value(next: number);
    setValueAtTime(value: number, startTime: number): this;
    linearRampToValueAtTime(value: number, endTime: number): this;
    exponentialRampToValueAtTime(value: number, endTime: number): this;
    setTargetAtTime(target: number, startTime: number, timeConstant: number): this;
    setValueCurveAtTime(values: Float32Array | readonly number[], startTime: number, duration: number): this;
    cancelScheduledValues(cancelTime: number): this;
    cancelAndHoldAtTime(cancelTime: number): this;
}
export type VirtualChannelCountMode = 'max' | 'clamped-max' | 'explicit';
export type VirtualChannelInterpretation = 'speakers' | 'discrete';
export interface VirtualAudioBufferOptions {
    numberOfChannels?: number;
    length: number;
    sampleRate: number;
}
export declare class VirtualAudioBuffer {
    #private;
    readonly sampleRate: number;
    readonly length: number;
    readonly duration: number;
    readonly numberOfChannels: number;
    readonly _audioBufferId: number;
    constructor(options: VirtualAudioBufferOptions, bufferId?: number, hostDecoded?: boolean);
    getChannelData(channel: number): Float32Array;
    copyFromChannel(destination: Float32Array, channelNumber: number, bufferOffset?: number): void;
    copyToChannel(source: Float32Array, channelNumber: number, bufferOffset?: number): void;
}
export interface VirtualPeriodicWaveOptions {
    real?: Float32Array | readonly number[];
    imag?: Float32Array | readonly number[];
    disableNormalization?: boolean;
}
export declare class VirtualPeriodicWave {
    readonly _real: Float32Array;
    readonly _imag: Float32Array;
    readonly _disableNormalization: boolean;
    constructor(_context: VirtualBaseAudioContext, options?: VirtualPeriodicWaveOptions);
}
export interface VirtualAudioNodeOptions {
    channelCount?: number;
    channelCountMode?: VirtualChannelCountMode;
    channelInterpretation?: VirtualChannelInterpretation;
}
export declare class VirtualAudioNode extends VirtualAudioRtcEventTarget {
    #private;
    readonly context: VirtualBaseAudioContext;
    readonly numberOfInputs: number;
    readonly numberOfOutputs: number;
    readonly _audioNodeId: number;
    constructor(context: VirtualBaseAudioContext, numberOfInputs: number, numberOfOutputs: number, options?: VirtualAudioNodeOptions);
    get channelCount(): number;
    set channelCount(value: number);
    get channelCountMode(): VirtualChannelCountMode;
    set channelCountMode(mode: VirtualChannelCountMode);
    get channelInterpretation(): VirtualChannelInterpretation;
    set channelInterpretation(interp: VirtualChannelInterpretation);
    connect(destinationNode: VirtualAudioNode, output?: number, input?: number): VirtualAudioNode;
    connect(destinationParam: VirtualAudioParam, output?: number): void;
    disconnect(): void;
    disconnect(output: number): void;
    disconnect(destinationNode: VirtualAudioNode, output?: number, input?: number): void;
    disconnect(destinationParam: VirtualAudioParam, output?: number): void;
}
export declare class VirtualAudioDestinationNode extends VirtualAudioNode {
    readonly maxChannelCount: number;
    constructor(context: VirtualBaseAudioContext, maxChannelCount?: number);
}
export interface VirtualGainOptions extends VirtualAudioNodeOptions {
    gain?: number;
}
export declare class VirtualGainNode extends VirtualAudioNode {
    readonly gain: VirtualAudioParam;
    constructor(context: VirtualBaseAudioContext, options?: VirtualGainOptions);
    protected _process(numChannels: number, length: number, sampleRate: number, startTime: number, cache: Map<VirtualAudioNode, Float32Array[]>, visiting: Set<VirtualAudioNode>): Float32Array[];
}
export interface VirtualStereoPannerOptions extends VirtualAudioNodeOptions {
    pan?: number;
}
export declare class VirtualStereoPannerNode extends VirtualAudioNode {
    readonly pan: VirtualAudioParam;
    constructor(context: VirtualBaseAudioContext, options?: VirtualStereoPannerOptions);
    protected _process(numChannels: number, length: number, sampleRate: number, startTime: number, cache: Map<VirtualAudioNode, Float32Array[]>, visiting: Set<VirtualAudioNode>): Float32Array[];
}
export type VirtualPanningModelType = 'equalpower' | 'HRTF';
export type VirtualDistanceModelType = 'linear' | 'inverse' | 'exponential';
export interface VirtualPannerOptions extends VirtualAudioNodeOptions {
    panningModel?: VirtualPanningModelType;
    distanceModel?: VirtualDistanceModelType;
    positionX?: number;
    positionY?: number;
    positionZ?: number;
    orientationX?: number;
    orientationY?: number;
    orientationZ?: number;
    refDistance?: number;
    maxDistance?: number;
    rolloffFactor?: number;
    coneInnerAngle?: number;
    coneOuterAngle?: number;
    coneOuterGain?: number;
}
export declare class VirtualPannerNode extends VirtualAudioNode {
    #private;
    readonly positionX: VirtualAudioParam;
    readonly positionY: VirtualAudioParam;
    readonly positionZ: VirtualAudioParam;
    readonly orientationX: VirtualAudioParam;
    readonly orientationY: VirtualAudioParam;
    readonly orientationZ: VirtualAudioParam;
    constructor(context: VirtualBaseAudioContext, options?: VirtualPannerOptions);
    get panningModel(): VirtualPanningModelType;
    set panningModel(v: VirtualPanningModelType);
    get distanceModel(): VirtualDistanceModelType;
    set distanceModel(v: VirtualDistanceModelType);
    get refDistance(): number;
    set refDistance(v: number);
    get maxDistance(): number;
    set maxDistance(v: number);
    get rolloffFactor(): number;
    set rolloffFactor(v: number);
    get coneInnerAngle(): number;
    set coneInnerAngle(v: number);
    get coneOuterAngle(): number;
    set coneOuterAngle(v: number);
    get coneOuterGain(): number;
    set coneOuterGain(v: number);
    setPosition(x: number, y: number, z: number): void;
    setOrientation(x: number, y: number, z: number): void;
}
export declare class VirtualAudioScheduledSourceNode extends VirtualAudioNode {
    onended: ((event: VirtualAudioRtcEvent) => void) | null;
    protected _started: boolean;
    protected _startTime: number;
    protected _stopTime: number;
    protected _endedDispatched: boolean;
    constructor(context: VirtualBaseAudioContext, options?: VirtualAudioNodeOptions);
    start(when?: number): void;
    stop(when?: number): void;
}
export type VirtualOscillatorType = 'sine' | 'square' | 'sawtooth' | 'triangle' | 'custom';
export interface VirtualOscillatorOptions extends VirtualAudioNodeOptions {
    type?: VirtualOscillatorType;
    frequency?: number;
    detune?: number;
    periodicWave?: VirtualPeriodicWave;
}
export declare class VirtualOscillatorNode extends VirtualAudioScheduledSourceNode {
    #private;
    readonly frequency: VirtualAudioParam;
    readonly detune: VirtualAudioParam;
    constructor(context: VirtualBaseAudioContext, options?: VirtualOscillatorOptions);
    get type(): VirtualOscillatorType;
    set type(value: VirtualOscillatorType);
    setPeriodicWave(periodicWave: VirtualPeriodicWave): void;
    start(when?: number): void;
    stop(when?: number): void;
    protected _process(numChannels: number, length: number, sampleRate: number, startTime: number): Float32Array[];
}
export interface VirtualAudioBufferSourceOptions extends VirtualAudioNodeOptions {
    buffer?: VirtualAudioBuffer | null;
    detune?: number;
    loop?: boolean;
    loopEnd?: number;
    loopStart?: number;
    playbackRate?: number;
}
export declare class VirtualAudioBufferSourceNode extends VirtualAudioScheduledSourceNode {
    #private;
    buffer: VirtualAudioBuffer | null;
    readonly playbackRate: VirtualAudioParam;
    readonly detune: VirtualAudioParam;
    loop: boolean;
    loopStart: number;
    loopEnd: number;
    constructor(context: VirtualBaseAudioContext, options?: VirtualAudioBufferSourceOptions);
    start(when?: number, offset?: number, duration?: number): void;
    stop(when?: number): void;
    protected _process(numChannels: number, length: number, sampleRate: number, startTime: number): Float32Array[];
}
export interface VirtualAudioProcessingEventInit extends VirtualAudioRtcEventInit {
    playbackTime: number;
    inputBuffer: VirtualAudioBuffer;
    outputBuffer: VirtualAudioBuffer;
}
export declare class VirtualAudioProcessingEvent extends VirtualAudioRtcEvent {
    readonly playbackTime: number;
    readonly inputBuffer: VirtualAudioBuffer;
    readonly outputBuffer: VirtualAudioBuffer;
    constructor(type: string, init: VirtualAudioProcessingEventInit);
}
export declare class VirtualScriptProcessorNode extends VirtualAudioNode {
    #private;
    readonly bufferSize: number;
    onaudioprocess: ((event: VirtualAudioProcessingEvent) => void) | null;
    constructor(context: VirtualBaseAudioContext, bufferSize?: number, numberOfInputChannels?: number, numberOfOutputChannels?: number);
    protected _process(numChannels: number, length: number, sampleRate: number, startTime: number, cache: Map<VirtualAudioNode, Float32Array[]>, visiting: Set<VirtualAudioNode>): Float32Array[];
}
export interface VirtualAnalyserOptions extends VirtualAudioNodeOptions {
    fftSize?: number;
    maxDecibels?: number;
    minDecibels?: number;
    smoothingTimeConstant?: number;
}
export declare class VirtualAnalyserNode extends VirtualAudioNode {
    #private;
    constructor(context: VirtualBaseAudioContext, options?: VirtualAnalyserOptions);
    get fftSize(): number;
    set fftSize(value: number);
    get frequencyBinCount(): number;
    get minDecibels(): number;
    set minDecibels(value: number);
    get maxDecibels(): number;
    set maxDecibels(value: number);
    get smoothingTimeConstant(): number;
    set smoothingTimeConstant(value: number);
    getFloatTimeDomainData(array: Float32Array): void;
    getByteTimeDomainData(array: Uint8Array): void;
    getFloatFrequencyData(array: Float32Array): void;
    getByteFrequencyData(array: Uint8Array): void;
    protected _process(numChannels: number, length: number, sampleRate: number, startTime: number, cache: Map<VirtualAudioNode, Float32Array[]>, visiting: Set<VirtualAudioNode>): Float32Array[];
}
export type VirtualBiquadFilterType = 'lowpass' | 'highpass' | 'bandpass' | 'lowshelf' | 'highshelf' | 'peaking' | 'notch' | 'allpass';
export interface VirtualBiquadFilterOptions extends VirtualAudioNodeOptions {
    type?: VirtualBiquadFilterType;
    Q?: number;
    detune?: number;
    frequency?: number;
    gain?: number;
}
export declare class VirtualBiquadFilterNode extends VirtualAudioNode {
    #private;
    readonly frequency: VirtualAudioParam;
    readonly detune: VirtualAudioParam;
    readonly Q: VirtualAudioParam;
    readonly gain: VirtualAudioParam;
    constructor(context: VirtualBaseAudioContext, options?: VirtualBiquadFilterOptions);
    get type(): VirtualBiquadFilterType;
    set type(value: VirtualBiquadFilterType);
    getFrequencyResponse(frequencyHz: Float32Array, magResponse: Float32Array, phaseResponse: Float32Array): void;
    protected _process(numChannels: number, length: number, sampleRate: number, startTime: number, cache: Map<VirtualAudioNode, Float32Array[]>, visiting: Set<VirtualAudioNode>): Float32Array[];
}
export type VirtualAudioContextState = 'suspended' | 'running' | 'closed';
export declare class VirtualOfflineAudioCompletionEvent extends VirtualAudioRtcEvent {
    readonly renderedBuffer: VirtualAudioBuffer;
    constructor(renderedBuffer: VirtualAudioBuffer);
}
export declare class VirtualBaseAudioContext extends VirtualAudioRtcEventTarget {
    #private;
    readonly destination: VirtualAudioDestinationNode;
    readonly sampleRate: number;
    readonly _audioCtxId: number;
    onstatechange: ((event: VirtualAudioRtcEvent) => void) | null;
    protected _state: VirtualAudioContextState;
    protected _currentTime: number;
    constructor(sampleRate?: number, maxChannelCount?: number);
    get state(): VirtualAudioContextState;
    get currentTime(): number;
    createBuffer(numberOfChannels: number, length: number, sampleRate: number): VirtualAudioBuffer;
    createBufferSource(): VirtualAudioBufferSourceNode;
    createGain(): VirtualGainNode;
    createStereoPanner(): VirtualStereoPannerNode;
    createPanner(): VirtualPannerNode;
    createOscillator(): VirtualOscillatorNode;
    createAnalyser(): VirtualAnalyserNode;
    createBiquadFilter(): VirtualBiquadFilterNode;
    createScriptProcessor(bufferSize?: number, numberOfInputChannels?: number, numberOfOutputChannels?: number): VirtualScriptProcessorNode;
    createPeriodicWave(real: Float32Array | readonly number[], imag: Float32Array | readonly number[], constraints?: {
        disableNormalization?: boolean;
    }): VirtualPeriodicWave;
    decodeAudioData(audioData: ArrayBuffer, successCallback?: (decodedData: VirtualAudioBuffer) => void, errorCallback?: (error: Error) => void): Promise<VirtualAudioBuffer>;
}
export interface VirtualAudioContextOptions {
    sampleRate?: number;
    latencyHint?: 'balanced' | 'interactive' | 'playback' | number;
    onHostCommand?: (cmd: Record<string, unknown>, transfer?: Transferable[]) => void;
    onHostDecode?: (ctxId: number, bufferId: number, data: ArrayBuffer) => Promise<VirtualAudioBuffer | null>;
}
export declare class VirtualAudioContext extends VirtualBaseAudioContext {
    #private;
    readonly baseLatency: number;
    readonly outputLatency: number;
    readonly _audioCtxId: number;
    constructor(options?: VirtualAudioContextOptions);
    decodeAudioData(audioData: ArrayBuffer, successCallback?: (decodedData: VirtualAudioBuffer) => void, errorCallback?: (error: Error) => void): Promise<VirtualAudioBuffer>;
    resume(): Promise<void>;
    suspend(): Promise<void>;
    close(): Promise<void>;
    getOutputTimestamp(): {
        contextTime: number;
        performanceTime: number;
    };
    advanceTime(seconds: number): void;
}
export interface VirtualOfflineAudioContextOptions {
    numberOfChannels?: number;
    length: number;
    sampleRate: number;
}
export declare class VirtualOfflineAudioContext extends VirtualBaseAudioContext {
    #private;
    readonly length: number;
    oncomplete: ((event: VirtualOfflineAudioCompletionEvent) => void) | null;
    constructor(options: VirtualOfflineAudioContextOptions);
    constructor(numberOfChannels: number, length: number, sampleRate: number);
    startRendering(): Promise<VirtualAudioBuffer>;
    suspend(suspendTime: number): Promise<void>;
    resume(): Promise<void>;
}
export type VirtualMediaStreamTrackKind = 'audio' | 'video';
export type VirtualMediaStreamTrackState = 'live' | 'ended';
export interface VirtualMediaStreamTrackInit {
    id?: string;
    kind?: VirtualMediaStreamTrackKind;
    label?: string;
    enabled?: boolean;
    muted?: boolean;
    contentHint?: string;
    settings?: Record<string, unknown>;
    constraints?: Record<string, unknown>;
}
export declare class VirtualMediaStreamTrack extends VirtualAudioRtcEventTarget {
    #private;
    readonly id: string;
    readonly kind: VirtualMediaStreamTrackKind;
    readonly label: string;
    enabled: boolean;
    contentHint: string;
    onended: ((event: VirtualAudioRtcEvent) => void) | null;
    onmute: ((event: VirtualAudioRtcEvent) => void) | null;
    onunmute: ((event: VirtualAudioRtcEvent) => void) | null;
    constructor(init?: VirtualMediaStreamTrackInit);
    get muted(): boolean;
    get readyState(): VirtualMediaStreamTrackState;
    stop(): void;
    clone(): VirtualMediaStreamTrack;
    getCapabilities(): Record<string, unknown>;
    getConstraints(): Record<string, unknown>;
    getSettings(): Record<string, unknown>;
    applyConstraints(constraints?: Record<string, unknown>): Promise<void>;
}
export declare class VirtualMediaStreamTrackEvent extends VirtualAudioRtcEvent {
    readonly track: VirtualMediaStreamTrack;
    constructor(type: string, init: {
        track: VirtualMediaStreamTrack;
    });
}
export declare class VirtualMediaStream extends VirtualAudioRtcEventTarget {
    #private;
    readonly id: string;
    onaddtrack: ((event: VirtualMediaStreamTrackEvent) => void) | null;
    onremovetrack: ((event: VirtualMediaStreamTrackEvent) => void) | null;
    onactive: ((event: VirtualAudioRtcEvent) => void) | null;
    oninactive: ((event: VirtualAudioRtcEvent) => void) | null;
    constructor(streamOrTracks?: VirtualMediaStream | readonly VirtualMediaStreamTrack[]);
    get active(): boolean;
    getTracks(): VirtualMediaStreamTrack[];
    getAudioTracks(): VirtualMediaStreamTrack[];
    getVideoTracks(): VirtualMediaStreamTrack[];
    getTrackById(trackId: string): VirtualMediaStreamTrack | null;
    addTrack(track: VirtualMediaStreamTrack): void;
    removeTrack(track: VirtualMediaStreamTrack): void;
    clone(): VirtualMediaStream;
}
export type VirtualRTCSdpType = 'offer' | 'pranswer' | 'answer' | 'rollback';
export interface VirtualRTCSessionDescriptionInit {
    type: VirtualRTCSdpType;
    sdp?: string;
}
export declare class VirtualRTCSessionDescription {
    readonly type: VirtualRTCSdpType;
    readonly sdp: string;
    constructor(init: VirtualRTCSessionDescriptionInit);
    toJSON(): {
        type: VirtualRTCSdpType;
        sdp: string;
    };
}
export interface VirtualRTCIceCandidateInit {
    candidate?: string;
    sdpMid?: string | null;
    sdpMLineIndex?: number | null;
    usernameFragment?: string | null;
}
export declare class VirtualRTCIceCandidate {
    readonly candidate: string;
    readonly sdpMid: string | null;
    readonly sdpMLineIndex: number | null;
    readonly usernameFragment: string | null;
    readonly foundation: string | null;
    readonly component: 'rtp' | 'rtcp' | null;
    readonly priority: number | null;
    readonly address: string | null;
    readonly protocol: 'udp' | 'tcp' | null;
    readonly port: number | null;
    readonly type: 'host' | 'srflx' | 'prflx' | 'relay' | null;
    readonly tcpType: 'active' | 'passive' | 'so' | null;
    readonly relatedAddress: string | null;
    readonly relatedPort: number | null;
    constructor(init?: VirtualRTCIceCandidateInit);
    toJSON(): VirtualRTCIceCandidateInit;
}
export type VirtualRTCDataChannelState = 'connecting' | 'open' | 'closing' | 'closed';
export interface VirtualRTCDataChannelInit {
    ordered?: boolean;
    maxPacketLifeTime?: number | null;
    maxRetransmits?: number | null;
    protocol?: string;
    negotiated?: boolean;
    id?: number | null;
}
export declare class VirtualRTCMessageEvent extends VirtualAudioRtcEvent {
    readonly data: string | ArrayBuffer;
    constructor(data: string | ArrayBuffer);
}
export declare class VirtualRTCDataChannel extends VirtualAudioRtcEventTarget {
    #private;
    readonly label: string;
    readonly ordered: boolean;
    readonly maxPacketLifeTime: number | null;
    readonly maxRetransmits: number | null;
    readonly protocol: string;
    readonly negotiated: boolean;
    readonly id: number | null;
    binaryType: 'blob' | 'arraybuffer';
    bufferedAmountLowThreshold: number;
    onopen: ((event: VirtualAudioRtcEvent) => void) | null;
    onclosing: ((event: VirtualAudioRtcEvent) => void) | null;
    onclose: ((event: VirtualAudioRtcEvent) => void) | null;
    onmessage: ((event: VirtualRTCMessageEvent) => void) | null;
    onerror: ((event: VirtualAudioRtcEvent) => void) | null;
    onbufferedamountlow: ((event: VirtualAudioRtcEvent) => void) | null;
    constructor(label: string, init?: VirtualRTCDataChannelInit);
    get readyState(): VirtualRTCDataChannelState;
    get bufferedAmount(): number;
    send(data: string | ArrayBuffer | ArrayBufferView): void;
    close(): void;
}
export declare class VirtualRTCDataChannelEvent extends VirtualAudioRtcEvent {
    readonly channel: VirtualRTCDataChannel;
    constructor(type: string, init: {
        channel: VirtualRTCDataChannel;
    });
}
export declare class VirtualRTCPeerConnectionIceEvent extends VirtualAudioRtcEvent {
    readonly candidate: VirtualRTCIceCandidate | null;
    constructor(type: string, init?: {
        candidate?: VirtualRTCIceCandidate | null;
    });
}
export declare class VirtualRTCRtpSender {
    #private;
    track: VirtualMediaStreamTrack | null;
    constructor(track: VirtualMediaStreamTrack | null, streams?: VirtualMediaStream[]);
    replaceTrack(withTrack: VirtualMediaStreamTrack | null): Promise<void>;
    getParameters(): Record<string, unknown>;
    setParameters(parameters: Record<string, unknown>): Promise<void>;
    setStreams(...streams: VirtualMediaStream[]): void;
    getStats(): Promise<Map<string, Record<string, unknown>>>;
}
export declare class VirtualRTCRtpReceiver {
    #private;
    readonly track: VirtualMediaStreamTrack;
    constructor(track: VirtualMediaStreamTrack);
    getParameters(): Record<string, unknown>;
    getContributingSources(): unknown[];
    getSynchronizationSources(): unknown[];
    getStats(): Promise<Map<string, Record<string, unknown>>>;
}
export declare class VirtualRTCTrackEvent extends VirtualAudioRtcEvent {
    readonly receiver: VirtualRTCRtpReceiver;
    readonly track: VirtualMediaStreamTrack;
    readonly streams: readonly VirtualMediaStream[];
    constructor(type: string, init: {
        receiver: VirtualRTCRtpReceiver;
        track: VirtualMediaStreamTrack;
        streams?: readonly VirtualMediaStream[];
    });
}
export type VirtualRTCSignalingState = 'stable' | 'have-local-offer' | 'have-remote-offer' | 'have-local-pranswer' | 'have-remote-pranswer' | 'closed';
export type VirtualRTCIceGatheringState = 'new' | 'gathering' | 'complete';
export type VirtualRTCIceConnectionState = 'new' | 'checking' | 'connected' | 'completed' | 'failed' | 'disconnected' | 'closed';
export type VirtualRTCPeerConnectionState = 'new' | 'connecting' | 'connected' | 'disconnected' | 'failed' | 'closed';
export declare class VirtualRTCSignalingContext {
    #private;
    register(token: string, pc: VirtualRTCPeerConnection): void;
    lookup(token: string): VirtualRTCPeerConnection | null;
    unregister(token: string): void;
}
export interface VirtualRTCConfiguration {
    iceServers?: Array<{
        urls: string | string[];
        username?: string;
        credential?: string;
    }>;
    iceTransportPolicy?: 'all' | 'relay';
    bundlePolicy?: 'balanced' | 'max-compat' | 'max-bundle';
    rtcpMuxPolicy?: 'require';
    signalingContext?: VirtualRTCSignalingContext;
}
export declare class VirtualRTCPeerConnection extends VirtualAudioRtcEventTarget {
    #private;
    onconnectionstatechange: ((event: VirtualAudioRtcEvent) => void) | null;
    ondatachannel: ((event: VirtualRTCDataChannelEvent) => void) | null;
    onicecandidate: ((event: VirtualRTCPeerConnectionIceEvent) => void) | null;
    onicecandidateerror: ((event: VirtualAudioRtcEvent) => void) | null;
    oniceconnectionstatechange: ((event: VirtualAudioRtcEvent) => void) | null;
    onicegatheringstatechange: ((event: VirtualAudioRtcEvent) => void) | null;
    onnegotiationneeded: ((event: VirtualAudioRtcEvent) => void) | null;
    onsignalingstatechange: ((event: VirtualAudioRtcEvent) => void) | null;
    ontrack: ((event: VirtualRTCTrackEvent) => void) | null;
    constructor(configuration?: VirtualRTCConfiguration);
    get signalingState(): VirtualRTCSignalingState;
    get iceGatheringState(): VirtualRTCIceGatheringState;
    get iceConnectionState(): VirtualRTCIceConnectionState;
    get connectionState(): VirtualRTCPeerConnectionState;
    get canTrickleIceCandidates(): boolean | null;
    get currentLocalDescription(): VirtualRTCSessionDescription | null;
    get pendingLocalDescription(): VirtualRTCSessionDescription | null;
    get localDescription(): VirtualRTCSessionDescription | null;
    get currentRemoteDescription(): VirtualRTCSessionDescription | null;
    get pendingRemoteDescription(): VirtualRTCSessionDescription | null;
    get remoteDescription(): VirtualRTCSessionDescription | null;
    getConfiguration(): VirtualRTCConfiguration;
    setConfiguration(configuration?: VirtualRTCConfiguration): void;
    createOffer(): Promise<VirtualRTCSessionDescription>;
    createAnswer(): Promise<VirtualRTCSessionDescription>;
    setLocalDescription(description?: VirtualRTCSessionDescriptionInit): Promise<void>;
    setRemoteDescription(description: VirtualRTCSessionDescriptionInit): Promise<void>;
    addIceCandidate(candidate?: VirtualRTCIceCandidate | VirtualRTCIceCandidateInit | null): Promise<void>;
    createDataChannel(label: string, options?: VirtualRTCDataChannelInit): VirtualRTCDataChannel;
    addTrack(track: VirtualMediaStreamTrack, ...streams: VirtualMediaStream[]): VirtualRTCRtpSender;
    removeTrack(sender: VirtualRTCRtpSender): void;
    getSenders(): VirtualRTCRtpSender[];
    getReceivers(): VirtualRTCRtpReceiver[];
    restartIce(): void;
    getStats(selector?: VirtualMediaStreamTrack | null): Promise<Map<string, Record<string, unknown>>>;
    close(): void;
}
export declare class VirtualMediaBlob {
    #private;
    readonly size: number;
    readonly type: string;
    constructor(parts?: Array<Uint8Array | string>, type?: string);
    arrayBuffer(): Promise<ArrayBuffer>;
    bytes(): Promise<Uint8Array>;
    text(): Promise<string>;
    slice(start?: number, end?: number, contentType?: string): VirtualMediaBlob;
}
export declare class VirtualBlobEvent extends VirtualAudioRtcEvent {
    readonly data: VirtualMediaBlob;
    readonly timecode: number;
    constructor(type: string, init: {
        data: VirtualMediaBlob;
        timecode?: number;
    });
}
export type VirtualRecordingState = 'inactive' | 'recording' | 'paused';
export interface VirtualMediaRecorderOptions {
    mimeType?: string;
    audioBitsPerSecond?: number;
    videoBitsPerSecond?: number;
    bitsPerSecond?: number;
}
export declare class VirtualMediaRecorder extends VirtualAudioRtcEventTarget {
    #private;
    readonly stream: VirtualMediaStream;
    readonly mimeType: string;
    readonly videoBitsPerSecond: number;
    readonly audioBitsPerSecond: number;
    ondataavailable: ((event: VirtualBlobEvent) => void) | null;
    onerror: ((event: VirtualAudioRtcEvent) => void) | null;
    onpause: ((event: VirtualAudioRtcEvent) => void) | null;
    onresume: ((event: VirtualAudioRtcEvent) => void) | null;
    onstart: ((event: VirtualAudioRtcEvent) => void) | null;
    onstop: ((event: VirtualAudioRtcEvent) => void) | null;
    static isTypeSupported(mimeType: string): boolean;
    constructor(stream: VirtualMediaStream, options?: VirtualMediaRecorderOptions);
    get state(): VirtualRecordingState;
    start(timeslice?: number): void;
    pause(): void;
    resume(): void;
    requestData(): void;
    stop(): void;
}
