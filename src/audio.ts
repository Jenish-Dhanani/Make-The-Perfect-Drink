import { IceMusic, inKey } from './music';
import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundEngine {
  private readonly manager: AudioManager;
  private noiseBuffer: AudioBuffer | null = null;
  private bgmStarted = false;
  private lastCreakMs = 0;
  private lastClinkMs = 0;
  private lastRimChimeMs = 0;
  private lastThudMs = 0;
  private lastIceTapMs = 0;
  private lastFizzMs = 0;
  private clinkBurstCount = 0;
  private lastAnyClinkMs = 0;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.85,
      muteStorageKey: 'pop_the_tray_muted',
      defaultSfxMinGapMs: 28,
    });
  }

  public async preload(): Promise<void> {
    await this.manager.load({
      bgm: 'assets/audio/bgm_cozy.mp3',
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    this.ensureNoiseBuffer();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.28, fadeMs: 700 });
    }
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  public toggleMute(): boolean {
    this.manager.unlock();
    const muted = this.manager.toggleMute();
    if (!muted && !this.bgmStarted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }

  public setPageHidden(hidden: boolean): void {
    const ctx = this.manager.context;
    if (!ctx) return;
    if (hidden) {
      if (ctx.state === 'running') {
        ctx.suspend().catch(() => undefined);
      }
    } else if (!this.manager.isMuted() && ctx.state === 'suspended') {
      ctx.resume().catch(() => undefined);
    }
  }

  private ensureNoiseBuffer(): AudioBuffer | null {
    const ctx = this.manager.context;
    if (!ctx) return null;
    if (this.noiseBuffer) return this.noiseBuffer;

    const length = Math.floor(ctx.sampleRate * 1.0);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private getReadyAudio(): { ctx: AudioContext; out: GainNode } | null {
    if (this.manager.isMuted()) return null;
    const ctx = this.manager.context;
    const out = this.manager.sfxGain;
    if (!ctx || !out || ctx.state === 'suspended') return null;
    return { ctx, out };
  }

  /** Soft silicone rubber stretch / flex creak */
  public playRubberCreak(effort: number, rate: number): void {
    const nowMs = performance.now();
    if (nowMs - this.lastCreakMs < 95) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;

    this.lastCreakMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const dur = 0.085 + Math.min(0.08, rate * 0.03);
    const vol = Math.min(0.22, 0.04 + effort * 0.1 + rate * 0.06);

    // Filtered friction band
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const baseFreq = 260 + effort * 240 + Math.random() * 55;
    filter.frequency.setValueAtTime(baseFreq, t);
    filter.frequency.exponentialRampToValueAtTime(baseFreq * (1.22 + Math.random() * 0.15), t + dur);
    filter.Q.value = 5.5;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(t, Math.random() * 0.25, dur + 0.02);

    // Subtle low rubbery body tone
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(115 + effort * 45, t);
    osc.frequency.exponentialRampToValueAtTime(155 + effort * 65, t + dur);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.0001, t);
    oscGain.gain.linearRampToValueAtTime(vol * 0.35, t + 0.015);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(oscGain);
    oscGain.connect(out);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  }

  /** Crisp amplified ice crack + silicone pop snap */
  public playIcePop(aggressive = false): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;

    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const pitchVar = 0.92 + Math.random() * 0.22;

    // 1. Crisp crystalline crack burst
    const crack = ctx.createBufferSource();
    crack.buffer = noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime((aggressive ? 3600 : 2900) * pitchVar, t);
    hp.Q.value = 1.8;

    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(0.0001, t);
    crackGain.gain.linearRampToValueAtTime(aggressive ? 0.5 : 0.38, t + 0.004);
    crackGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

    crack.connect(hp);
    hp.connect(crackGain);
    crackGain.connect(out);
    crack.start(t, Math.random() * 0.2, 0.065);

    // 2. Tactile silicone cavity "pop" pitch chirp
    const popOsc = ctx.createOscillator();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(240 * pitchVar, t);
    popOsc.frequency.exponentialRampToValueAtTime((aggressive ? 760 : 590) * pitchVar, t + 0.042);

    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(0.0001, t);
    popGain.gain.linearRampToValueAtTime(0.32, t + 0.005);
    popGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.062);

    popOsc.connect(popGain);
    popGain.connect(out);
    popOsc.start(t);
    popOsc.stop(t + 0.07);

    // 3. Subtle bright ice shimmer ping
    const ping = ctx.createOscillator();
    ping.type = 'sine';
    ping.frequency.setValueAtTime(4150 * pitchVar, t + 0.003);
    const pingGain = ctx.createGain();
    pingGain.gain.setValueAtTime(0.0001, t + 0.003);
    pingGain.gain.linearRampToValueAtTime(0.11, t + 0.008);
    pingGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);

    ping.connect(pingGain);
    pingGain.connect(out);
    ping.start(t + 0.003);
    ping.stop(t + 0.1);
  }

  /** Subtle micro-crack when a cube strains in its cavity without popping */
  public playMicroStrain(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(2200 + Math.random() * 900, t);
    osc.frequency.exponentialRampToValueAtTime(1100, t + 0.025);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.07, t + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.035);
  }

  /** Softly attenuates rapid clink bursts so 4-6 cubes landing together stay crisp without clipping */
  private computeClinkBurstGain(nowMs: number): number {
    if (nowMs - this.lastAnyClinkMs < 190) {
      this.clinkBurstCount = Math.min(6, this.clinkBurstCount + 1);
    } else {
      this.clinkBurstCount = 0;
    }
    this.lastAnyClinkMs = nowMs;
    return 1 / (1 + this.clinkBurstCount * 0.14);
  }

  /** Delicate crystal glass-rim chime or inner glass-wall clink when ice hits or lands in the glass */
  public playGlassClink(impactSpeed: number, isRim = false, fillRatio = 0): void {
    const nowMs = performance.now();
    const minGap = isRim ? 62 : 52;
    if (isRim) {
      if (nowMs - this.lastRimChimeMs < minGap || nowMs - this.lastClinkMs < 26) return;
    } else {
      if (nowMs - this.lastClinkMs < minGap) return;
    }
    const ready = this.getReadyAudio();
    if (!ready) return;

    if (isRim) this.lastRimChimeMs = nowMs;
    this.lastClinkMs = nowMs;
    const burstDuck = this.computeClinkBurstGain(nowMs);

    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const clampedFill = Math.min(1, Math.max(0, fillRatio));
    const velNorm = Math.min(1, Math.max(0, (impactSpeed - 0.3) / 5.2));
    const strength = (0.16 + velNorm * 0.84) * burstDuck;

    // Velocity slightly lifts pitch; fuller glass gently deepens resonance
    const pitchMul =
      (1 + velNorm * 0.075) *
      (1 - clampedFill * 0.065) *
      (0.965 + Math.random() * 0.07);

    // 1. Crisp glass-contact transient click
    const noiseBuf = this.ensureNoiseBuffer();
    if (noiseBuf) {
      const click = ctx.createBufferSource();
      click.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime((isRim ? 5800 : 4600) * pitchMul, t);
      bp.Q.value = 2.6;

      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(0.0001, t);
      cGain.gain.linearRampToValueAtTime((isRim ? 0.11 : 0.095) * strength, t + 0.0018);
      cGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.015);

      click.connect(bp);
      bp.connect(cGain);
      cGain.connect(out);
      click.start(t, Math.random() * 0.2, 0.022);
    }

    // 2. Delicate tuned glass partials (bell-like rim chime vs warm inner wall resonance)
    const partials = isRim
      ? [
          { freq: 2360 * pitchMul, amp: 0.21 * strength, decay: 0.34 },
          { freq: 4180 * pitchMul, amp: 0.135 * strength, decay: 0.22 },
          { freq: 6240 * pitchMul, amp: 0.065 * strength, decay: 0.12 },
        ]
      : [
          { freq: 1890 * pitchMul, amp: 0.22 * strength, decay: 0.25 - clampedFill * 0.04 },
          { freq: 3240 * pitchMul, amp: 0.135 * strength, decay: 0.17 - clampedFill * 0.03 },
          { freq: 5060 * pitchMul, amp: 0.065 * strength, decay: 0.095 },
        ];

    for (const p of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(p.amp, t + 0.0025);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + p.decay);

      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + p.decay + 0.02);
    }
  }

  /** Crisp ice-on-ice clink with crystalline knock transient and subtle in-glass chime coupling */
  public playIceClink(impactSpeed: number, inGlass = false): void {
    const nowMs = performance.now();
    if (nowMs - this.lastIceTapMs < 48) return;
    const ready = this.getReadyAudio();
    if (!ready) return;

    this.lastIceTapMs = nowMs;
    const burstDuck = this.computeClinkBurstGain(nowMs);
    const { ctx, out } = ready;
    const t = ctx.currentTime;

    const velNorm = Math.min(1, Math.max(0, (impactSpeed - 0.25) / 4.5));
    const strength = (0.14 + velNorm * 0.86) * burstDuck;
    const pitchMul = (1 + velNorm * 0.11) * (0.93 + Math.random() * 0.14);

    // 1. Sharp crystalline ice-knock transient
    const noiseBuf = this.ensureNoiseBuffer();
    if (noiseBuf) {
      const knock = ctx.createBufferSource();
      knock.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(5600 * pitchMul, t);
      bp.Q.value = 2.4;

      const kGain = ctx.createGain();
      kGain.gain.setValueAtTime(0.0001, t);
      kGain.gain.linearRampToValueAtTime(0.14 * strength, t + 0.0015);
      kGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);

      knock.connect(bp);
      bp.connect(kGain);
      kGain.connect(out);
      knock.start(t, Math.random() * 0.2, 0.024);
    }

    // 2. Two crisp inharmonic ice-crystal partials
    const icePartials = [
      { freq: 2820 * pitchMul, amp: 0.165 * strength, decay: 0.062 },
      { freq: 4610 * pitchMul, amp: 0.095 * strength, decay: 0.042 },
    ];
    for (const p of icePartials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, t);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.93, t + p.decay);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(p.amp, t + 0.0018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + p.decay + 0.008);

      osc.connect(gain);
      gain.connect(out);
      osc.start(t);
      osc.stop(t + p.decay + 0.018);
    }

    // 3. Subtle coupled glass-vessel shimmer when cubes clink inside the glass
    if (inGlass) {
      const chime = ctx.createOscillator();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(2160 * (0.97 + Math.random() * 0.06), t + 0.002);

      const cGain = ctx.createGain();
      cGain.gain.setValueAtTime(0.0001, t + 0.002);
      cGain.gain.linearRampToValueAtTime(0.065 * strength, t + 0.006);
      cGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);

      chime.connect(cGain);
      cGain.connect(out);
      chime.start(t + 0.002);
      chime.stop(t + 0.18);
    }
  }

  /** Gentle warm wooden table thud for missed ice cubes */
  public playWoodThud(impactSpeed: number): void {
    const nowMs = performance.now();
    if (nowMs - this.lastThudMs < 45) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;

    this.lastThudMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const strength = Math.min(1, Math.max(0.14, impactSpeed / 5.2));
    const jitter = 0.92 + Math.random() * 0.16;

    // Warm resonant oak knock
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(195 * jitter, t);
    osc.frequency.exponentialRampToValueAtTime(88 * jitter, t + 0.075);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.32 * strength, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.11);

    // Soft wood surface transient
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.value = 620 * jitter;
    lp.Q.value = 2.0;

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, t);
    nGain.gain.linearRampToValueAtTime(0.14 * strength, t + 0.003);
    nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);

    noise.connect(lp);
    lp.connect(nGain);
    nGain.connect(out);
    noise.start(t, Math.random() * 0.2, 0.055);
  }

  /** Soft muffled silicone thump when an airborne cube bounces off the tray */
  public playSiliconeBounce(impactSpeed: number): void {
    const nowMs = performance.now();
    if (nowMs - this.lastThudMs < 40) return;
    const ready = this.getReadyAudio();
    if (!ready) return;

    this.lastThudMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const strength = Math.min(1, Math.max(0.12, impactSpeed / 5.0));
    const jitter = 0.9 + Math.random() * 0.2;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160 * jitter, t);
    osc.frequency.exponentialRampToValueAtTime(72 * jitter, t + 0.065);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.22 * strength, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.085);
  }

  /** Soft tactile UI click */
  public playUiClick(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(760, t + 0.032);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.14, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.055);
  }

  /** Cozy round completion chime (with extra sparkle for 3-star & Perfect One-Twist Bonus) */
  public playRoundComplete(perfectOneTwist: boolean, allCaught: boolean, stars = 0): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;

    const notes = perfectOneTwist
      ? [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98]
      : allCaught || stars >= 3
        ? [523.25, 659.25, 783.99, 1046.5]
        : stars >= 1
          ? [440, 554.37, 659.25]
          : [392.0, 349.23];

    notes.forEach((freq, idx) => {
      const start = t + idx * 0.072;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(inKey(freq), start);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.5);

      // Gentle bell overtone shimmer for 3-star & Perfect One-Twist celebrations
      if (perfectOneTwist || stars >= 3) {
        const bell = ctx.createOscillator();
        bell.type = 'triangle';
        bell.frequency.setValueAtTime(inKey(freq) * 2, start + 0.01);
        const bellGain = ctx.createGain();
        bellGain.gain.setValueAtTime(0.0001, start + 0.01);
        bellGain.gain.linearRampToValueAtTime(perfectOneTwist ? 0.07 : 0.045, start + 0.02);
        bellGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
        bell.connect(bellGain);
        bellGain.connect(out);
        bell.start(start + 0.01);
        bell.stop(start + 0.38);
      }
    });
  }

  /** Refreshing liquid splash + delicate carbonated micro-bubble sparkle when ice/fruit lands in the drink */
  public playLiquidSplash(impactSpeed: number): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;

    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const strength = Math.min(1, Math.max(0.22, impactSpeed / 5.0));
    const pitchVar = 0.92 + Math.random() * 0.18;

    // 1. Warm liquid plop pitch-up bubble tone
    const plop = ctx.createOscillator();
    plop.type = 'sine';
    plop.frequency.setValueAtTime(260 * pitchVar, t);
    plop.frequency.exponentialRampToValueAtTime(640 * pitchVar, t + 0.062);

    const plopGain = ctx.createGain();
    plopGain.gain.setValueAtTime(0.0001, t);
    plopGain.gain.linearRampToValueAtTime(0.22 * strength, t + 0.008);
    plopGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

    plop.connect(plopGain);
    plopGain.connect(out);
    plop.start(t);
    plop.stop(t + 0.11);

    // 2. Soft, low-passed watery splash transient (no harsh high hiss)
    const splash = ctx.createBufferSource();
    splash.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(820 * pitchVar, t);
    bp.frequency.exponentialRampToValueAtTime(1250 * pitchVar, t + 0.08);
    bp.Q.value = 2.2;

    const splashGain = ctx.createGain();
    splashGain.gain.setValueAtTime(0.0001, t);
    splashGain.gain.linearRampToValueAtTime(0.095 * strength, t + 0.01);
    splashGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.10);

    splash.connect(bp);
    bp.connect(splashGain);
    splashGain.connect(out);
    splash.start(t, Math.random() * 0.2, 0.12);

    // 3. Delicate carbonated micro-pops (crisp, whisper-soft sparkle)
    const bubbleCount = 3;
    for (let i = 0; i < bubbleCount; i++) {
      const start = t + 0.025 + i * 0.036 + Math.random() * 0.022;
      const baseFreq = (1450 + i * 520 + Math.random() * 650) * pitchVar;
      const dur = 0.016 + Math.random() * 0.012;

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, start + dur);

      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(0.0001, start);
      bGain.gain.linearRampToValueAtTime((0.032 - i * 0.005) * strength, start + 0.003);
      bGain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.008);

      osc.connect(bGain);
      bGain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.012);
    }
  }

  /** Subtle, crisp ascending carbonation fizz swell + delicate rising micro-bubbles when ice drops into the glass */
  public playCarbonationFizz(impactSpeed: number): void {
    const nowMs = performance.now();
    if (nowMs - this.lastFizzMs < 180) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;

    this.lastFizzMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime + 0.02;
    const strength = Math.min(1, Math.max(0.32, impactSpeed / 4.8));
    const fizzDur = 0.56 + strength * 0.24;

    // 1. Silky, airy effervescent high-bandpass hiss (gentle & crisp, never harsh)
    const hiss = ctx.createBufferSource();
    hiss.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(3800 + Math.random() * 500, t);
    bp.frequency.exponentialRampToValueAtTime(6400 + Math.random() * 600, t + fizzDur);
    bp.Q.value = 1.65;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(8400, t);

    const hissGain = ctx.createGain();
    hissGain.gain.setValueAtTime(0.0001, t);
    hissGain.gain.linearRampToValueAtTime(0.048 * strength, t + 0.07);
    hissGain.gain.exponentialRampToValueAtTime(0.016 * strength, t + fizzDur * 0.62);
    hissGain.gain.exponentialRampToValueAtTime(0.0001, t + fizzDur);

    hiss.connect(bp);
    bp.connect(lp);
    lp.connect(hissGain);
    hissGain.connect(out);
    hiss.start(t, Math.random() * 0.18, fizzDur + 0.04);

    // 2. Staggered ascending micro-bubble sparkle pops rising to the surface
    const popCount = 5 + Math.floor(strength * 3);
    for (let i = 0; i < popCount; i++) {
      const progress = i / popCount;
      const start = t + 0.04 + progress * (fizzDur * 0.78) + Math.random() * 0.04;
      const baseFreq = 2100 + progress * 1900 + Math.random() * 900;
      const dur = 0.014 + Math.random() * 0.012;

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.52, start + dur);

      const pGain = ctx.createGain();
      const peak = (0.017 + (1 - progress) * 0.009) * strength;
      pGain.gain.setValueAtTime(0.0001, start);
      pGain.gain.linearRampToValueAtTime(peak, start + 0.0025);
      pGain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.006);

      osc.connect(pGain);
      pGain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.012);
    }
  }

  /** Bright cheerful chime for unlocking/equipping an upgrade in the Glass Shop */
  public playShopBuy(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [659.25, 880, 1174.66, 1318.51];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.055;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.28);
    });
  }

  /** Shimmering golden coin chime when a Golden Bonus piece lands in the glass */
  public playGoldenCatch(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [880, 1174.66, 1567.98, 2093.0];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.048;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(inKey(freq), start);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.20, start + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  /** Snappy ascending chord callout for Multi-Pop Combos (3+ pieces in one twist) */
  public playComboChime(comboCount: number): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const stepLift = Math.min(5, Math.max(0, comboCount - 3));
    const baseMul = Math.pow(1.06, stepLift);
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.04;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(inKey(freq * baseMul), start);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.30);
    });
  }

  /** Cute celebratory pop + sparkle when the drink garnish perches on the glass */
  public playGarnishPop(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;

    const pop = ctx.createOscillator();
    pop.type = 'sine';
    pop.frequency.setValueAtTime(340, t);
    pop.frequency.exponentialRampToValueAtTime(860, t + 0.06);
    const popGain = ctx.createGain();
    popGain.gain.setValueAtTime(0.0001, t);
    popGain.gain.linearRampToValueAtTime(0.22, t + 0.008);
    popGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    pop.connect(popGain);
    popGain.connect(out);
    pop.start(t);
    pop.stop(t + 0.12);

    const sparkle = ctx.createOscillator();
    sparkle.type = 'triangle';
    sparkle.frequency.setValueAtTime(1318.5, t + 0.05);
    sparkle.frequency.exponentialRampToValueAtTime(1760, t + 0.18);
    const sGain = ctx.createGain();
    sGain.gain.setValueAtTime(0.0001, t + 0.05);
    sGain.gain.linearRampToValueAtTime(0.12, t + 0.065);
    sGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    sparkle.connect(sGain);
    sGain.connect(out);
    sparkle.start(t + 0.05);
    sparkle.stop(t + 0.30);
  }

  /** Soft descending two-note tone when a Daily Challenge constraint is broken */
  public playConstraintFailed(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [392.0, 293.66];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.11;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, start + 0.16);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.19);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.21);
    });
  }

  /** Distinct tactile warning pulse when a piece misses in Endless Mode */
  public playMissWarning(misses: number, maxMisses: number): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const isFinal = misses >= maxMisses;
    const notes = isFinal ? [349.23, 293.66, 220.0] : misses === maxMisses - 1 ? [369.99, 277.18] : [329.63, 261.63];

    notes.forEach((freq, idx) => {
      const start = t + idx * (isFinal ? 0.095 : 0.085);
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.9, start + 0.14);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(isFinal ? 0.22 : 0.17, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + (isFinal ? 0.24 : 0.17));

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.26);
    });
  }

  /** Festive sparkling arpeggio when a full stacked drink is served in Endless Mode */
  public playDrinkServed(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.06;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(inKey(freq), start);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.19, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  }

  /** Upbeat golden fanfare when Golden Mode activates */
  public playGoldenModeStart(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [659.25, 880.0, 1108.73, 1318.51, 1760.0];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.045;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(inKey(freq), start);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.21, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.38);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.40);
    });
  }

  /** Ascending golden streak pop chime pitched by active multiplier */
  public playGoldenStreakPop(multiplier: number): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const lift = Math.pow(1.075, Math.min(8, Math.max(0, multiplier - 2)));
    const base = 783.99 * lift;

    [base, base * 1.25].forEach((freq, idx) => {
      const start = t + idx * 0.036;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.26);
    });
  }

  /** Celebratory golden streak completion chord */
  public playGoldenStreakComplete(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.052;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.20, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.50);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.54);
    });
  }

  /** Soft descending tone when Golden Mode streak breaks on a miss */
  public playGoldenStreakBreak(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [440.0, 349.23];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.09;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.86, start + 0.14);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.19);
    });
  }

  /** Cinematic slow-mo whoosh entering/exiting Satisfying Replay */
  public playReplayWhoosh(entering: boolean): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 2.4;
    filter.frequency.setValueAtTime(entering ? 1400 : 420, t);
    filter.frequency.exponentialRampToValueAtTime(entering ? 320 : 1500, t + 0.28);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.18, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.30);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(t, 0, 0.32);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(entering ? 520 : 280, t);
    osc.frequency.exponentialRampToValueAtTime(entering ? 240 : 580, t + 0.25);
    const oGain = ctx.createGain();
    oGain.gain.setValueAtTime(0.0001, t);
    oGain.gain.linearRampToValueAtTime(0.12, t + 0.03);
    oGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(oGain);
    oGain.connect(out);
    osc.start(t);
    osc.stop(t + 0.30);
  }

  /** Magical crystalline reveal chime when a Frozen Surprise opens */
  public playSurpriseReveal(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const notes = [783.99, 1046.5, 1318.51, 1567.98, 2093.0];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.038;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(inKey(freq), start);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.17, start + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  }

  private nextFizzSparkleMs = 0;

  /** Delicate, non-intrusive carbonated micro-pops when fizz is elevated */
  public playFizzHiss(fizzLevel: number): void {
    const nowMs = performance.now();
    if (nowMs < this.nextFizzSparkleMs) return;
    const ready = this.getReadyAudio();
    if (!ready) return;

    const intensity = Math.min(1, Math.max(0, (fizzLevel - 0.15) / 0.85));
    // Organic, non-repeating cadence so it never drones or loops mechanically
    this.nextFizzSparkleMs = nowMs + (460 - intensity * 180) + Math.random() * 240;

    const { ctx, out } = ready;
    const t = ctx.currentTime;

    // Overlapping breaths of soft noise add up to a steady soda hiss that grows with the bar
    const noise = this.ensureNoiseBuffer();
    if (noise) {
      const src = ctx.createBufferSource();
      src.buffer = noise;
      src.loop = true;
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.frequency.value = 5200 + Math.random() * 1600;
      band.Q.value = 0.9;
      const breath = ctx.createGain();
      breath.gain.setValueAtTime(0.0001, t);
      breath.gain.linearRampToValueAtTime(0.004 + intensity * 0.014, t + 0.4);
      breath.gain.linearRampToValueAtTime(0.0001, t + 1.2);
      src.connect(band);
      band.connect(breath);
      breath.connect(out);
      src.start(t, Math.random() * noise.duration);
      src.stop(t + 1.25);
    }
    const popCount = 1 + Math.round(intensity * 2 + Math.random() * 0.6);

    for (let i = 0; i < popCount; i++) {
      const start = t + i * (0.045 + Math.random() * 0.055);
      const baseFreq = 2200 + Math.random() * 2400 + intensity * 600;
      const dur = 0.011 + Math.random() * 0.010;
      const amp = (0.014 + intensity * 0.016) * (0.75 + Math.random() * 0.4);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.3 + Math.random() * 0.25), start + dur);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(amp, start + 0.0025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.006);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.01);
    }
  }

  /** Gentle, lively effervescent bubble cascade when drink fizz overflows the rim */
  public playFizzOverflow(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;

    // 1. Ultra-soft, airy foam shimmer (very high-passed and quiet — no harsh hiss)
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(6200, t);
    hp.frequency.exponentialRampToValueAtTime(8400, t + 0.34);

    const airGain = ctx.createGain();
    airGain.gain.setValueAtTime(0.0001, t);
    airGain.gain.linearRampToValueAtTime(0.042, t + 0.06);
    airGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);

    src.connect(hp);
    hp.connect(airGain);
    airGain.connect(out);
    src.start(t, Math.random() * 0.15, 0.38);

    // 2. Organic cascade of delicate carbonated bubble pops
    const bubbleCount = 8;
    for (let i = 0; i < bubbleCount; i++) {
      const start = t + i * 0.042 + Math.random() * 0.025;
      const isSparkle = i % 2 === 1;
      const baseFreq = isSparkle
        ? 1850 + i * 240 + Math.random() * 550
        : 480 + i * 65 + Math.random() * 140;
      const dur = isSparkle ? 0.018 + Math.random() * 0.012 : 0.032 + Math.random() * 0.016;
      const amp = isSparkle ? 0.045 : 0.085 * (1 - i * 0.06);

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * (isSparkle ? 1.48 : 1.72), start + dur);

      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(0.0001, start);
      bGain.gain.linearRampToValueAtTime(amp, start + 0.004);
      bGain.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.014);

      osc.connect(bGain);
      bGain.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    }
  }

  /** Shimmering prism arpeggio + crystal sparkle when a Rainbow Ice cube lands in the glass */
  public playRainbowSplash(): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    // Sparkling Lydian prism arpeggio
    const notes = [659.25, 783.99, 987.77, 1174.66, 1479.98, 1760.0, 2349.32];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.032;
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(inKey(freq), start);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.15 - idx * 0.012, start + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.36);

      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  private noiseBurst(at: number, dur: number, type: BiquadFilterType, f0: number, f1: number, q: number, gain: number, attack: number): void {
    const ready = this.getReadyAudio();
    const noise = this.ensureNoiseBuffer();
    if (!ready || !noise) return;
    const { ctx, out } = ready;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, at);
    f.frequency.exponentialRampToValueAtTime(f1, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(f);
    f.connect(g);
    g.connect(out);
    src.start(at, Math.random() * 0.8);
    src.stop(at + dur + 0.02);
  }
  private tone(at: number, f0: number, f1: number, dur: number, gain: number, attack = 0.006): void {
    const ready = this.getReadyAudio();
    if (!ready) return;
    const { ctx, out } = ready;
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(f0, at);
    o.frequency.exponentialRampToValueAtTime(f1, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g);
    g.connect(out);
    o.start(at);
    o.stop(at + dur + 0.02);
  }

  private readonly music = new IceMusic();
  public beginTune(voice: number): void {
    this.music.begin(voice);
    const ctx = this.manager.context;
    if (ctx) this.music.warm(ctx);
  }
  public playLandingNote(force: number, pan: number): void {
    const r = this.getReadyAudio();
    if (r) this.music.land(r.ctx, r.out, force, pan);
  }
  public playTuneEnd(): void {
    const r = this.getReadyAudio();
    if (r) this.music.finish(r.ctx, r.out);
  }

  /** Light spreading through the drink: a warm swell under the note */
  public playGlowSwell(): void {
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === undefined) return;
    this.tone(t, 116.54, 116.2, 1.5, 0.15, 0.14);
    this.tone(t, 233.08, 234.2, 1.2, 0.06, 0.18);
    this.noiseBurst(t, 0.9, 'bandpass', 900, 3800, 2.2, 0.035, 0.25);
  }

  private lastSquishMs = 0;
  /** Jelly letting go of the tray: a wet little suction pop with a bouncy tail */
  public playJellyPop(): void {
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === undefined) return;
    const k = 0.9 + Math.random() * 0.25;
    this.noiseBurst(t, 0.05, 'bandpass', 700, 2300, 2.5, 0.22, 0.012);
    this.tone(t + 0.02, 150 * k, 560 * k, 0.085, 0.34, 0.004);
    this.tone(t + 0.10, 330 * k, 190 * k, 0.16, 0.10, 0.01);
  }
  /** Soft jelly against something */
  public playSquish(speed: number): void {
    const now = performance.now();
    if (now - this.lastSquishMs < 55) return;
    this.lastSquishMs = now;
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === undefined) return;
    const v = Math.min(1, 0.25 + speed * 0.22);
    const k = 0.85 + Math.random() * 0.4;
    this.tone(t, 240 * k, 105 * k, 0.12, 0.24 * v, 0.006);
    this.noiseBurst(t, 0.08, 'lowpass', 1300, 300, 3, 0.16 * v, 0.01);
    this.tone(t + 0.07, 130 * k, 185 * k, 0.09, 0.08 * v, 0.015);
  }
  /** Jelly being pulled: a tiny rubbery squeak */
  public playJellyStretch(): void {
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === undefined) return;
    const f = 260 + Math.random() * 120;
    this.tone(t, f, f * 1.45, 0.16, 0.035, 0.05);
    this.noiseBurst(t, 0.15, 'bandpass', 500, 1100, 5, 0.06, 0.05);
  }

  /** Colour bursting under water: a round low bloom, a watery sweep and one soft note, climbing a gentle scale */
  public playColourBloom(step: number): void {
    const t = this.getReadyAudio()?.ctx.currentTime;
    if (t === undefined) return;
    this.tone(t, 150, 62, 0.42, 0.24, 0.02);
    this.noiseBurst(t, 0.6, 'bandpass', 380, 1500, 1.4, 0.10, 0.07);
    const f = 466.16 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16][step % 8] / 12);
    this.tone(t + 0.05, f, f * 0.998, 1.1, 0.085, 0.012);
    this.tone(t + 0.05, f * 2, f * 1.996, 0.6, 0.026, 0.012);
  }

  private lastCrackMs = 0;

  /** Crisp brittle ice fracture or shatter SFX when ice hits the table or rim hard */
  public playIceCrack(impactSpeed: number, shatter = false): void {
    const nowMs = performance.now();
    if (nowMs - this.lastCrackMs < 55) return;
    const ready = this.getReadyAudio();
    if (!ready) return;
    const noiseBuf = this.ensureNoiseBuffer();
    if (!noiseBuf) return;

    this.lastCrackMs = nowMs;
    const { ctx, out } = ready;
    const t = ctx.currentTime;
    const strength = Math.min(1, Math.max(0.35, (impactSpeed - 3.0) / 3.5));
    const pitchMul = 0.92 + Math.random() * 0.18;

    // 1. Sharp brittle fracture snap
    const snap = ctx.createBufferSource();
    snap.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime((shatter ? 4800 : 4100) * pitchMul, t);
    bp.Q.value = 1.9;

    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(0.0001, t);
    snapGain.gain.linearRampToValueAtTime((shatter ? 0.44 : 0.30) * strength, t + 0.002);
    snapGain.gain.exponentialRampToValueAtTime(0.0001, t + (shatter ? 0.068 : 0.042));

    snap.connect(bp);
    bp.connect(snapGain);
    snapGain.connect(out);
    snap.start(t, Math.random() * 0.2, 0.08);

    // 2. High crystalline shard tinkle scatter
    const shardCount = shatter ? 4 : 2;
    for (let i = 0; i < shardCount; i++) {
      const start = t + 0.006 + i * (0.018 + Math.random() * 0.016);
      const freq = (3200 + i * 740 + Math.random() * 900) * pitchMul;
      const dur = 0.038 + Math.random() * 0.032;

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.88, start + dur);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime((shatter ? 0.14 : 0.095) * strength * (1 - i * 0.14), start + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.01);

      osc.connect(g);
      g.connect(out);
      osc.start(start);
      osc.stop(start + dur + 0.015);
    }
  }

  public dispose(): void {
    this.manager.dispose();
  }
}
