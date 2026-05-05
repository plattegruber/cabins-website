// Tiny WebAudio engine — generates short, fingerpicked-feeling acoustic loops
// so the play buttons actually do something. Each "track" is a different scale
// shape with the same arpeggio pattern.

type ScaleKey = 'spareRoom' | 'driveHome' | 'stillHere';

const SCALES: Record<ScaleKey, number[]> = {
	spareRoom: [220.0, 261.63, 329.63, 392.0, 440.0, 523.25],
	driveHome: [196.0, 246.94, 293.66, 369.99, 440.0, 493.88],
	stillHere: [174.61, 220.0, 261.63, 329.63, 392.0, 440.0]
};

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let activeNodes: AudioScheduledSourceNode[] = [];
let loopHandle: ReturnType<typeof setInterval> | null = null;
let scheduled = 0;
let startedAt = 0;

function ensureCtx(): AudioContext {
	if (!ctx) {
		const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
		ctx = new Ctor();
		master = ctx.createGain();
		master.gain.value = 0;
		master.connect(ctx.destination);
	}
	if (ctx.state === 'suspended') void ctx.resume();
	return ctx;
}

function pluck(freq: number, when: number, dur: number, gain = 0.18) {
	const c = ensureCtx();
	if (!master) return;

	const osc = c.createOscillator();
	const lp = c.createBiquadFilter();
	const g = c.createGain();
	osc.type = 'triangle';
	osc.frequency.value = freq;
	lp.type = 'lowpass';
	lp.frequency.value = 1800;
	lp.Q.value = 0.7;

	g.gain.setValueAtTime(0, when);
	g.gain.linearRampToValueAtTime(gain, when + 0.008);
	g.gain.exponentialRampToValueAtTime(0.0001, when + dur);

	osc.connect(lp).connect(g).connect(master);
	osc.start(when);
	osc.stop(when + dur + 0.05);

	const osc2 = c.createOscillator();
	const g2 = c.createGain();
	osc2.type = 'sine';
	osc2.frequency.value = freq * 2;
	g2.gain.setValueAtTime(0, when);
	g2.gain.linearRampToValueAtTime(gain * 0.35, when + 0.012);
	g2.gain.exponentialRampToValueAtTime(0.0001, when + dur * 0.7);
	osc2.connect(g2).connect(master);
	osc2.start(when);
	osc2.stop(when + dur);

	activeNodes.push(osc, osc2);
}

export function start(scaleKey: ScaleKey) {
	stop();
	const c = ensureCtx();
	if (!master) return;
	master.gain.cancelScheduledValues(c.currentTime);
	master.gain.setValueAtTime(master.gain.value, c.currentTime);
	master.gain.linearRampToValueAtTime(0.55, c.currentTime + 0.4);

	const scale = SCALES[scaleKey] ?? SCALES.spareRoom;
	startedAt = c.currentTime + 0.05;
	scheduled = startedAt;

	const beat = 0.36;
	const pattern = [0, 2, 4, 2, 1, 3, 4, 3];

	const schedule = () => {
		const lookahead = c.currentTime + 1.2;
		while (scheduled < lookahead) {
			const i = Math.round((scheduled - startedAt) / beat);
			const note = scale[pattern[i % pattern.length]];
			const detune = 1 + Math.sin(i * 0.7) * 0.0015;
			pluck(note * detune, scheduled, 1.6, 0.16);
			if (i % 4 === 0) pluck(scale[0] / 2, scheduled, 2.0, 0.1);
			scheduled += beat;
		}
	};
	schedule();
	loopHandle = setInterval(schedule, 600);
}

export function stop() {
	if (loopHandle) {
		clearInterval(loopHandle);
		loopHandle = null;
	}
	if (ctx && master) {
		master.gain.cancelScheduledValues(ctx.currentTime);
		master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
		master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.25);
	}
	for (const n of activeNodes) {
		try {
			n.stop();
		} catch {
			// already stopped
		}
	}
	activeNodes = [];
}
