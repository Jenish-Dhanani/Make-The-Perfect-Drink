/**
 * @fileoverview Engine-agnostic Web Audio plumbing for Pillowfort Web games.
 *
 * Handles first-gesture AudioContext unlock, iframe-safe `fetch(string)` audio
 * loading, looping BGM with crossfade/stop, rate-limited one-shot SFX, volume
 * buses, and optional mute persistence. Contains no preset sounds; exposes
 * `context` and `sfxGain`/`bgmGain` so games with custom Web Audio synths can
 * connect into the same unlocked, mute-aware bus.
 */

import {loadState, saveState} from '@pillowfort/web-kit/platform';

/** Options for createAudio(). */
export interface AudioOptions {
  /** Initial BGM bus gain in [0, 1]. Default 0.5. */
  bgmVolume?: number;
  /** Initial SFX bus gain in [0, 1]. Default 0.8. */
  sfxVolume?: number;
  /** Initial mute state (overridden if `muteStorageKey` has a saved value). */
  muted?: boolean;
  /** When set, loads and persists the mute boolean under this storage key. */
  muteStorageKey?: string;
  /** Default minimum ms between identical SFX plays. Default 40. */
  defaultSfxMinGapMs?: number;
  /** Test hook for supplying a fake AudioContext. */
  createContext?: () => AudioContext;
  /** Test hook for the monotonic clock (ms). Defaults to `performance.now`. */
  now?: () => number;
}

/** Options for playBgm(). */
export interface BgmPlayOptions {
  loop?: boolean;
  /** Per-track gain multiplier in [0, 1]. Default 1. */
  volume?: number;
  /** Optional fade-in/out duration in ms. Default 0. */
  fadeMs?: number;
}

/** Options for playSfx(). */
export interface SfxPlayOptions {
  /** Per-play gain multiplier in [0, 1]. Default 1. */
  volume?: number;
  /** Base playback rate. Default 1. */
  rate?: number;
  /** Random ± playback rate spread (e.g. 0.08 → [rate-0.08, rate+0.08]). */
  jitter?: number;
  /** Minimum ms between plays of the same key. Defaults to `defaultSfxMinGapMs`. */
  minGapMs?: number;
}

/** Handle returned by createAudio(). */
export interface AudioManager {
  /** Unlocked AudioContext (null before first unlock or when unsupported). */
  readonly context: AudioContext | null;
  /** BGM gain bus for custom routing. */
  readonly bgmGain: GainNode | null;
  /** SFX gain bus for custom Web Audio synths. */
  readonly sfxGain: GainNode | null;
  /** Lazily creates and resumes the AudioContext; safe to call repeatedly. */
  unlock(): Promise<void>;
  /** Preloads named audio URLs in parallel; never rejects on missing files. */
  load(
    tracks: Record<string, string | URL>,
  ): Promise<{loaded: string[]; failed: string[]}>;
  /** Plays a preloaded key or URL as looping BGM. */
  playBgm(keyOrUrl: string, options?: BgmPlayOptions): void;
  /** Stops active BGM (with optional fade-out in ms). */
  stopBgm(fadeMs?: number): void;
  /** Plays a preloaded key or URL as a one-shot SFX. */
  playSfx(keyOrUrl: string, options?: SfxPlayOptions): void;
  setMuted(muted: boolean): void;
  toggleMute(): boolean;
  isMuted(): boolean;
  setBgmVolume(volume: number): void;
  setSfxVolume(volume: number): void;
  /** Stops audio, removes gesture listeners, and closes the AudioContext. */
  dispose(): void;
}

function clamp01(v: number): number {
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
}

async function readSavedMute(key: string): Promise<boolean | null> {
  const val = await loadState<boolean | null>(key, null);
  return typeof val === 'boolean' ? val : null;
}

function writeSavedMute(key: string, muted: boolean): void {
  void saveState(key, muted);
}

/** Creates an engine-agnostic Web Audio manager with automatic gesture unlock. */
export function createAudio(options: AudioOptions = {}): AudioManager {
  let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
  let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
  let muted = Boolean(options.muted ?? false);
  const muteStorageKey = options.muteStorageKey;
  const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
  const now = options.now ?? (() => performance.now());

  let ctx: AudioContext | null = null;
  let masterGain: GainNode | null = null;
  let bgmGain: GainNode | null = null;
  let sfxGain: GainNode | null = null;
  let disposed = false;
  let muteExplicitlySet = false;

  const rawBytes = new Map<string, ArrayBuffer>();
  const decoded = new Map<string, AudioBuffer>();
  const pendingLoads = new Map<string, Promise<void>>();
  const registeredKeys = new Set<string>();
  const pendingDecodes = new Map<string, Promise<AudioBuffer | null>>();
  const lastSfxAt = new Map<string, number>();

  let currentBgm: {
    key: string;
    source: AudioBufferSourceNode;
    gain: GainNode;
  } | null = null;
  let pendingBgm: {key: string; opts: BgmPlayOptions} | null = null;
  let loadingBgmKey: string | null = null;
  let bgmGeneration = 0;

  if (muteStorageKey) {
    void readSavedMute(muteStorageKey).then((saved) => {
      if (!disposed && !muteExplicitlySet && saved !== null) {
        muted = saved;
        syncGains();
      }
    });
  }

  function syncGains(): void {
    if (masterGain) masterGain.gain.value = muted ? 0 : 1;
    if (bgmGain) bgmGain.gain.value = bgmVolume;
    if (sfxGain) sfxGain.gain.value = sfxVolume;
  }

  function ensureContext(): AudioContext | null {
    if (disposed) return null;
    if (ctx) return ctx;
    const ctor =
      options.createContext ??
      (() => {
        const AudioCtx =
          globalThis.AudioContext ??
          (globalThis as {webkitAudioContext?: typeof AudioContext})
            .webkitAudioContext;
        if (!AudioCtx) throw new Error('AudioContext unavailable');
        return new AudioCtx();
      });
    try {
      ctx = ctor();
      masterGain = ctx.createGain();
      bgmGain = ctx.createGain();
      sfxGain = ctx.createGain();
      bgmGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
      syncGains();
      return ctx;
    } catch {
      ctx = null;
      return null;
    }
  }

  async function fetchBytes(url: string | URL): Promise<ArrayBuffer | null> {
    try {
      // Plain string fetch() works inside the blob: preview iframe bridge.
      const res = await fetch(String(url));
      if (!res.ok) return null;
      return await res.arrayBuffer();
    } catch {
      return null;
    }
  }

  async function resolveBuffer(keyOrUrl: string): Promise<AudioBuffer | null> {
    if (disposed) return null;
    const cached = decoded.get(keyOrUrl);
    if (cached) return cached;
    const inflight = pendingDecodes.get(keyOrUrl);
    if (inflight) return inflight;

    const task = (async () => {
      try {
        const pendingLoad = pendingLoads.get(keyOrUrl);
        if (pendingLoad) {
          await pendingLoad;
          if (disposed) return null;
          const afterLoad = decoded.get(keyOrUrl);
          if (afterLoad) return afterLoad;
        }
        const audioCtx = ensureContext();
        if (!audioCtx) return null;
        let bytes = rawBytes.get(keyOrUrl);
        if (!bytes) {
          if (registeredKeys.has(keyOrUrl)) return null;
          const fetched = await fetchBytes(keyOrUrl);
          if (!fetched || disposed) return null;
          bytes = fetched;
        }
        // Slice so decodeAudioData detaching the buffer does not corrupt cache.
        const buf = await audioCtx.decodeAudioData(bytes.slice(0));
        if (disposed) return null;
        rawBytes.delete(keyOrUrl);
        decoded.set(keyOrUrl, buf);
        return buf;
      } catch {
        rawBytes.delete(keyOrUrl);
        return null;
      } finally {
        pendingDecodes.delete(keyOrUrl);
      }
    })();
    pendingDecodes.set(keyOrUrl, task);
    return task;
  }

  function stopBgm(fadeMs = 0): void {
    bgmGeneration++;
    pendingBgm = null;
    loadingBgmKey = null;
    if (!currentBgm) return;
    const active = currentBgm;
    currentBgm = null;
    try {
      if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        active.gain.gain.cancelScheduledValues?.(t);
        active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
        active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1000);
        active.source.stop(t + fadeMs / 1000);
      } else {
        active.source.stop();
      }
    } catch {
      // Source may already have ended.
    }
  }

  function startBgmNow(key: string, opts: BgmPlayOptions, gen: number): void {
    loadingBgmKey = key;
    void resolveBuffer(key).then((buffer) => {
      if (gen === bgmGeneration && loadingBgmKey === key) {
        loadingBgmKey = null;
      }
      if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
        return;
      }
      if (ctx.state === 'suspended') {
        pendingBgm = {key, opts};
        return;
      }
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      const targetVol = clamp01(opts.volume ?? 1);
      source.buffer = buffer;
      source.loop = opts.loop ?? true;
      source.connect(gain);
      gain.connect(bgmGain);
      const fadeMs = Math.max(0, opts.fadeMs ?? 0);
      if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        gain.gain.setValueAtTime?.(0, t);
        gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1000);
      } else {
        gain.gain.value = targetVol;
      }
      source.onended = () => {
        if (currentBgm?.source === source) {
          currentBgm = null;
        }
      };
      source.start();
      currentBgm = {key, source, gain};
    });
  }

  function playBgm(keyOrUrl: string, opts: BgmPlayOptions = {}): void {
    if (disposed) return;
    if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
    stopBgm(opts.fadeMs ?? 0);
    const gen = ++bgmGeneration;
    const audioCtx = ensureContext();
    if (!audioCtx || audioCtx.state === 'suspended') {
      pendingBgm = {key: keyOrUrl, opts};
      return;
    }
    startBgmNow(keyOrUrl, opts, gen);
  }

  async function unlock(): Promise<void> {
    if (disposed) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
      try {
        await audioCtx.resume();
      } catch {
        return;
      }
    }
    if (audioCtx.state === 'running') {
      abort.abort();
      if (pendingBgm && !disposed) {
        const {key, opts} = pendingBgm;
        pendingBgm = null;
        startBgmNow(key, opts, bgmGeneration);
      }
    }
  }

  const abort = new AbortController();
  const win = (globalThis as {window?: Window}).window;
  if (win?.addEventListener) {
    const onGesture = () => {
      void unlock();
    };
    win.addEventListener('pointerdown', onGesture, {signal: abort.signal});
    win.addEventListener('keydown', onGesture, {signal: abort.signal});
  }

  return {
    get context() {
      return ctx;
    },
    get bgmGain() {
      return bgmGain;
    },
    get sfxGain() {
      return sfxGain;
    },
    unlock,
    async load(tracks) {
      if (disposed) return {loaded: [], failed: Object.keys(tracks)};
      const loaded: string[] = [];
      const failed: string[] = [];
      await Promise.all(
        Object.entries(tracks).map(([key, url]) => {
          registeredKeys.add(key);
          const task = (async () => {
            const bytes = await fetchBytes(url);
            if (!bytes || disposed) {
              failed.push(key);
              return;
            }
            if (ctx) {
              try {
                const buf = await ctx.decodeAudioData(bytes.slice(0));
                if (disposed) {
                  failed.push(key);
                  return;
                }
                decoded.set(key, buf);
                loaded.push(key);
                return;
              } catch {
                failed.push(key);
                return;
              }
            }
            rawBytes.set(key, bytes);
            loaded.push(key);
          })();
          const tracked = task.finally(() => {
            if (pendingLoads.get(key) === tracked) {
              pendingLoads.delete(key);
            }
          });
          pendingLoads.set(key, tracked);
          return tracked;
        }),
      );
      return {loaded, failed};
    },
    playBgm,
    stopBgm,
    playSfx(keyOrUrl, opts = {}) {
      if (disposed || muted) return;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === 'suspended' || !sfxGain) return;
      const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
      const t = now();
      const prev = lastSfxAt.get(keyOrUrl);
      if (minGap > 0 && prev !== undefined && t - prev < minGap) return;
      lastSfxAt.set(keyOrUrl, t);

      void resolveBuffer(keyOrUrl).then((buffer) => {
        if (disposed || muted || !buffer || !ctx || !sfxGain) return;
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        const baseRate = opts.rate ?? 1;
        const jitter = opts.jitter ?? 0;
        if (source.playbackRate) {
          source.playbackRate.value =
            jitter > 0
              ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter)
              : baseRate;
        }
        gain.gain.value = clamp01(opts.volume ?? 1);
        source.connect(gain);
        gain.connect(sfxGain);
        source.start();
      });
    },
    setMuted(next) {
      muteExplicitlySet = true;
      muted = Boolean(next);
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
    },
    toggleMute() {
      muteExplicitlySet = true;
      muted = !muted;
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      return muted;
    },
    isMuted: () => muted,
    setBgmVolume(volume) {
      bgmVolume = clamp01(volume);
      syncGains();
    },
    setSfxVolume(volume) {
      sfxVolume = clamp01(volume);
      syncGains();
    },
    dispose() {
      disposed = true;
      stopBgm();
      abort.abort();
      const toClose = ctx;
      ctx = null;
      masterGain = null;
      bgmGain = null;
      sfxGain = null;
      void toClose?.close?.().catch(() => {});
    },
  };
}
