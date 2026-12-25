/**
 * Musical ice. Every piece that lands plays the next note of a little tune.
 * All tunes use the five notes B♭ C D F G, the scale the background music is in, so nothing can sound wrong.
 */
interface Voice {
  name: string;
  /** Each partial: pitch ratio, loudness, seconds until it has faded */
  parts: ReadonlyArray<readonly [number, number, number]>;
  attack: number;
  /** Soft knock at the very start */
  knock: number;
  gain: number;
  /** Octave shift */
  oct?: number;
  /** Scale steps, 5 to an octave; 0 = B♭ */
  tune: readonly number[];
}
const string = (n: number, bright: number, len: number): Array<[number, number, number]> =>
  Array.from({ length: n }, (_, i) => [(i + 1) * (1 + 0.00035 * (i + 1) ** 2), 1 / (i + 1) ** bright, len / (1 + i * 0.55)]);

/** One instrument for each chapter */
export const VOICES: readonly Voice[] = [
  { name: 'Kalimba', parts: [[1, 1, 1.5], [2.01, 0.1, 0.6], [5.42, 0.2, 0.13], [8.9, 0.06, 0.05]], attack: 0.003, knock: 0.16, gain: 0.5, tune: [0, 2, 3, 5, 4, 3, 5, 7, 6, 5, 3, 5] },
  { name: 'Music Box', parts: [[1, 0.8, 2.0], [2, 0.16, 1.3], [3.01, 0.22, 0.9], [6.27, 0.13, 0.25], [9.1, 0.05, 0.08]], attack: 0.0015, knock: 0.05, gain: 0.36, oct: 1, tune: [3, 5, 4, 2, 3, 0, 2, 3, 5, 7, 5, 3] },
  { name: 'Marimba', parts: [[1, 1, 0.75], [3.93, 0.26, 0.2], [9.2, 0.07, 0.05]], attack: 0.003, knock: 0.22, gain: 0.62, tune: [0, 3, 2, 5, 3, 4, 7, 5, 3, 6, 5, 3] },
  { name: 'Harp', parts: string(9, 1.55, 2.1), attack: 0.004, knock: 0.05, gain: 0.44, tune: [0, 1, 2, 3, 5, 6, 7, 8, 7, 5, 3, 5] },
  { name: 'Steel Drum', parts: [[1, 1, 1.0], [2.0, 0.5, 0.8], [3.0, 0.2, 0.5], [4.12, 0.12, 0.3], [5.95, 0.05, 0.15]], attack: 0.006, knock: 0.1, gain: 0.52, tune: [5, 3, 5, 6, 5, 3, 2, 3, 5, 7, 6, 5] },
  { name: 'Hand Bells', parts: [[1, 0.8, 2.3], [2.0, 0.35, 1.5], [2.98, 0.2, 1.0], [4.2, 0.12, 0.5]], attack: 0.004, knock: 0.03, gain: 0.34, tune: [2, 3, 5, 3, 6, 5, 4, 3, 5, 7, 5, 8] },
  { name: 'Ice Glass', parts: [[1, 1, 2.4], [2.76, 0.24, 1.0], [5.4, 0.1, 0.35], [1.004, 0.45, 2.4]], attack: 0.010, knock: 0.02, gain: 0.42, oct: 1, tune: [0, 3, 5, 2, 4, 7, 3, 5, 8, 5, 7, 5] },
  { name: 'Neon Pluck', parts: string(12, 1.05, 0.95), attack: 0.003, knock: 0, gain: 0.55, tune: [0, 5, 3, 5, 2, 5, 4, 7, 5, 8, 7, 5] },
  { name: 'Soft Piano', parts: string(8, 1.9, 2.2), attack: 0.005, knock: 0.08, gain: 0.42, tune: [0, 2, 3, 4, 5, 7, 5, 4, 3, 5, 6, 5] },
];
const STEPS = [0, 2, 4, 7, 9];
const BASE = 698.456; // F5
const hz = (step: number): number => 466.164 * 2 ** (Math.floor(step / 5) + STEPS[((step % 5) + 5) % 5] / 12);

/** One long note with a bit of room around it. Worked out once, then only replayed at other speeds, which costs next to nothing. */
export function renderVoice(v: Voice, rate: number): Float32Array {
  const len = Math.floor(rate * 2.6);
  const dry = new Float32Array(len);
  const base = BASE * 2 ** Math.round(v.oct ?? 0);
  for (const [ratio, amp, fade] of v.parts) {
    if (base * ratio > rate * 0.42) continue;
    // A turning pointer instead of a sine per sample: much faster
    const w = (2 * Math.PI * base * ratio) / rate;
    const cw = Math.cos(w);
    const sw = Math.sin(w);
    const k = Math.exp(-5.2 / (fade * rate));
    let c = 1;
    let s = 0;
    let a = amp;
    const n = Math.min(len, Math.floor(fade * rate * 1.35));
    for (let i = 0; i < n; i++) {
      dry[i] += s * a;
      const t = c * cw - s * sw;
      s = c * sw + s * cw;
      c = t;
      a *= k;
    }
  }
  let low = 0;
  for (let i = 0; i < rate * 0.03; i++) {
    low += (Math.random() * 2 - 1 - low) * 0.22;
    dry[i] += low * v.knock * 3 * Math.exp((-i / rate) * 190);
  }
  const at = Math.max(1, Math.floor(v.attack * rate));
  for (let i = 0; i < at; i++) dry[i] *= i / at;
  // Small warm room: a few soft, dulled echoes
  const out = dry.slice();
  for (const [ms, g] of [[31, 0.2], [47, 0.17], [73, 0.14], [109, 0.12], [167, 0.09], [241, 0.07], [353, 0.05]]) {
    const d = Math.floor((ms / 1000) * rate);
    let lp = 0;
    for (let i = d; i < len; i++) {
      lp += (dry[i - d] - lp) * 0.35;
      out[i] += lp * g;
    }
  }
  let peak = 0.001;
  for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(out[i]));
  const end = Math.floor(rate * 0.25);
  for (let i = 0; i < len; i++) out[i] = (out[i] / peak) * Math.min(1, (len - i) / end);
  return out;
}

export class IceMusic {
  private readonly bufs = new Map<number, AudioBuffer>();
  private voice = 0;
  private step = 0;
  private freeAt = 0;

  /** New round: the tune starts from the top */
  begin(voice: number): void {
    this.voice = ((voice % VOICES.length) + VOICES.length) % VOICES.length;
    this.step = 0;
    this.freeAt = 0;
  }
  private buffer(ctx: AudioContext): AudioBuffer {
    let b = this.bufs.get(this.voice);
    if (!b) {
      const data = renderVoice(VOICES[this.voice], ctx.sampleRate);
      b = ctx.createBuffer(1, data.length, ctx.sampleRate);
      b.getChannelData(0).set(data);
      this.bufs.set(this.voice, b);
    }
    return b;
  }
  /** Gets the sound ready early, so the first plop is on time */
  warm(ctx: AudioContext): void {
    this.buffer(ctx);
  }
  /** A piece landed. Pieces that land together are spread into a quick run instead of a clump */
  land(ctx: AudioContext, out: AudioNode, force: number, pan: number): void {
    const now = ctx.currentTime;
    const at = Math.min(now + 0.5, Math.max(now, this.freeAt));
    this.freeAt = at + 0.085;
    const tune = VOICES[this.voice].tune;
    this.note(ctx, out, tune[this.step++ % tune.length], at, 0.62 + 0.38 * Math.min(1, force), pan);
  }
  /** Everything in with one clean twist: the tune ends itself, up and home */
  finish(ctx: AudioContext, out: AudioNode): number {
    const start = Math.max(ctx.currentTime, this.freeAt) + 0.13;
    [3, 5, 7, 8, 10].forEach((s, i) => this.note(ctx, out, s, start + i * 0.115, 0.5 + i * 0.07, (i - 2) * 0.18));
    [0, 5].forEach((s) => this.note(ctx, out, s, start + 4 * 0.115, 0.42, 0));
    this.freeAt = start + 0.8;
    return start + 0.6 - ctx.currentTime;
  }
  private note(ctx: AudioContext, out: AudioNode, step: number, at: number, loud: number, pan: number): void {
    const src = ctx.createBufferSource();
    src.buffer = this.buffer(ctx);
    src.playbackRate.value = hz(step) / BASE;
    const g = ctx.createGain();
    g.gain.value = VOICES[this.voice].gain * loud;
    src.connect(g);
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.6, Math.min(0.6, pan));
      g.connect(p);
      p.connect(out);
    } else g.connect(out);
    src.start(at);
  }
}

/** Moves any pitch to the closest note of the game's scale */
export function inKey(f: number): number {
  let best = f;
  let gap = 99;
  for (let s = -10; s <= 15; s++) {
    const d = Math.abs(Math.log2(f / hz(s)));
    if (d < gap) {
      gap = d;
      best = hz(s);
    }
  }
  return best;
}
