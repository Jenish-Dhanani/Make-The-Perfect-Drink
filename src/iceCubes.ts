import * as THREE from 'three';
import { Wobble, makeJellyMat } from './jelly';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import RAPIER from '@dimforge/rapier3d-compat';
import type { CubeStatus, ExtraShape, FrozenSurpriseKind, LevelConfig, TrayDeformState } from './types';
import { getCavityLocalOffset, SiliconeTray } from './trayMesh';
import { EXTRA, buildExtraGeometry, buildExtraMesh, extraAt, extraHull, type ExtraGeometry } from './moreIce';
import type { GlassBounds } from './glassAndTable';
import type { ReplayCubePose } from './replaySystem';
import { createRandomSeed, mixSeed, mulberry32, rollSpecialCubes } from './rng';

export interface IceCubeEntity {
  index: number;
  col: number;
  row: number;
  status: CubeStatus;
  /** Cavity release threshold */
  threshold: number;
  /** Remaining silicone-ice adhesion bond (1 = fully seated, 0 = popped) */
  bond: number;
  /** Peak tray stress experienced while straining this piece */
  peakStress: number;
  /** Peak strain experienced so far */
  strain: number;
  /** Time spent settled near-rest */
  settledTime: number;
  /** Time since popped */
  airTime: number;
  /** Cooldown for micro-strain sound */
  lastStrainSoundAt: number;
  /** Whether this piece already triggered a drink splash on this round */
  hasSplashed: boolean;
  /** Whether this piece is a shimmering Golden Bonus piece (+10 coins & activates Golden Mode) */
  isGolden: boolean;
  /** Whether this piece is a shimmering iridescent Rainbow Ice piece (+15 coins & prism splash) */
  isRainbow: boolean;
  /** Whether this piece has shattered into smaller ice shards on a hard impact */
  shattered: boolean;
  /** Whether this piece has cracked/chipped on a hard rim impact */
  cracked: boolean;
  /** Gradual melting progress (0 = fresh frozen, up to ~0.38 melted) */
  meltProgress: number;
  /** Timer for emitting subtle wet patches while melting on the wooden table */
  meltPuddleTimer: number;
  /** Number of melt wet patches already emitted on the table */
  meltPuddleCount: number;
  /** Base hex colour for shard tinting */
  baseColorHex: string;
  /** Optional Frozen Surprise hidden object inside this frosted cube */
  surpriseKind: FrozenSurpriseKind | null;
  /** Whether this piece's Frozen Surprise has already been revealed */
  surpriseRevealed: boolean;
  /** Tiny 3D hidden object mounted inside the cube before reveal */
  surpriseMesh: THREE.Object3D | null;
  /** Whether this piece clipped the glass rim while airborne (for Rim Save replay detection) */
  hitRim: boolean;
  /** Twist sequence ID during which this piece popped (for Multi-Pop Combo tracking) */
  poppedTwistId: number;
  /** Whether this piece has already fired its first-landing-in-glass callback */
  countedLanding: boolean;
  /** Whether this piece has already fired its missed callback */
  countedMiss: boolean;
  /** Local half-extents [hx, hy, hz] used for buoyancy submersion depth */
  halfExtents: [number, number, number];
  /** True for spherical pieces (rotation-invariant vertical half-extent) */
  isSphere: boolean;
  /** Effective liquid-to-piece density ratio (> 1 so all frozen treats float) */
  buoyancyRatio: number;
  /** Last computed submerged fraction in [0, 1] */
  submergedFrac: number;
  /** Cooldown timers for subtle mid-air cold mist & frost crystal emission */
  mistTrailTimer: number;
  frostTrailTimer: number;
  /** Fruit/shape physics personality for distinct twist release, flight arc, and spin */
  pieceKind: 'standard' | 'half_lime' | 'strawberry' | 'watermelon' | 'starfruit';
  /** Jelly pieces only */
  wobble: Wobble | null;
  mesh: THREE.Object3D;
  body: RAPIER.RigidBody;
  colliderHandle: number;
}

interface IceShard {
  active: boolean;
  body: RAPIER.RigidBody | null;
  age: number;
  maxLife: number;
  baseScale: number;
  inGlass: boolean;
  hasSplashed: boolean;
  hasLeftWetSpot: boolean;
}

interface FrostParticle {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  baseSize: number;
  phase: number;
}

interface ColdMistParticle {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  startSize: number;
  endSize: number;
  maxAlpha: number;
  phase: number;
}

/** Lightweight soft radial cloud puff texture for subtle cold mist */
function createColdMistTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size * 0.5;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0.0, 'rgba(228, 248, 255, 1.0)');
    grad.addColorStop(0.38, 'rgba(208, 242, 255, 0.74)');
    grad.addColorStop(0.72, 'rgba(192, 234, 255, 0.28)');
    grad.addColorStop(1.0, 'rgba(192, 234, 255, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Lightweight crisp 4-point frost/ice-crystal sparkle texture */
function createFrostCrystalTexture(): THREE.CanvasTexture {
  const size = 32;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const c = size * 0.5;
    // Soft icy core glow
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c * 0.85);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.35, 'rgba(218, 246, 255, 0.72)');
    grad.addColorStop(1.0, 'rgba(200, 238, 255, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Crisp 4-point diamond crystal rays
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.moveTo(c, 2);
    ctx.lineTo(c + 2.4, c - 2.4);
    ctx.lineTo(size - 2, c);
    ctx.lineTo(c + 2.4, c + 2.4);
    ctx.lineTo(c, size - 2);
    ctx.lineTo(c - 2.4, c + 2.4);
    ctx.lineTo(2, c);
    ctx.lineTo(c - 2.4, c - 2.4);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

let cachedWaterIceMaps: {
  alphaMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} | null = null;

/**
 * Generates and caches a lightweight 256x256 procedural frost/cloudiness texture pair
 * for standard water ice cubes:
 * - alphaMap: organic, asymmetrical off-center frozen frost lobes, directional freeze streaks,
 *   clustered micro-bubbles, and hairline internal cracks with clearer wet beveled edges (~0.78).
 * - roughnessMap: crisp glossy wet base (~0.04) and wet melt channels (~0.03) contrasting with
 *   organic frosted patches (0.20..0.30), micro-bubbles, and hairline cracks.
 */
export function getWaterIceMaps(): {
  alphaMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  if (cachedWaterIceMaps) return cachedWaterIceMaps;

  const size = 256;
  const half = size * 0.5;

  // Deterministic LCG PRNG for crisp, repeatable organic frost & bubble layout
  let seed = 0x7b3e91c5;
  const rand = (): number => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };

  // Off-center asymmetrical frost lobes so faces never show a uniform centered blotch
  const lobes = [
    { x: size * 0.41, y: size * 0.44, rx: size * 0.29, ry: size * 0.19, rot: -0.44, strength: 0.84 },
    { x: size * 0.62, y: size * 0.58, rx: size * 0.22, ry: size * 0.14, rot: 0.62, strength: 0.68 },
    { x: size * 0.36, y: size * 0.65, rx: size * 0.17, ry: size * 0.12, rot: -0.92, strength: 0.52 },
  ];

  // Irregular frost wisps biased around the off-center freeze lobes
  const clouds: Array<{ x: number; y: number; r: number; strength: number }> = [];
  for (let i = 0; i < 24; i++) {
    const anchor = lobes[i % lobes.length];
    const angle = rand() * Math.PI * 2;
    const dist = Math.pow(rand(), 0.72) * size * 0.24;
    clouds.push({
      x: THREE.MathUtils.clamp(anchor.x + Math.cos(angle) * dist, 24, size - 24),
      y: THREE.MathUtils.clamp(anchor.y + Math.sin(angle) * dist, 24, size - 24),
      r: 12 + rand() * 24,
      strength: 0.38 + rand() * 0.56,
    });
  }

  // Subtle directional freeze striations / frost streaks radiating unevenly from the off-center core
  const streaks: Array<{
    x0: number;
    y0: number;
    x1: number;
    y1: number;
    width: number;
    alpha: number;
  }> = [];
  for (let i = 0; i < 16; i++) {
    const anchor = lobes[i % 2];
    const angle = rand() * Math.PI * 2;
    const r0 = 4 + rand() * 22;
    const len = 24 + rand() * 48;
    const x0 = THREE.MathUtils.clamp(anchor.x + Math.cos(angle) * r0, 18, size - 18);
    const y0 = THREE.MathUtils.clamp(anchor.y + Math.sin(angle) * r0, 18, size - 18);
    const x1 = THREE.MathUtils.clamp(x0 + Math.cos(angle + (rand() - 0.5) * 0.24) * len, 18, size - 18);
    const y1 = THREE.MathUtils.clamp(y0 + Math.sin(angle + (rand() - 0.5) * 0.24) * len, 18, size - 18);
    streaks.push({
      x0,
      y0,
      x1,
      y1,
      width: 1.2 + rand() * 2.4,
      alpha: 0.22 + rand() * 0.34,
    });
  }

  // Clustered micro-bubbles along freeze veins + sparse tiny pinprick bubbles
  const bubbles: Array<{ x: number; y: number; r: number; alpha: number }> = [];
  for (let i = 0; i < 72; i++) {
    let bx: number;
    let by: number;
    if (i < 46) {
      const anchor = lobes[i % lobes.length];
      const angle = rand() * Math.PI * 2;
      const dist = Math.pow(rand(), 0.78) * size * 0.26;
      bx = THREE.MathUtils.clamp(anchor.x + Math.cos(angle) * dist, 18, size - 18);
      by = THREE.MathUtils.clamp(anchor.y + Math.sin(angle) * dist, 18, size - 18);
    } else {
      bx = 22 + rand() * (size - 44);
      by = 22 + rand() * (size - 44);
    }
    bubbles.push({
      x: bx,
      y: by,
      r: 0.9 + Math.pow(rand(), 1.4) * 2.8,
      alpha: 0.44 + rand() * 0.48,
    });
  }

  // Organic hairline internal frost cracks (with occasional short side-forks)
  const cracks: Array<{ pts: Array<{ x: number; y: number }>; width: number; alpha: number }> = [];
  for (let i = 0; i < 11; i++) {
    const pts: Array<{ x: number; y: number }> = [];
    const anchor = lobes[i % lobes.length];
    const startAngle = rand() * Math.PI * 2;
    const startDist = rand() * size * 0.16;
    let cx = THREE.MathUtils.clamp(anchor.x + Math.cos(startAngle) * startDist, 24, size - 24);
    let cy = THREE.MathUtils.clamp(anchor.y + Math.sin(startAngle) * startDist, 24, size - 24);
    let dir = rand() * Math.PI * 2;
    pts.push({ x: cx, y: cy });
    const segs = 3 + Math.floor(rand() * 4);
    for (let s = 0; s < segs; s++) {
      dir += (rand() - 0.5) * 1.05;
      const step = 9 + rand() * 17;
      cx = THREE.MathUtils.clamp(cx + Math.cos(dir) * step, 18, size - 18);
      cy = THREE.MathUtils.clamp(cy + Math.sin(dir) * step, 18, size - 18);
      pts.push({ x: cx, y: cy });
    }
    cracks.push({ pts, width: 0.85 + rand() * 0.45, alpha: 0.46 + rand() * 0.30 });

    // Occasional short hairline fork
    if (i % 3 === 0 && pts.length >= 3) {
      const forkBase = pts[1];
      const forkDir = dir + (rand() > 0.5 ? 0.85 : -0.85);
      const forkLen = 10 + rand() * 14;
      cracks.push({
        pts: [
          { x: forkBase.x, y: forkBase.y },
          {
            x: THREE.MathUtils.clamp(forkBase.x + Math.cos(forkDir) * forkLen, 18, size - 18),
            y: THREE.MathUtils.clamp(forkBase.y + Math.sin(forkDir) * forkLen, 18, size - 18),
          },
        ],
        width: 0.8,
        alpha: 0.42,
      });
    }
  }

  // Helper to paint an elliptical off-center lobe
  const fillEllipseLobe = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    rx: number,
    ry: number,
    rot: number,
    innerStyle: string,
    midStyle: string,
    outerStyle: string
  ): void => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(1, ry / Math.max(1, rx));
    const g = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    g.addColorStop(0.0, innerStyle);
    g.addColorStop(0.54, midStyle);
    g.addColorStop(1.0, outerStyle);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // 1. Alpha map (clearer wet beveled edges ~0.78 -> asymmetrical frozen frost core 0.94..1.0)
  const aCanvas = document.createElement('canvas');
  aCanvas.width = size;
  aCanvas.height = size;
  const aCtx = aCanvas.getContext('2d');
  if (aCtx) {
    aCtx.fillStyle = 'rgb(198, 198, 198)';
    aCtx.fillRect(0, 0, size, size);

    // Off-center asymmetrical frost cores
    for (const l of lobes) {
      fillEllipseLobe(
        aCtx,
        l.x,
        l.y,
        l.rx,
        l.ry,
        l.rot,
        `rgba(255, 255, 255, ${(0.78 * l.strength).toFixed(3)})`,
        `rgba(244, 244, 244, ${(0.38 * l.strength).toFixed(3)})`,
        'rgba(198, 198, 198, 0.0)'
      );
    }

    // Irregular frost wisps
    for (const c of clouds) {
      const g = aCtx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
      g.addColorStop(0.0, `rgba(255, 255, 255, ${(0.28 * c.strength).toFixed(3)})`);
      g.addColorStop(0.58, `rgba(246, 246, 246, ${(0.12 * c.strength).toFixed(3)})`);
      g.addColorStop(1.0, 'rgba(230, 230, 230, 0.0)');
      aCtx.fillStyle = g;
      aCtx.beginPath();
      aCtx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      aCtx.fill();
    }

    // Directional freeze streaks
    aCtx.lineCap = 'round';
    for (const s of streaks) {
      const grad = aCtx.createLinearGradient(s.x0, s.y0, s.x1, s.y1);
      grad.addColorStop(0.0, `rgba(255, 255, 255, ${s.alpha.toFixed(3)})`);
      grad.addColorStop(0.65, `rgba(250, 250, 250, ${(s.alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      aCtx.strokeStyle = grad;
      aCtx.lineWidth = s.width;
      aCtx.beginPath();
      aCtx.moveTo(s.x0, s.y0);
      aCtx.lineTo(s.x1, s.y1);
      aCtx.stroke();
    }

    // Trapped micro-bubbles
    for (const b of bubbles) {
      const g = aCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0.0, `rgba(255, 255, 255, ${b.alpha.toFixed(3)})`);
      g.addColorStop(0.7, `rgba(255, 255, 255, ${(b.alpha * 0.5).toFixed(3)})`);
      g.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      aCtx.fillStyle = g;
      aCtx.beginPath();
      aCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      aCtx.fill();
    }

    // Crisp hairline cracks
    aCtx.lineCap = 'round';
    aCtx.lineJoin = 'round';
    for (const crack of cracks) {
      aCtx.strokeStyle = `rgba(255, 255, 255, ${crack.alpha.toFixed(3)})`;
      aCtx.lineWidth = crack.width;
      aCtx.beginPath();
      aCtx.moveTo(crack.pts[0].x, crack.pts[0].y);
      for (let k = 1; k < crack.pts.length; k++) aCtx.lineTo(crack.pts[k].x, crack.pts[k].y);
      aCtx.stroke();
    }
  }

  // 2. Roughness map (glossy wet base ~0.04, wet melt channels ~0.03, organic frost veins ~0.20..0.32)
  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d');
  if (rCtx) {
    // Crisp wet glossy base (~0.04 roughness)
    rCtx.fillStyle = 'rgb(10, 10, 10)';
    rCtx.fillRect(0, 0, size, size);

    // Off-center asymmetrical frost cores (~0.21..0.26 roughness)
    for (const l of lobes) {
      fillEllipseLobe(
        rCtx,
        l.x,
        l.y,
        l.rx,
        l.ry,
        l.rot,
        `rgba(66, 66, 66, ${(0.76 * l.strength).toFixed(3)})`,
        `rgba(48, 48, 48, ${(0.42 * l.strength).toFixed(3)})`,
        'rgba(10, 10, 10, 0.0)'
      );
    }

    // Organic frost wisps (~0.22..0.30 roughness)
    for (const c of clouds) {
      const v = Math.round(56 + c.strength * 22);
      const g = rCtx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
      g.addColorStop(0.0, `rgba(${v}, ${v}, ${v}, ${(0.48 * c.strength).toFixed(3)})`);
      g.addColorStop(0.65, `rgba(${v}, ${v}, ${v}, ${(0.20 * c.strength).toFixed(3)})`);
      g.addColorStop(1.0, `rgba(${v}, ${v}, ${v}, 0.0)`);
      rCtx.fillStyle = g;
      rCtx.beginPath();
      rCtx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      rCtx.fill();
    }

    // Directional freeze streaks (~0.26 roughness)
    rCtx.lineCap = 'round';
    for (const s of streaks) {
      const grad = rCtx.createLinearGradient(s.x0, s.y0, s.x1, s.y1);
      grad.addColorStop(0.0, `rgba(74, 74, 74, ${(s.alpha * 0.85).toFixed(3)})`);
      grad.addColorStop(0.65, `rgba(64, 64, 64, ${(s.alpha * 0.40).toFixed(3)})`);
      grad.addColorStop(1.0, 'rgba(64, 64, 64, 0.0)');
      rCtx.strokeStyle = grad;
      rCtx.lineWidth = s.width * 1.1;
      rCtx.beginPath();
      rCtx.moveTo(s.x0, s.y0);
      rCtx.lineTo(s.x1, s.y1);
      rCtx.stroke();
    }

    // Glossy wet melt pockets & channels (~0.03 roughness) carving through frost for crisp wet specular contrast
    for (let i = 0; i < 18; i++) {
      const wx = 20 + rand() * (size - 40);
      const wy = 20 + rand() * (size - 40);
      const wr = 11 + rand() * 20;
      const g = rCtx.createRadialGradient(wx, wy, 0, wx, wy, wr);
      g.addColorStop(0.0, 'rgba(8, 8, 8, 0.78)');
      g.addColorStop(0.62, 'rgba(9, 9, 9, 0.36)');
      g.addColorStop(1.0, 'rgba(10, 10, 10, 0.0)');
      rCtx.fillStyle = g;
      rCtx.beginPath();
      rCtx.arc(wx, wy, wr, 0, Math.PI * 2);
      rCtx.fill();
    }

    // Subtle off-center glossy edge polish so bevels always read crisp & wet
    const edgeGloss = rCtx.createRadialGradient(half, half, size * 0.30, half, half, size * 0.52);
    edgeGloss.addColorStop(0.0, 'rgba(10, 10, 10, 0.0)');
    edgeGloss.addColorStop(0.72, 'rgba(9, 9, 9, 0.38)');
    edgeGloss.addColorStop(1.0, 'rgba(8, 8, 8, 0.75)');
    rCtx.fillStyle = edgeGloss;
    rCtx.fillRect(0, 0, size, size);

    // Trapped micro-bubbles (~0.32 roughness)
    for (const b of bubbles) {
      const g = rCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 1.15);
      g.addColorStop(0.0, `rgba(84, 84, 84, ${(b.alpha * 0.85).toFixed(3)})`);
      g.addColorStop(1.0, 'rgba(84, 84, 84, 0.0)');
      rCtx.fillStyle = g;
      rCtx.beginPath();
      rCtx.arc(b.x, b.y, b.r * 1.15, 0, Math.PI * 2);
      rCtx.fill();
    }

    // Crisp hairline internal frost cracks (~0.35 roughness)
    rCtx.lineCap = 'round';
    rCtx.lineJoin = 'round';
    for (const crack of cracks) {
      rCtx.strokeStyle = `rgba(92, 92, 92, ${(crack.alpha * 0.9).toFixed(3)})`;
      rCtx.lineWidth = crack.width * 1.1;
      rCtx.beginPath();
      rCtx.moveTo(crack.pts[0].x, crack.pts[0].y);
      for (let k = 1; k < crack.pts.length; k++) rCtx.lineTo(crack.pts[k].x, crack.pts[k].y);
      rCtx.stroke();
    }
  }

  const alphaMap = new THREE.CanvasTexture(aCanvas);
  alphaMap.wrapS = THREE.RepeatWrapping;
  alphaMap.wrapT = THREE.RepeatWrapping;
  alphaMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.needsUpdate = true;

  cachedWaterIceMaps = { alphaMap, roughnessMap };
  return cachedWaterIceMaps;
}

interface ActiveSurpriseReveal {
  mesh: THREE.Object3D;
  cube: IceCubeEntity;
  age: number;
  duration: number;
  startPos: THREE.Vector3;
}

function createStarGeometry(radius: number, height: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const points = 5;
  const outerR = radius;
  const innerR = radius * 0.48;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const extrudeDepth = Math.max(0.08, height - 0.06);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.03,
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}

function createHexPrismGeometry(radius: number, height: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const sides = 6;
  for (let i = 0; i < sides; i++) {
    const angle = (i * Math.PI * 2) / sides;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const extrudeDepth = Math.max(0.08, height - 0.06);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.028,
    bevelThickness: 0.03,
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}

/** Faceted crystal Diamond Gem (cut brilliant / bipyramid with flat table crown) */
function createDiamondGeometry(radius: number, height: number): THREE.BufferGeometry {
  const r = radius;
  const hTop = height * 0.44;
  const hMid = height * 0.12;
  const hBot = -height * 0.52;
  const rCrown = r * 0.56;

  // Build an 8-facet brilliant-cut diamond lathe profile (flat top table, crown bevel, girdle, pavilion point)
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.001, hBot),
    new THREE.Vector2(r, hMid),
    new THREE.Vector2(rCrown, hTop),
    new THREE.Vector2(0.001, hTop),
  ];
  const geo = new THREE.LatheGeometry(profile, 8);
  const nonIndexed = geo.toNonIndexed();
  geo.dispose();
  nonIndexed.computeVertexNormals();
  return nonIndexed;
}

/** Smooth beveled 3D Heart Cube */
function createHeartGeometry(size: number, height: number): THREE.ExtrudeGeometry {
  const s = size * 0.52;
  const shape = new THREE.Shape();
  shape.moveTo(0, -s * 0.92);
  shape.bezierCurveTo(s * 0.15, -s * 0.82, s * 1.02, -s * 0.20, s * 0.96, s * 0.36);
  shape.bezierCurveTo(s * 0.92, s * 0.84, s * 0.36, s * 0.98, 0, s * 0.52);
  shape.bezierCurveTo(-s * 0.36, s * 0.98, -s * 0.92, s * 0.84, -s * 0.96, s * 0.36);
  shape.bezierCurveTo(-s * 1.02, -s * 0.20, -s * 0.15, -s * 0.82, 0, -s * 0.92);
  shape.closePath();

  const extrudeDepth = Math.max(0.07, height - 0.06);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.026,
    bevelThickness: 0.03,
  });
  geo.center();
  geo.rotateX(-Math.PI / 2); // point toward the player, so hearts read the right way up on screen
  return geo;
}

/** Sculpted Hexagon Honeycomb tile with crisp beveled hex cells */
function createHoneycombGeometry(radius: number, height: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI * 2) / 6 + Math.PI / 6;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const extrudeDepth = Math.max(0.07, height - 0.05);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.024,
    bevelThickness: 0.025,
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return geo;
}

/** Merges multiple non-indexed or indexed BufferGeometries (positions + normals) into one geometry */
function mergeSimpleGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const nonIndexed = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  let totalVerts = 0;
  for (const g of nonIndexed) {
    totalVerts += g.getAttribute('position').count;
  }
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const g of nonIndexed) {
    if (!g.getAttribute('normal')) g.computeVertexNormals();
    const pos = g.getAttribute('position');
    const norm = g.getAttribute('normal');
    for (let i = 0; i < pos.count; i++) {
      const i3 = (offset + i) * 3;
      positions[i3] = pos.getX(i);
      positions[i3 + 1] = pos.getY(i);
      positions[i3 + 2] = pos.getZ(i);
      normals[i3] = norm.getX(i);
      normals[i3 + 1] = norm.getY(i);
      normals[i3 + 2] = norm.getZ(i);
    }
    offset += pos.count;
    if (g !== geos[nonIndexed.indexOf(g)]) g.dispose();
  }
  for (const g of geos) g.dispose();

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return merged;
}

/** Crisp semicircular Half Lime Slice (outer green rind, pale pith, 5 segmented translucent flesh wedges) */
function createHalfLimeGeometries(
  radius: number,
  height: number
): {
  rindGeo: THREE.BufferGeometry;
  pithGeo: THREE.BufferGeometry;
  fleshGeo: THREE.BufferGeometry;
} {
  const yCenterShift = -radius * 0.44;
  const makeHalfDisc = (r: number, depth: number, bevel: number): THREE.ExtrudeGeometry => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, r, 0, Math.PI, false);
    shape.lineTo(r, 0);
    shape.closePath();
    const extrudeDepth = Math.max(0.035, depth - bevel * 2);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: extrudeDepth,
      bevelEnabled: bevel > 0,
      bevelSegments: 2,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
      curveSegments: 24,
    });
    geo.translate(0, yCenterShift, -extrudeDepth * 0.5);
    geo.rotateX(-Math.PI / 2);
    return geo;
  };

  const rindGeo = makeHalfDisc(radius, height, 0.009);
  const pithGeo = makeHalfDisc(radius * 0.90, height * 1.03, 0.005);

  // 5 crisp translucent citrus flesh segments separated by pale pith radial membranes
  const segCount = 5;
  const margin = 0.075;
  const totalSpan = Math.PI - margin * 2;
  const gap = 0.068;
  const segSpan = (totalSpan - gap * (segCount - 1)) / segCount;
  const innerR = radius * 0.14;
  const outerR = radius * 0.81;
  const segShapes: THREE.Shape[] = [];

  for (let i = 0; i < segCount; i++) {
    const a0 = margin + i * (segSpan + gap);
    const a1 = a0 + segSpan;
    const s = new THREE.Shape();
    s.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    s.lineTo(Math.cos(a0) * outerR, Math.sin(a0) * outerR);
    const arcSteps = 6;
    for (let k = 1; k <= arcSteps; k++) {
      const a = a0 + (a1 - a0) * (k / arcSteps);
      s.lineTo(Math.cos(a) * outerR, Math.sin(a) * outerR);
    }
    s.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
    s.closePath();
    segShapes.push(s);
  }

  const fleshDepth = Math.max(0.04, height * 1.08);
  const fleshGeo = new THREE.ExtrudeGeometry(segShapes, {
    depth: fleshDepth,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.004,
    bevelThickness: 0.004,
  });
  fleshGeo.translate(0, yCenterShift, -fleshDepth * 0.5);
  fleshGeo.rotateX(-Math.PI / 2);

  return { rindGeo, pithGeo, fleshGeo };
}

/** Plump 3D Strawberry (tapered berry body, subtle golden seed dots, leafy green calyx cap) */
function createStrawberryGeometries(
  sx: number,
  sy: number,
  sz: number
): {
  bodyGeo: THREE.BufferGeometry;
  seedsGeo: THREE.BufferGeometry;
  calyxGeo: THREE.BufferGeometry;
} {
  const len = sz * 0.96;
  const maxR = sx * 0.48;
  const ySquash = Math.min(0.86, Math.max(0.68, sy / Math.max(0.2, sx)));

  // Smooth plump strawberry profile from tip (-len*0.5) to crown (+len*0.46)
  const profilePoints: THREE.Vector2[] = [];
  const steps = 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = tip, 1 = crown
    const y = -len * 0.50 + t * len * 0.96;
    let rFrac: number;
    if (t < 0.04) {
      rFrac = 0.002 + (t / 0.04) * 0.16;
    } else if (t > 0.94) {
      rFrac = THREE.MathUtils.lerp(0.68, 0.002, (t - 0.94) / 0.06);
    } else {
      // Plump heart-like shoulder peaking around t = 0.72
      rFrac = Math.pow(Math.sin(Math.pow(t, 0.74) * Math.PI * 0.92), 0.72);
    }
    profilePoints.push(new THREE.Vector2(Math.max(0.001, maxR * rFrac), y));
  }

  const bodyGeo = new THREE.LatheGeometry(profilePoints, 20);
  bodyGeo.scale(1.0, 1.0, ySquash);
  bodyGeo.rotateX(-Math.PI / 2);
  bodyGeo.computeVertexNormals();

  // Subtle seed dots distributed in 3 staggered rings across the berry body
  const seedParts: THREE.BufferGeometry[] = [];
  const rings = [
    { t: 0.28, count: 6, phase: 0.2 },
    { t: 0.52, count: 8, phase: 0.5 },
    { t: 0.74, count: 8, phase: 0.15 },
  ];
  for (const ring of rings) {
    const yLocal = -len * 0.50 + ring.t * len * 0.96;
    const rFrac = Math.pow(Math.sin(Math.pow(ring.t, 0.74) * Math.PI * 0.92), 0.72);
    const rSurf = maxR * rFrac * 0.985;
    for (let k = 0; k < ring.count; k++) {
      const a = (k / ring.count) * Math.PI * 2 + ring.phase;
      const dot = new THREE.SphereGeometry(0.015, 6, 5);
      dot.scale(0.85, 1.25, 0.75);
      // Position before rotateX(-PI/2): (cos*r, yLocal, sin*r*ySquash)
      const px = Math.cos(a) * rSurf;
      const py = Math.sin(a) * rSurf * ySquash;
      const pz = -yLocal;
      dot.translate(px, py, pz);
      seedParts.push(dot);
    }
  }
  const seedsGeo = mergeSimpleGeometries(seedParts);

  // Leafy 5-pointed green calyx cap + tiny stem nub at crown (z = -len * 0.45)
  const calyxShape = new THREE.Shape();
  const leaves = 5;
  const leafOuter = maxR * 0.72;
  const leafInner = maxR * 0.26;
  for (let i = 0; i < leaves * 2; i++) {
    const r = i % 2 === 0 ? leafOuter : leafInner;
    const a = (i * Math.PI) / leaves - Math.PI / 2;
    const lx = Math.cos(a) * r;
    const ly = Math.sin(a) * r * ySquash;
    if (i === 0) calyxShape.moveTo(lx, ly);
    else calyxShape.lineTo(lx, ly);
  }
  calyxShape.closePath();

  const calyxCap = new THREE.ExtrudeGeometry(calyxShape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.008,
    bevelThickness: 0.008,
  });
  calyxCap.translate(0, 0, -len * 0.46);

  const stemGeo = new THREE.CylinderGeometry(0.018, 0.024, 0.075, 7);
  stemGeo.rotateX(Math.PI / 2);
  stemGeo.translate(0, 0.006, -len * 0.49);

  const calyxGeo = mergeSimpleGeometries([calyxCap, stemGeo]);
  return { bodyGeo, seedsGeo, calyxGeo };
}

/** Triangular Watermelon Wedge (green rind, pale rim, juicy red flesh, dark seed accents) */
function createWatermelonGeometries(
  radius: number,
  height: number
): {
  rindGeo: THREE.BufferGeometry;
  pithGeo: THREE.BufferGeometry;
  fleshGeo: THREE.BufferGeometry;
  seedsGeo: THREE.BufferGeometry;
} {
  const halfAngle = 0.56; // ~64 deg slice
  const wedgeR = radius * 1.72;
  const yCenterShift = -wedgeR * 0.52;

  const makeWedge = (r: number, depth: number, bevel: number): THREE.ExtrudeGeometry => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    const a0 = Math.PI / 2 - halfAngle;
    const a1 = Math.PI / 2 + halfAngle;
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
      const a = a0 + (a1 - a0) * (i / arcSteps);
      s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    s.closePath();
    const extrudeDepth = Math.max(0.035, depth - bevel * 2);
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: extrudeDepth,
      bevelEnabled: bevel > 0,
      bevelSegments: 2,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
    });
    geo.translate(0, yCenterShift, -extrudeDepth * 0.5);
    geo.rotateX(-Math.PI / 2);
    return geo;
  };

  const rindGeo = makeWedge(wedgeR, height, 0.010);
  const pithGeo = makeWedge(wedgeR * 0.90, height * 1.03, 0.005);
  const fleshGeo = makeWedge(wedgeR * 0.83, height * 1.07, 0.005);

  // 5 dark teardrop seed accents embedded cleanly on top & bottom faces
  const seedShapes: THREE.Shape[] = [];
  const seedSpecs = [
    { rFrac: 0.62, angFrac: -0.52 },
    { rFrac: 0.64, angFrac: 0.0 },
    { rFrac: 0.62, angFrac: 0.52 },
    { rFrac: 0.42, angFrac: -0.32 },
    { rFrac: 0.42, angFrac: 0.32 },
  ];
  for (const spec of seedSpecs) {
    const a = Math.PI / 2 + spec.angFrac * halfAngle;
    const dist = wedgeR * spec.rFrac;
    const cx = Math.cos(a) * dist;
    const cy = Math.sin(a) * dist;
    const sr = radius * 0.068;
    const seed = new THREE.Shape();
    seed.absellipse(cx, cy, sr * 0.72, sr * 1.25, 0, Math.PI * 2, false, a - Math.PI / 2);
    seedShapes.push(seed);
  }
  const seedDepth = Math.max(0.04, height * 1.12);
  const seedsGeo = new THREE.ExtrudeGeometry(seedShapes, {
    depth: seedDepth,
    bevelEnabled: false,
    steps: 1,
    curveSegments: 8,
  });
  seedsGeo.translate(0, yCenterShift, -seedDepth * 0.5);
  seedsGeo.rotateX(-Math.PI / 2);

  return { rindGeo, pithGeo, fleshGeo, seedsGeo };
}

/** 5-Pointed Starfruit Slice (plump organic 5-lobed carambola rind, translucent flesh, 5 central seeds) */
function createStarfruitGeometries(
  radius: number,
  height: number
): {
  rindGeo: THREE.BufferGeometry;
  fleshGeo: THREE.BufferGeometry;
  seedsGeo: THREE.BufferGeometry;
} {
  const makeStarfruitShape = (r: number): THREE.Shape => {
    const shape = new THREE.Shape();
    const samples = 50;
    for (let i = 0; i < samples; i++) {
      const theta = (i / samples) * Math.PI * 2;
      // Lobe peak at theta = PI/2 so after rotateX(-PI/2) it points toward -Z matching tray cavity
      const lobe = Math.cos(5 * (theta - Math.PI / 2));
      const rad = r * (0.74 + 0.27 * lobe + 0.03 * Math.cos(10 * (theta - Math.PI / 2)));
      const x = Math.cos(theta) * rad;
      const y = Math.sin(theta) * rad;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
  };

  const makeLayer = (r: number, depth: number, bevel: number): THREE.ExtrudeGeometry => {
    const extrudeDepth = Math.max(0.035, depth - bevel * 2);
    const geo = new THREE.ExtrudeGeometry(makeStarfruitShape(r), {
      depth: extrudeDepth,
      bevelEnabled: bevel > 0,
      bevelSegments: 2,
      steps: 1,
      bevelSize: bevel,
      bevelThickness: bevel,
    });
    geo.translate(0, 0, -extrudeDepth * 0.5);
    geo.rotateX(-Math.PI / 2);
    return geo;
  };

  const rindGeo = makeLayer(radius, height, 0.010);
  const fleshGeo = makeLayer(radius * 0.87, height * 1.06, 0.005);

  // 5 small amber seed pockets in a pentagon near the core
  const seedShapes: THREE.Shape[] = [];
  for (let i = 0; i < 5; i++) {
    const theta = Math.PI / 2 + (i * Math.PI * 2) / 5;
    const dist = radius * 0.27;
    const cx = Math.cos(theta) * dist;
    const cy = Math.sin(theta) * dist;
    const sr = radius * 0.062;
    const s = new THREE.Shape();
    s.absellipse(cx, cy, sr * 0.65, sr * 1.2, 0, Math.PI * 2, false, theta - Math.PI / 2);
    seedShapes.push(s);
  }
  const seedDepth = Math.max(0.04, height * 1.11);
  const seedsGeo = new THREE.ExtrudeGeometry(seedShapes, {
    depth: seedDepth,
    bevelEnabled: false,
    steps: 1,
    curveSegments: 8,
  });
  seedsGeo.translate(0, 0, -seedDepth * 0.5);
  seedsGeo.rotateX(-Math.PI / 2);

  return { rindGeo, fleshGeo, seedsGeo };
}

export {
  mergeSimpleGeometries,
  createStarGeometry,
  createDiamondGeometry,
  createHeartGeometry,
  createHoneycombGeometry,
  createHalfLimeGeometries,
  createStrawberryGeometries,
  createWatermelonGeometries,
  createStarfruitGeometries,
};

const PALE_ICE = new THREE.Color('#e4f6ff');
/** Soft round glints in place of the square points WebGL draws by default */
function roundSparkle(mat: THREE.PointsMaterial): void {
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_particle_fragment>',
      'float sparkR = length(gl_PointCoord - 0.5); diffuseColor.a *= smoothstep(0.5, 0.18, sparkR);'
    );
  };
}

export class IceCubeSystem {
  public readonly group: THREE.Group;
  public readonly cubes: IceCubeEntity[] = [];
  public readonly colliderToCube = new Map<number, IceCubeEntity>();
  public readonly level: LevelConfig;
  public readonly seed: number;
  private readonly thresholdRng: () => number;

  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly goldenMat: THREE.MeshPhysicalMaterial;
  private readonly rainbowMat: THREE.MeshPhysicalMaterial;
  private readonly rainbowUniforms: {
    uRainbowTime: { value: number };
    uRainbowInvSize: { value: number };
  };
  private readonly surpriseShellMat: THREE.MeshPhysicalMaterial;
  private readonly surpriseFruitMat: THREE.MeshPhysicalMaterial;
  private readonly surpriseStarMat: THREE.MeshPhysicalMaterial;
  private readonly surpriseCoinMat: THREE.MeshPhysicalMaterial;
  private readonly world: RAPIER.World;
  private liteMode: boolean;
  private nightModeAmount = 0;
  private readonly _nightIceGlow = new THREE.Color('#28eeff');
  private readonly nightIceUniforms = {
    uNightMix: { value: 0.0 },
    uNightGlowColor: { value: new THREE.Color('#28eeff') },
  };
  private readonly waterIceUniforms = {
    uLiquidSurfaceY: { value: -10.0 },
    uGlassCenterXZ: { value: new THREE.Vector2(0, 0) },
    uGlassRadiusSq: { value: 1.0 },
    uDrinkColor: { value: new THREE.Color('#e02868') },
  };
  private readonly waterIceMats: Array<{ mat: THREE.MeshPhysicalMaterial; baseOpacity: number }> = [];
  private readonly iceMats: Array<{ mat: THREE.MeshPhysicalMaterial; baseTransmission: number }> = [];
  private readonly fruitMats: Array<{ mat: THREE.MeshPhysicalMaterial; baseTransmission: number }> = [];
  private readonly accentMats: Array<{ mat: THREE.MeshStandardMaterial; nightEmissive: number; isPhysical: boolean }> = [];
  private physicsDetached = false;
  private readonly activeReveals: ActiveSurpriseReveal[] = [];
  private readonly stackedFloaters: Array<{
    mesh: THREE.Object3D;
    relX: number;
    relZ: number;
    relYOffset: number;
    phase: number;
  }> = [];

  // Pooled frost / ice-crystal particles (zero runtime allocation)
  private readonly particles: FrostParticle[] = [];
  private readonly maxParticles = 84;
  private readonly particleGeo: THREE.BufferGeometry;
  private readonly particlePositions: Float32Array;
  private readonly particleSizes: Float32Array;
  private readonly particleAlphas: Float32Array;
  private readonly frostTexture: THREE.CanvasTexture;
  private readonly particlePoints: THREE.Points;
  private particleCursor = 0;

  // Pooled subtle cold mist puff particles (zero runtime allocation)
  private readonly mistParticles: ColdMistParticle[] = [];
  private readonly maxMistParticles = 48;
  private readonly mistGeo: THREE.BufferGeometry;
  private readonly mistPositions: Float32Array;
  private readonly mistSizes: Float32Array;
  private readonly mistAlphas: Float32Array;
  private readonly mistTexture: THREE.CanvasTexture;
  private readonly mistPoints: THREE.Points;
  private mistCursor = 0;

  // Pooled golden sparkle particles for Golden Mode & Frozen Surprise celebrations
  private readonly goldenParticles: FrostParticle[] = [];
  private readonly maxGoldenParticles = 72;
  private readonly goldenParticleGeo: THREE.BufferGeometry;
  private readonly goldenParticlePositions: Float32Array;
  private readonly goldenParticlePoints: THREE.Points;
  private goldenParticleCursor = 0;

  // Pooled rainbow prism sparkle particles for Rainbow Ice pops & splashes
  private readonly rainbowParticles: FrostParticle[] = [];
  private readonly maxRainbowParticles = 64;
  private readonly rainbowParticleGeo: THREE.BufferGeometry;
  private readonly rainbowParticlePositions: Float32Array;
  private readonly rainbowParticleColors: Float32Array;
  private readonly rainbowParticlePoints: THREE.Points;
  private rainbowParticleCursor = 0;

  // Pooled instanced ice shards for hard-impact cracking & shattering (1 draw call)
  private readonly shards: IceShard[] = [];
  private readonly maxShards = 30;
  private readonly shardGeo: THREE.BufferGeometry;
  private readonly shardMat: THREE.MeshPhysicalMaterial;
  private readonly shardMesh: THREE.InstancedMesh;
  private shardCursor = 0;
  private readonly _shardZeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
  private readonly _shardMat4 = new THREE.Matrix4();
  private readonly _shardPos = new THREE.Vector3();
  private readonly _shardQuat = new THREE.Quaternion();
  private readonly _shardScale = new THREE.Vector3();
  private readonly _shardColor = new THREE.Color();

  // Scratch vectors
  private readonly _wiggle = new THREE.Vector3();
  private readonly _launchVel = new THREE.Vector3();
  private readonly _toGlass = new THREE.Vector3();
  private readonly _splashPos = new THREE.Vector3();
  private readonly _trailPos = new THREE.Vector3();
  private readonly _trailVel = new THREE.Vector3();
  private readonly _spawnPos = new THREE.Vector3();
  private readonly _revealPos = new THREE.Vector3();

  constructor(world: RAPIER.World, level: LevelConfig, traySeed?: number, liteMode = false) {
    this.world = world;
    this.liteMode = liteMode;
    this.level = level;
    this.seed = traySeed !== undefined ? ((traySeed >>> 0) || 1) : createRandomSeed();
    this.thresholdRng = mulberry32(mixSeed(this.seed, 0x2c1b3c6d));
    this.group = new THREE.Group();

    const [sx, sy, sz] = level.ice.size;
    const palette = level.ice.palette && level.ice.palette.length > 0
      ? level.ice.palette
      : [level.ice.tint];

    const specialRoll = rollSpecialCubes(this.seed, level.ice.count, level.ice.goldenIndices);
    const goldenSet = new Set<number>(level.fx ? [] : specialRoll.goldenIndices);
    const surpriseIndex = level.fx ? -1 : specialRoll.surpriseIndex;
    const surpriseKindPick = specialRoll.surpriseKind;
    const rainbowIndex = level.rainbowAt ?? (level.fx ? -1 : specialRoll.rainbowIndex);

    const isWaterIceTint = (hex: string): boolean => {
      const col = new THREE.Color(hex);
      const hsl = { h: 0, s: 0, l: 0 };
      col.getHSL(hsl);
      return hsl.s < 0.16 || hsl.l > 0.82;
    };

    const boostIceColor = (hex: string, isCrystalIce: boolean): THREE.Color => {
      const col = new THREE.Color(hex);
      const hsl = { h: 0, s: 0, l: 0 };
      col.getHSL(hsl);

      // Pale / near-white crystal tints stay pale frosty ice (routed to makeWaterIceMat)
      if (isCrystalIce && (hsl.s < 0.16 || hsl.l > 0.82)) {
        return col.clone().lerp(new THREE.Color('#e8f8ff'), 0.45);
      }

      // Map directly to vivid, clean, high-saturation candy/jewel colors tuned for AgX tone mapping
      let anchorHex = '#00c8ff';
      let targetL = 0.44;
      if (hsl.h >= 0.88 || hsl.h < 0.04) {
        anchorHex = '#ff1e70'; // Bright berry pink
        targetL = 0.46;
      } else if (hsl.h < 0.115) {
        anchorHex = '#ff6a00'; // Bright tangerine
        targetL = 0.45;
      } else if (hsl.h < 0.21) {
        anchorHex = '#ffd400'; // Vivid lemon
        targetL = 0.46;
      } else if (hsl.h < 0.45) {
        anchorHex = '#16e060'; // Fresh emerald / lime
        targetL = 0.43;
      } else if (hsl.h < 0.63) {
        anchorHex = '#00c8ff'; // Electric cyan
        targetL = 0.44;
      } else {
        anchorHex = '#8440ff'; // Vibrant violet
        targetL = 0.48;
      }

      const lifted = new THREE.Color().setHSL(hsl.h, 1.0, targetL);
      const anchor = new THREE.Color(anchorHex);
      return lifted.lerp(anchor, 0.78);
    };

    /**
     * Single-pass wet frosted Fresnel + waterline shader for standard water ice cubes:
     * - Asymmetrical procedural frost/cloudiness maps give organic off-center frost veins,
     *   freeze streaks, trapped micro-bubbles & hairline cracks while keeping beveled edges wet-glossy.
     * - depthWrite: true with 0.76 base opacity prevents overlapping cubes from ghosting through each other.
     * - Submerged lower portion blends smoothly with the drink color (never harsh cyan or dark seams),
     *   while exposed faces & bevels (including cubes seated in the mint tray) catch crisp wet highlights.
     */
    const applyWaterIceFresnelShader = (mat: THREE.MeshPhysicalMaterial): void => {
      mat.customProgramCacheKey = () => 'water-ice-fresnel-v3';
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uNightMix = this.nightIceUniforms.uNightMix;
        shader.uniforms.uLiquidSurfaceY = this.waterIceUniforms.uLiquidSurfaceY;
        shader.uniforms.uGlassCenterXZ = this.waterIceUniforms.uGlassCenterXZ;
        shader.uniforms.uGlassRadiusSq = this.waterIceUniforms.uGlassRadiusSq;
        shader.uniforms.uDrinkColor = this.waterIceUniforms.uDrinkColor;

        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `#include <common>
            varying vec3 vWaterWorldPos;
            varying vec3 vWaterWorldNormal;`
          )
          .replace(
            '#include <worldpos_vertex>',
            `#include <worldpos_vertex>
            vWaterWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
            vWaterWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
          );

        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            uniform float uNightMix;
            uniform float uLiquidSurfaceY;
            uniform vec2 uGlassCenterXZ;
            uniform float uGlassRadiusSq;
            uniform vec3 uDrinkColor;
            varying vec3 vWaterWorldPos;
            varying vec3 vWaterWorldNormal;`
          )
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
            float wFrostSample = 0.22;
            #ifdef USE_ROUGHNESSMAP
              wFrostSample = texture2D(roughnessMap, vRoughnessMapUv).g;
            #endif
            float wFrostMask = smoothstep(0.08, 0.30, wFrostSample);
            // Lift asymmetrical frost veins, streaks, micro-bubbles & hairline cracks toward crisp frosty white
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.99, 1.0), wFrostMask * 0.36);

            // Smooth waterline blend: submerged faces absorb the drink tint without stark cyan or dark seams,
            // while exposed upper faces stay crisp wet icy white.
            vec2 wGlassDelta = vWaterWorldPos.xz - uGlassCenterXZ;
            float wInGlass = 1.0 - smoothstep(uGlassRadiusSq * 0.80, uGlassRadiusSq * 1.06, dot(wGlassDelta, wGlassDelta));
            float wBelowSurf = uLiquidSurfaceY - vWaterWorldPos.y;
            float wSubmerged = wInGlass * smoothstep(-0.06, 0.28, wBelowSurf);
            float wExposedTop = wInGlass * smoothstep(-0.02, 0.12, -wBelowSurf) * (1.0 - smoothstep(0.22, 0.54, -wBelowSurf));
            vec3 wSubmergedTint = mix(vec3(0.92, 0.95, 0.98), uDrinkColor, 0.58);
            diffuseColor.rgb = mix(diffuseColor.rgb, wSubmergedTint, wSubmerged * 0.50);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.99, 1.0), wExposedTop * 0.24);`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            vec3 wViewDir = normalize(vViewPosition);
            float wNdotV = clamp(abs(dot(normal, wViewDir)), 0.0, 1.0);
            // Tighter wet bevel/rim Fresnel so rounded edges glisten crisply instead of milky washout
            float wFresnel = pow(1.0 - wNdotV, 3.35);
            float wSharpRim = pow(1.0 - wNdotV, 5.5);
            float wDayMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
            float wRimScale = 1.0 + wExposedTop * 0.28 - wSubmerged * 0.34;
            float wWetPatch = 1.0 - wFrostMask * 0.52;

            // Crisp wet key-light & overhead studio specular glint on top faces and rounded bevels
            // (ensures cubes seated flat in the mint tray also catch a sharp wet top highlight)
            vec3 wWorldN = normalize(vWaterWorldNormal);
            vec3 wWorldV = normalize(cameraPosition - vWaterWorldPos);
            vec3 wKeyHalf = normalize(normalize(vec3(0.40, 0.84, 0.36)) + wWorldV);
            vec3 wTopHalf = normalize(normalize(vec3(-0.18, 0.94, 0.28)) + wWorldV);
            float wKeyGlint = pow(max(dot(wWorldN, wKeyHalf), 0.0), 48.0) * 0.58;
            float wTopSheen = pow(max(dot(wWorldN, wTopHalf), 0.0), 22.0) * smoothstep(0.45, 0.95, wWorldN.y) * 0.28;
            float wWetGlint = (wKeyGlint + wTopSheen) * wWetPatch * (1.0 - wSubmerged * 0.65);

            // Blend edge glow smoothly with drink color below waterline so submerged faces never turn starkly teal
            vec3 wDayRimCol = mix(vec3(0.96, 0.99, 1.0), mix(vec3(0.94, 0.96, 1.0), uDrinkColor, 0.42), wSubmerged * 0.72);
            vec3 wNightRimCol = mix(vec3(0.72, 0.95, 1.0), mix(vec3(0.90, 0.95, 1.0), uDrinkColor, 0.48), wSubmerged * 0.78);
            vec3 dayEdgeGlow = (wDayRimCol * ((wFresnel * 0.30 + wSharpRim * 0.28) * wRimScale) + vec3(0.98, 0.995, 1.0) * wWetGlint) * wDayMask;
            vec3 nightEdgeGlow = (wNightRimCol * ((wFresnel * 0.82 + wSharpRim * 0.36) * wRimScale) + vec3(0.88, 0.97, 1.0) * (wWetGlint * 0.55)) * uNightMix;
            totalEmissiveRadiance += dayEdgeGlow + nightEdgeGlow;`
          )
          .replace(
            '#include <opaque_fragment>',
            `
            vec3 wSpec = totalSpecular;
            #ifdef USE_CLEARCOAT
              wSpec += (clearcoatSpecularDirect + clearcoatSpecularIndirect) * material.clearcoat;
            #endif
            float wSpecLum = max(wSpec.r, max(wSpec.g, wSpec.b));
            float wFresnelA = pow(clamp(1.0 - abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 3.1);
            float wAlphaBoost = wFresnelA * mix(0.16, 0.20, uNightMix) + smoothstep(0.14, 0.85, wSpecLum) * 0.20;
            float wFinalAlpha = clamp(diffuseColor.a + wAlphaBoost, 0.50, mix(0.92, 0.96, uNightMix));
            gl_FragColor = vec4(outgoingLight, wFinalAlpha);`
          );
      };
    };

    const applyNeonFresnelShader = (
      mat: THREE.MeshPhysicalMaterial,
      cacheKey: string,
      cyanMix: number,
      coreGlowStrength: number,
      edgeGlowStrength: number
    ): void => {
      mat.customProgramCacheKey = () => cacheKey;
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uNightMix = this.nightIceUniforms.uNightMix;
        shader.uniforms.uNightGlowColor = this.nightIceUniforms.uNightGlowColor;
        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            uniform float uNightMix;
            uniform vec3 uNightGlowColor;`
          )
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
            vec3 nOrigColor = diffuseColor.rgb;
            float dayMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
            if (dayMask > 0.001) {
              // Deepen chroma in Day/Golden Hour so cubes sit in peak saturation band without highlight washout
              vec3 richCube = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.55)) * 0.78;
              diffuseColor.rgb = mix(diffuseColor.rgb, richCube, dayMask);
            }
            if (uNightMix > 0.001) {
              // Keep rich readable base color in Night Mode so directional/rim highlights model 3D facets
              vec3 nightBase = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.25)) * 0.72;
              diffuseColor.rgb = mix(diffuseColor.rgb, nightBase, uNightMix);
            }`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            if (dayMask > 0.001) {
              // Saturated inner glow in Day/Golden Hour so candy/jewel ice stays rich & vibrant from within
              vec3 richGlow = pow(max(nOrigColor, vec3(0.001)), vec3(1.65)) * 0.16;
              totalEmissiveRadiance += richGlow * dayMask;
            }
            if (uNightMix > 0.001) {
              vec3 nViewDir = normalize(vViewPosition);
              float nFresnel = pow(clamp(1.0 - abs(dot(normal, nViewDir)), 0.0, 1.0), 2.4);
              float cMax = max(0.02, max(nOrigColor.r, max(nOrigColor.g, nOrigColor.b)));
              vec3 satOrig = pow(max(nOrigColor / cMax, vec3(0.001)), vec3(1.35));
              vec3 richNeon = mix(satOrig, uNightGlowColor, ${cyanMix.toFixed(2)});
              vec3 coreNeon = richNeon * ${coreGlowStrength.toFixed(2)};
              vec3 hotEdge = mix(richNeon, vec3(1.0), 0.28) * (nFresnel * ${edgeGlowStrength.toFixed(2)});
              totalEmissiveRadiance += (coreNeon + hotEdge) * uNightMix;
            }`
          );
      };
    };

    const waterIceMaps = getWaterIceMaps();

    const makeWaterIceMat = (hex: string, _roughness = 0.06): THREE.MeshPhysicalMaterial => {
      // Pale cool icy tint (#D4F0FF to #EBF9FF)
      const frostyCol = new THREE.Color(hex).lerp(new THREE.Color('#e2f6ff'), 0.65);
      const baseOpacity = 0.76;
      const mat = new THREE.MeshPhysicalMaterial({
        color: frostyCol,
        emissive: new THREE.Color('#b8f0ff'),
        emissiveIntensity: 0.0,
        roughness: 1.0,
        roughnessMap: waterIceMaps.roughnessMap,
        alphaMap: waterIceMaps.alphaMap,
        metalness: 0.0,
        transmission: 0,
        ior: 1.31,
        clearcoat: 1.0,
        clearcoatRoughness: 0.035,
        reflectivity: 0.96,
        specularIntensity: 1.0,
        specularColor: new THREE.Color('#ffffff'),
        transparent: true,
        opacity: baseOpacity,
        depthWrite: true,
        envMapIntensity: 1.12,
      });
      applyWaterIceFresnelShader(mat);
      this.materials.push(mat);
      this.waterIceMats.push({ mat, baseOpacity });
      return mat;
    };

    const jelly = !!level.fx?.jelly;
    const makeJelly = (hex: string): THREE.MeshPhysicalMaterial => {
      const mat = makeJellyMat(hex, this.nightIceUniforms.uNightMix);
      this.materials.push(mat);
      return mat;
    };
    const glowing = !!level.fx?.glow;
    const makeIceMat = (hex: string, _transmission = 0.0, roughness = 0.16): THREE.MeshPhysicalMaterial => {
      if (jelly) return makeJelly(hex);
      // Standard water/crystal ice uses the clear, translucent frosty ice material
      if (isWaterIceTint(hex)) {
        return makeWaterIceMat(hex, roughness <= 0.08 ? roughness : 0.06);
      }
      const vividCol = boostIceColor(hex, true);
      const specCol = vividCol.clone().lerp(new THREE.Color('#ffffff'), 0.22);
      const clampedRough = THREE.MathUtils.clamp(roughness, 0.14, 0.20);
      const mat = new THREE.MeshPhysicalMaterial({
        color: vividCol,
        emissive: vividCol.clone(),
        emissiveIntensity: 0.0,
        roughness: clampedRough,
        metalness: 0.0,
        transmission: 0,
        ior: 1.31,
        clearcoat: 0.12,
        clearcoatRoughness: 0.14,
        reflectivity: 0.35,
        specularIntensity: 0.24,
        specularColor: specCol,
        transparent: false,
        opacity: 1.0,
        envMapIntensity: 0.10,
      });
      if (glowing) applyNeonFresnelShader(mat, 'neon-fresnel-glow-v1', 0.0, 0.62, 1.0);
      else applyNeonFresnelShader(mat, 'neon-fresnel-ice-v8', 0.12, 0.10, 0.85);
      this.materials.push(mat);
      this.iceMats.push({ mat, baseTransmission: 0 });
      return mat;
    };

    const makeFruitMat = (hex: string): THREE.MeshPhysicalMaterial => {
      if (jelly) return makeJelly(hex);
      const vividCol = boostIceColor(hex, false);
      const specCol = vividCol.clone().lerp(new THREE.Color('#ffffff'), 0.18);
      const mat = new THREE.MeshPhysicalMaterial({
        color: vividCol,
        emissive: vividCol.clone(),
        emissiveIntensity: 0.0,
        roughness: 0.18,
        metalness: 0.0,
        transmission: 0,
        ior: 1.34,
        clearcoat: 0.10,
        clearcoatRoughness: 0.16,
        reflectivity: 0.30,
        specularIntensity: 0.20,
        specularColor: specCol,
        transparent: false,
        opacity: 1.0,
        envMapIntensity: 0.08,
      });
      if (glowing) applyNeonFresnelShader(mat, 'neon-fresnel-glow-v1', 0.0, 0.62, 1.0);
      else applyNeonFresnelShader(mat, 'neon-fresnel-fruit-v8', 0.0, 0.10, 0.82);
      this.materials.push(mat);
      this.fruitMats.push({ mat, baseTransmission: 0 });
      return mat;
    };

    // Shimmering Golden Bonus piece material (animated emissive pulse in step)
    this.goldenMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffbe1a'),
      emissive: new THREE.Color('#ff8c00'),
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.72,
      clearcoat: 0.20,
      clearcoatRoughness: 0.12,
      reflectivity: 0.7,
      envMapIntensity: 0.55,
    });

    // Vibrant multi-colored gradient Rainbow Ice crystal material (3D prism gradient + sparkly flecks)
    const rainbowSpan = Math.max(0.28, Math.max(sx, sy, sz));
    this.rainbowUniforms = {
      uRainbowTime: { value: 0 },
      uRainbowInvSize: { value: 1.08 / rainbowSpan },
    };
    this.rainbowMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 1.0,
      roughness: 0.14,
      metalness: 0.04,
      transmission: 0,
      ior: 1.38,
      thickness: 0.52,
      attenuationColor: new THREE.Color('#8a2be2'),
      attenuationDistance: 0.45,
      iridescence: this.liteMode ? 0 : 0.35,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [180, 540],
      clearcoat: 0.15,
      clearcoatRoughness: 0.12,
      reflectivity: 0.40,
      specularIntensity: 0.28,
      envMapIntensity: 0.18,
    });
    this.rainbowMat.customProgramCacheKey = () => 'rainbow-gradient-ice-v3';
    this.rainbowMat.onBeforeCompile = (shader) => {
      shader.uniforms.uRainbowTime = this.rainbowUniforms.uRainbowTime;
      shader.uniforms.uRainbowInvSize = this.rainbowUniforms.uRainbowInvSize;
      shader.uniforms.uNightMix = this.nightIceUniforms.uNightMix;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          varying vec3 vRainbowLocalPos;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vRainbowLocalPos = position;`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uRainbowTime;
          uniform float uRainbowInvSize;
          uniform float uNightMix;
          varying vec3 vRainbowLocalPos;

          vec3 evalRainbowGradient(float t) {
            float p = fract(t);
            // High-saturation 6-stop jewel rainbow (linear RGB, zero grey transitions)
            vec3 cCyan    = vec3(0.004, 0.78, 1.00);   // Electric cyan-aqua
            vec3 cBlue    = vec3(0.025, 0.14, 1.00);   // Deep royal cobalt blue
            vec3 cPurple  = vec3(0.48,  0.02, 1.00);   // Vivid amethyst purple
            vec3 cMagenta = vec3(1.00,  0.015, 0.44);  // Rich hot pink / magenta
            vec3 cGold    = vec3(1.00,  0.54, 0.005);  // Vivid prism gold / orange
            vec3 cMint    = vec3(0.04,  0.96, 0.36);   // Bright emerald / mint green

            vec3 rawCol;
            if (p < 0.18) rawCol = mix(cCyan, cBlue, smoothstep(0.0, 0.18, p));
            else if (p < 0.36) rawCol = mix(cBlue, cPurple, smoothstep(0.18, 0.36, p));
            else if (p < 0.56) rawCol = mix(cPurple, cMagenta, smoothstep(0.36, 0.56, p));
            else if (p < 0.74) rawCol = mix(cMagenta, cGold, smoothstep(0.56, 0.74, p));
            else if (p < 0.88) rawCol = mix(cGold, cMint, smoothstep(0.74, 0.88, p));
            else rawCol = mix(cMint, cCyan, smoothstep(0.88, 1.0, p));

            // Preserve peak chroma across mid-stop blends so cubes never turn grey in bright light
            float maxC = max(0.05, max(rawCol.r, max(rawCol.g, rawCol.b)));
            vec3 pureHue = pow(max(rawCol / maxC, vec3(0.001)), vec3(1.22));
            return pureHue * maxC;
          }

          float rainbowHash31(vec3 p) {
            p = fract(p * vec3(443.8975, 397.2973, 491.1871));
            p += dot(p, p.yxz + 19.19);
            return fract((p.x + p.y) * p.z);
          }`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          vec3 rPos = vRainbowLocalPos * uRainbowInvSize;
          float rWave = 0.065 * sin(rPos.x * 5.2 - rPos.z * 4.4 + uRainbowTime * 1.15)
                      + 0.045 * cos(rPos.y * 6.0 + rPos.x * 3.8 - uRainbowTime * 0.85);
          float rGradT = rPos.x * 0.56 + rPos.z * 0.44 + rPos.y * 0.34 + 0.48 + rWave + uRainbowTime * 0.055;
          vec3 rainbowCol = evalRainbowGradient(rGradT);
          float facetMod = 0.94 + 0.14 * sin(rPos.x * 11.0 + rPos.y * 9.0) * cos(rPos.z * 11.0 - rPos.y * 7.0);
          diffuseColor.rgb = rainbowCol * facetMod;`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          vec3 rViewDir = normalize(vViewPosition);
          float rFresnel = pow(clamp(1.0 - abs(dot(normal, rViewDir)), 0.0, 1.0), 2.2);
          vec3 rimCol = evalRainbowGradient(rGradT + 0.18);
          vec3 glitterCell = floor(rPos * 16.0);
          float gSeed = rainbowHash31(glitterCell);
          float gTwinkle = sin(uRainbowTime * (3.5 + gSeed * 5.0) + gSeed * 31.4159 + dot(rViewDir, vec3(7.3, 5.1, 6.7)) * 2.5);
          float gSpark = step(0.86, gSeed) * pow(max(0.0, gTwinkle), 10.0);
          vec3 sparkCol = mix(rimCol, vec3(1.0, 0.96, 0.82), 0.55);
          float rPulse = 0.90 + 0.14 * sin(uRainbowTime * 3.2);
          float dayGoldenBoost = 1.0 - clamp(uNightMix, 0.0, 1.0);
          float baseEmissive = mix(0.28, 0.38, dayGoldenBoost);
          totalEmissiveRadiance = rainbowCol * (baseEmissive * rPulse) + rimCol * (rFresnel * (0.56 + 2.27 * uNightMix)) + sparkCol * (gSpark * 1.45);`
        );
    };

    // Single-pass translucent wet-ice shell + glowing hidden core materials for Frozen Surprise cubes
    // (no transmission pass, so it respects transparent renderOrder: 2 after liquidBody/liquidSurface)
    this.surpriseShellMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#e6f6ff'),
      emissive: new THREE.Color('#c8f0ff'),
      emissiveIntensity: 0.0,
      roughness: 1.0,
      roughnessMap: waterIceMaps.roughnessMap,
      alphaMap: waterIceMaps.alphaMap,
      metalness: 0.0,
      transmission: 0,
      ior: 1.31,
      clearcoat: 1.0,
      clearcoatRoughness: 0.035,
      reflectivity: 0.96,
      specularIntensity: 1.0,
      specularColor: new THREE.Color('#ffffff'),
      transparent: true,
      opacity: 0.60,
      depthWrite: true,
      envMapIntensity: 1.12,
    });
    applyWaterIceFresnelShader(this.surpriseShellMat);
    this.surpriseFruitMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ff2e6b'),
      emissive: new THREE.Color('#ff1c59'),
      emissiveIntensity: 0.48,
      roughness: 0.09,
      clearcoat: 0.92,
      clearcoatRoughness: 0.05,
    });
    this.surpriseStarMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffd633'),
      emissive: new THREE.Color('#ffb703'),
      emissiveIntensity: 0.65,
      roughness: 0.10,
      metalness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    this.surpriseCoinMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffca28'),
      emissive: new THREE.Color('#ff9f1c'),
      emissiveIntensity: 0.55,
      roughness: 0.10,
      metalness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    this.materials.push(
      this.goldenMat,
      this.rainbowMat,
      this.surpriseShellMat,
      this.surpriseFruitMat,
      this.surpriseStarMat,
      this.surpriseCoinMat
    );

    const woodStickMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e3be8d'),
      roughness: 0.78,
      metalness: 0.0,
    });
    const citrusPithMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#fff9ea'),
      roughness: 0.35,
      metalness: 0.0,
    });
    const limeRindMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1f9e18'),
      roughness: 0.20,
      metalness: 0.0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.16,
      specularIntensity: 0.22,
      envMapIntensity: 0.12,
    });
    const limePithMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f2fae0'),
      roughness: 0.38,
      metalness: 0.0,
    });
    const berrySeedMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffd447'),
      roughness: 0.28,
      metalness: 0.0,
    });
    const leafGreenMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#27a820'),
      roughness: 0.24,
      metalness: 0.0,
      clearcoat: 0.12,
      clearcoatRoughness: 0.18,
      specularIntensity: 0.20,
      envMapIntensity: 0.12,
    });
    const melonRindMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#168a28'),
      roughness: 0.20,
      metalness: 0.0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.16,
      specularIntensity: 0.22,
      envMapIntensity: 0.12,
    });
    const melonPithMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e6f5d5'),
      roughness: 0.38,
      metalness: 0.0,
    });
    const darkSeedMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#1f1210'),
      roughness: 0.14,
      metalness: 0.05,
    });
    const starfruitRindMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#b0cf0e'),
      roughness: 0.20,
      metalness: 0.0,
      clearcoat: 0.14,
      clearcoatRoughness: 0.16,
      specularIntensity: 0.22,
      envMapIntensity: 0.12,
    });
    const starfruitSeedMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#9e6c24'),
      roughness: 0.24,
      metalness: 0.0,
    });
    const registerAccent = (
      mat: THREE.MeshStandardMaterial,
      nightEmissive: number
    ): void => {
      mat.emissive.copy(mat.color);
      mat.emissiveIntensity = 0.0;
      this.materials.push(mat);
      this.accentMats.push({
        mat,
        nightEmissive,
        isPhysical: mat instanceof THREE.MeshPhysicalMaterial,
      });
    };
    registerAccent(woodStickMat, 0.34);
    registerAccent(citrusPithMat, 0.34);
    registerAccent(limeRindMat, 0.42);
    registerAccent(limePithMat, 0.34);
    registerAccent(berrySeedMat, 0.38);
    registerAccent(leafGreenMat, 0.42);
    registerAccent(melonRindMat, 0.42);
    registerAccent(melonPithMat, 0.34);
    registerAccent(darkSeedMat, 0.05);
    registerAccent(starfruitRindMat, 0.42);
    registerAccent(starfruitSeedMat, 0.36);

    // Pre-build reusable materials per palette colour
    const paletteMats = palette.map((hex) =>
      level.ice.shape === 'fruit_cube' ||
      level.ice.shape === 'popsicle' ||
      level.ice.shape === 'citrus' ||
      level.ice.shape === 'berry_citrus' ||
      level.ice.shape === 'heart' ||
      level.ice.shape === 'honeycomb' ||
      level.ice.shape === 'half_lime' ||
      level.ice.shape === 'strawberry' ||
      level.ice.shape === 'watermelon' ||
      level.ice.shape === 'starfruit' ||
      level.ice.shape === 'citrus_berry' ||
      level.ice.shape === 'tropical_slice' ||
      level.ice.shape === 'summer_mix'
        ? makeFruitMat(hex)
        : makeIceMat(hex)
    );
    const crystalMat = makeIceMat(level.ice.tint);

    // Helper: build a Rapier convexHull collider from a Three.js BufferGeometry with safe fallback
    const makeHullCollider = (
      geo: THREE.BufferGeometry,
      fallback: () => RAPIER.ColliderDesc
    ): RAPIER.ColliderDesc => {
      const pos = geo.getAttribute('position') as THREE.BufferAttribute | undefined;
      if (pos && pos.array instanceof Float32Array && pos.count >= 4) {
        const hull = RAPIER.ColliderDesc.convexHull(pos.array);
        if (hull) return hull;
      }
      return fallback();
    };

    // Build shared geometries by shape
    let cubeGeo: THREE.BufferGeometry | null = null;
    let sphereGeo: THREE.BufferGeometry | null = null;
    let stickGeo: THREE.BufferGeometry | null = null;
    let starGeo: THREE.BufferGeometry | null = null;
    let hexGeo: THREE.BufferGeometry | null = null;
    let diamondGeo: THREE.BufferGeometry | null = null;
    let heartGeo: THREE.BufferGeometry | null = null;
    let honeycombGeo: THREE.BufferGeometry | null = null;
    let honeycombCoreGeo: THREE.BufferGeometry | null = null;
    let popsicleBarGeo: THREE.BufferGeometry | null = null;
    let popsicleStickGeo: THREE.BufferGeometry | null = null;
    let citrusRindGeo: THREE.BufferGeometry | null = null;
    let citrusPithGeo: THREE.BufferGeometry | null = null;
    let citrusFleshGeo: THREE.BufferGeometry | null = null;
    let halfLimeRindGeo: THREE.BufferGeometry | null = null;
    let halfLimePithGeo: THREE.BufferGeometry | null = null;
    let halfLimeFleshGeo: THREE.BufferGeometry | null = null;
    let strawberryBodyGeo: THREE.BufferGeometry | null = null;
    let strawberrySeedsGeo: THREE.BufferGeometry | null = null;
    let strawberryCalyxGeo: THREE.BufferGeometry | null = null;
    let watermelonRindGeo: THREE.BufferGeometry | null = null;
    let watermelonPithGeo: THREE.BufferGeometry | null = null;
    let watermelonFleshGeo: THREE.BufferGeometry | null = null;
    let watermelonSeedsGeo: THREE.BufferGeometry | null = null;
    let starfruitRindGeo: THREE.BufferGeometry | null = null;
    let starfruitFleshGeo: THREE.BufferGeometry | null = null;
    let starfruitSeedsGeo: THREE.BufferGeometry | null = null;

    const shape = level.ice.shape;
    if (shape === 'sphere') {
      sphereGeo = new THREE.SphereGeometry(sx * 0.5, 22, 16);
      this.geometries.push(sphereGeo);
    } else if (shape === 'stick') {
      const r = sx * 0.5;
      const straightLen = Math.max(0.1, sz - r * 2);
      stickGeo = new THREE.CapsuleGeometry(r, straightLen, 8, 16);
      stickGeo.rotateX(Math.PI / 2);
      this.geometries.push(stickGeo);
    } else if (shape === 'mixed') {
      starGeo = createStarGeometry(sx * 0.52, sy);
      hexGeo = createHexPrismGeometry(sx * 0.46, sy);
      this.geometries.push(starGeo, hexGeo);
    } else if (shape === 'diamond') {
      diamondGeo = createDiamondGeometry(sx * 0.52, sy * 1.12);
      this.geometries.push(diamondGeo);
    } else if (shape === 'heart') {
      heartGeo = createHeartGeometry(sx * 0.98, sy);
      this.geometries.push(heartGeo);
    } else if (shape === 'honeycomb') {
      honeycombGeo = createHoneycombGeometry(sx * 0.50, sy);
      honeycombCoreGeo = createHoneycombGeometry(sx * 0.30, sy * 1.08);
      this.geometries.push(honeycombGeo, honeycombCoreGeo);
    } else if (shape === 'gem_heart') {
      diamondGeo = createDiamondGeometry(sx * 0.50, sy * 1.10);
      heartGeo = createHeartGeometry(sx * 0.95, sy * 0.94);
      this.geometries.push(diamondGeo, heartGeo);
    } else if (shape === 'royal_mix') {
      diamondGeo = createDiamondGeometry(sx * 0.50, sy * 1.12);
      heartGeo = createHeartGeometry(sx * 0.94, sy * 0.94);
      const sf = createStarfruitGeometries(sx * 0.50, sy * 0.72);
      starfruitRindGeo = sf.rindGeo;
      starfruitFleshGeo = sf.fleshGeo;
      starfruitSeedsGeo = sf.seedsGeo;
      honeycombGeo = createHoneycombGeometry(sx * 0.48, sy * 0.92);
      honeycombCoreGeo = createHoneycombGeometry(sx * 0.28, sy * 0.98);
      this.geometries.push(
        diamondGeo,
        heartGeo,
        starfruitRindGeo,
        starfruitFleshGeo,
        starfruitSeedsGeo,
        honeycombGeo,
        honeycombCoreGeo
      );
    } else if (shape === 'half_lime') {
      const hl = createHalfLimeGeometries(sx * 0.52, sy);
      halfLimeRindGeo = hl.rindGeo;
      halfLimePithGeo = hl.pithGeo;
      halfLimeFleshGeo = hl.fleshGeo;
      this.geometries.push(halfLimeRindGeo, halfLimePithGeo, halfLimeFleshGeo);
    } else if (shape === 'strawberry') {
      const sb = createStrawberryGeometries(sx, sy, sz);
      strawberryBodyGeo = sb.bodyGeo;
      strawberrySeedsGeo = sb.seedsGeo;
      strawberryCalyxGeo = sb.calyxGeo;
      this.geometries.push(strawberryBodyGeo, strawberrySeedsGeo, strawberryCalyxGeo);
    } else if (shape === 'watermelon') {
      const wm = createWatermelonGeometries(sx * 0.52, sy);
      watermelonRindGeo = wm.rindGeo;
      watermelonPithGeo = wm.pithGeo;
      watermelonFleshGeo = wm.fleshGeo;
      watermelonSeedsGeo = wm.seedsGeo;
      this.geometries.push(watermelonRindGeo, watermelonPithGeo, watermelonFleshGeo, watermelonSeedsGeo);
    } else if (shape === 'starfruit') {
      const sf = createStarfruitGeometries(sx * 0.52, sy);
      starfruitRindGeo = sf.rindGeo;
      starfruitFleshGeo = sf.fleshGeo;
      starfruitSeedsGeo = sf.seedsGeo;
      this.geometries.push(starfruitRindGeo, starfruitFleshGeo, starfruitSeedsGeo);
    } else if (shape === 'citrus_berry') {
      const hl = createHalfLimeGeometries(sx * 0.50, sy * 0.72);
      halfLimeRindGeo = hl.rindGeo;
      halfLimePithGeo = hl.pithGeo;
      halfLimeFleshGeo = hl.fleshGeo;
      const sb = createStrawberryGeometries(sx * 0.88, sy * 1.24, sz * 1.04);
      strawberryBodyGeo = sb.bodyGeo;
      strawberrySeedsGeo = sb.seedsGeo;
      strawberryCalyxGeo = sb.calyxGeo;
      this.geometries.push(
        halfLimeRindGeo,
        halfLimePithGeo,
        halfLimeFleshGeo,
        strawberryBodyGeo,
        strawberrySeedsGeo,
        strawberryCalyxGeo
      );
    } else if (shape === 'tropical_slice') {
      const hl = createHalfLimeGeometries(sx * 0.52, sy);
      halfLimeRindGeo = hl.rindGeo;
      halfLimePithGeo = hl.pithGeo;
      halfLimeFleshGeo = hl.fleshGeo;
      const wm = createWatermelonGeometries(sx * 0.50, sy);
      watermelonRindGeo = wm.rindGeo;
      watermelonPithGeo = wm.pithGeo;
      watermelonFleshGeo = wm.fleshGeo;
      watermelonSeedsGeo = wm.seedsGeo;
      const sf = createStarfruitGeometries(sx * 0.50, sy);
      starfruitRindGeo = sf.rindGeo;
      starfruitFleshGeo = sf.fleshGeo;
      starfruitSeedsGeo = sf.seedsGeo;
      this.geometries.push(
        halfLimeRindGeo,
        halfLimePithGeo,
        halfLimeFleshGeo,
        watermelonRindGeo,
        watermelonPithGeo,
        watermelonFleshGeo,
        watermelonSeedsGeo,
        starfruitRindGeo,
        starfruitFleshGeo,
        starfruitSeedsGeo
      );
    } else if (shape === 'summer_mix') {
      const hl = createHalfLimeGeometries(sx * 0.52, sy * 0.78);
      halfLimeRindGeo = hl.rindGeo;
      halfLimePithGeo = hl.pithGeo;
      halfLimeFleshGeo = hl.fleshGeo;
      const sb = createStrawberryGeometries(sx * 0.88, sy * 1.28, sz * 1.04);
      strawberryBodyGeo = sb.bodyGeo;
      strawberrySeedsGeo = sb.seedsGeo;
      strawberryCalyxGeo = sb.calyxGeo;
      const wm = createWatermelonGeometries(sx * 0.50, sy * 0.80);
      watermelonRindGeo = wm.rindGeo;
      watermelonPithGeo = wm.pithGeo;
      watermelonFleshGeo = wm.fleshGeo;
      watermelonSeedsGeo = wm.seedsGeo;
      const sf = createStarfruitGeometries(sx * 0.50, sy * 0.78);
      starfruitRindGeo = sf.rindGeo;
      starfruitFleshGeo = sf.fleshGeo;
      starfruitSeedsGeo = sf.seedsGeo;
      this.geometries.push(
        halfLimeRindGeo,
        halfLimePithGeo,
        halfLimeFleshGeo,
        strawberryBodyGeo,
        strawberrySeedsGeo,
        strawberryCalyxGeo,
        watermelonRindGeo,
        watermelonPithGeo,
        watermelonFleshGeo,
        watermelonSeedsGeo,
        starfruitRindGeo,
        starfruitFleshGeo,
        starfruitSeedsGeo
      );
    } else if (shape === 'popsicle') {
      popsicleBarGeo = new RoundedBoxGeometry(sx, sy, sz * 0.68, 4, 0.065);
      popsicleBarGeo.translate(0, 0, -sz * 0.14);
      popsicleStickGeo = new RoundedBoxGeometry(sx * 0.24, sy * 0.28, sz * 0.42, 2, 0.012);
      popsicleStickGeo.translate(0, 0, sz * 0.30);
      this.geometries.push(popsicleBarGeo, popsicleStickGeo);
    } else if (shape === 'citrus') {
      const r = sx * 0.5;
      citrusRindGeo = new THREE.CylinderGeometry(r, r, sy, 24);
      citrusPithGeo = new THREE.CylinderGeometry(r * 0.88, r * 0.88, sy * 1.02, 24);
      citrusFleshGeo = new THREE.CylinderGeometry(r * 0.78, r * 0.78, sy * 1.05, 20);
      this.geometries.push(citrusRindGeo, citrusPithGeo, citrusFleshGeo);
    } else if (shape === 'berry_citrus') {
      sphereGeo = new THREE.SphereGeometry(sx * 0.45, 20, 14);
      const r = sx * 0.5;
      citrusRindGeo = new THREE.CylinderGeometry(r, r, sy * 0.62, 22);
      citrusPithGeo = new THREE.CylinderGeometry(r * 0.87, r * 0.87, sy * 0.64, 22);
      citrusFleshGeo = new THREE.CylinderGeometry(r * 0.77, r * 0.77, sy * 0.66, 18);
      this.geometries.push(sphereGeo, citrusRindGeo, citrusPithGeo, citrusFleshGeo);
    } else if (shape === 'sphere_cube') {
      sphereGeo = new THREE.SphereGeometry(sx * 0.48, 22, 16);
      cubeGeo = new RoundedBoxGeometry(sx * 0.94, sy * 0.94, sz * 0.94, 4, 0.055);
      this.geometries.push(sphereGeo, cubeGeo);
    } else if (shape === 'party_mix') {
      cubeGeo = new RoundedBoxGeometry(sx * 0.92, sy * 1.08, sz * 0.92, 4, 0.055);
      starGeo = createStarGeometry(sx * 0.52, sy);
      const r = sx * 0.48;
      citrusRindGeo = new THREE.CylinderGeometry(r, r, sy * 0.55, 22);
      citrusPithGeo = new THREE.CylinderGeometry(r * 0.86, r * 0.86, sy * 0.57, 22);
      citrusFleshGeo = new THREE.CylinderGeometry(r * 0.76, r * 0.76, sy * 0.59, 18);
      this.geometries.push(cubeGeo, starGeo, citrusRindGeo, citrusPithGeo, citrusFleshGeo);
    } else if (!extraAt(level.ice, 0)) {
      cubeGeo = new RoundedBoxGeometry(sx, sy, sz, 4, 0.055);
      this.geometries.push(cubeGeo);
    }

    const density = level.ice.density ?? 0.92;
    const targetSubmerged = THREE.MathUtils.clamp(0.72 + (density - 0.92) * 0.22, 0.68, 0.78);
    const buoyancyRatio = 1.0 / targetSubmerged;

    const buildHoneycombMesh = (idx: number, isGold: boolean): THREE.Group => {
      const grp = new THREE.Group();
      const hex = palette[idx % palette.length];
      const outerMat = isGold ? this.goldenMat : makeFruitMat(hex);
      const coreMat = isGold
        ? this.goldenMat
        : makeFruitMat(new THREE.Color(hex).offsetHSL(0.01, 0.06, -0.10).getStyle());
      const outer = new THREE.Mesh(honeycombGeo!, outerMat);
      const core = new THREE.Mesh(honeycombCoreGeo!, coreMat);
      outer.castShadow = true;
      outer.receiveShadow = true;
      core.receiveShadow = true;
      grp.add(outer, core);
      return grp;
    };

    const buildHalfLimeMesh = (idx: number, isGold: boolean): THREE.Group => {
      const grp = new THREE.Group();
      const fleshHex = shape === 'half_lime' ? palette[idx % palette.length] : '#84db3b';
      const fleshMat = isGold ? this.goldenMat : makeFruitMat(fleshHex);
      const rind = new THREE.Mesh(halfLimeRindGeo!, isGold ? this.goldenMat : limeRindMat);
      const pith = new THREE.Mesh(halfLimePithGeo!, isGold ? this.goldenMat : limePithMat);
      const flesh = new THREE.Mesh(halfLimeFleshGeo!, fleshMat);
      rind.castShadow = true;
      rind.receiveShadow = true;
      flesh.receiveShadow = true;
      grp.add(rind, pith, flesh);
      return grp;
    };

    const buildStrawberryMesh = (idx: number, isGold: boolean): THREE.Group => {
      const grp = new THREE.Group();
      const berryHex = shape === 'strawberry' ? palette[idx % palette.length] : '#e82c42';
      const bodyMat = isGold ? this.goldenMat : makeFruitMat(berryHex);
      const body = new THREE.Mesh(strawberryBodyGeo!, bodyMat);
      const seeds = new THREE.Mesh(strawberrySeedsGeo!, isGold ? this.goldenMat : berrySeedMat);
      const calyx = new THREE.Mesh(strawberryCalyxGeo!, isGold ? this.goldenMat : leafGreenMat);
      body.castShadow = true;
      body.receiveShadow = true;
      calyx.castShadow = true;
      grp.add(body, seeds, calyx);
      return grp;
    };

    const buildWatermelonMesh = (idx: number, isGold: boolean): THREE.Group => {
      const grp = new THREE.Group();
      const melonHex = shape === 'watermelon' ? palette[idx % palette.length] : '#f23d52';
      const fleshMat = isGold ? this.goldenMat : makeFruitMat(melonHex);
      const rind = new THREE.Mesh(watermelonRindGeo!, isGold ? this.goldenMat : melonRindMat);
      const pith = new THREE.Mesh(watermelonPithGeo!, isGold ? this.goldenMat : melonPithMat);
      const flesh = new THREE.Mesh(watermelonFleshGeo!, fleshMat);
      const seeds = new THREE.Mesh(watermelonSeedsGeo!, isGold ? this.goldenMat : darkSeedMat);
      rind.castShadow = true;
      rind.receiveShadow = true;
      flesh.receiveShadow = true;
      grp.add(rind, pith, flesh, seeds);
      return grp;
    };

    const buildStarfruitMesh = (idx: number, isGold: boolean): THREE.Group => {
      const grp = new THREE.Group();
      const starHex = shape === 'starfruit' ? palette[idx % palette.length] : '#e8e648';
      const fleshMat = isGold ? this.goldenMat : makeFruitMat(starHex);
      const rind = new THREE.Mesh(starfruitRindGeo!, isGold ? this.goldenMat : starfruitRindMat);
      const flesh = new THREE.Mesh(starfruitFleshGeo!, fleshMat);
      const seeds = new THREE.Mesh(starfruitSeedsGeo!, isGold ? this.goldenMat : starfruitSeedMat);
      rind.castShadow = true;
      rind.receiveShadow = true;
      flesh.receiveShadow = true;
      grp.add(rind, flesh, seeds);
      return grp;
    };

    // Newer shapes share one path: see moreIce.ts
    const extraGeos = new Map<ExtraShape, ExtraGeometry>();
    const extraMats = new Map<string, THREE.Material>();
    const cachedMat = (key: string, make: () => THREE.Material): THREE.Material => {
      const mat = extraMats.get(key) ?? make();
      extraMats.set(key, mat);
      return mat;
    };
    const extraDetailMat = (): THREE.Material =>
      cachedMat('details', () => {
        const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0 });
        registerAccent(m, 0.04);
        return m;
      });
    const buildExtra = (id: ExtraShape, idx: number, isGold: boolean): THREE.Mesh => {
      let geo = extraGeos.get(id);
      if (!geo) {
        geo = buildExtraGeometry(id, sx, mergeSimpleGeometries);
        extraGeos.set(id, geo);
        this.geometries.push(geo.body, ...(geo.details ? [geo.details] : []));
      }
      const def = EXTRA[id];
      const hex = level.fx ? palette[idx % palette.length] : def.colors[(level.ice.mix ? Math.floor(idx / level.ice.mix.length) : idx) % def.colors.length];
      const body = isGold
        ? this.goldenMat
        : cachedMat(`${def.look}${hex}`, () => (def.look === 'ice' ? makeIceMat(hex) : makeFruitMat(hex)));
      return buildExtraMesh(geo, body, extraDetailMat());
    };

    let built = 0;
    for (let row = 0; row < level.tray.rows && built < level.ice.count; row++) {
      for (let col = 0; col < level.tray.cols && built < level.ice.count; col++) {
        const index = built;
        const isGolden = goldenSet.has(index);
        const mat = isGolden ? this.goldenMat : paletteMats[index % paletteMats.length];
        let meshObj: THREE.Object3D;
        let colliderDesc: RAPIER.ColliderDesc;
        let halfExtents: [number, number, number] = [sx * 0.48, sy * 0.48, sz * 0.48];
        let isSphere = false;
        let pieceKind: IceCubeEntity['pieceKind'] = 'standard';
        let pieceBuoyancy = buoyancyRatio;

        const extra = extraAt(level.ice, index);
        if (extra) {
          const def = EXTRA[extra];
          const h = def.thick * sx;
          meshObj = buildExtra(extra, index, isGolden);
          colliderDesc =
            RAPIER.ColliderDesc.convexHull(extraHull(extra, sx, h)) ?? RAPIER.ColliderDesc.cylinder(h * 0.5, sx * 0.45);
          halfExtents = [sx * 0.46, h * 0.5, sx * 0.46];
          pieceKind = def.flight;
        } else if (shape === 'sphere') {
          const m = new THREE.Mesh(sphereGeo!, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = RAPIER.ColliderDesc.ball(sx * 0.48);
          halfExtents = [sx * 0.48, sx * 0.48, sx * 0.48];
          isSphere = true;
        } else if (shape === 'stick') {
          const m = new THREE.Mesh(stickGeo!, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          const r = sx * 0.47;
          const halfStraight = Math.max(0.05, sz * 0.5 - r);
          const qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
          colliderDesc = RAPIER.ColliderDesc.capsule(halfStraight, r).setRotation({
            x: qx.x,
            y: qx.y,
            z: qx.z,
            w: qx.w,
          });
          halfExtents = [r, r, sz * 0.5];
        } else if (shape === 'mixed') {
          const geo = (col + row) % 2 === 1 ? hexGeo! : starGeo!;
          const m = new THREE.Mesh(geo, isGolden ? this.goldenMat : crystalMat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = RAPIER.ColliderDesc.cylinder(sy * 0.46, sx * 0.42);
          halfExtents = [sx * 0.44, sy * 0.48, sx * 0.44];
        } else if (shape === 'diamond') {
          const gemMat = isGolden ? this.goldenMat : makeIceMat(palette[index % palette.length], 0.28, 0.05);
          const m = new THREE.Mesh(diamondGeo!, gemMat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = makeHullCollider(diamondGeo!, () =>
            RAPIER.ColliderDesc.cylinder(sy * 0.48, sx * 0.44)
          );
          halfExtents = [sx * 0.46, sy * 0.52, sx * 0.46];
        } else if (shape === 'heart') {
          const m = new THREE.Mesh(heartGeo!, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = makeHullCollider(heartGeo!, () =>
            RAPIER.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.45, sz * 0.44, 0.03)
          );
          halfExtents = [sx * 0.46, sy * 0.48, sz * 0.46];
        } else if (shape === 'honeycomb') {
          meshObj = buildHoneycombMesh(index, isGolden);
          colliderDesc = makeHullCollider(honeycombGeo!, () =>
            RAPIER.ColliderDesc.cylinder(sy * 0.48, sx * 0.46)
          );
          halfExtents = [sx * 0.46, sy * 0.48, sx * 0.46];
        } else if (shape === 'gem_heart') {
          if ((col + row) % 2 === 0) {
            const gemMat = isGolden ? this.goldenMat : makeIceMat(palette[index % palette.length], 0.28, 0.05);
            const m = new THREE.Mesh(diamondGeo!, gemMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = makeHullCollider(diamondGeo!, () =>
              RAPIER.ColliderDesc.cylinder(sy * 0.48, sx * 0.44)
            );
            halfExtents = [sx * 0.45, sy * 0.50, sx * 0.45];
          } else {
            const heartMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
            const m = new THREE.Mesh(heartGeo!, heartMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = makeHullCollider(heartGeo!, () =>
              RAPIER.ColliderDesc.roundCuboid(sx * 0.43, sy * 0.44, sz * 0.43, 0.03)
            );
            halfExtents = [sx * 0.45, sy * 0.46, sz * 0.45];
          }
        } else if (shape === 'royal_mix') {
          const kind = index % 4;
          if (kind === 0) {
            const gemMat = isGolden ? this.goldenMat : makeIceMat(palette[index % palette.length], 0.28, 0.05);
            const m = new THREE.Mesh(diamondGeo!, gemMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = makeHullCollider(diamondGeo!, () =>
              RAPIER.ColliderDesc.cylinder(sy * 0.48, sx * 0.44)
            );
            halfExtents = [sx * 0.45, sy * 0.50, sx * 0.45];
          } else if (kind === 1) {
            const heartMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
            const m = new THREE.Mesh(heartGeo!, heartMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = makeHullCollider(heartGeo!, () =>
              RAPIER.ColliderDesc.roundCuboid(sx * 0.43, sy * 0.44, sz * 0.43, 0.03)
            );
            halfExtents = [sx * 0.45, sy * 0.46, sz * 0.45];
          } else if (kind === 2) {
            meshObj = buildStarfruitMesh(index, isGolden);
            colliderDesc = makeHullCollider(starfruitRindGeo!, () =>
              RAPIER.ColliderDesc.cylinder(sy * 0.36, sx * 0.45)
            );
            halfExtents = [sx * 0.45, sy * 0.38, sx * 0.45];
          } else {
            meshObj = buildHoneycombMesh(index, isGolden);
            colliderDesc = makeHullCollider(honeycombGeo!, () =>
              RAPIER.ColliderDesc.cylinder(sy * 0.44, sx * 0.45)
            );
            halfExtents = [sx * 0.45, sy * 0.45, sx * 0.45];
          }
        } else if (shape === 'popsicle') {
          const grp = new THREE.Group();
          const bar = new THREE.Mesh(popsicleBarGeo!, mat);
          bar.castShadow = true;
          bar.receiveShadow = true;
          const stick = new THREE.Mesh(popsicleStickGeo!, woodStickMat);
          stick.castShadow = true;
          stick.receiveShadow = true;
          grp.add(bar, stick);
          meshObj = grp;
          colliderDesc = RAPIER.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.45, sz * 0.46, 0.03);
          halfExtents = [sx * 0.46, sy * 0.46, sz * 0.48];
        } else if (shape === 'citrus') {
          const grp = new THREE.Group();
          const rindMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
          if (!isGolden) {
            rindMat.transmission = 0;
            rindMat.roughness = 0.09;
          }
          const rind = new THREE.Mesh(citrusRindGeo!, rindMat);
          const pith = new THREE.Mesh(citrusPithGeo!, citrusPithMat);
          const flesh = new THREE.Mesh(citrusFleshGeo!, mat);
          rind.castShadow = true;
          rind.receiveShadow = true;
          flesh.receiveShadow = true;
          grp.add(rind, pith, flesh);
          meshObj = grp;
          colliderDesc = RAPIER.ColliderDesc.cylinder(sy * 0.5, sx * 0.47);
          halfExtents = [sx * 0.48, sy * 0.5, sx * 0.48];
        } else if (shape === 'berry_citrus') {
          if (index % 2 === 0) {
            const m = new THREE.Mesh(sphereGeo!, mat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER.ColliderDesc.ball(sx * 0.44);
            halfExtents = [sx * 0.44, sx * 0.44, sx * 0.44];
            isSphere = true;
          } else {
            const grp = new THREE.Group();
            const rindMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
            if (!isGolden) {
              rindMat.transmission = 0;
              rindMat.roughness = 0.09;
            }
            const rind = new THREE.Mesh(citrusRindGeo!, rindMat);
            const pith = new THREE.Mesh(citrusPithGeo!, citrusPithMat);
            const flesh = new THREE.Mesh(citrusFleshGeo!, mat);
            rind.castShadow = true;
            rind.receiveShadow = true;
            grp.add(rind, pith, flesh);
            meshObj = grp;
            colliderDesc = RAPIER.ColliderDesc.cylinder(sy * 0.34, sx * 0.46);
            halfExtents = [sx * 0.47, sy * 0.34, sx * 0.47];
          }
        } else if (shape === 'sphere_cube') {
          if ((col + row) % 2 === 0) {
            const m = new THREE.Mesh(sphereGeo!, isGolden ? this.goldenMat : crystalMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER.ColliderDesc.ball(sx * 0.46);
            halfExtents = [sx * 0.46, sx * 0.46, sx * 0.46];
            isSphere = true;
          } else {
            const m = new THREE.Mesh(cubeGeo!, isGolden ? this.goldenMat : crystalMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.44, sz * 0.44, 0.03);
            halfExtents = [sx * 0.46, sy * 0.46, sz * 0.46];
          }
        } else if (shape === 'party_mix') {
          const kind = index % 3;
          if (kind === 0) {
            const m = new THREE.Mesh(
              cubeGeo!,
              isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length])
            );
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER.ColliderDesc.roundCuboid(sx * 0.42, sy * 0.48, sz * 0.42, 0.03);
            halfExtents = [sx * 0.45, sy * 0.51, sz * 0.45];
          } else if (kind === 1) {
            const grp = new THREE.Group();
            const rindMat = isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length]);
            if (!isGolden) {
              rindMat.transmission = 0;
              rindMat.roughness = 0.09;
            }
            const rind = new THREE.Mesh(citrusRindGeo!, rindMat);
            const pith = new THREE.Mesh(citrusPithGeo!, citrusPithMat);
            const flesh = new THREE.Mesh(
              citrusFleshGeo!,
              isGolden ? this.goldenMat : makeFruitMat(palette[index % palette.length])
            );
            rind.castShadow = true;
            grp.add(rind, pith, flesh);
            meshObj = grp;
            colliderDesc = RAPIER.ColliderDesc.cylinder(sy * 0.30, sx * 0.45);
            halfExtents = [sx * 0.46, sy * 0.30, sx * 0.46];
          } else {
            const m = new THREE.Mesh(starGeo!, isGolden ? this.goldenMat : crystalMat);
            m.castShadow = true;
            m.receiveShadow = true;
            meshObj = m;
            colliderDesc = RAPIER.ColliderDesc.cylinder(sy * 0.45, sx * 0.42);
            halfExtents = [sx * 0.44, sy * 0.48, sx * 0.44];
          }
        } else if (shape === 'half_lime') {
          meshObj = buildHalfLimeMesh(index, isGolden);
          colliderDesc = makeHullCollider(halfLimeRindGeo!, () =>
            RAPIER.ColliderDesc.roundCuboid(sx * 0.46, sy * 0.50, sz * 0.44, 0.015)
          );
          halfExtents = [sx * 0.48, sy * 0.52, sz * 0.46];
          pieceKind = 'half_lime';
          pieceBuoyancy = buoyancyRatio * 1.05;
        } else if (shape === 'strawberry') {
          meshObj = buildStrawberryMesh(index, isGolden);
          colliderDesc = makeHullCollider(strawberryBodyGeo!, () =>
            RAPIER.ColliderDesc.ball(sx * 0.45)
          );
          halfExtents = [sx * 0.46, sy * 0.44, sz * 0.48];
          pieceKind = 'strawberry';
          pieceBuoyancy = buoyancyRatio * 0.98;
        } else if (shape === 'watermelon') {
          meshObj = buildWatermelonMesh(index, isGolden);
          colliderDesc = makeHullCollider(watermelonRindGeo!, () =>
            RAPIER.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.50, sz * 0.44, 0.015)
          );
          halfExtents = [sx * 0.46, sy * 0.52, sz * 0.46];
          pieceKind = 'watermelon';
          pieceBuoyancy = buoyancyRatio * 1.01;
        } else if (shape === 'starfruit') {
          meshObj = buildStarfruitMesh(index, isGolden);
          colliderDesc = makeHullCollider(starfruitRindGeo!, () =>
            RAPIER.ColliderDesc.cylinder(sy * 0.50, sx * 0.45)
          );
          halfExtents = [sx * 0.48, sy * 0.52, sx * 0.48];
          pieceKind = 'starfruit';
          pieceBuoyancy = buoyancyRatio * 1.04;
        } else if (shape === 'citrus_berry') {
          if (index % 2 === 0) {
            meshObj = buildHalfLimeMesh(index, isGolden);
            colliderDesc = makeHullCollider(halfLimeRindGeo!, () =>
              RAPIER.ColliderDesc.roundCuboid(sx * 0.45, sy * 0.36, sz * 0.34, 0.015)
            );
            halfExtents = [sx * 0.46, sy * 0.38, sz * 0.36];
            pieceKind = 'half_lime';
            pieceBuoyancy = buoyancyRatio * 1.05;
          } else {
            meshObj = buildStrawberryMesh(index, isGolden);
            colliderDesc = makeHullCollider(strawberryBodyGeo!, () =>
              RAPIER.ColliderDesc.ball(sx * 0.42)
            );
            halfExtents = [sx * 0.43, sy * 0.54, sz * 0.48];
            pieceKind = 'strawberry';
            pieceBuoyancy = buoyancyRatio * 0.98;
          }
        } else if (shape === 'tropical_slice') {
          const kind = index % 3;
          if (kind === 0) {
            meshObj = buildHalfLimeMesh(index, isGolden);
            colliderDesc = makeHullCollider(halfLimeRindGeo!, () =>
              RAPIER.ColliderDesc.roundCuboid(sx * 0.46, sy * 0.50, sz * 0.36, 0.015)
            );
            halfExtents = [sx * 0.48, sy * 0.52, sz * 0.38];
            pieceKind = 'half_lime';
            pieceBuoyancy = buoyancyRatio * 1.05;
          } else if (kind === 1) {
            meshObj = buildWatermelonMesh(index, isGolden);
            colliderDesc = makeHullCollider(watermelonRindGeo!, () =>
              RAPIER.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.50, sz * 0.44, 0.015)
            );
            halfExtents = [sx * 0.46, sy * 0.52, sz * 0.46];
            pieceKind = 'watermelon';
            pieceBuoyancy = buoyancyRatio * 1.01;
          } else {
            meshObj = buildStarfruitMesh(index, isGolden);
            colliderDesc = makeHullCollider(starfruitRindGeo!, () =>
              RAPIER.ColliderDesc.cylinder(sy * 0.50, sx * 0.45)
            );
            halfExtents = [sx * 0.46, sy * 0.52, sx * 0.46];
            pieceKind = 'starfruit';
            pieceBuoyancy = buoyancyRatio * 1.04;
          }
        } else if (shape === 'summer_mix') {
          const kind = index % 4;
          if (kind === 0) {
            meshObj = buildHalfLimeMesh(index, isGolden);
            colliderDesc = makeHullCollider(halfLimeRindGeo!, () =>
              RAPIER.ColliderDesc.roundCuboid(sx * 0.46, sy * 0.40, sz * 0.36, 0.015)
            );
            halfExtents = [sx * 0.48, sy * 0.42, sz * 0.38];
            pieceKind = 'half_lime';
            pieceBuoyancy = buoyancyRatio * 1.05;
          } else if (kind === 1) {
            meshObj = buildStrawberryMesh(index, isGolden);
            colliderDesc = makeHullCollider(strawberryBodyGeo!, () =>
              RAPIER.ColliderDesc.ball(sx * 0.42)
            );
            halfExtents = [sx * 0.43, sy * 0.54, sz * 0.48];
            pieceKind = 'strawberry';
            pieceBuoyancy = buoyancyRatio * 0.98;
          } else if (kind === 2) {
            meshObj = buildWatermelonMesh(index, isGolden);
            colliderDesc = makeHullCollider(watermelonRindGeo!, () =>
              RAPIER.ColliderDesc.roundCuboid(sx * 0.44, sy * 0.42, sz * 0.44, 0.015)
            );
            halfExtents = [sx * 0.46, sy * 0.44, sz * 0.46];
            pieceKind = 'watermelon';
            pieceBuoyancy = buoyancyRatio * 1.01;
          } else {
            meshObj = buildStarfruitMesh(index, isGolden);
            colliderDesc = makeHullCollider(starfruitRindGeo!, () =>
              RAPIER.ColliderDesc.cylinder(sy * 0.40, sx * 0.45)
            );
            halfExtents = [sx * 0.46, sy * 0.42, sx * 0.46];
            pieceKind = 'starfruit';
            pieceBuoyancy = buoyancyRatio * 1.04;
          }
        } else {
          const m = new THREE.Mesh(cubeGeo!, mat);
          m.castShadow = true;
          m.receiveShadow = true;
          meshObj = m;
          colliderDesc = RAPIER.ColliderDesc.roundCuboid(sx * 0.45, sy * 0.45, sz * 0.45, 0.035);
          halfExtents = [sx * 0.48, sy * 0.48, sz * 0.48];
        }

        const isRainbow = !isGolden && index === rainbowIndex;
        const baseColorHex = isGolden
          ? '#ffbe1a'
          : isRainbow
            ? '#a6f0ff'
            : extra && !level.fx
              ? EXTRA[extra].colors[0]
              : palette[index % palette.length];

        if (isRainbow) {
          meshObj.traverse((child) => {
            if (child instanceof THREE.Mesh) {
              child.material = this.rainbowMat;
            }
          });
        }

        // Frozen Surprise: translucent frosted shell + glowing miniature hidden object inside
        let surpriseKind: FrozenSurpriseKind | null = null;
        let surpriseMesh: THREE.Object3D | null = null;
        if (!isGolden && !isRainbow && index === surpriseIndex) {
          surpriseKind = surpriseKindPick;
          if (meshObj instanceof THREE.Mesh) {
            meshObj.material = this.surpriseShellMat;
          }
          const coreSize = Math.min(sx, sy, sz) * 0.34;
          if (surpriseKind === 'tiny_fruit') {
            const grp = new THREE.Group();
            const berryGeo = new THREE.SphereGeometry(coreSize * 0.78, 12, 10);
            const leafGeo = new THREE.ConeGeometry(coreSize * 0.42, coreSize * 0.52, 5);
            this.geometries.push(berryGeo, leafGeo);
            const berry = new THREE.Mesh(berryGeo, this.surpriseFruitMat);
            const leaf = new THREE.Mesh(leafGeo, leafGreenMat);
            leaf.position.y = coreSize * 0.72;
            grp.add(berry, leaf);
            surpriseMesh = grp;
          } else if (surpriseKind === 'star') {
            const starInnerGeo = createStarGeometry(coreSize * 1.1, coreSize * 0.65);
            this.geometries.push(starInnerGeo);
            surpriseMesh = new THREE.Mesh(starInnerGeo, this.surpriseStarMat);
          } else {
            const coinGeo = new THREE.CylinderGeometry(coreSize * 0.92, coreSize * 0.92, coreSize * 0.34, 16);
            coinGeo.rotateX(Math.PI / 2);
            this.geometries.push(coinGeo);
            surpriseMesh = new THREE.Mesh(coinGeo, this.surpriseCoinMat);
          }
          surpriseMesh.position.set(0, 0, 0);
          meshObj.add(surpriseMesh);
        }

        meshObj.name = isGolden
          ? `GoldenPiece_${index}`
          : isRainbow
            ? `RainbowPiece_${index}`
            : surpriseKind
              ? `SurprisePiece_${index}`
              : `FrozenPiece_${index}`;
        meshObj.renderOrder = 2;
        meshObj.traverse((child) => {
          child.renderOrder = 2;
        });
        this.group.add(meshObj);

        const bodyDesc = RAPIER.RigidBodyDesc.kinematicPositionBased()
          .setLinearDamping(0.30)
          .setAngularDamping(0.40)
          .setCcdEnabled(true);
        const body = world.createRigidBody(bodyDesc);

        colliderDesc
          .setDensity(density)
          .setFriction(level.ice.friction)
          .setRestitution(level.ice.restitution)
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);

        // Collision shapes sit just inside the visible ice; this margin closes the difference so pieces touch, not merge
        colliderDesc.setContactSkin(0.016);
        const collider = world.createCollider(colliderDesc, body);
        collider.setEnabled(false);

        const entity: IceCubeEntity = {
          index,
          col,
          row,
          status: 'seated',
          threshold: this.computeThreshold(col, row),
          bond: 1,
          peakStress: 0,
          strain: 0,
          settledTime: 0,
          airTime: 0,
          lastStrainSoundAt: 0,
          hasSplashed: false,
          isGolden,
          isRainbow,
          shattered: false,
          cracked: false,
          meltProgress: 0,
          meltPuddleTimer: 0,
          meltPuddleCount: 0,
          baseColorHex,
          surpriseKind,
          surpriseRevealed: false,
          surpriseMesh,
          hitRim: false,
          poppedTwistId: 0,
          countedLanding: false,
          countedMiss: false,
          halfExtents,
          isSphere,
          buoyancyRatio: pieceBuoyancy,
          submergedFrac: 0,
          mistTrailTimer: 0,
          frostTrailTimer: 0,
          pieceKind,
          wobble: jelly ? new Wobble(meshObj, halfExtents[1]) : null,
          mesh: meshObj,
          body,
          colliderHandle: collider.handle,
        };
        this.cubes.push(entity);
        this.colliderToCube.set(collider.handle, entity);
        built++;
      }
    }

    const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);

    // Subtle cold mist puff particle pool (lightweight single Points draw call)
    this.mistTexture = createColdMistTexture();
    this.mistPositions = new Float32Array(this.maxMistParticles * 3);
    this.mistSizes = new Float32Array(this.maxMistParticles);
    this.mistAlphas = new Float32Array(this.maxMistParticles);
    for (let i = 0; i < this.maxMistParticles; i++) {
      this.mistParticles.push({
        pos: new THREE.Vector3(0, -100, 0),
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.75,
        startSize: 0.2,
        endSize: 0.55,
        maxAlpha: 0.3,
        phase: Math.random() * Math.PI * 2,
      });
      this.mistPositions[i * 3 + 1] = -100;
      this.mistSizes[i] = 0;
      this.mistAlphas[i] = 0;
    }
    this.mistGeo = new THREE.BufferGeometry();
    this.mistGeo.setAttribute('position', new THREE.BufferAttribute(this.mistPositions, 3));
    this.mistGeo.setAttribute('aSize', new THREE.BufferAttribute(this.mistSizes, 1));
    this.mistGeo.setAttribute('aAlpha', new THREE.BufferAttribute(this.mistAlphas, 1));
    const mistMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: this.mistTexture },
        uPixelRatio: { value: dpr },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float dist = max(0.5, -mvPosition.z);
          gl_PointSize = clamp(aSize * (380.0 * uPixelRatio / dist), 1.0, 128.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.004) discard;
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * vAlpha;
          if (a <= 0.004) discard;
          gl_FragColor = vec4(tex.rgb, a);
        }
      `,
    });
    this.mistPoints = new THREE.Points(this.mistGeo, mistMat);
    this.mistPoints.frustumCulled = false;
    this.mistPoints.renderOrder = 4;
    this.group.add(this.mistPoints);

    // Frost / ice-crystal sparkle particle pool
    this.frostTexture = createFrostCrystalTexture();
    this.particlePositions = new Float32Array(this.maxParticles * 3);
    this.particleSizes = new Float32Array(this.maxParticles);
    this.particleAlphas = new Float32Array(this.maxParticles);
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        pos: new THREE.Vector3(0, -100, 0),
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.55,
        baseSize: 0.11,
        phase: Math.random() * Math.PI * 2,
      });
      this.particlePositions[i * 3 + 1] = -100;
      this.particleSizes[i] = 0;
      this.particleAlphas[i] = 0;
    }
    this.particleGeo = new THREE.BufferGeometry();
    this.particleGeo.setAttribute('position', new THREE.BufferAttribute(this.particlePositions, 3));
    this.particleGeo.setAttribute('aSize', new THREE.BufferAttribute(this.particleSizes, 1));
    this.particleGeo.setAttribute('aAlpha', new THREE.BufferAttribute(this.particleAlphas, 1));
    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: this.frostTexture },
        uPixelRatio: { value: dpr },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float dist = max(0.5, -mvPosition.z);
          gl_PointSize = clamp(aSize * (320.0 * uPixelRatio / dist), 1.0, 48.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.004) discard;
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * vAlpha;
          if (a <= 0.004) discard;
          gl_FragColor = vec4(tex.rgb, a);
        }
      `,
    });
    this.particlePoints = new THREE.Points(this.particleGeo, particleMat);
    this.particlePoints.frustumCulled = false;
    this.particlePoints.renderOrder = 5;
    this.group.add(this.particlePoints);

    // Golden sparkle particle pool
    this.goldenParticlePositions = new Float32Array(this.maxGoldenParticles * 3);
    for (let i = 0; i < this.maxGoldenParticles; i++) {
      this.goldenParticles.push({
        pos: new THREE.Vector3(0, -100, 0),
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.55,
        baseSize: 0.115,
        phase: 0,
      });
      this.goldenParticlePositions[i * 3 + 1] = -100;
    }
    this.goldenParticleGeo = new THREE.BufferGeometry();
    this.goldenParticleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(this.goldenParticlePositions, 3)
    );
    const goldenParticleMat = new THREE.PointsMaterial({
      color: new THREE.Color('#ffd64a'),
      size: 0.115,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      sizeAttenuation: true,
    });
    roundSparkle(goldenParticleMat);
    this.goldenParticlePoints = new THREE.Points(this.goldenParticleGeo, goldenParticleMat);
    this.goldenParticlePoints.frustumCulled = false;
    this.goldenParticlePoints.renderOrder = 5;
    this.group.add(this.goldenParticlePoints);

    // Rainbow prism sparkle particle pool (vertexColors, 1 draw call)
    this.rainbowParticlePositions = new Float32Array(this.maxRainbowParticles * 3);
    this.rainbowParticleColors = new Float32Array(this.maxRainbowParticles * 3);
    for (let i = 0; i < this.maxRainbowParticles; i++) {
      this.rainbowParticles.push({
        pos: new THREE.Vector3(0, -100, 0),
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.65,
        baseSize: 0.13,
        phase: 0,
      });
      this.rainbowParticlePositions[i * 3 + 1] = -100;
      this.rainbowParticleColors[i * 3] = 1;
      this.rainbowParticleColors[i * 3 + 1] = 1;
      this.rainbowParticleColors[i * 3 + 2] = 1;
    }
    this.rainbowParticleGeo = new THREE.BufferGeometry();
    this.rainbowParticleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(this.rainbowParticlePositions, 3)
    );
    this.rainbowParticleGeo.setAttribute(
      'color',
      new THREE.BufferAttribute(this.rainbowParticleColors, 3)
    );
    const rainbowParticleMat = new THREE.PointsMaterial({
      size: 0.135,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      sizeAttenuation: true,
    });
    roundSparkle(rainbowParticleMat);
    this.rainbowParticlePoints = new THREE.Points(this.rainbowParticleGeo, rainbowParticleMat);
    this.rainbowParticlePoints.frustumCulled = false;
    this.rainbowParticlePoints.renderOrder = 5;
    this.group.add(this.rainbowParticlePoints);

    // Pooled instanced ice shards for hard-impact cracking & shattering (1 draw call)
    this.shardGeo = new THREE.OctahedronGeometry(0.115, 0);
    this.shardGeo.scale(1.18, 0.64, 0.88);
    this.shardMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      roughness: 0.06,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.95,
      transparent: true,
      opacity: 0.84,
    });
    this.shardMesh = new THREE.InstancedMesh(this.shardGeo, this.shardMat, this.maxShards);
    this.shardMesh.castShadow = !this.liteMode;
    this.shardMesh.receiveShadow = true;
    this.shardMesh.frustumCulled = false;
    this.shardMesh.renderOrder = 2;
    this.shardMesh.name = 'IceShards';
    for (let i = 0; i < this.maxShards; i++) {
      this.shards.push({
        active: false,
        body: null,
        age: 0,
        maxLife: 5.5,
        baseScale: 1,
        inGlass: false,
        hasSplashed: false,
        hasLeftWetSpot: false,
      });
      this.shardMesh.setMatrixAt(i, this._shardZeroMat);
      this.shardMesh.setColorAt(i, this._shardColor.set('#d4f2ff'));
    }
    this.shardMesh.instanceMatrix.needsUpdate = true;
    if (this.shardMesh.instanceColor) this.shardMesh.instanceColor.needsUpdate = true;
    this.group.add(this.shardMesh);
  }

  /** Updates the drink tint uniform used for subtle submerged waterline absorption on standard water ice */
  public setDrinkColor(hex: string): void {
    this.waterIceUniforms.uDrinkColor.value.set(hex);
  }

  public setLiteMode(lite: boolean): void {
    if (this.liteMode === lite) return;
    this.liteMode = lite;
    const t = this.nightModeAmount;
    for (const entry of this.waterIceMats) {
      entry.mat.transmission = 0;
      entry.mat.transparent = true;
      entry.mat.depthWrite = true;
      entry.mat.opacity = THREE.MathUtils.lerp(entry.baseOpacity, Math.min(0.84, entry.baseOpacity + 0.04), t);
      entry.mat.envMapIntensity = THREE.MathUtils.lerp(1.12, 1.22, t);
      entry.mat.clearcoat = 1.0;
      entry.mat.emissiveIntensity = 0.30 * t;
      entry.mat.needsUpdate = true;
    }
    for (const entry of this.iceMats) {
      entry.mat.transmission = 0;
      entry.mat.transparent = false;
      entry.mat.opacity = 1.0;
      entry.mat.envMapIntensity = THREE.MathUtils.lerp(0.10, 0.55, t);
      entry.mat.clearcoat = THREE.MathUtils.lerp(0.12, 0.92, t);
      entry.mat.emissiveIntensity = 0.42 * t;
      entry.mat.needsUpdate = true;
    }
    for (const entry of this.fruitMats) {
      entry.mat.transmission = 0;
      entry.mat.transparent = false;
      entry.mat.opacity = 1.0;
      entry.mat.envMapIntensity = THREE.MathUtils.lerp(0.08, 0.52, t);
      entry.mat.clearcoat = THREE.MathUtils.lerp(0.10, 0.92, t);
      entry.mat.emissiveIntensity = 0.42 * t;
      entry.mat.needsUpdate = true;
    }
    this.rainbowMat.transmission = 0;
    this.rainbowMat.iridescence = lite ? 0 : 0.35;
    this.rainbowMat.needsUpdate = true;
    this.surpriseShellMat.transmission = 0;
    this.surpriseShellMat.transparent = true;
    this.surpriseShellMat.opacity = THREE.MathUtils.lerp(0.60, 0.66, t);
    this.surpriseShellMat.depthWrite = true;
    this.surpriseShellMat.envMapIntensity = THREE.MathUtils.lerp(1.12, 1.22, t);
    this.surpriseShellMat.needsUpdate = true;
    this.shardMesh.castShadow = !lite;
  }

  /** Applies Night Mode vibrancy (color-matched emissive + glossy rim) to all ice cubes, frozen treats, and shards */
  public setNightModeAmount(amount: number): void {
    const t = THREE.MathUtils.clamp(amount, 0, 1);
    if (Math.abs(this.nightModeAmount - t) < 0.001 && t !== 0 && t !== 1) return;
    this.nightModeAmount = t;
    this.nightIceUniforms.uNightMix.value = t;

    const waterEnv = THREE.MathUtils.lerp(1.12, 1.22, t);
    const waterEmissive = 0.30 * t;
    for (const entry of this.waterIceMats) {
      entry.mat.envMapIntensity = waterEnv;
      entry.mat.emissiveIntensity = waterEmissive;
      entry.mat.opacity = THREE.MathUtils.lerp(
        entry.baseOpacity,
        Math.min(0.84, entry.baseOpacity + 0.04),
        t
      );
    }

    const iceEnv = THREE.MathUtils.lerp(0.10, 0.55, t);
    const iceCoat = THREE.MathUtils.lerp(0.12, 0.92, t);
    const iceEmissive = 0.42 * t;
    for (const entry of this.iceMats) {
      entry.mat.envMapIntensity = iceEnv;
      entry.mat.clearcoat = iceCoat;
      entry.mat.emissiveIntensity = iceEmissive;
    }

    const fruitEnv = THREE.MathUtils.lerp(0.08, 0.52, t);
    const fruitCoat = THREE.MathUtils.lerp(0.10, 0.92, t);
    const fruitEmissive = 0.42 * t;
    for (const entry of this.fruitMats) {
      entry.mat.envMapIntensity = fruitEnv;
      entry.mat.clearcoat = fruitCoat;
      entry.mat.emissiveIntensity = fruitEmissive;
    }

    const accentEnv = THREE.MathUtils.lerp(0.12, 0.48, t);
    const accentCoat = THREE.MathUtils.lerp(0.14, 0.65, t);
    for (const entry of this.accentMats) {
      entry.mat.emissiveIntensity = entry.nightEmissive * t;
      if (entry.isPhysical) {
        const phys = entry.mat as THREE.MeshPhysicalMaterial;
        phys.envMapIntensity = accentEnv;
        phys.clearcoat = accentCoat;
      }
    }

    this.surpriseShellMat.envMapIntensity = waterEnv;
    this.surpriseShellMat.opacity = THREE.MathUtils.lerp(0.60, 0.66, t);
    this.surpriseShellMat.emissiveIntensity = THREE.MathUtils.lerp(0.03, 0.28, t);

    if (t <= 0.001) {
      this.shardMat.emissive.setRGB(0, 0, 0);
      this.shardMat.emissiveIntensity = 0;
    } else {
      this.shardMat.emissive.copy(this._nightIceGlow);
      this.shardMat.emissiveIntensity = 1.65 * t;
    }
  }

  private computeThreshold(col: number, row: number): number {
    const { cx, cz } = getCavityLocalOffset(col, row, this.level.tray);
    const distFromCenter = Math.hypot(
      cx / Math.max(0.01, this.level.tray.halfW),
      cz / Math.max(0.01, this.level.tray.halfD)
    );
    const centerPenalty = distFromCenter < 0.30 ? 0.06 : distFromCenter > 0.68 ? -0.02 : 0.01;
    return this.level.tray.releaseThresholdBase + centerPenalty + this.thresholdRng() * 0.07;
  }

  private clearAllShards(): void {
    let anyCleared = false;
    for (let i = 0; i < this.maxShards; i++) {
      const s = this.shards[i];
      if (s.body) {
        this.world.removeRigidBody(s.body);
        s.body = null;
      }
      if (s.active) {
        s.active = false;
        this.shardMesh.setMatrixAt(i, this._shardZeroMat);
        anyCleared = true;
      }
    }
    if (anyCleared) {
      this.shardMesh.instanceMatrix.needsUpdate = true;
    }
  }

  public resetAll(tray: SiliconeTray, deform: TrayDeformState): void {
    this.activeReveals.length = 0;
    this.clearAllShards();
    for (const cube of this.cubes) {
      cube.status = 'seated';
      cube.threshold = this.computeThreshold(cube.col, cube.row);
      cube.bond = 1;
      cube.peakStress = 0;
      cube.strain = 0;
      cube.settledTime = 0;
      cube.airTime = 0;
      cube.lastStrainSoundAt = 0;
      cube.hasSplashed = false;
      cube.shattered = false;
      cube.cracked = false;
      cube.meltProgress = 0;
      cube.meltPuddleTimer = 0;
      cube.meltPuddleCount = 0;
      cube.surpriseRevealed = false;
      cube.hitRim = false;
      cube.poppedTwistId = 0;
      cube.countedLanding = false;
      cube.countedMiss = false;
      cube.submergedFrac = 0;
      cube.mistTrailTimer = 0;
      cube.frostTrailTimer = 0;
      cube.mesh.visible = true;
      cube.mesh.scale.setScalar(1);

      if (cube.surpriseMesh) {
        if (cube.surpriseMesh.parent !== cube.mesh) {
          cube.surpriseMesh.parent?.remove(cube.surpriseMesh);
          cube.mesh.add(cube.surpriseMesh);
        }
        cube.surpriseMesh.position.set(0, 0, 0);
        cube.surpriseMesh.rotation.set(0, 0, 0);
        cube.surpriseMesh.scale.setScalar(1);
        cube.surpriseMesh.visible = true;
      }

      cube.body.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased, false);
      cube.body.setLinvel({ x: 0, y: 0, z: 0 }, false);
      cube.body.setAngvel({ x: 0, y: 0, z: 0 }, false);
      const collider = this.world.getCollider(cube.colliderHandle);
      if (collider) collider.setEnabled(false);

      const tf = tray.getCavityTransform(cube.col, cube.row, deform);
      cube.mesh.position.copy(tf.worldPos);
      cube.mesh.quaternion.copy(tf.worldQuat);
      cube.body.setTranslation({ x: tf.worldPos.x, y: tf.worldPos.y, z: tf.worldPos.z }, false);
      cube.body.setRotation(
        { x: tf.worldQuat.x, y: tf.worldQuat.y, z: tf.worldQuat.z, w: tf.worldQuat.w },
        false
      );
    }

    for (let i = 0; i < this.maxParticles; i++) {
      this.particles[i].life = 0;
      this.particlePositions[i * 3 + 1] = -100;
      this.particleSizes[i] = 0;
      this.particleAlphas[i] = 0;
    }
    (this.particleGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.particleGeo.getAttribute('aSize') as THREE.BufferAttribute).needsUpdate = true;
    (this.particleGeo.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;

    for (let i = 0; i < this.maxMistParticles; i++) {
      this.mistParticles[i].life = 0;
      this.mistPositions[i * 3 + 1] = -100;
      this.mistSizes[i] = 0;
      this.mistAlphas[i] = 0;
    }
    (this.mistGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
    (this.mistGeo.getAttribute('aSize') as THREE.BufferAttribute).needsUpdate = true;
    (this.mistGeo.getAttribute('aAlpha') as THREE.BufferAttribute).needsUpdate = true;

    for (let i = 0; i < this.maxGoldenParticles; i++) {
      this.goldenParticles[i].life = 0;
      this.goldenParticlePositions[i * 3 + 1] = -100;
    }
    (this.goldenParticleGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;

    for (let i = 0; i < this.maxRainbowParticles; i++) {
      this.rainbowParticles[i].life = 0;
      this.rainbowParticlePositions[i * 3 + 1] = -100;
    }
    (this.rainbowParticleGeo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
  }

  public spawnRainbowBurst(origin: THREE.Vector3, count = 26): void {
    const spectrum = [
      [1.0, 0.36, 0.56],
      [1.0, 0.76, 0.22],
      [0.32, 0.92, 0.56],
      [0.27, 0.80, 1.0],
      [0.72, 0.46, 1.0],
      [1.0, 0.94, 0.42],
    ];
    for (let i = 0; i < count; i++) {
      const idx = this.rainbowParticleCursor;
      const p = this.rainbowParticles[idx];
      this.rainbowParticleCursor = (this.rainbowParticleCursor + 1) % this.maxRainbowParticles;
      const angle = (i / Math.max(1, count)) * Math.PI * 2 + Math.random() * 0.45;
      const radSpeed = 0.9 + Math.random() * 2.1;
      p.pos.set(
        origin.x + Math.cos(angle) * 0.14,
        origin.y + Math.random() * 0.16,
        origin.z + Math.sin(angle) * 0.14
      );
      p.vel.set(
        Math.cos(angle) * radSpeed,
        1.7 + Math.random() * 2.5,
        Math.sin(angle) * radSpeed
      );
      p.maxLife = 0.52 + Math.random() * 0.36;
      p.life = p.maxLife;
      const c = spectrum[i % spectrum.length];
      this.rainbowParticleColors[idx * 3] = c[0];
      this.rainbowParticleColors[idx * 3 + 1] = c[1];
      this.rainbowParticleColors[idx * 3 + 2] = c[2];
    }
    (this.rainbowParticleGeo.getAttribute('color') as THREE.BufferAttribute).needsUpdate = true;
  }

  private spawnShardsAt(
    origin: THREE.Vector3,
    baseVel: { x: number; y: number; z: number },
    count: number,
    colorHex: string,
    isRainbow: boolean,
    scaleMul = 1.0
  ): void {
    if (this.physicsDetached) return;
    const rainbowPalette = ['#00d4ff', '#3b66ff', '#9b2cff', '#ff1f96', '#ffae19'];
    for (let k = 0; k < count; k++) {
      const idx = this.shardCursor;
      this.shardCursor = (this.shardCursor + 1) % this.maxShards;
      const shard = this.shards[idx];
      if (shard.body) {
        this.world.removeRigidBody(shard.body);
        shard.body = null;
      }

      const angle = (k / Math.max(1, count)) * Math.PI * 2 + Math.random() * 0.9;
      const ox = Math.cos(angle) * 0.08;
      const oz = Math.sin(angle) * 0.08;
      const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(origin.x + ox, Math.max(0.08, origin.y + 0.04), origin.z + oz)
        .setLinearDamping(0.45)
        .setAngularDamping(0.65);
      const body = this.world.createRigidBody(bodyDesc);
      const baseScale = (0.72 + Math.random() * 0.45) * scaleMul;
      const colDesc = RAPIER.ColliderDesc.cuboid(
        0.095 * baseScale,
        0.06 * baseScale,
        0.08 * baseScale
      )
        .setDensity(0.85)
        .setFriction(0.28)
        .setRestitution(0.26);
      this.world.createCollider(colDesc, body);

      const burstSpeed = 0.85 + Math.random() * 1.15;
      body.setLinvel(
        {
          x: baseVel.x * 0.42 + Math.cos(angle) * burstSpeed,
          y: Math.max(0.95, Math.abs(baseVel.y) * 0.34 + 0.75 + Math.random() * 0.85),
          z: baseVel.z * 0.42 + Math.sin(angle) * burstSpeed,
        },
        true
      );
      body.setAngvel(
        {
          x: (Math.random() - 0.5) * 14,
          y: (Math.random() - 0.5) * 14,
          z: (Math.random() - 0.5) * 14,
        },
        true
      );

      shard.active = true;
      shard.body = body;
      shard.age = 0;
      shard.maxLife = 5.2 + Math.random() * 1.8;
      shard.baseScale = baseScale;
      shard.inGlass = false;
      shard.hasSplashed = false;
      shard.hasLeftWetSpot = false;

      const tint = isRainbow ? rainbowPalette[k % rainbowPalette.length] : colorHex;
      this.shardMesh.setColorAt(idx, this._shardColor.set(tint));
    }
    if (this.shardMesh.instanceColor) this.shardMesh.instanceColor.needsUpdate = true;
  }

  /**
   * Evaluates high-impact collisions on the wooden table or glass rim.
   * Hard table hits shatter the cube into 3 lightweight dynamic ice shards;
   * hard rim hits chip off 2 crystal shards while keeping the cube playable.
   */
  public handleHardImpact(
    cube: IceCubeEntity,
    impactSpeed: number,
    surface: 'table' | 'rim'
  ): 'shatter' | 'crack' | 'none' {
    if (cube.wobble || cube.shattered || cube.status === 'seated' || cube.status === 'in_glass') {
      return 'none';
    }
    const p = cube.body.translation();
    const v = cube.body.linvel();
    this._spawnPos.set(p.x, p.y, p.z);

    if (surface === 'table' && impactSpeed >= 4.55) {
      cube.shattered = true;
      cube.cracked = true;
      cube.status = 'missed';
      cube.settledTime = 1.0;
      cube.mesh.visible = false;
      cube.body.setLinvel({ x: 0, y: 0, z: 0 }, false);
      cube.body.setAngvel({ x: 0, y: 0, z: 0 }, false);
      const col = this.world.getCollider(cube.colliderHandle);
      if (col) col.setEnabled(false);

      this.spawnShardsAt(this._spawnPos, v, 3, cube.baseColorHex, cube.isRainbow, 1.05);
      this.spawnFrostBurst(this._spawnPos, 12);
      this.spawnColdMistBurst(this._spawnPos, 5);
      if (cube.isRainbow) {
        this.spawnRainbowBurst(this._spawnPos, 16);
      }
      return 'shatter';
    }

    if (surface === 'rim' && !cube.cracked && impactSpeed >= 4.25) {
      cube.cracked = true;
      cube.meltProgress = Math.min(0.24, cube.meltProgress + 0.12);
      cube.mesh.scale.setScalar(1 - cube.meltProgress * 0.55);
      this.spawnShardsAt(this._spawnPos, v, 2, cube.baseColorHex, cube.isRainbow, 0.72);
      this.spawnFrostBurst(this._spawnPos, 8);
      if (cube.isRainbow) {
        this.spawnRainbowBurst(this._spawnPos, 10);
      }
      return 'crack';
    }

    return 'none';
  }

  public spawnFrostBurst(origin: THREE.Vector3, count = 8, inheritVel?: THREE.Vector3): void {
    for (let i = 0; i < count; i++) {
      const p = this.particles[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % this.maxParticles;
      p.pos.copy(origin).addScaledVector(
        this._wiggle.set(Math.random() - 0.5, (Math.random() - 0.25) * 0.55, Math.random() - 0.5),
        0.18
      );
      p.vel.set(
        (Math.random() - 0.5) * 1.45,
        0.45 + Math.random() * 1.15,
        (Math.random() - 0.5) * 1.45
      );
      if (inheritVel) {
        p.vel.addScaledVector(inheritVel, 0.22);
      }
      p.maxLife = 0.42 + Math.random() * 0.34;
      p.life = p.maxLife;
      p.baseSize = 0.085 + Math.random() * 0.065;
      p.phase = Math.random() * Math.PI * 2;
    }
  }

  /** Emits subtle chilled vapor puffs billowing softly off a popping cavity or airborne cube */
  public spawnColdMistBurst(
    origin: THREE.Vector3,
    count = 5,
    inheritVel?: THREE.Vector3,
    isTrail = false
  ): void {
    for (let i = 0; i < count; i++) {
      const m = this.mistParticles[this.mistCursor];
      this.mistCursor = (this.mistCursor + 1) % this.maxMistParticles;
      const spread = isTrail ? 0.10 : 0.16;
      m.pos.set(
        origin.x + (Math.random() - 0.5) * spread,
        origin.y + (Math.random() - 0.35) * spread * 0.8,
        origin.z + (Math.random() - 0.5) * spread
      );
      const speedScale = isTrail ? 0.36 : 0.72;
      m.vel.set(
        (Math.random() - 0.5) * speedScale,
        (isTrail ? 0.08 : 0.28) + Math.random() * (isTrail ? 0.18 : 0.42),
        (Math.random() - 0.5) * speedScale
      );
      if (inheritVel) {
        m.vel.addScaledVector(inheritVel, isTrail ? 0.18 : 0.12);
      }
      m.maxLife = isTrail ? 0.52 + Math.random() * 0.28 : 0.68 + Math.random() * 0.38;
      m.life = m.maxLife;
      m.startSize = isTrail ? 0.20 + Math.random() * 0.08 : 0.28 + Math.random() * 0.10;
      m.endSize = isTrail ? 0.50 + Math.random() * 0.18 : 0.72 + Math.random() * 0.24;
      m.maxAlpha = isTrail ? 0.30 + Math.random() * 0.10 : 0.42 + Math.random() * 0.12;
      m.phase = Math.random() * Math.PI * 2;
    }
  }

  public spawnGoldenBurst(origin: THREE.Vector3, count = 16): void {
    for (let i = 0; i < count; i++) {
      const p = this.goldenParticles[this.goldenParticleCursor];
      this.goldenParticleCursor = (this.goldenParticleCursor + 1) % this.maxGoldenParticles;
      const angle = (i / Math.max(1, count)) * Math.PI * 2 + Math.random() * 0.5;
      const radSpeed = 0.8 + Math.random() * 1.9;
      p.pos.set(
        origin.x + Math.cos(angle) * 0.14,
        origin.y + Math.random() * 0.16,
        origin.z + Math.sin(angle) * 0.14
      );
      p.vel.set(
        Math.cos(angle) * radSpeed,
        1.5 + Math.random() * 2.4,
        Math.sin(angle) * radSpeed
      );
      p.maxLife = 0.48 + Math.random() * 0.34;
      p.life = p.maxLife;
    }
  }

  /** Pops the hidden Frozen Surprise object out of the cube so it floats and sparkles above the glass */
  public revealSurprise(cube: IceCubeEntity): boolean {
    if (!cube.surpriseKind || cube.surpriseRevealed) return false;
    cube.surpriseRevealed = true;
    cube.mesh.getWorldPosition(this._revealPos);
    this.spawnGoldenBurst(this._revealPos, 18);
    this.spawnFrostBurst(this._revealPos, 10);
    this.spawnColdMistBurst(this._revealPos, 4);

    if (cube.surpriseMesh) {
      cube.surpriseMesh.parent?.remove(cube.surpriseMesh);
      this.group.add(cube.surpriseMesh);
      cube.surpriseMesh.position.copy(this._revealPos);
      cube.surpriseMesh.scale.setScalar(1.25);
      cube.surpriseMesh.visible = true;
      this.activeReveals.push({
        mesh: cube.surpriseMesh,
        cube,
        age: 0,
        duration: 1.55,
        startPos: this._revealPos.clone(),
      });
    }
    return true;
  }

  /** Applies interpolated replay poses directly to cube meshes (used during Satisfying Replay) */
  public applyReplayPoses(poses: ReadonlyArray<ReplayCubePose>): void {
    const n = Math.min(this.cubes.length, poses.length);
    for (let i = 0; i < n; i++) {
      const pose = poses[i];
      const mesh = this.cubes[i].mesh;
      mesh.position.set(pose.x, pose.y, pose.z);
      mesh.quaternion.set(pose.qx, pose.qy, pose.qz, pose.qw);
      mesh.visible = pose.visible;
    }
  }

  /** Restores cube meshes from their live Rapier physics bodies after exiting Replay */
  public restoreLivePoses(): void {
    for (const cube of this.cubes) {
      const t = cube.body.translation();
      const r = cube.body.rotation();
      cube.mesh.position.set(t.x, t.y, t.z);
      cube.mesh.quaternion.set(r.x, r.y, r.z, r.w);
      cube.mesh.visible = !cube.shattered;
    }
  }

  public step(
    dt: number,
    timeSec: number,
    tray: SiliconeTray,
    glass: GlassBounds,
    deform: TrayDeformState,
    canPop: boolean,
    onPop: (cube: IceCubeEntity, aggressive: boolean) => void,
    onMicroStrain: () => void,
    onLiquidSplash?: (pos: THREE.Vector3, impactSpeed: number, cube?: IceCubeEntity) => void,
    onPieceLandedInGlass?: (cube: IceCubeEntity) => void,
    onPieceMissed?: (cube: IceCubeEntity) => void,
    onTableMelt?: (worldX: number, worldZ: number, radius: number) => void
  ): void {
    this.stepBleed(dt);
    // Subtle shimmering pulse on Golden Bonus, Rainbow Ice & Frozen Surprise pieces
    const goldPulse = Math.sin(timeSec * 5.0) * 0.5 + 0.5;
    this.goldenMat.emissiveIntensity =
      0.24 + 0.22 * goldPulse + this.nightModeAmount * (1.25 + 0.35 * goldPulse);
    this.rainbowUniforms.uRainbowTime.value = timeSec;
    this.waterIceUniforms.uLiquidSurfaceY.value = glass.liquidSurfaceY;
    this.waterIceUniforms.uGlassCenterXZ.value.set(glass.center.x, glass.center.z);
    this.waterIceUniforms.uGlassRadiusSq.value = glass.topOuterR * glass.topOuterR;
    const surpriseGlint =
      0.02 + 0.06 * Math.pow(Math.sin(timeSec * 3.4) * 0.5 + 0.5, 3) + 0.24 * this.nightModeAmount;
    this.surpriseShellMat.emissiveIntensity = surpriseGlint;
    this.surpriseStarMat.emissiveIntensity = 0.45 + 0.45 * (Math.sin(timeSec * 5.5) * 0.5 + 0.5);
    this.surpriseCoinMat.emissiveIntensity = 0.40 + 0.40 * (Math.sin(timeSec * 4.8) * 0.5 + 0.5);
    this.surpriseFruitMat.emissiveIntensity = 0.35 + 0.35 * (Math.sin(timeSec * 4.2) * 0.5 + 0.5);

    // 1. Update drifting frost / ice-crystal particles
    const posAttr = this.particleGeo.getAttribute('position') as THREE.BufferAttribute;
    const sizeAttr = this.particleGeo.getAttribute('aSize') as THREE.BufferAttribute;
    const alphaAttr = this.particleGeo.getAttribute('aAlpha') as THREE.BufferAttribute;
    let particlesDirty = false;
    const frostDrag = Math.max(0.75, 1 - 1.65 * dt);
    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          this.particlePositions[i * 3 + 1] = -100;
          this.particleSizes[i] = 0;
          this.particleAlphas[i] = 0;
        } else {
          const frac = 1 - p.life / p.maxLife;
          p.vel.multiplyScalar(frostDrag);
          p.vel.y -= 1.45 * dt;
          p.pos.x += (p.vel.x + Math.sin(timeSec * 7.5 + p.phase) * 0.12) * dt;
          p.pos.y += p.vel.y * dt;
          p.pos.z += (p.vel.z + Math.cos(timeSec * 6.8 + p.phase) * 0.12) * dt;
          this.particlePositions[i * 3] = p.pos.x;
          this.particlePositions[i * 3 + 1] = p.pos.y;
          this.particlePositions[i * 3 + 2] = p.pos.z;
          const fadeIn = Math.min(1, frac / 0.12);
          const fadeOut = 1 - Math.max(0, (frac - 0.35) / 0.65);
          const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 16.0 + p.phase);
          this.particleSizes[i] = p.baseSize * (0.75 + 0.35 * (1 - frac));
          this.particleAlphas[i] = fadeIn * fadeOut * twinkle * 0.88;
        }
        particlesDirty = true;
      }
    }
    if (particlesDirty) {
      posAttr.needsUpdate = true;
      sizeAttr.needsUpdate = true;
      alphaAttr.needsUpdate = true;
    }

    // 1a. Update subtle cold mist puffs
    const mistPosAttr = this.mistGeo.getAttribute('position') as THREE.BufferAttribute;
    const mistSizeAttr = this.mistGeo.getAttribute('aSize') as THREE.BufferAttribute;
    const mistAlphaAttr = this.mistGeo.getAttribute('aAlpha') as THREE.BufferAttribute;
    let mistDirty = false;
    const mistDrag = Math.max(0.7, 1 - 2.35 * dt);
    for (let i = 0; i < this.maxMistParticles; i++) {
      const m = this.mistParticles[i];
      if (m.life > 0) {
        m.life -= dt;
        if (m.life <= 0) {
          this.mistPositions[i * 3 + 1] = -100;
          this.mistSizes[i] = 0;
          this.mistAlphas[i] = 0;
        } else {
          const frac = 1 - m.life / m.maxLife;
          m.vel.multiplyScalar(mistDrag);
          // Cold vapor gently settles downward after initial upward puff
          m.vel.y -= 0.38 * dt;
          m.pos.x += (m.vel.x + Math.sin(timeSec * 3.2 + m.phase) * 0.08) * dt;
          m.pos.y += m.vel.y * dt;
          m.pos.z += (m.vel.z + Math.cos(timeSec * 2.9 + m.phase) * 0.08) * dt;
          this.mistPositions[i * 3] = m.pos.x;
          this.mistPositions[i * 3 + 1] = m.pos.y;
          this.mistPositions[i * 3 + 2] = m.pos.z;
          const expandT = 1 - Math.pow(1 - frac, 2);
          this.mistSizes[i] = THREE.MathUtils.lerp(m.startSize, m.endSize, expandT);
          const fadeIn = Math.min(1, frac / 0.14);
          const fadeOut = Math.pow(Math.max(0, 1 - frac), 1.35);
          this.mistAlphas[i] = fadeIn * fadeOut * m.maxAlpha;
        }
        mistDirty = true;
      }
    }
    if (mistDirty) {
      mistPosAttr.needsUpdate = true;
      mistSizeAttr.needsUpdate = true;
      mistAlphaAttr.needsUpdate = true;
    }

    // 1b. Update golden sparkle particles
    const goldPosAttr = this.goldenParticleGeo.getAttribute('position') as THREE.BufferAttribute;
    let goldDirty = false;
    for (let i = 0; i < this.maxGoldenParticles; i++) {
      const p = this.goldenParticles[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          this.goldenParticlePositions[i * 3 + 1] = -100;
        } else {
          p.vel.y -= 3.6 * dt;
          p.pos.addScaledVector(p.vel, dt);
          this.goldenParticlePositions[i * 3] = p.pos.x;
          this.goldenParticlePositions[i * 3 + 1] = p.pos.y;
          this.goldenParticlePositions[i * 3 + 2] = p.pos.z;
        }
        goldDirty = true;
      }
    }
    if (goldDirty) goldPosAttr.needsUpdate = true;

    // 1b2. Update rainbow prism sparkle particles
    const rainbowPosAttr = this.rainbowParticleGeo.getAttribute('position') as THREE.BufferAttribute;
    let rainbowDirty = false;
    for (let i = 0; i < this.maxRainbowParticles; i++) {
      const p = this.rainbowParticles[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          this.rainbowParticlePositions[i * 3 + 1] = -100;
        } else {
          p.vel.y -= 3.2 * dt;
          p.pos.addScaledVector(p.vel, dt);
          this.rainbowParticlePositions[i * 3] = p.pos.x;
          this.rainbowParticlePositions[i * 3 + 1] = p.pos.y;
          this.rainbowParticlePositions[i * 3 + 2] = p.pos.z;
        }
        rainbowDirty = true;
      }
    }
    if (rainbowDirty) rainbowPosAttr.needsUpdate = true;

    // 1b3. Update pooled dynamic ice shards (buoyancy/dissolve in drink, wet spot & melt on table)
    let shardsDirty = false;
    for (let i = 0; i < this.maxShards; i++) {
      const s = this.shards[i];
      if (!s.active || !s.body) continue;
      s.age += dt;
      const t = s.body.translation();
      const r = s.body.rotation();
      const inGlassNow = this.isInsideGlass(t.x, t.y, t.z, glass);
      if (inGlassNow && !s.inGlass) {
        s.inGlass = true;
        s.maxLife = Math.min(s.maxLife, s.age + 3.0);
        if (!s.hasSplashed) {
          s.hasSplashed = true;
          if (onLiquidSplash) {
            this._splashPos.set(t.x, glass.liquidSurfaceY, t.z);
            onLiquidSplash(this._splashPos, 0.9);
          }
        }
      }
      if (s.inGlass && t.y < glass.liquidSurfaceY) {
        const mass = s.body.mass();
        const lv = s.body.linvel();
        s.body.applyImpulse(
          {
            x: -lv.x * 2.4 * mass * dt,
            y: (9.81 * 1.12 - lv.y * 3.0) * mass * dt,
            z: -lv.z * 2.4 * mass * dt,
          },
          true
        );
      } else if (!s.inGlass && !s.hasLeftWetSpot && t.y < 0.16 && t.y > -0.05 && s.age > 0.45) {
        s.hasLeftWetSpot = true;
        if (onTableMelt) {
          onTableMelt(t.x, t.z, 0.16);
        }
      }

      if (s.age >= s.maxLife || t.y < -2.0) {
        this.world.removeRigidBody(s.body);
        s.body = null;
        s.active = false;
        this.shardMesh.setMatrixAt(i, this._shardZeroMat);
        shardsDirty = true;
      } else {
        const lifeFrac = s.age / s.maxLife;
        const meltScale = lifeFrac > 0.55 ? 1 - (lifeFrac - 0.55) / 0.45 : 1.0;
        const sc = Math.max(0.01, s.baseScale * meltScale);
        this._shardPos.set(t.x, t.y, t.z);
        this._shardQuat.set(r.x, r.y, r.z, r.w);
        this._shardScale.setScalar(sc);
        this._shardMat4.compose(this._shardPos, this._shardQuat, this._shardScale);
        this.shardMesh.setMatrixAt(i, this._shardMat4);
        shardsDirty = true;
      }
    }
    if (shardsDirty) {
      this.shardMesh.instanceMatrix.needsUpdate = true;
    }

    // 1c. Animate popped-out Frozen Surprise hidden objects floating & spinning above the glass
    for (let i = this.activeReveals.length - 1; i >= 0; i--) {
      const rev = this.activeReveals[i];
      rev.age += dt;
      const t = Math.min(1, rev.age / rev.duration);
      const lift = (1 - Math.pow(1 - t, 3)) * 0.92;
      const scale =
        t < 0.25
          ? THREE.MathUtils.lerp(1.0, 2.25, t / 0.25)
          : t > 0.78
            ? THREE.MathUtils.lerp(2.25, 0.01, (t - 0.78) / 0.22)
            : 2.25 + Math.sin(t * 14) * 0.12;
      rev.mesh.position.set(rev.startPos.x, rev.startPos.y + lift, rev.startPos.z);
      rev.mesh.rotation.y += dt * 6.5;
      rev.mesh.rotation.x = Math.sin(rev.age * 4) * 0.25;
      rev.mesh.scale.setScalar(Math.max(0.01, scale));
      if (t >= 1) {
        rev.mesh.visible = false;
        this.activeReveals.splice(i, 1);
      }
    }

    // 2. Update each frozen piece
    const jelly = !!this.level.fx?.jelly;
    for (const cube of this.cubes) {
      if (cube.status === 'seated') {
        const tf = tray.getCavityTransform(cube.col, cube.row, deform);
        const effectiveStrain = tf.localStrain + Math.min(0.45, deform.snapSpeed * 0.13);
        cube.strain = effectiveStrain;

        if (effectiveStrain >= cube.threshold * 0.8) {
          const instantStress = deform.effort + Math.max(0, deform.snapSpeed - 1.6) * 0.30;
          cube.peakStress = Math.max(cube.peakStress, instantStress);
        } else if (deform.effort < 0.25) {
          cube.peakStress = Math.max(0, cube.peakStress - dt * 2.5);
        }

        if (canPop && effectiveStrain >= cube.threshold) {
          const overThresh = effectiveStrain - cube.threshold;
          const drainRate = 5.2 + overThresh * 13.5 + Math.max(0, deform.snapSpeed - 1.5) * 3.8;
          cube.bond = Math.max(0, cube.bond - drainRate * dt);
        } else if (effectiveStrain < cube.threshold * 0.55) {
          cube.bond = Math.min(1, cube.bond + dt * 1.4);
        }

        const strainRatio = Math.min(1, effectiveStrain / cube.threshold);
        const loosenLift = (1 - cube.bond) * 0.085;
        cube.wobble?.hold(dt, Math.min(1, Math.max(0, (strainRatio - 0.25) / 0.75) * 0.85 + (1 - cube.bond) * 0.3), timeSec, cube.index);
        if (strainRatio > 0.32 || loosenLift > 0.004) {
          const jitterAmp = (Math.max(0, strainRatio - 0.32) * 0.032 + (1 - cube.bond) * 0.018) * (jelly ? 0.3 : 1);
          const phase = timeSec * 46 + cube.index * 1.9;
          this._wiggle.set(
            Math.sin(phase) * jitterAmp,
            Math.max(0, strainRatio - 0.32) * 0.055 + loosenLift,
            Math.cos(phase * 1.15) * jitterAmp
          );
          tf.worldPos.add(this._wiggle);

          if (canPop && strainRatio > 0.62 && timeSec - cube.lastStrainSoundAt > 0.32) {
            cube.lastStrainSoundAt = timeSec;
            onMicroStrain();
          }
        }

        cube.mesh.position.copy(tf.worldPos);
        cube.mesh.quaternion.copy(tf.worldQuat);
        cube.body.setNextKinematicTranslation({
          x: tf.worldPos.x,
          y: tf.worldPos.y,
          z: tf.worldPos.z,
        });
        cube.body.setNextKinematicRotation({
          x: tf.worldQuat.x,
          y: tf.worldQuat.y,
          z: tf.worldQuat.z,
          w: tf.worldQuat.w,
        });

        if (canPop && cube.bond <= 0) {
          this.popCube(
            cube,
            tf.worldPos,
            tf.worldNormal,
            tf.worldQuat,
            glass,
            deform,
            onPop
          );
        }
      } else if (cube.shattered) {
        cube.status = 'missed';
        cube.settledTime = 1.0;
        if (!cube.countedMiss) {
          cube.countedMiss = true;
          if (onPieceMissed) {
            onPieceMissed(cube);
          }
        }
      } else {
        cube.airTime += dt;
        const t = cube.body.translation();
        const r = cube.body.rotation();
        cube.mesh.position.set(t.x, t.y, t.z);
        cube.mesh.quaternion.set(r.x, r.y, r.z, r.w);

        const lv = cube.body.linvel();
        const av = cube.body.angvel();
        cube.wobble?.free(dt, lv.x, lv.y, lv.z, cube.submergedFrac);
        const speed = Math.hypot(lv.x, lv.y, lv.z);
        const angSpeed = Math.hypot(av.x, av.y, av.z);

        const inGlassNow = this.isInsideGlass(t.x, t.y, t.z, glass);

        // Compute rotated vertical half-extent of this piece in world space
        let worldHalfY: number;
        if (cube.isSphere) {
          worldHalfY = cube.halfExtents[1];
        } else {
          const r10 = 2 * (r.x * r.y + r.w * r.z);
          const r11 = 1 - 2 * (r.x * r.x + r.z * r.z);
          const r12 = 2 * (r.y * r.z - r.w * r.x);
          worldHalfY =
            Math.abs(r10) * cube.halfExtents[0] +
            Math.abs(r11) * cube.halfExtents[1] +
            Math.abs(r12) * cube.halfExtents[2];
        }
        worldHalfY = Math.max(0.06, worldHalfY);

        // Local liquid surface height (accounting for optional glass tiltZ)
        // Pieces ride the moving surface, not a flat line
        const wave = inGlassNow ? glass.waveAt(t.x, t.z) : 0;
        const localSurfY = glass.liquidSurfaceY + Math.sin(glass.tiltZ) * (t.x - glass.center.x) + wave * 0.55;
        const submergedDepth = localSurfY - (t.y - worldHalfY);

        // Trigger splash & apply realistic Archimedes buoyancy + fluid drag inside the drink
        if (inGlassNow && submergedDepth > 0) {
          const subFrac = Math.min(1, submergedDepth / (2 * worldHalfY));
          cube.submergedFrac = subFrac;
          if (subFrac < 0.98 && cube.hasSplashed) glass.stir(t.x, t.z, lv.y, dt);

          if (!cube.hasSplashed) {
            cube.hasSplashed = true;
            if (onLiquidSplash) {
              this._splashPos.set(t.x, localSurfY, t.z);
              onLiquidSplash(this._splashPos, Math.max(1.2, speed), cube);
            }
          }

          const mass = cube.body.mass();
          const gravity = 9.81;
          const buoyAccel = gravity * cube.buoyancyRatio * subFrac;

          // Hydrodynamic drag relative to liquid velocity (supports gliding glasses too)
          const relVx = lv.x - glass.velX;
          const relVz = lv.z - glass.velZ;
          const verticalDragAccel = -lv.y * (2.6 * subFrac);
          const horizDragRate = 1.6 * subFrac;

          cube.body.applyImpulse(
            {
              x: -relVx * horizDragRate * mass * dt,
              y: (buoyAccel + verticalDragAccel) * mass * dt,
              z: -relVz * horizDragRate * mass * dt,
            },
            true
          );

          cube.body.setLinearDamping(0.30 + 1.45 * subFrac);
          cube.body.setAngularDamping(0.42 + 2.45 * subFrac);
        } else {
          cube.submergedFrac = 0;
          if (!inGlassNow && t.y < 0.34 && t.y > -0.1) {
            cube.body.setLinearDamping(this.level.ice.tableLinearDamping);
            cube.body.setAngularDamping(this.level.ice.tableAngularDamping);
          } else {
            cube.body.setLinearDamping(0.30);
            cube.body.setAngularDamping(0.42);
          }
        }

        const isSlow = speed < 0.14 && angSpeed < 0.45;
        const outOfBounds = t.y < -1.5 || Math.hypot(t.x, t.z) > 7.5;

        if (isSlow || outOfBounds || cube.airTime > 5.8) {
          cube.settledTime += dt;
        } else {
          cube.settledTime = Math.max(0, cube.settledTime - dt * 2);
        }

        if (inGlassNow) {
          cube.status = 'in_glass';
          if (!cube.countedLanding) {
            cube.countedLanding = true;
            if (onPieceLandedInGlass) {
              onPieceLandedInGlass(cube);
            }
          }
          // Gradual realistic melting in the drink (subtle scale reduction, stays buoyant)
          if (cube.meltProgress < 0.28) {
            cube.meltProgress = Math.min(0.28, cube.meltProgress + dt * 0.014);
            cube.mesh.scale.setScalar(1 - cube.meltProgress * 0.55);
          }
        } else if (cube.settledTime >= 0.45 || outOfBounds) {
          cube.status = 'missed';
          if (!cube.countedMiss) {
            cube.countedMiss = true;
            if (onPieceMissed) {
              onPieceMissed(cube);
            }
          }
          // Gradual melting on the warm wooden table + subtle wet puddle underneath
          if (!outOfBounds && t.y < 0.38 && t.y > -0.12) {
            if (cube.meltProgress < 0.38) {
              cube.meltProgress = Math.min(0.38, cube.meltProgress + dt * 0.028);
              cube.mesh.scale.setScalar(1 - cube.meltProgress * 0.58);
            }
            if (cube.meltPuddleCount < 3) {
              cube.meltPuddleTimer += dt;
              if (cube.meltPuddleTimer >= (cube.meltPuddleCount === 0 ? 0.5 : 2.4)) {
                cube.meltPuddleTimer = 0;
                cube.meltPuddleCount += 1;
                if (onTableMelt) {
                  onTableMelt(t.x, t.z, 0.22 + cube.meltPuddleCount * 0.075);
                }
              }
            }
          }
        } else {
          cube.status = 'airborne';
          if (!jelly && !this.level.fx?.glow && cube.airTime < 1.15 && t.y > 0.35 && speed > 0.65) {
            cube.mistTrailTimer -= dt;
            cube.frostTrailTimer -= dt;
            if (cube.mistTrailTimer <= 0) {
              cube.mistTrailTimer = 0.085 + Math.random() * 0.04;
              this._trailPos.set(t.x, t.y, t.z);
              this._trailVel.set(lv.x, lv.y, lv.z);
              this.spawnColdMistBurst(this._trailPos, 1, this._trailVel, true);
            }
            if (cube.frostTrailTimer <= 0) {
              cube.frostTrailTimer = 0.06 + Math.random() * 0.035;
              this._trailPos.set(t.x, t.y, t.z);
              this._trailVel.set(lv.x, lv.y, lv.z);
              this.spawnFrostBurst(this._trailPos, 1, this._trailVel);
            }
          }
        }
      }
    }
  }

  private popCube(
    cube: IceCubeEntity,
    worldPos: THREE.Vector3,
    worldNormal: THREE.Vector3,
    worldQuat: THREE.Quaternion,
    glass: GlassBounds,
    deform: TrayDeformState,
    onPop: (cube: IceCubeEntity, aggressive: boolean) => void
  ): void {
    cube.status = 'airborne';
    cube.airTime = 0;
    cube.settledTime = 0;
    cube.hasSplashed = false;
    cube.countedLanding = false;
    cube.countedMiss = false;
    cube.mistTrailTimer = 0.04;
    cube.frostTrailTimer = 0.03;

    const sweetMax = this.level.tray.sweetMax;
    const effortExcess = Math.max(0, deform.effort - sweetMax);
    const speedExcess = Math.max(0, deform.snapSpeed - 1.85);
    const peakExcess = Math.max(0, cube.peakStress - (sweetMax + 0.02));
    const overStress = effortExcess * 2.1 + speedExcess * 0.42 + peakExcess * 1.1;
    const isAggressive = overStress > 0.28;

    const spawnPos = worldPos.clone().addScaledVector(worldNormal, 0.22);
    spawnPos.y += 0.02;
    cube.body.setBodyType(RAPIER.RigidBodyType.Dynamic, true);
    cube.body.setTranslation({ x: spawnPos.x, y: spawnPos.y, z: spawnPos.z }, true);
    cube.body.setRotation({ x: worldQuat.x, y: worldQuat.y, z: worldQuat.z, w: worldQuat.w }, true);

    const collider = this.world.getCollider(cube.colliderHandle);
    if (collider) collider.setEnabled(true);

    const colMid = (this.level.tray.cols - 1) * 0.5;
    const rowMid = (this.level.tray.rows - 1) * 0.5;
    const colDir = colMid > 0 ? (cube.col - colMid) / colMid : 0;
    const rowDir = rowMid > 0 ? (cube.row - rowMid) / rowMid : 0;

    // 1. Sweet-spot ballistic arc aimed into the glass mouth
    const targetY = glass.center.y + glass.height + 0.12;
    const spreadX = Math.min(0.22, glass.topInnerR * 0.22);
    const spreadZ = Math.min(0.16, glass.topInnerR * 0.16);
    const targetX = glass.center.x + colDir * spreadX;
    const targetZ = glass.center.z + rowDir * spreadZ;

    this._toGlass.set(targetX - spawnPos.x, targetY - spawnPos.y, targetZ - spawnPos.z);

    const backRowFactor = Math.max(0, this.level.tray.rows - 1 - cube.row);
    const isLong = this.level.ice.shape === 'stick' || this.level.ice.shape === 'popsicle';
    let flightT = 0.78 + backRowFactor * 0.07 + (isLong ? 0.05 : 0);
    // Distinct flight arc timing per new fruit shape
    if (cube.pieceKind === 'half_lime') {
      flightT += 0.06; // Flatter, gliding disc flight
    } else if (cube.pieceKind === 'strawberry') {
      flightT += 0.08; // Plump, loftier berry lob
    } else if (cube.pieceKind === 'watermelon') {
      flightT += 0.02; // Crisp medium-weight wedge arc
    } else if (cube.pieceKind === 'starfruit') {
      flightT += 0.04; // Spiralling star slice arc
    }
    const gravity = 9.81;
    const sweetVx = this._toGlass.x / flightT;
    const sweetVz = this._toGlass.z / flightT;
    const sweetVy = (this._toGlass.y + 0.5 * gravity * flightT * flightT) / flightT;

    // 2. High-stress outward scatter velocity scaled by level launchSpread
    const twistSign = Math.sign(deform.twist) || 1;
    const clampedStress = Math.min(1.35, overStress);
    const spread = this.level.ice.launchSpread;
    const twistAsymmetry = Math.max(0, Math.abs(deform.twist) - Math.abs(deform.bend) * 0.65);

    const shapeSpreadMul =
      cube.pieceKind === 'half_lime'
        ? 1.08 + twistAsymmetry * 0.16
        : cube.pieceKind === 'starfruit'
          ? 1.12 + twistAsymmetry * 0.22
          : cube.pieceKind === 'watermelon'
            ? 1.06
            : cube.pieceKind === 'strawberry'
              ? 0.94
              : 1.0;

    const wildVx =
      (worldNormal.x * (1.55 + clampedStress * 1.35) +
        colDir * (0.90 + clampedStress * 0.85) +
        twistSign * rowDir * (0.32 + clampedStress * 0.40) +
        (Math.random() - 0.5) * (0.8 + clampedStress * 0.7)) *
      spread *
      shapeSpreadMul;

    const wildVy =
      Math.max(2.9, sweetVy + 0.55 + clampedStress * 0.95) +
      (cube.pieceKind === 'strawberry' ? 0.22 : cube.pieceKind === 'half_lime' ? -0.14 : 0) +
      (Math.random() - 0.5) * 0.45;

    const wildVz =
      sweetVz * (1.10 + clampedStress * 0.28) +
      (worldNormal.z * (0.40 + clampedStress * 0.65) +
        rowDir * (0.35 + clampedStress * 0.45) +
        (Math.random() - 0.5) * (0.7 + clampedStress * 0.65)) *
        spread *
        shapeSpreadMul;

    const wildBlend = Math.min(1, overStress * 0.92);
    const gentleJitter = 0.14 * spread;
    // Flat lime & starfruit slices pick up a subtle frisbee-like lateral glide from asymmetric twist
    const discGlideX =
      cube.pieceKind === 'half_lime' || cube.pieceKind === 'starfruit'
        ? deform.twist * (cube.pieceKind === 'half_lime' ? 0.22 : 0.18) * (0.4 + Math.abs(colDir) * 0.6)
        : 0;
    const gentleVx =
      sweetVx + worldNormal.x * 0.20 * spread + discGlideX + (Math.random() - 0.5) * gentleJitter;
    const gentleVy = Math.max(2.3, sweetVy) + (Math.random() - 0.5) * 0.12;
    const gentleVz = sweetVz + (Math.random() - 0.5) * gentleJitter;

    this._launchVel.set(
      THREE.MathUtils.lerp(gentleVx, wildVx, wildBlend),
      THREE.MathUtils.lerp(gentleVy, wildVy, wildBlend),
      THREE.MathUtils.lerp(gentleVz, wildVz, wildBlend)
    );

    const normalDot = this._launchVel.dot(worldNormal);
    if (normalDot < 1.2) {
      this._launchVel.addScaledVector(worldNormal, 1.2 - normalDot);
    }

    cube.body.setLinvel(
      { x: this._launchVel.x, y: this._launchVel.y, z: this._launchVel.z },
      true
    );

    const angBias = this.level.ice.angularBias;
    const spinBase = (isAggressive ? 11.0 + overStress * 4.2 : 4.0) * angBias;
    const pitchBoost = isLong ? 4.8 + Math.random() * 2.2 : 0;

    let angX = (Math.random() - 0.5) * spinBase + deform.twist * 4.0 * angBias + pitchBoost;
    let angY = (Math.random() - 0.5) * spinBase;
    let angZ = (Math.random() - 0.5) * spinBase + deform.bend * 3.5 * angBias;

    if (cube.pieceKind === 'half_lime') {
      // Crisp frisbee/helicopter flat-disc spin around Y with gentle edge wobble
      angX *= 0.45;
      angZ *= 0.45;
      angY = twistSign * (7.5 + Math.abs(deform.twist) * 7.0 + Math.random() * 2.5) * angBias;
    } else if (cube.pieceKind === 'strawberry') {
      // Playful plump end-over-end berry tumble
      angX = (3.8 + Math.random() * 3.2) * (Math.random() < 0.5 ? 1 : -1) + deform.bend * 4.2;
      angY *= 0.65;
      angZ = deform.twist * 3.8 + (Math.random() - 0.5) * 3.0;
    } else if (cube.pieceKind === 'watermelon') {
      // Crisp cartwheel/flip spin showcasing the rind and red wedge face
      angX = (4.6 + Math.abs(deform.bend) * 5.2) * (twistSign || 1) + (Math.random() - 0.5) * 2.4;
      angZ = deform.twist * 5.5 + (Math.random() - 0.5) * 2.8;
    } else if (cube.pieceKind === 'starfruit') {
      // Spiralling 5-point star spin around Y + energetic diagonal tilt
      angY = twistSign * (9.0 + Math.abs(deform.twist) * 8.5 + Math.random() * 3.0) * angBias;
      angX *= 0.72;
      angZ *= 0.72;
    }

    cube.body.setAngvel({ x: angX, y: angY, z: angZ }, true);

    if (!cube.wobble && !this.level.fx?.glow) {
      this.spawnFrostBurst(spawnPos, cube.isGolden ? 12 : isAggressive ? 10 : 7, this._launchVel);
      this.spawnColdMistBurst(spawnPos, cube.isGolden ? 6 : isAggressive ? 6 : 4, this._launchVel, false);
    }
    if (cube.isRainbow) {
      this.spawnRainbowBurst(spawnPos, 14);
    }
    onPop(cube, isAggressive);
  }

  private readonly fading: Array<{ mats: THREE.MeshPhysicalMaterial[]; from: THREE.Color[]; t: number }> = [];
  /** The colour runs out of a piece into the drink, leaving pale frosty ice */
  public bleed(cube: IceCubeEntity): void {
    const mats: THREE.MeshPhysicalMaterial[] = [];
    cube.mesh.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || !(o.material instanceof THREE.MeshPhysicalMaterial)) return;
      const m = o.material.clone();
      m.onBeforeCompile = o.material.onBeforeCompile;
      m.customProgramCacheKey = o.material.customProgramCacheKey;
      o.material = m;
      this.materials.push(m);
      mats.push(m);
    });
    this.fading.push({ mats, from: mats.map((m) => m.color.clone()), t: 0 });
  }
  private stepBleed(dt: number): void {
    for (const f of this.fading) {
      if (f.t >= 1) continue;
      f.t = Math.min(1, f.t + dt / 1.6);
      f.mats.forEach((m, i) => m.color.copy(f.from[i]).lerp(PALE_ICE, THREE.MathUtils.smoothstep(f.t, 0, 1) * 0.86));
    }
  }

  public isInsideGlass(x: number, y: number, z: number, glass: GlassBounds): boolean {
    const dx = x - glass.center.x;
    const dy = y - glass.center.y;
    const dz = z - glass.center.z;
    const cosT = Math.cos(glass.tiltZ);
    const sinT = Math.sin(glass.tiltZ);
    const localX = dx * cosT + dy * sinT;
    const localY = -dx * sinT + dy * cosT;
    if (localY < glass.bowlBaseY - 0.03 || localY > glass.height + 0.16) return false;
    const innerR = glass.getInnerRadiusAtY(localY);
    const dist = Math.hypot(localX, dz);
    return dist < innerR + 0.01;
  }

  public getCounts(): {
    inGlass: number;
    seated: number;
    airborne: number;
    missed: number;
    goldenCaught: number;
    goldenTotal: number;
    rainbowCaught: number;
    rainbowTotal: number;
    shatteredCount: number;
    surpriseTotal: number;
    surpriseRevealed: number;
    allSettled: boolean;
  } {
    let inGlass = 0;
    let seated = 0;
    let airborne = 0;
    let missed = 0;
    let goldenCaught = 0;
    let goldenTotal = 0;
    let rainbowCaught = 0;
    let rainbowTotal = 0;
    let shatteredCount = 0;
    let surpriseTotal = 0;
    let surpriseRevealed = 0;
    let allSettled = true;

    for (const cube of this.cubes) {
      if (cube.isGolden) goldenTotal++;
      if (cube.isRainbow) rainbowTotal++;
      if (cube.shattered) shatteredCount++;
      if (cube.surpriseKind) {
        surpriseTotal++;
        if (cube.surpriseRevealed) surpriseRevealed++;
      }
      if (cube.status === 'seated') {
        seated++;
        allSettled = false;
      } else if (cube.status === 'airborne') {
        airborne++;
        allSettled = false;
      } else if (cube.status === 'in_glass') {
        inGlass++;
        if (cube.isGolden) goldenCaught++;
        if (cube.isRainbow) rainbowCaught++;
        if (cube.settledTime < 0.35 && cube.airTime < 4.5) {
          allSettled = false;
        }
      } else {
        missed++;
      }
    }

    return {
      inGlass,
      seated,
      airborne,
      missed,
      goldenCaught,
      goldenTotal,
      rainbowCaught,
      rainbowTotal,
      shatteredCount,
      surpriseTotal,
      surpriseRevealed,
      allSettled,
    };
  }

  /**
   * Detaches Rapier rigid bodies and hides non-glass pieces so caught ice/treats
   * remain visually bobbing inside the glass across Endless Mode waves without
   * blocking incoming physics bodies or allocating new geometries/materials.
   */
  public freezeInGlassForStacking(glass: GlassBounds): void {
    if (this.physicsDetached) return;
    this.physicsDetached = true;
    this.clearAllShards();
    this.particlePoints.visible = false;
    this.mistPoints.visible = false;
    this.goldenParticlePoints.visible = false;
    this.rainbowParticlePoints.visible = false;
    this.shardMesh.visible = false;
    this.stackedFloaters.length = 0;

    for (const cube of this.cubes) {
      if (cube.status === 'in_glass') {
        const p = cube.body.translation();
        // Gently nestle slightly lower so the next wave's ice stacks on top cleanly
        const relX = (p.x - glass.center.x) * 0.88;
        const relZ = (p.z - glass.center.z) * 0.88;
        const relYOffset = Math.min(-0.14, p.y - glass.liquidSurfaceY - 0.14);
        this.stackedFloaters.push({
          mesh: cube.mesh,
          relX,
          relZ,
          relYOffset,
          phase: cube.index * 1.37 + Math.random() * 2.0,
        });
      } else {
        cube.mesh.visible = false;
      }
      this.world.removeRigidBody(cube.body);
    }
    this.colliderToCube.clear();
  }

  /** Animates frozen-in-glass stacked pieces gently bobbing inside the moving glass */
  public stepStackedVisuals(timeSec: number, glass: GlassBounds): void {
    if (!this.physicsDetached) return;
    const goldPulse = Math.sin(timeSec * 5.0) * 0.5 + 0.5;
    this.goldenMat.emissiveIntensity =
      0.24 + 0.22 * goldPulse + this.nightModeAmount * (1.25 + 0.35 * goldPulse);
    this.rainbowUniforms.uRainbowTime.value = timeSec;
    this.waterIceUniforms.uLiquidSurfaceY.value = glass.liquidSurfaceY;
    this.waterIceUniforms.uGlassCenterXZ.value.set(glass.center.x, glass.center.z);
    this.waterIceUniforms.uGlassRadiusSq.value = glass.topOuterR * glass.topOuterR;
    const minWorldY = glass.center.y + glass.bowlBaseY + 0.14;
    for (const item of this.stackedFloaters) {
      const bob = Math.sin(timeSec * 2.1 + item.phase) * 0.016;
      const targetY = Math.max(minWorldY, glass.liquidSurfaceY + item.relYOffset + bob);
      item.mesh.position.set(glass.center.x + item.relX, targetY, glass.center.z + item.relZ);
    }
  }

  public dispose(): void {
    this.clearAllShards();
    if (!this.physicsDetached) {
      for (const cube of this.cubes) {
        this.world.removeRigidBody(cube.body);
      }
    }
    this.cubes.length = 0;
    this.activeReveals.length = 0;
    this.stackedFloaters.length = 0;
    this.colliderToCube.clear();

    for (const geo of this.geometries) {
      geo.dispose();
    }
    this.geometries.length = 0;
    for (const mat of this.materials) {
      mat.dispose();
    }
    this.materials.length = 0;
    this.particleGeo.dispose();
    (this.particlePoints.material as THREE.Material).dispose();
    this.frostTexture.dispose();
    this.mistGeo.dispose();
    (this.mistPoints.material as THREE.Material).dispose();
    this.mistTexture.dispose();
    this.goldenParticleGeo.dispose();
    (this.goldenParticlePoints.material as THREE.Material).dispose();
    this.rainbowParticleGeo.dispose();
    (this.rainbowParticlePoints.material as THREE.Material).dispose();
    this.shardGeo.dispose();
    this.shardMat.dispose();
  }
}
