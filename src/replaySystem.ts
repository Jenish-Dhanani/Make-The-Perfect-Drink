import * as THREE from 'three';
import type { TrayDeformState } from './types';

export interface ReplayCubePose {
  x: number;
  y: number;
  z: number;
  qx: number;
  qy: number;
  qz: number;
  qw: number;
  visible: boolean;
}

export interface ReplayFrame {
  time: number;
  twist: number;
  bend: number;
  tiltX: number;
  tiltZ: number;
  glassX: number;
  glassZ: number;
  liquidFill: number;
  cubes: ReplayCubePose[];
}

export interface ReplayClip {
  label: string;
  priority: number;
  focusPos: THREE.Vector3;
  frames: ReplayFrame[];
  duration: number;
}

export interface ReplaySampleResult {
  frame: ReplayFrame;
  progress: number; // 0..1
  camPos: THREE.Vector3;
  camLookAt: THREE.Vector3;
  finished: boolean;
}

const MAX_RING_FRAMES = 180; // ~6.0s at 30 Hz so full twist + pop + flight + splash fits cleanly
const RECORD_INTERVAL_STEPS = 2; // Sample every 2 fixed 60 Hz steps -> 30 Hz
const MIN_CLIP_DURATION = 1.15;
const MAX_CLIP_DURATION = 2.45;
const SLOW_MO_APEX_RATE = 0.48;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / Math.max(1e-5, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function cloneFrame(src: ReplayFrame): ReplayFrame {
  return {
    time: src.time,
    twist: src.twist,
    bend: src.bend,
    tiltX: src.tiltX,
    tiltZ: src.tiltZ,
    glassX: src.glassX,
    glassZ: src.glassZ,
    liquidFill: src.liquidFill,
    cubes: src.cubes.map((c) => ({ ...c })),
  };
}

/**
 * Lightweight rolling-buffer highlight replay system.
 * Buffers recent tray, glass, and cube transforms at 30 Hz, detects the actual
 * twist -> pop -> flight -> splash window, locks the best highlight clip so idle
 * post-level frames never overwrite it, and plays it back in crisp slow motion
 * with a sweeping camera that frames both the tray pop and the glass splash.
 */
export class ReplaySystem {
  private ring: ReplayFrame[] = [];
  private stepCounter = 0;
  private locked = false;

  private recentPopTimes: number[] = [];
  private recentSplashTimes: number[] = [];

  private pendingCapture: {
    label: string;
    priority: number;
    focusPos: THREE.Vector3;
    triggerTime: number;
    remainingDelay: number;
  } | null = null;

  private savedClip: ReplayClip | null = null;
  private playing = false;
  private playbackTime = 0;

  // Scratch objects to avoid per-frame allocations during playback
  private readonly _qA = new THREE.Quaternion();
  private readonly _qB = new THREE.Quaternion();
  private readonly _qOut = new THREE.Quaternion();
  private readonly _camPos = new THREE.Vector3();
  private readonly _camLook = new THREE.Vector3();
  private readonly _interpFrame: ReplayFrame = {
    time: 0,
    twist: 0,
    bend: 0,
    tiltX: 0,
    tiltZ: 0,
    glassX: 0,
    glassZ: 0,
    liquidFill: 0,
    cubes: [],
  };

  // Optional MediaRecorder state for Save / Share Clip
  private recorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private recordingExport = false;
  private onExportComplete: ((status: string) => void) | null = null;

  public reset(): void {
    this.stopPlayback();
    this.ring.length = 0;
    this.recentPopTimes.length = 0;
    this.recentSplashTimes.length = 0;
    this.stepCounter = 0;
    this.locked = false;
    this.pendingCapture = null;
    this.savedClip = null;
  }

  public hasClip(): boolean {
    return this.savedClip !== null && this.savedClip.frames.length >= 8;
  }

  public getClipLabel(): string | null {
    return this.savedClip?.label ?? null;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public isExporting(): boolean {
    return this.recordingExport;
  }

  public recordPopEvent(elapsedSec: number): void {
    if (this.playing || this.locked) return;
    this.recentPopTimes.push(elapsedSec);
    const cutoff = elapsedSec - 7.0;
    while (this.recentPopTimes.length > 0 && this.recentPopTimes[0] < cutoff) {
      this.recentPopTimes.shift();
    }
  }

  public recordSplashEvent(elapsedSec: number): void {
    if (this.playing || this.locked) return;
    this.recentSplashTimes.push(elapsedSec);
    const cutoff = elapsedSec - 7.0;
    while (this.recentSplashTimes.length > 0 && this.recentSplashTimes[0] < cutoff) {
      this.recentSplashTimes.shift();
    }
  }

  public recordStep(
    dt: number,
    elapsedSec: number,
    deform: TrayDeformState,
    glassX: number,
    glassZ: number,
    liquidFill: number,
    cubeMeshes: ReadonlyArray<THREE.Object3D>
  ): void {
    if (this.playing || this.locked) return;

    this.stepCounter++;
    if (this.stepCounter % RECORD_INTERVAL_STEPS === 0) {
      const frame: ReplayFrame = {
        time: elapsedSec,
        twist: deform.twist,
        bend: deform.bend,
        tiltX: deform.tiltX,
        tiltZ: deform.tiltZ,
        glassX,
        glassZ,
        liquidFill,
        cubes: cubeMeshes.map((m) => ({
          x: m.position.x,
          y: m.position.y,
          z: m.position.z,
          qx: m.quaternion.x,
          qy: m.quaternion.y,
          qz: m.quaternion.z,
          qw: m.quaternion.w,
          visible: m.visible,
        })),
      };
      this.ring.push(frame);
      if (this.ring.length > MAX_RING_FRAMES) {
        this.ring.shift();
      }
    }

    if (this.pendingCapture) {
      this.pendingCapture.remainingDelay -= dt;
      if (this.pendingCapture.remainingDelay <= 0) {
        this.finalizeCapture();
      }
    }
  }

  /**
   * Queues a highlight capture when a qualifying pop/landing occurs.
   * Waits `followThroughSec` so the splash settles inside the clip before freezing it.
   */
  public markHighlight(
    label: string,
    priority: number,
    focusPos: THREE.Vector3,
    followThroughSec = 0.55,
    triggerTimeSec?: number
  ): void {
    if (this.playing || this.locked) return;
    if (this.savedClip && priority < this.savedClip.priority) return;
    if (this.pendingCapture && priority < this.pendingCapture.priority) return;

    const fallbackTime =
      this.ring.length > 0 ? this.ring[this.ring.length - 1].time : 0;
    const triggerTime = triggerTimeSec ?? fallbackTime;

    this.pendingCapture = {
      label,
      priority,
      focusPos: focusPos.clone(),
      triggerTime,
      remainingDelay: Math.max(0.08, followThroughSec),
    };
  }

  /**
   * Upgrades the label/priority of the already-captured (or pending) popping clip
   * when a post-action milestone fires (e.g. Perfect One-Twist, Perfect Glass Pour,
   * Golden Streak Complete), WITHOUT overwriting the clip with idle waiting frames.
   */
  public upgradeHighlightLabel(label: string, priority: number): void {
    if (this.pendingCapture) {
      if (priority >= this.pendingCapture.priority) {
        this.pendingCapture.label = label;
        this.pendingCapture.priority = priority;
      }
      return;
    }
    if (this.savedClip) {
      if (priority >= this.savedClip.priority) {
        this.savedClip.label = label;
        this.savedClip.priority = priority;
      }
      return;
    }
    // Fallback only if no clip was captured yet and the ring has real pop action
    if (this.ring.length >= 8 && this.recentPopTimes.length > 0) {
      const lastPop = this.recentPopTimes[this.recentPopTimes.length - 1];
      const lastSplash =
        this.recentSplashTimes.length > 0
          ? this.recentSplashTimes[this.recentSplashTimes.length - 1]
          : lastPop + 0.55;
      this.pendingCapture = {
        label,
        priority,
        focusPos: new THREE.Vector3(0, 1.4, 0.5),
        triggerTime: Math.max(lastPop + 0.35, lastSplash),
        remainingDelay: 0,
      };
      this.finalizeCapture();
    }
  }

  /** Immediately commits any pending capture (e.g. right when round finishes) */
  public flushPendingCapture(): void {
    if (this.pendingCapture) {
      this.finalizeCapture();
    }
  }

  /**
   * Freezes the replay buffer at round settle / completion so waiting on the
   * summary screen (or before Serve Drink) never overwrites the highlight clip.
   */
  public lockBuffer(): void {
    this.flushPendingCapture();
    this.locked = true;
  }

  private hasMeaningfulAction(frames: ReadonlyArray<ReplayFrame>, startTime: number, endTime: number): boolean {
    for (const pt of this.recentPopTimes) {
      if (pt >= startTime - 0.15 && pt <= endTime + 0.05) {
        return true;
      }
    }
    let maxFlex = 0;
    for (const f of frames) {
      const flex = Math.hypot(f.twist, f.bend);
      if (flex > maxFlex) maxFlex = flex;
    }
    if (maxFlex > 0.16) return true;

    if (frames.length >= 2) {
      const first = frames[0];
      const last = frames[frames.length - 1];
      const n = Math.min(first.cubes.length, last.cubes.length);
      for (let i = 0; i < n; i++) {
        const a = first.cubes[i];
        const b = last.cubes[i];
        const dist = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
        if (dist > 0.38) return true;
      }
    }
    return false;
  }

  private finalizeCapture(): void {
    const pending = this.pendingCapture;
    this.pendingCapture = null;
    if (!pending || this.ring.length < 8) return;

    const firstRingTime = this.ring[0].time;
    const lastRingTime = this.ring[this.ring.length - 1].time;

    // Anchor the clip end shortly after the landing/splash so there is no dead idle tail
    const targetEnd = Math.min(lastRingTime, pending.triggerTime + 0.62);

    // Find the earliest pop belonging to this action burst (within 2.1s before the landing)
    let burstStartPop: number | null = null;
    for (let i = this.recentPopTimes.length - 1; i >= 0; i--) {
      const pt = this.recentPopTimes[i];
      if (pt <= pending.triggerTime + 0.08 && pt >= pending.triggerTime - 2.1) {
        burstStartPop = pt;
      }
    }

    let targetStart: number;
    if (burstStartPop !== null) {
      // Include ~0.35s pre-roll before the pop so the tray twist/bend is clearly visible
      targetStart = Math.max(firstRingTime, burstStartPop - 0.36);
      // Extend slightly earlier (up to 0.25s) if the tray was already ramping into the twist
      for (let i = this.ring.length - 1; i >= 0; i--) {
        const f = this.ring[i];
        if (f.time > burstStartPop) continue;
        if (f.time < burstStartPop - 0.62) break;
        if (Math.abs(f.twist) > 0.06 || Math.abs(f.bend) > 0.06) {
          targetStart = Math.min(targetStart, f.time);
        }
      }
    } else {
      targetStart = Math.max(firstRingTime, targetEnd - 1.9);
    }

    // Enforce tight, punchy clip duration bounds
    if (targetEnd - targetStart > MAX_CLIP_DURATION) {
      targetStart = Math.max(firstRingTime, targetEnd - MAX_CLIP_DURATION);
    } else if (targetEnd - targetStart < MIN_CLIP_DURATION) {
      targetStart = Math.max(firstRingTime, targetEnd - MIN_CLIP_DURATION);
    }

    let startIdx = 0;
    while (startIdx < this.ring.length - 8 && this.ring[startIdx].time < targetStart) {
      startIdx++;
    }
    let endIdx = this.ring.length - 1;
    while (endIdx > startIdx + 7 && this.ring[endIdx].time > targetEnd) {
      endIdx--;
    }

    const rawSlice = this.ring.slice(startIdx, endIdx + 1);
    if (rawSlice.length < 8) return;

    // Never overwrite a valid popping clip with idle frames
    if (this.savedClip && !this.hasMeaningfulAction(rawSlice, targetStart, targetEnd)) {
      return;
    }

    const frames = rawSlice.map(cloneFrame);
    const t0 = frames[0].time;
    for (const f of frames) {
      f.time -= t0;
    }
    const duration = Math.max(0.5, frames[frames.length - 1].time);

    this.savedClip = {
      label: pending.label,
      priority: pending.priority,
      focusPos: pending.focusPos,
      frames,
      duration,
    };
  }

  public startPlayback(): boolean {
    this.flushPendingCapture();
    if (!this.savedClip || this.savedClip.frames.length < 4) return false;
    this.playing = true;
    this.playbackTime = 0;
    return true;
  }

  public stopPlayback(): void {
    this.playing = false;
    this.playbackTime = 0;
    if (this.recorder && this.recorder.state === 'recording') {
      try {
        this.recorder.stop();
      } catch {
        // Ignore stop errors
      }
    }
  }

  public stepPlayback(rawDt: number, aspect = 16 / 9): ReplaySampleResult | null {
    if (!this.playing || !this.savedClip) return null;

    const clip = this.savedClip;
    // Crisp highlight speed ramp:
    // snappy twist & pop lead-in -> silky slow-mo through flight & splash -> smooth ramp-out
    const progressBefore = THREE.MathUtils.clamp(this.playbackTime / clip.duration, 0, 1);
    const speedCurve =
      progressBefore < 0.24
        ? THREE.MathUtils.lerp(0.88, SLOW_MO_APEX_RATE, smoothstep(0, 0.24, progressBefore))
        : progressBefore > 0.74
          ? THREE.MathUtils.lerp(SLOW_MO_APEX_RATE, 0.80, smoothstep(0.74, 1.0, progressBefore))
          : SLOW_MO_APEX_RATE;

    this.playbackTime += rawDt * speedCurve;
    const finished = this.playbackTime >= clip.duration;
    const clampedT = Math.min(clip.duration, this.playbackTime);
    const progress = THREE.MathUtils.clamp(clampedT / clip.duration, 0, 1);

    // Find bracketing frames
    const frames = clip.frames;
    let idx = 0;
    while (idx < frames.length - 2 && frames[idx + 1].time < clampedT) {
      idx++;
    }
    const a = frames[idx];
    const b = frames[Math.min(frames.length - 1, idx + 1)];
    const span = Math.max(1e-5, b.time - a.time);
    const alpha = THREE.MathUtils.clamp((clampedT - a.time) / span, 0, 1);

    this._interpFrame.time = clampedT;
    this._interpFrame.twist = THREE.MathUtils.lerp(a.twist, b.twist, alpha);
    this._interpFrame.bend = THREE.MathUtils.lerp(a.bend, b.bend, alpha);
    this._interpFrame.tiltX = THREE.MathUtils.lerp(a.tiltX, b.tiltX, alpha);
    this._interpFrame.tiltZ = THREE.MathUtils.lerp(a.tiltZ, b.tiltZ, alpha);
    this._interpFrame.glassX = THREE.MathUtils.lerp(a.glassX, b.glassX, alpha);
    this._interpFrame.glassZ = THREE.MathUtils.lerp(a.glassZ, b.glassZ, alpha);
    this._interpFrame.liquidFill = THREE.MathUtils.lerp(a.liquidFill, b.liquidFill, alpha);

    const cubeCount = Math.min(a.cubes.length, b.cubes.length);
    if (this._interpFrame.cubes.length !== cubeCount) {
      this._interpFrame.cubes = new Array(cubeCount);
      for (let i = 0; i < cubeCount; i++) {
        this._interpFrame.cubes[i] = { x: 0, y: 0, z: 0, qx: 0, qy: 0, qz: 0, qw: 1, visible: true };
      }
    }

    for (let i = 0; i < cubeCount; i++) {
      const ca = a.cubes[i];
      const cb = b.cubes[i];
      const out = this._interpFrame.cubes[i];
      out.x = THREE.MathUtils.lerp(ca.x, cb.x, alpha);
      out.y = THREE.MathUtils.lerp(ca.y, cb.y, alpha);
      out.z = THREE.MathUtils.lerp(ca.z, cb.z, alpha);
      this._qA.set(ca.qx, ca.qy, ca.qz, ca.qw);
      this._qB.set(cb.qx, cb.qy, cb.qz, cb.qw);
      this._qOut.copy(this._qA).slerp(this._qB, alpha);
      out.qx = this._qOut.x;
      out.qy = this._qOut.y;
      out.qz = this._qOut.z;
      out.qw = this._qOut.w;
      out.visible = ca.visible && cb.visible;
    }

    // Cinematic 3/4 tracking camera that frames BOTH the silicone tray pop and the glass splash,
    // smoothly gliding downward and closer from launch to impact (responsive for portrait & desktop).
    const ease = smoothstep(0, 1, progress);
    const portraitPull =
      aspect < 0.85
        ? THREE.MathUtils.lerp(1.26, 1.40, THREE.MathUtils.clamp((0.65 - aspect) / 0.22, 0, 1))
        : aspect < 1.15
          ? 1.12
          : 1.0;

    const glassX = this._interpFrame.glassX;
    const glassZ = this._interpFrame.glassZ;

    // Look target glides from tray-to-glass midpoint down to the glass rim & splash zone
    const lookX = THREE.MathUtils.lerp(glassX * 0.45, glassX, ease);
    const lookY = THREE.MathUtils.lerp(2.05, 1.38, ease);
    const lookZ = THREE.MathUtils.lerp(-0.12, glassZ * 0.82, ease);

    const sweepAngle = THREE.MathUtils.lerp(-0.32, 0.26, ease);
    const radius = THREE.MathUtils.lerp(5.55, 4.65, ease) * portraitPull;
    const camY = THREE.MathUtils.lerp(4.35, 3.25, ease) * (aspect < 0.85 ? 1.1 : 1.0);

    this._camPos.set(
      lookX + Math.sin(sweepAngle) * radius,
      camY,
      lookZ + Math.cos(sweepAngle) * radius
    );
    this._camLook.set(lookX, lookY, lookZ);

    if (finished) {
      this.playing = false;
      if (this.recorder && this.recorder.state === 'recording') {
        try {
          this.recorder.stop();
        } catch {
          // Ignore
        }
      }
    }

    return {
      frame: this._interpFrame,
      progress,
      camPos: this._camPos,
      camLookAt: this._camLook,
      finished,
    };
  }

  /**
   * Captures the slow-motion replay directly from the WebGL canvas into a WebM clip
   * (with Web Share API support on mobile and graceful PNG fallback if MediaRecorder is unavailable).
   */
  public startExportClip(
    canvas: HTMLCanvasElement,
    onDone: (statusMessage: string) => void
  ): boolean {
    if (!this.hasClip() || this.recordingExport) return false;
    this.onExportComplete = onDone;

    const captureStreamFn = (
      canvas as HTMLCanvasElement & { captureStream?: (fps?: number) => MediaStream }
    ).captureStream;

    if (typeof MediaRecorder === 'undefined' || typeof captureStreamFn !== 'function') {
      // Graceful fallback: save a crisp PNG snapshot of the current highlight frame
      this.downloadPngFallback(canvas, onDone);
      return false;
    }

    const mimeCandidates = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) ?? '';

    try {
      const stream = captureStreamFn.call(canvas, 30);
      this.recordedChunks = [];
      const rec = mimeType
        ? new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 2_500_000 })
        : new MediaRecorder(stream);

      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          this.recordedChunks.push(ev.data);
        }
      };

      rec.onstop = () => {
        this.recordingExport = false;
        this.recorder = null;
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(this.recordedChunks, { type: mimeType || 'video/webm' });
        this.recordedChunks = [];
        this.deliverBlob(blob, 'perfect-drink-replay.webm', mimeType || 'video/webm');
      };

      this.recorder = rec;
      this.recordingExport = true;
      this.startPlayback();
      rec.start(100);
      return true;
    } catch {
      this.recordingExport = false;
      this.downloadPngFallback(canvas, onDone);
      return false;
    }
  }

  private async deliverBlob(blob: Blob, filename: string, mimeType: string): Promise<void> {
    const cb = this.onExportComplete;
    this.onExportComplete = null;
    if (blob.size === 0) {
      cb?.('Could not capture clip');
      return;
    }

    try {
      const file = new File([blob], filename, { type: mimeType });
      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };
      if (typeof nav.share === 'function' && (!nav.canShare || nav.canShare({ files: [file] }))) {
        await nav.share({
          title: 'Make the Perfect Drink — Highlight Replay',
          text: this.savedClip ? `${this.savedClip.label} in Make the Perfect Drink!` : 'Check out this pop!',
          files: [file],
        });
        cb?.('Replay clip shared!');
        return;
      }
    } catch {
      // User cancelled share or share failed — fall back to direct download
    }

    try {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      cb?.('Replay clip saved!');
    } catch {
      cb?.('Replay ready');
    }
  }

  private downloadPngFallback(
    canvas: HTMLCanvasElement,
    onDone: (statusMessage: string) => void
  ): void {
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'perfect-drink-moment.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onDone('Snapshot saved!');
    } catch {
      onDone('Clip export unavailable');
    }
  }
}
