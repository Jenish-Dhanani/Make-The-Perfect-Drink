import * as THREE from 'three';
import { Dye, DYE_GLSL } from './dye';
import { GlowPool } from './glowPool';
import { Fizz } from './fizz';
import { DrinkSurface, EDGE, followWaves } from './water';
import RAPIER from '@dimforge/rapier3d-compat';
import type { GarnishType, GlassConfig } from './types';
import type { DrinkThemeDef, GlassShapeDef } from './shopCatalog';

export const GLASS_BASE_THICKNESS = 0.14;

export interface InnerProfilePoint {
  y: number;
  r: number;
}

export interface GlassBounds {
  center: THREE.Vector3;
  height: number;
  bowlBaseY: number;
  liquidSurfaceY: number;
  bottomOuterR: number;
  bottomInnerR: number;
  topOuterR: number;
  topInnerR: number;
  tiltZ: number;
  velX: number;
  velZ: number;
  /** Exact inner wall radius at a given glass-local Y height */
  getInnerRadiusAtY(localY: number): number;
  /** Height of the waves above the resting drink level at a world position */
  waveAt(x: number, z: number): number;
  /** A piece moving up or down in the drink nudges the water around it */
  stir(x: number, z: number, velY: number, dt: number): void;
}

export interface EnvironmentRig {
  group: THREE.Group;
  textures: THREE.Texture[];
  tableColliderHandle: number;
  glassColliderHandles: Set<number>;
  getGlassBounds(): GlassBounds;
  /** A colour bomb landed */
  addDye(worldPos: THREE.Vector3, hex: string): void;
  /** Glow ice: pieces light up the drink and the table */
  beginGlow(on: boolean): void;
  rebuildGlass(config: GlassConfig, shape: GlassShapeDef, drink: DrinkThemeDef): void;
  setLiquidFillRatio(ratio: number): void;
  getLiquidFillRatio(): number;
  setGoldenGlow(intensity: number): void;
  setRainbowInfusion(active: boolean, immediate?: boolean): void;
  getRainbowInfusion(): number;
  setFizzLevel(level: number): void;
  triggerFizzOverflow(): void;
  setTargetFillLine(targetRatio: number | null, state?: 'below' | 'perfect' | 'over'): void;
  setReplayPose(glassX: number, glassZ: number, liquidFill: number): void;
  triggerLiquidSplash(worldPos: THREE.Vector3, strength?: number): void;
  showGarnish(type: GarnishType): void;
  hideGarnish(): void;
  setGarnishHiddenForReplay(hidden: boolean): void;
  isGarnishVisible(): boolean;
  addCondensation(amount: number): void;
  resetCondensation(): void;
  getCondensationLevel(): number;
  addTableWetPatch(
    worldX: number,
    worldZ: number,
    radius?: number,
    intensity?: number,
    duration?: number
  ): void;
  clearTableWetPatches(): void;
  setTheme(wall: string, glow: string, table: string): void;
  setGoldenHourAmount(amount: number): void;
  setNightModeAmount(amount: number): void;
  setLiteMode(lite: boolean, eco: boolean): void;
  setShowcaseHidden(hidden: boolean): void;
  step(dt: number, timeSec: number): void;
  dispose(): void;
}

interface FizzBubble {
  angle: number;
  radFrac: number;
  yFrac: number;
  speed: number;
  wobblePhase: number;
}

interface DropBubble {
  active: boolean;
  x: number;
  y: number;
  z: number;
  riseSpeed: number;
  age: number;
  maxLife: number;
  size: number;
  wobblePhase: number;
  wobbleAmp: number;
  wobbleFreq: number;
  popping: boolean;
  popAge: number;
}

interface SteamWisp {
  age: number;
  maxLife: number;
  angle: number;
  radFrac: number;
  riseSpeed: number;
  swayPhase: number;
  swayFreq: number;
  swayAmp: number;
  startSize: number;
  endSize: number;
  maxAlpha: number;
  rot: number;
  rotSpeed: number;
}

/** Crisp glossy circular carbonation bubble sprite texture (translucent center, bright crisp white rim + specular dot) */
function createBubbleSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const c = size * 0.5;
    ctx.clearRect(0, 0, size, size);

    // Crisp bright-white bubble rim with subtle glossy translucent center
    const bodyGrad = ctx.createRadialGradient(c, c, c * 0.08, c, c, c * 0.88);
    bodyGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.24)');
    bodyGrad.addColorStop(0.56, 'rgba(255, 255, 255, 0.36)');
    bodyGrad.addColorStop(0.78, 'rgba(255, 255, 255, 1.0)');
    bodyGrad.addColorStop(0.92, 'rgba(255, 255, 255, 0.85)');
    bodyGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(c, c, c * 0.88, 0, Math.PI * 2);
    ctx.fill();

    // Sharp bright upper-left specular sparkle highlight
    const specGrad = ctx.createRadialGradient(c * 0.70, c * 0.64, 0, c * 0.70, c * 0.64, c * 0.30);
    specGrad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    specGrad.addColorStop(0.50, 'rgba(255, 255, 255, 0.78)');
    specGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.arc(c * 0.70, c * 0.64, c * 0.30, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Soft warm golden-yellow radial bokeh glow texture for Night Mode background LED string lights */
function createLedGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const c = size * 0.5;
    ctx.clearRect(0, 0, size, size);
    const grad = ctx.createRadialGradient(c, c, 0, c, c, c);
    grad.addColorStop(0.0, 'rgba(255, 252, 224, 1.0)');
    grad.addColorStop(0.18, 'rgba(255, 226, 128, 0.90)');
    grad.addColorStop(0.45, 'rgba(255, 186, 66, 0.36)');
    grad.addColorStop(0.75, 'rgba(255, 148, 36, 0.10)');
    grad.addColorStop(1.0, 'rgba(255, 130, 20, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Lightweight soft multi-lobe wispy vapor texture for cozy glass steam / condensation mist */
function createGlassSteamTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const lobes = [
      { x: 32, y: 32, r: 28, a: 0.80 },
      { x: 24, y: 26, r: 21, a: 0.52 },
      { x: 40, y: 35, r: 20, a: 0.48 },
      { x: 31, y: 40, r: 18, a: 0.40 },
    ];
    for (const l of lobes) {
      const grad = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
      grad.addColorStop(0.0, `rgba(255, 255, 255, ${l.a})`);
      grad.addColorStop(0.45, `rgba(255, 255, 255, ${l.a * 0.52})`);
      grad.addColorStop(0.78, `rgba(255, 255, 255, ${l.a * 0.14})`);
      grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates paired condensation roughnessMap (dry streaks = 0.03, fogged glass = 0.35..0.50)
 * and tangent-space normalMap (water droplets + subtle drip trails) for RoomEnvironment reflections.
 */
function createCondensationMaps(): {
  roughnessMap: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
} {
  const size = 256;

  // Deterministic pseudo-random helper so condensation pattern is crisp and consistent
  let seed = 0x51a7c3d9;
  const rand = (): number => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };

  // 1. Roughness map (linear grayscale: 0.03 dry glossy -> 0.35..0.50 fogged condensation)
  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d');
  if (rCtx) {
    // Base dry glass = 0.03 (~8/255)
    rCtx.fillStyle = 'rgb(8, 8, 8)';
    rCtx.fillRect(0, 0, size, size);

    // Chilled condensation mist band (strongest on lower-mid glass, fading gently near top rim)
    const bandGrad = rCtx.createLinearGradient(0, 0, 0, size);
    bandGrad.addColorStop(0.0, 'rgba(20, 20, 20, 0.25)');
    bandGrad.addColorStop(0.18, 'rgba(98, 98, 98, 0.85)');
    bandGrad.addColorStop(0.55, 'rgba(122, 122, 122, 0.96)');
    bandGrad.addColorStop(0.88, 'rgba(112, 112, 112, 0.92)');
    bandGrad.addColorStop(1.0, 'rgba(42, 42, 42, 0.60)');
    rCtx.fillStyle = bandGrad;
    rCtx.fillRect(0, 0, size, size);

    // Organic blotchy condensation fog patches (0.35..0.50 roughness => 90..128)
    for (let i = 0; i < 64; i++) {
      const x = rand() * size;
      const y = (0.12 + rand() * 0.80) * size;
      const rad = 14 + rand() * 30;
      const val = Math.round(92 + rand() * 36);
      const g = rCtx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0.0, `rgba(${val}, ${val}, ${val}, 0.55)`);
      g.addColorStop(0.6, `rgba(${val}, ${val}, ${val}, 0.22)`);
      g.addColorStop(1.0, `rgba(${val}, ${val}, ${val}, 0.0)`);
      rCtx.fillStyle = g;
      rCtx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }

    // Carve glossy dry drip streaks (0.03 roughness => rgb(8,8,8)) where sliding drops wiped the fog
    rCtx.lineCap = 'round';
    for (let i = 0; i < 16; i++) {
      const startX = rand() * size;
      const startY = (0.14 + rand() * 0.36) * size;
      const len = (0.28 + rand() * 0.45) * size;
      const width = 2.2 + rand() * 3.4;
      rCtx.strokeStyle = 'rgba(8, 8, 8, 0.88)';
      rCtx.lineWidth = width;
      rCtx.beginPath();
      rCtx.moveTo(startX, startY);
      const midX = startX + (rand() - 0.5) * 9;
      const endX = midX + (rand() - 0.5) * 7;
      rCtx.quadraticCurveTo(midX, startY + len * 0.52, endX, Math.min(size - 4, startY + len));
      rCtx.stroke();
    }
  }

  // 2. Tangent-space Normal map for water droplets (neutral = rgb(128, 128, 255))
  const nCanvas = document.createElement('canvas');
  nCanvas.width = size;
  nCanvas.height = size;
  const nCtx = nCanvas.getContext('2d');
  if (nCtx) {
    const img = nCtx.createImageData(size, size);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      data[i] = 128;
      data[i + 1] = 128;
      data[i + 2] = 255;
      data[i + 3] = 255;
    }

    // Stamp hemispherical water droplets into both normalMap (curved normals) and roughnessMap (glossy 0.03 dots)
    const dropCount = 190;
    for (let i = 0; i < dropCount; i++) {
      const cx = rand() * size;
      const cy = (0.12 + rand() * 0.78) * size;
      const rx = 1.8 + Math.pow(rand(), 1.8) * 5.2;
      const ry = rx * (1.08 + rand() * 0.36);

      // Glossy droplet highlight in roughness map
      if (rCtx) {
        rCtx.fillStyle = 'rgba(8, 8, 8, 0.92)';
        rCtx.beginPath();
        rCtx.ellipse(cx, cy, rx * 0.95, ry * 0.95, 0, 0, Math.PI * 2);
        rCtx.fill();
      }

      const x0 = Math.max(0, Math.floor(cx - rx - 1));
      const x1 = Math.min(size - 1, Math.ceil(cx + rx + 1));
      const y0 = Math.max(0, Math.floor(cy - ry - 1));
      const y1 = Math.min(size - 1, Math.ceil(cy + ry + 1));
      for (let py = y0; py <= y1; py++) {
        const dy = (py - cy) / ry;
        for (let px = x0; px <= x1; px++) {
          const dx = (px - cx) / rx;
          const d2 = dx * dx + dy * dy;
          if (d2 >= 1.0) continue;
          const edgeFade = 1.0 - Math.pow(d2, 2.2);
          const nx = dx * 0.88 * edgeFade;
          const ny = -dy * 0.88 * edgeFade;
          const nz = Math.sqrt(Math.max(0.05, 1.0 - nx * nx - ny * ny));
          const idx = (py * size + px) * 4;
          data[idx] = Math.round(128 + nx * 127);
          data[idx + 1] = Math.round(128 + ny * 127);
          data[idx + 2] = Math.round(128 + nz * 127);
        }
      }
    }
    nCtx.putImageData(img, 0, 0);
  }

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  roughnessMap.repeat.set(2, 1);
  roughnessMap.needsUpdate = true;

  const normalMap = new THREE.CanvasTexture(nCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.ClampToEdgeWrapping;
  normalMap.repeat.set(2, 1);
  normalMap.needsUpdate = true;

  return { roughnessMap, normalMap };
}

/**
 * Paints a radial-gradient fake glass shadow & drink-tinted caustic glow onto a 2D canvas
 * placed just above the coaster for near-zero GPU cost and zero shadow acne.
 */
function paintGlassCausticShadowCanvas(canvas: HTMLCanvasElement, drinkColorHex: string): void {
  const size = canvas.width;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const half = size * 0.5;
  ctx.clearRect(0, 0, size, size);

  const tint = new THREE.Color(drinkColorHex);
  // Lift & brighten tint slightly so dark drinks (e.g. cola) still cast a warm translucent caustic
  const r = Math.round(THREE.MathUtils.clamp(tint.r * 0.82 + 0.18, 0, 1) * 255);
  const g = Math.round(THREE.MathUtils.clamp(tint.g * 0.82 + 0.18, 0, 1) * 255);
  const b = Math.round(THREE.MathUtils.clamp(tint.b * 0.82 + 0.18, 0, 1) * 255);

  // 1. Soft, tight contact shadow ring under the glass base wall (grounds without darkening the glass rim)
  const shadowGrad = ctx.createRadialGradient(half, half, half * 0.16, half, half, half * 0.92);
  shadowGrad.addColorStop(0.0, 'rgba(30, 18, 10, 0.04)');
  shadowGrad.addColorStop(0.42, 'rgba(28, 16, 9, 0.09)');
  shadowGrad.addColorStop(0.58, 'rgba(24, 14, 8, 0.17)');
  shadowGrad.addColorStop(0.72, 'rgba(26, 15, 9, 0.08)');
  shadowGrad.addColorStop(0.88, 'rgba(26, 15, 9, 0.0)');
  shadowGrad.addColorStop(1.0, 'rgba(26, 15, 9, 0.0)');
  ctx.fillStyle = shadowGrad;
  ctx.fillRect(0, 0, size, size);

  // 2. Faint drink-tinted center caustic glow + subtle refracted inner ring
  const causticGrad = ctx.createRadialGradient(
    half * 0.94,
    half * 0.96,
    0,
    half,
    half,
    half * 0.64
  );
  causticGrad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0.34)`);
  causticGrad.addColorStop(0.48, `rgba(${r}, ${g}, ${b}, 0.24)`);
  causticGrad.addColorStop(0.68, `rgba(${r}, ${g}, ${b}, 0.36)`);
  causticGrad.addColorStop(0.84, `rgba(${r}, ${g}, ${b}, 0.10)`);
  causticGrad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0.0)`);
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = causticGrad;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'source-over';
}

interface BuiltGlassProfile {
  profile: THREE.Vector2[];
  innerProfile: InnerProfilePoint[];
  colliderProfile: InnerProfilePoint[];
  bowlBaseY: number;
  bottomInnerR: number;
  topInnerR: number;
  stemCollider?: {
    footR: number;
    stemR: number;
    stemH: number;
  };
}

/** Linearly interpolates the inner glass radius at any glass-local Y height. */
function sampleInnerRadius(innerProfile: readonly InnerProfilePoint[], localY: number): number {
  const n = innerProfile.length;
  if (n === 0) return 0.5;
  if (localY <= innerProfile[0].y) return innerProfile[0].r;
  if (localY >= innerProfile[n - 1].y) return innerProfile[n - 1].r;
  for (let i = 0; i < n - 1; i++) {
    const a = innerProfile[i];
    const b = innerProfile[i + 1];
    if (localY <= b.y) {
      const span = b.y - a.y;
      if (span <= 1e-6) return b.r;
      const t = (localY - a.y) / span;
      return a.r + (b.r - a.r) * t;
    }
  }
  return innerProfile[n - 1].r;
}

/**
 * Generates an accurate LatheGeometry profile (outer + inner cavity + rounded rim),
 * exact inner cavity contour, and watertight collider tiers for each Glass Shape.
 */
function buildGlassLatheProfile(
  shape: GlassShapeDef,
  bottomOuterR: number,
  topOuterR: number,
  wallT: number,
  height: number
): BuiltGlassProfile {
  const stemH = shape.stemRatio * height;
  const bottomInnerR = Math.max(0.28, bottomOuterR - wallT - 0.01);
  const topInnerR = Math.max(0.34, topOuterR - wallT);

  if (shape.id === 'goblet') {
    const footR = Math.max(0.44, bottomOuterR * 0.84);
    const stemR = 0.105;
    const bowlMidR = Math.max(topOuterR * 1.01, bottomOuterR * 1.06);
    const bowlBottomY = stemH + 0.04;
    const bowlBaseY = Math.max(GLASS_BASE_THICKNESS, stemH + 0.12);
    const midY = bowlBottomY + (height - bowlBottomY) * 0.44;
    const lowerSpan = midY - bowlBottomY;

    // Smooth curved chalice outer bowl from stem junction up to widest belly
    const p1Y = bowlBottomY + lowerSpan * 0.28;
    const p1OuterR = THREE.MathUtils.lerp(stemR * 1.9, bowlMidR, 0.46);
    const p2Y = bowlBottomY + lowerSpan * 0.64;
    const p2OuterR = THREE.MathUtils.lerp(stemR * 1.9, bowlMidR, 0.82);

    // Compute exact outer radius at bowlBaseY so inner wall is strictly inside outer wall
    const baseFrac = THREE.MathUtils.clamp((bowlBaseY - bowlBottomY) / Math.max(0.01, p1Y - bowlBottomY), 0, 1);
    const outerAtBase = THREE.MathUtils.lerp(stemR * 1.9, p1OuterR, baseFrac);
    // Perpendicular wall thickness along sloped cup requires ~1.2x radial inset
    const innerFloorR = Math.max(0.16, outerAtBase - wallT * 1.25);
    const p1InnerR = Math.max(innerFloorR + 0.06, p1OuterR - wallT * 1.25);
    const p2InnerR = Math.max(p1InnerR + 0.08, p2OuterR - wallT * 1.15);
    const midInnerR = Math.max(p2InnerR + 0.04, bowlMidR - wallT);

    const innerProfile: InnerProfilePoint[] = [
      { y: bowlBaseY, r: innerFloorR },
      { y: p1Y, r: p1InnerR },
      { y: p2Y, r: p2InnerR },
      { y: midY, r: midInnerR },
      { y: height - 0.045, r: topInnerR },
      { y: height, r: topInnerR },
    ];

    const colliderProfile: InnerProfilePoint[] = [
      { y: bowlBaseY, r: innerFloorR },
      { y: p1Y, r: p1InnerR },
      { y: p2Y, r: p2InnerR },
      { y: midY, r: midInnerR },
      { y: height, r: topInnerR },
    ];

    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(footR, 0.0),
      new THREE.Vector2(footR * 0.96, 0.045),
      new THREE.Vector2(stemR * 1.5, 0.10),
      new THREE.Vector2(stemR, 0.16),
      new THREE.Vector2(stemR, stemH),
      new THREE.Vector2(stemR * 1.9, bowlBottomY),
      new THREE.Vector2(p1OuterR, p1Y),
      new THREE.Vector2(p2OuterR, p2Y),
      new THREE.Vector2(bowlMidR, midY),
      new THREE.Vector2(topOuterR, height - 0.045),
      new THREE.Vector2(topOuterR - 0.015, height - 0.01),
      new THREE.Vector2((topOuterR + topInnerR) * 0.5, height),
      new THREE.Vector2(topInnerR + 0.012, height - 0.01),
      new THREE.Vector2(topInnerR, height - 0.045),
      new THREE.Vector2(midInnerR, midY),
      new THREE.Vector2(p2InnerR, p2Y),
      new THREE.Vector2(p1InnerR, p1Y),
      new THREE.Vector2(innerFloorR, bowlBaseY),
      new THREE.Vector2(0.0, bowlBaseY),
    ];

    return {
      profile,
      innerProfile,
      colliderProfile,
      bowlBaseY,
      bottomInnerR: innerFloorR,
      topInnerR,
      stemCollider: { footR, stemR, stemH },
    };
  }

  if (shape.id === 'mason') {
    const bellyR = Math.max(bottomOuterR, topOuterR) * 1.04;
    const bellyInnerR = Math.max(0.32, bellyR - wallT);
    const shoulderStartY = height * 0.70;
    const neckY = height * 0.80;
    const neckOuterR = topOuterR * 0.96;
    const neckInnerR = Math.max(0.30, Math.min(topInnerR, neckOuterR - wallT * 0.75));
    const floorInnerR = Math.max(0.26, Math.min(bottomInnerR - 0.06, bellyInnerR - 0.06));

    const innerProfile: InnerProfilePoint[] = [
      { y: GLASS_BASE_THICKNESS, r: floorInnerR },
      { y: GLASS_BASE_THICKNESS + 0.06, r: bellyInnerR },
      { y: shoulderStartY, r: bellyInnerR },
      { y: neckY, r: neckInnerR },
      { y: height - 0.04, r: topInnerR },
      { y: height, r: topInnerR },
    ];

    const colliderProfile: InnerProfilePoint[] = [
      { y: GLASS_BASE_THICKNESS, r: bellyInnerR },
      { y: shoulderStartY, r: bellyInnerR },
      { y: neckY, r: neckInnerR },
      { y: height, r: topInnerR },
    ];

    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(bottomOuterR - 0.08, 0.0),
      new THREE.Vector2(bellyR, 0.12),
      new THREE.Vector2(bellyR, shoulderStartY),
      new THREE.Vector2(neckOuterR, neckY),
      // Subtle threaded collar ridges near the mouth
      new THREE.Vector2(neckOuterR + 0.032, neckY + 0.05),
      new THREE.Vector2(neckOuterR, neckY + 0.09),
      new THREE.Vector2(neckOuterR + 0.032, neckY + 0.14),
      new THREE.Vector2(topOuterR, height - 0.04),
      new THREE.Vector2((topOuterR + topInnerR) * 0.5, height),
      new THREE.Vector2(topInnerR, height - 0.04),
      new THREE.Vector2(neckInnerR, neckY),
      new THREE.Vector2(bellyInnerR, shoulderStartY),
      new THREE.Vector2(bellyInnerR, GLASS_BASE_THICKNESS + 0.06),
      new THREE.Vector2(floorInnerR, GLASS_BASE_THICKNESS),
      new THREE.Vector2(0.0, GLASS_BASE_THICKNESS),
    ];

    return {
      profile,
      innerProfile,
      colliderProfile,
      bowlBaseY: GLASS_BASE_THICKNESS,
      bottomInnerR: bellyInnerR,
      topInnerR,
    };
  }

  if (shape.id === 'retro_soda') {
    const waistY = height * 0.42;
    const waistOuterR = bottomOuterR * 0.86;
    const waistInnerR = Math.max(0.28, waistOuterR - wallT);
    const flareY = height * 0.76;
    const flareOuterR = topOuterR * 0.94;
    const flareInnerR = Math.max(0.32, flareOuterR - wallT);
    const floorInnerR = Math.max(0.26, bottomInnerR - 0.04);

    const innerProfile: InnerProfilePoint[] = [
      { y: GLASS_BASE_THICKNESS, r: floorInnerR },
      { y: GLASS_BASE_THICKNESS + 0.05, r: bottomInnerR },
      { y: waistY, r: waistInnerR },
      { y: flareY, r: flareInnerR },
      { y: height - 0.04, r: topInnerR },
      { y: height, r: topInnerR },
    ];

    const colliderProfile: InnerProfilePoint[] = [
      { y: GLASS_BASE_THICKNESS, r: bottomInnerR },
      { y: waistY, r: waistInnerR },
      { y: flareY, r: flareInnerR },
      { y: height, r: topInnerR },
    ];

    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(bottomOuterR - 0.05, 0.0),
      new THREE.Vector2(bottomOuterR, 0.07),
      new THREE.Vector2(waistOuterR, waistY),
      new THREE.Vector2(flareOuterR, flareY),
      new THREE.Vector2(topOuterR, height - 0.04),
      new THREE.Vector2((topOuterR + topInnerR) * 0.5, height),
      new THREE.Vector2(topInnerR, height - 0.04),
      new THREE.Vector2(flareInnerR, flareY),
      new THREE.Vector2(waistInnerR, waistY),
      new THREE.Vector2(bottomInnerR, GLASS_BASE_THICKNESS + 0.05),
      new THREE.Vector2(floorInnerR, GLASS_BASE_THICKNESS),
      new THREE.Vector2(0.0, GLASS_BASE_THICKNESS),
    ];

    return {
      profile,
      innerProfile,
      colliderProfile,
      bowlBaseY: GLASS_BASE_THICKNESS,
      bottomInnerR,
      topInnerR,
    };
  }

  // Classic Tumbler & Tall Highball
  const floorInnerR = Math.max(0.26, bottomInnerR - 0.06);
  const innerProfile: InnerProfilePoint[] = [
    { y: GLASS_BASE_THICKNESS, r: floorInnerR },
    { y: GLASS_BASE_THICKNESS + 0.04, r: bottomInnerR },
    { y: height - 0.045, r: topInnerR },
    { y: height, r: topInnerR },
  ];

  const colliderProfile: InnerProfilePoint[] = [
    { y: GLASS_BASE_THICKNESS, r: bottomInnerR },
    { y: height, r: topInnerR },
  ];

  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(bottomOuterR - 0.06, 0.0),
    new THREE.Vector2(bottomOuterR, 0.05),
    new THREE.Vector2(topOuterR, height - 0.045),
    new THREE.Vector2(topOuterR - 0.015, height - 0.01),
    new THREE.Vector2((topOuterR + topInnerR) * 0.5, height),
    new THREE.Vector2(topInnerR + 0.012, height - 0.01),
    new THREE.Vector2(topInnerR, height - 0.045),
    new THREE.Vector2(bottomInnerR, GLASS_BASE_THICKNESS + 0.04),
    new THREE.Vector2(floorInnerR, GLASS_BASE_THICKNESS),
    new THREE.Vector2(0.0, GLASS_BASE_THICKNESS),
  ];

  return {
    profile,
    innerProfile,
    colliderProfile,
    bowlBaseY: GLASS_BASE_THICKNESS,
    bottomInnerR,
    topInnerR,
  };
}

export function createGlassAndTable(
  world: RAPIER.World,
  textureLoader: THREE.TextureLoader,
  initialGlass: GlassConfig,
  initialShape: GlassShapeDef,
  initialDrink: DrinkThemeDef,
  initialLiteMode = false,
  initialEcoMode = false
): EnvironmentRig {
  let liteMode = initialLiteMode;
  let ecoMode = initialEcoMode;
  const group = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const glassColliderHandles = new Set<number>();

  // 1. Bright clean vertical-gradient studio backdrop dome (Day & Golden Hour vertical gradient, Night Mode unchanged)
  const skyGeo = new THREE.SphereGeometry(32, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uZenith: { value: new THREE.Color('#c8e6ff') },
      uHorizon: { value: new THREE.Color('#fff9f0') },
      uGround: { value: new THREE.Color('#fff9f0') },
      uSunDir: { value: new THREE.Vector3(6.8, 2.35, 2.6).normalize() },
      uSunGlow: { value: 0.0 },
      uNightMix: { value: 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: `
      varying vec3 vDir;
      varying vec4 vClipPos;
      void main() {
        vDir = normalize(position);
        vClipPos = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = vClipPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSunDir;
      uniform float uSunGlow;
      uniform float uNightMix;
      uniform float uTime;
      varying vec3 vDir;
      varying vec4 vClipPos;

      float skyStarHash(vec3 p) {
        p = fract(p * vec3(443.8975, 397.2973, 491.1871));
        p += dot(p, p.yxz + 19.19);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = clamp(dir.y, -1.0, 1.0);
        vec3 nightCol = h >= 0.0
          ? mix(uHorizon, uZenith, pow(max(h, 0.0001), 0.6))
          : mix(uHorizon, uGround, pow(max(-h, 0.0001), 0.5));
        // Clean vertical wall gradient above the table horizon for Day (sky blue -> sunlit cream) & Golden Hour (coral/peach -> golden amber)
        float screenY = clamp((vClipPos.y / max(0.0001, vClipPos.w)) * 0.5 + 0.5, 0.0, 1.0);
        float gradT = smoothstep(0.64, 0.98, screenY);
        vec3 dayGoldenCol = mix(uHorizon, uZenith, gradT);
        vec3 col = mix(dayGoldenCol, nightCol, clamp(uNightMix, 0.0, 1.0));
        if (uSunGlow > 0.001) {
          float sunDot = max(dot(dir, uSunDir), 0.0);
          float halo = pow(sunDot, 5.0) * 0.16 + pow(sunDot, 28.0) * 0.22;
          col += vec3(1.0, 0.78, 0.46) * halo * uSunGlow;
        }
        if (uNightMix > 0.001) {
          // Subtle warm golden-amber bokeh haze near the lower horizon behind the LED lights
          float warmHaze = exp(-pow((h - 0.08) * 6.0, 2.0)) * 0.095;
          col += vec3(1.0, 0.74, 0.34) * warmHaze * uNightMix;

          // Subtle twinkling stars in the upper night sky
          if (h > 0.02) {
            vec3 cell = floor(dir * 68.0);
            float seed = skyStarHash(cell);
            if (seed > 0.968) {
              vec3 cellCenter = normalize(cell + 0.5);
              float d = length(dir - cellCenter) * 68.0;
              float star = smoothstep(0.36, 0.04, d);
              float twinkle = 0.55 + 0.45 * sin(uTime * (1.8 + seed * 4.5) + seed * 40.0);
              float elevFade = smoothstep(0.02, 0.16, h);
              vec3 starTint = mix(vec3(0.78, 0.88, 1.0), vec3(1.0, 0.94, 0.78), fract(seed * 17.3));
              col += starTint * (star * twinkle * elevFade * 0.85 * uNightMix);
            }
          }
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  group.add(new THREE.Mesh(skyGeo, skyMat));

  // 1b. Lightweight Golden Hour warm volumetric sunbeam shafts (4 angled additive planes, shared geo+mat)
  const sunbeamGeo = new THREE.PlaneGeometry(1.0, 1.0);
  const sunbeamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0.0 },
      uIntensity: { value: 0.0 },
      uColorTop: { value: new THREE.Color('#ffd685') },
      uColorBottom: { value: new THREE.Color('#ff9d5c') },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform vec3 uColorTop;
      uniform vec3 uColorBottom;
      varying vec2 vUv;
      void main() {
        if (uIntensity <= 0.002) discard;
        // Soft Gaussian transverse profile across beam width (vUv.x)
        float dx = (vUv.x - 0.5) * 2.0;
        float core = exp(-dx * dx * 3.8);
        // Gentle longitudinal fade along beam length (vUv.y: 1 = near sun, 0 = far end across table)
        float endFade = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
        // Subtle animated atmospheric shimmer / warm dust-mote rays
        float rayRibs = 0.80 + 0.20 * sin(vUv.x * 16.0 + uTime * 0.35 + vUv.y * 2.0);
        float mote = 0.90 + 0.10 * sin(vUv.y * 12.0 - uTime * 0.55 + vUv.x * 9.0);
        float alpha = core * endFade * rayRibs * mote * 0.145 * uIntensity;
        if (alpha <= 0.001) discard;
        vec3 col = mix(uColorBottom, uColorTop, vUv.y);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const sunbeamGroup = new THREE.Group();
  sunbeamGroup.name = 'GoldenHourSunbeams';
  sunbeamGroup.visible = false;
  const sunbeamSpecs = [
    // Main broad shaft angling from upper-right across the glass & tray
    { pos: [1.55, 2.25, 0.35], scale: [2.25, 9.2, 1], rot: [-0.14, 0.24, -1.16] },
    // Secondary warm shaft skimming the silicone tray & ice cubes
    { pos: [2.05, 3.05, -0.55], scale: [1.75, 8.8, 1], rot: [-0.08, 0.30, -1.19] },
    // Soft foreground accent catching the glass condensation & wooden tabletop
    { pos: [1.15, 1.45, 1.10], scale: [1.55, 7.8, 1], rot: [-0.20, 0.18, -1.13] },
    // Subtle high atmospheric ray across the back of the table
    { pos: [0.35, 2.70, -1.25], scale: [2.60, 9.6, 1], rot: [-0.05, 0.36, -1.22] },
  ];
  for (const spec of sunbeamSpecs) {
    const beam = new THREE.Mesh(sunbeamGeo, sunbeamMat);
    beam.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    beam.scale.set(spec.scale[0], spec.scale[1], spec.scale[2]);
    beam.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
    beam.renderOrder = 6;
    beam.frustumCulled = false;
    sunbeamGroup.add(beam);
  }
  group.add(sunbeamGroup);

  // 1c. Subtle refracted caustic pool on the oak table beside the glass (pinkish-white in Day, warm amber in Golden Hour)
  const causticGeo = new THREE.PlaneGeometry(2.35, 1.35);
  causticGeo.rotateX(-Math.PI / 2);
  const causticMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    uniforms: {
      uTime: { value: 0.0 },
      uIntensity: { value: 0.0 },
      uGoldenMix: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uGoldenMix;
      varying vec2 vUv;
      void main() {
        if (uIntensity <= 0.002) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float softPool = exp(-r * r * 2.6);
        float causticArc = exp(-pow(r - 0.42, 2.0) * 18.0) * (0.65 + 0.35 * sin(atan(p.y, p.x) * 4.0 + uTime * 1.1));
        float a = (softPool * 0.20 + causticArc * 0.14) * uIntensity;
        if (a <= 0.002) discard;
        float arcMix = clamp(causticArc * 1.4, 0.0, 1.0);
        vec3 dayCol = mix(vec3(1.0, 0.78, 0.87), vec3(1.0, 0.96, 0.98), arcMix);
        vec3 goldenCol = mix(vec3(1.0, 0.64, 0.28), vec3(1.0, 0.88, 0.58), arcMix);
        vec3 col = mix(dayCol, goldenCol, clamp(uGoldenMix, 0.0, 1.0));
        gl_FragColor = vec4(col, a);
      }
    `,
  });
  const causticMesh = new THREE.Mesh(causticGeo, causticMat);
  causticMesh.position.set(-0.95, 0.009, -0.32);
  causticMesh.rotation.y = 0.34;
  causticMesh.visible = false;
  causticMesh.renderOrder = 2;
  causticMesh.name = 'GoldenHourGlassCaustic';
  group.add(causticMesh);

  // 1d. Night Mode warm yellow LED string light series draped behind the wooden table (4 draw calls total, 0 extra lights)
  const nightLightsGroup = new THREE.Group();
  nightLightsGroup.name = 'NightModeStringLights';
  nightLightsGroup.visible = false;

  const ledCordMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#181a24'),
  });
  const ledCordGeos: THREE.BufferGeometry[] = [];
  const ledBulbPositions: THREE.Vector3[] = [];
  const ledBulbPhases: number[] = [];

  const strandSpecs = [
    // Foreground festoon right behind the wooden table edge (3 cozy swags spanning edge-to-edge)
    {
      z: -5.6,
      xMin: -10.4,
      xMax: 10.4,
      peakY: 2.55,
      sag: 1.24,
      swags: 3,
      bulbs: 24,
      zCurve: 0.36,
    },
    // Higher background festoon for layered bokeh depth & portrait viewports (2 wide swags)
    {
      z: -6.8,
      xMin: -11.4,
      xMax: 11.4,
      peakY: 3.65,
      sag: 1.32,
      swags: 2,
      bulbs: 18,
      zCurve: 0.48,
    },
  ];

  const evalStrandPoint = (
    spec: (typeof strandSpecs)[number],
    u: number,
    out: THREE.Vector3
  ): THREE.Vector3 => {
    const x = THREE.MathUtils.lerp(spec.xMin, spec.xMax, u);
    const sagFactor = Math.sin(u * Math.PI * spec.swags);
    const y = spec.peakY - spec.sag * Math.abs(sagFactor);
    const z = spec.z + Math.cos((u - 0.5) * Math.PI) * spec.zCurve;
    return out.set(x, y, z);
  };

  for (const spec of strandSpecs) {
    const curvePts: THREE.Vector3[] = [];
    const cordSamples = 48;
    for (let i = 0; i <= cordSamples; i++) {
      curvePts.push(evalStrandPoint(spec, i / cordSamples, new THREE.Vector3()));
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const cordGeo = new THREE.TubeGeometry(curve, 56, 0.016, 5, false);
    ledCordGeos.push(cordGeo);
    const cordMesh = new THREE.Mesh(cordGeo, ledCordMat);
    cordMesh.frustumCulled = false;
    nightLightsGroup.add(cordMesh);

    for (let b = 0; b < spec.bulbs; b++) {
      const u = (b + 0.5) / spec.bulbs;
      const pt = evalStrandPoint(spec, u, new THREE.Vector3());
      pt.y -= 0.075; // Hang bulb slightly below cord
      ledBulbPositions.push(pt);
      ledBulbPhases.push(b * 1.67 + spec.z * 0.9);
    }
  }

  const LED_COUNT = ledBulbPositions.length;
  const ledBulbGeo = new THREE.SphereGeometry(0.068, 8, 6);
  ledBulbGeo.scale(0.86, 1.24, 0.86);
  const ledBulbMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2b1d06'),
    emissive: new THREE.Color(0xffb732),
    emissiveIntensity: 0.0,
    roughness: 0.25,
    metalness: 0.0,
    transparent: true,
    opacity: 0.0,
    toneMapped: false,
  });
  const ledBulbMesh = new THREE.InstancedMesh(ledBulbGeo, ledBulbMat, LED_COUNT);
  ledBulbMesh.frustumCulled = false;
  const _ledMat = new THREE.Matrix4();
  const _ledQuat = new THREE.Quaternion();
  const _ledScale = new THREE.Vector3(1, 1, 1);
  const _ledColor = new THREE.Color();
  const ledPalette = ['#ffe484', '#ffda6b', '#fff0a8', '#ffcf5c'];
  for (let i = 0; i < LED_COUNT; i++) {
    _ledMat.compose(ledBulbPositions[i], _ledQuat, _ledScale);
    ledBulbMesh.setMatrixAt(i, _ledMat);
    _ledColor.set(ledPalette[i % ledPalette.length]);
    ledBulbMesh.setColorAt(i, _ledColor);
  }
  ledBulbMesh.instanceMatrix.needsUpdate = true;
  if (ledBulbMesh.instanceColor) ledBulbMesh.instanceColor.needsUpdate = true;
  nightLightsGroup.add(ledBulbMesh);

  // Soft warm yellow LED bokeh halo sprites (1 draw call, gentle twinkle)
  const ledGlowTex = createLedGlowTexture();
  textures.push(ledGlowTex);
  const ledHaloPositions = new Float32Array(LED_COUNT * 3);
  const ledHaloPhases = new Float32Array(LED_COUNT);
  const ledHaloSizes = new Float32Array(LED_COUNT);
  for (let i = 0; i < LED_COUNT; i++) {
    const p = ledBulbPositions[i];
    ledHaloPositions[i * 3] = p.x;
    ledHaloPositions[i * 3 + 1] = p.y;
    ledHaloPositions[i * 3 + 2] = p.z + 0.04;
    ledHaloPhases[i] = ledBulbPhases[i];
    ledHaloSizes[i] = 1.15 + (i % 3) * 0.22;
  }
  const ledHaloGeo = new THREE.BufferGeometry();
  ledHaloGeo.setAttribute('position', new THREE.BufferAttribute(ledHaloPositions, 3));
  ledHaloGeo.setAttribute('aPhase', new THREE.BufferAttribute(ledHaloPhases, 1));
  ledHaloGeo.setAttribute('aSize', new THREE.BufferAttribute(ledHaloSizes, 1));
  const ledHaloDpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
  const ledHaloMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uMap: { value: ledGlowTex },
      uTime: { value: 0.0 },
      uIntensity: { value: 0.0 },
      uPixelRatio: { value: ledHaloDpr },
    },
    vertexShader: `
      attribute float aPhase;
      attribute float aSize;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vTwinkle;
      void main() {
        float tw = 0.84 + 0.16 * sin(uTime * 2.1 + aPhase) * cos(uTime * 1.3 + aPhase * 0.7);
        vTwinkle = tw;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mvPosition.z);
        gl_PointSize = clamp(aSize * tw * (620.0 * uPixelRatio / dist), 6.0, 140.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uIntensity;
      varying float vTwinkle;
      void main() {
        if (uIntensity <= 0.002) discard;
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float alpha = tex.a * uIntensity * vTwinkle * 0.92;
        if (alpha <= 0.003) discard;
        gl_FragColor = vec4(tex.rgb * (1.1 + 0.15 * vTwinkle), alpha);
      }
    `,
  });
  const ledHaloPoints = new THREE.Points(ledHaloGeo, ledHaloMat);
  ledHaloPoints.frustumCulled = false;
  ledHaloPoints.renderOrder = 5;
  nightLightsGroup.add(ledHaloPoints);

  group.add(nightLightsGroup);

  // 2. Clean Warm Oak Wooden Tabletop with PBR maps
  const woodColor = textureLoader.load('assets/textures/wood_table.jpg');
  woodColor.colorSpace = THREE.SRGBColorSpace;
  woodColor.wrapS = THREE.RepeatWrapping;
  woodColor.wrapT = THREE.RepeatWrapping;
  woodColor.repeat.set(2.4, 2.0);
  const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  woodColor.anisotropy = liteMode ? 2 : coarsePointer ? 4 : 8;

  const woodNormal = textureLoader.load('assets/textures/wood_table_normal.png');
  woodNormal.wrapS = THREE.RepeatWrapping;
  woodNormal.wrapT = THREE.RepeatWrapping;
  woodNormal.repeat.set(2.4, 2.0);

  const woodRoughness = textureLoader.load('assets/textures/wood_table_roughness.png');
  woodRoughness.wrapS = THREE.RepeatWrapping;
  woodRoughness.wrapT = THREE.RepeatWrapping;
  woodRoughness.repeat.set(2.4, 2.0);

  textures.push(woodColor, woodNormal, woodRoughness);

  const tableMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ce8e2c'),
    map: woodColor,
    normalMap: woodNormal,
    normalScale: new THREE.Vector2(0.48, 0.48),
    roughnessMap: woodRoughness,
    roughness: 0.78,
    metalness: 0.0,
    envMapIntensity: 0.08,
  });

  const tableGeo = new THREE.BoxGeometry(16, 0.5, 13);
  const tableMesh = new THREE.Mesh(tableGeo, tableMat);
  tableMesh.position.set(0, -0.25, 0.5);
  tableMesh.receiveShadow = true;
  tableMesh.name = 'WoodenTable';
  group.add(tableMesh);

  // Rapier static table collider (top surface at y = 0)
  const tableBody = world.createRigidBody(
    RAPIER.RigidBodyDesc.fixed().setTranslation(0, -0.25, 0.5)
  );
  const tableColliderDesc = RAPIER.ColliderDesc.cuboid(8.0, 0.25, 6.5)
    .setFriction(0.42)
    .setRestitution(0.22)
    .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
  const tableColliderHandle = world.createCollider(tableColliderDesc, tableBody).handle;

  // Shared materials (reused across levels/shop switches so WebGL2 shaders never recompile)
  const coasterMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9e7b57'),
    roughness: 0.9,
    metalness: 0.0,
  });

  const aoMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    uniforms: { uOpacity: { value: 0.36 } },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float a = (1.0 - smoothstep(0.46, 1.0, d)) * uOpacity;
        gl_FragColor = vec4(0.18, 0.11, 0.06, a);
      }
    `,
  });

  // Procedural condensation roughnessMap (dry = 0.03, fogged = 0.35..0.50) & water-droplet normalMap
  const condensationMaps = createCondensationMaps();
  textures.push(condensationMaps.roughnessMap, condensationMaps.normalMap);
  const glassCondensationUniforms = {
    uCondensation: { value: 0.08 },
    uGoldenMix: { value: 0.0 },
    uNightMix: { value: 0.0 },
  };

  // Zero-Extra-Pass Fresnel Glass (Option A): crystal-clear center + grazing Fresnel reflections
  // driven by RoomEnvironment, roughnessMap (dry streaks vs fogged glass), and droplet normalMap.
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 1.0, // Multiplied by roughnessMap (dry = 0.025, condensed = 0.35..0.50)
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 0.68,
    transparent: true,
    opacity: 0.03,
    depthWrite: false,
    side: THREE.FrontSide,
    roughnessMap: condensationMaps.roughnessMap,
    normalMap: condensationMaps.normalMap,
    normalScale: new THREE.Vector2(0.06, 0.06),
  });
  glassMat.customProgramCacheKey = () => 'fresnel-glass-condensation-v8';
  glassMat.onBeforeCompile = (shader) => {
    shader.uniforms.uCondensation = glassCondensationUniforms.uCondensation;
    shader.uniforms.uGoldenMix = glassCondensationUniforms.uGoldenMix;
    shader.uniforms.uNightMix = glassCondensationUniforms.uNightMix;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vGlassWorldNormal;`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vGlassWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uCondensation;
        uniform float uGoldenMix;
        uniform float uNightMix;
        varying vec3 vGlassWorldNormal;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        // Dry glass = 0.025, fogged/condensed areas smoothly approach roughnessMap (0.35..0.50)
        roughnessFactor = mix(0.025, max(0.025, roughnessFactor), clamp(uCondensation, 0.0, 1.0));`
      )
      .replace(
        '#include <opaque_fragment>',
        `
        // Keep clear glass free of opaque matte white diffuse; drive reflections from specular + clearcoat
        vec3 specOnly = totalSpecular;
        #ifdef USE_CLEARCOAT
          specOnly += (clearcoatSpecularDirect + clearcoatSpecularIndirect) * material.clearcoat;
        #endif
        // Softly compress extreme pinpoint specular spikes so glass reflections never trigger HDR bloom
        specOnly = specOnly / (vec3(1.0) + specOnly * 0.85);
        // Warm up glass reflections slightly in Night Mode so they blend with cozy amber string lights
        specOnly *= mix(vec3(1.0), vec3(1.0, 0.92, 0.80), clamp(uNightMix, 0.0, 1.0));

        // Crisp, thin vertical specular highlights along the curved glass walls (softer & warmer in Night Mode)
        vec3 gWorldN = normalize(vGlassWorldNormal);
        float wallMask = smoothstep(0.35, 0.85, 1.0 - abs(gWorldN.y));
        float frontWall = smoothstep(-0.05, 0.25, gWorldN.z);
        vec2 horizN = normalize(gWorldN.xz + vec2(1e-5, 1e-5));
        float crispness = mix(1.0, 0.55, clamp(uCondensation, 0.0, 1.0));
        // Primary sharp vertical streak on left curved wall + secondary thinner streak on right curved wall
        float streakL = pow(max(dot(horizN, normalize(vec2(-0.78, 0.62))), 0.0), 96.0);
        float streakR = pow(max(dot(horizN, normalize(vec2(0.84, 0.54))), 0.0), 140.0);
        vec3 streakTintL = mix(vec3(1.0, 0.96, 0.88), vec3(1.0, 0.85, 0.66), clamp(uNightMix, 0.0, 1.0));
        vec3 streakTintR = mix(vec3(1.0, 0.94, 0.82), vec3(1.0, 0.82, 0.60), clamp(uNightMix, 0.0, 1.0));
        float dayGoldenStreakGain = mix(0.66, 0.80, clamp(uGoldenMix, 0.0, 1.0));
        float streakGain = mix(dayGoldenStreakGain, 0.42, clamp(uNightMix, 0.0, 1.0));
        vec3 verticalSpec = (streakTintL * streakL * 0.92 + streakTintR * streakR * 0.68) * wallMask * frontWall * crispness * streakGain;
        specOnly = min(specOnly + verticalSpec, vec3(mix(1.08, 0.85, clamp(uNightMix, 0.0, 1.0))));

        float dayFrostDiffuse = mix(0.004, 0.08, clamp(uCondensation, 0.0, 1.0));
        float nightFrostDiffuse = mix(0.03, 0.14, clamp(uCondensation, 0.0, 1.0));
        float frostDiffuse = mix(dayFrostDiffuse, nightFrostDiffuse, clamp(uNightMix, 0.0, 1.0));
        outgoingLight = totalDiffuse * frostDiffuse + specOnly + totalEmissiveRadiance;

        // Boost opacity at grazing angles (Fresnel) + preserve crisp specular highlights without milky center veil
        float fresnel = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 3.0);
        float dayGoldenFresnel = mix(0.42, 0.48, clamp(uGoldenMix, 0.0, 1.0));
        float fresnelMult = mix(dayGoldenFresnel, 0.35, clamp(uNightMix, 0.0, 1.0));
        float dayGoldenMaxAlpha = mix(0.62, 0.70, clamp(uGoldenMix, 0.0, 1.0));
        float maxGlassAlpha = mix(dayGoldenMaxAlpha, 0.80, clamp(uNightMix, 0.0, 1.0));
        float specLum = max(specOnly.r, max(specOnly.g, specOnly.b));
        float dayGoldenSpecBoost = smoothstep(0.28, 1.0, specLum) * specLum * mix(0.28, 0.34, clamp(uGoldenMix, 0.0, 1.0));
        float nightSpecBoost = specLum * 0.15;
        float specBoost = mix(dayGoldenSpecBoost, nightSpecBoost, clamp(uNightMix, 0.0, 1.0));
        float finalAlpha = clamp(diffuseColor.a + fresnel * fresnelMult + specBoost, 0.0, maxGlassAlpha);
        gl_FragColor = vec4(outgoingLight, finalAlpha);
        `
      );
  };

  // Fake glass shadow & drink-tinted caustic plane right above the coaster (near-zero GPU cost)
  const causticShadowCanvas = document.createElement('canvas');
  causticShadowCanvas.width = 256;
  causticShadowCanvas.height = 256;
  paintGlassCausticShadowCanvas(causticShadowCanvas, initialDrink.liquidColor);
  const causticShadowTex = new THREE.CanvasTexture(causticShadowCanvas);
  causticShadowTex.colorSpace = THREE.SRGBColorSpace;
  causticShadowTex.needsUpdate = true;
  textures.push(causticShadowTex);

  const causticShadowMat = new THREE.MeshBasicMaterial({
    map: causticShadowTex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(initialDrink.rimColor),
    roughness: 0.16,
    metalness: 0.05,
    transparent: true,
    opacity: 0.68,
    depthWrite: false,
  });

  const liquidRainbowUniforms = {
    uRainbowMix: { value: 0.0 },
    uRainbowTime: { value: 0.0 },
    uLiquidMinY: { value: GLASS_BASE_THICKNESS },
    uLiquidHeight: { value: 1.0 },
    uNightMix: { value: 0.0 },
  };

  const dye = new Dye();
  const glow = new GlowPool(dye.uniforms, DYE_GLSL);
  dye.uniforms.uDyeDark = glow.dark;
  dye.uniforms.uDyeFlash = glow.flash;
  const liquidEdge: THREE.IUniform = { value: new Float32Array(EDGE) };
  const liquidBodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialDrink.liquidColor),
    emissive: new THREE.Color('#000000'),
    emissiveIntensity: 1.0,
    roughness: 0.22,
    metalness: 0.0,
    specularIntensity: 0.35,
    clearcoat: 0.06,
    clearcoatRoughness: 0.26,
    envMapIntensity: 0.85,
    transparent: true,
    opacity: Math.min(0.95, Math.max(0.90, initialDrink.liquidOpacity)),
    depthWrite: false,
  });
  liquidBodyMat.customProgramCacheKey = () => 'liquid-body-rainbow-neon-dye-v3';
  liquidBodyMat.onBeforeCompile = (shader) => {
    shader.uniforms.uRainbowMix = liquidRainbowUniforms.uRainbowMix;
    shader.uniforms.uRainbowTime = liquidRainbowUniforms.uRainbowTime;
    shader.uniforms.uLiquidMinY = liquidRainbowUniforms.uLiquidMinY;
    shader.uniforms.uLiquidHeight = liquidRainbowUniforms.uLiquidHeight;
    shader.uniforms.uNightMix = liquidRainbowUniforms.uNightMix;
    Object.assign(shader.uniforms, dye.uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vLiqLocalPos;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vLiqLocalPos = position;`
      );
    followWaves(shader, liquidEdge, 'smoothstep(0.3, 1.0, (position.y - uLiquidMinY) / uLiquidHeight)');
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      uniform float uLiquidMinY; uniform float uLiquidHeight;`);

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uRainbowMix;
        uniform float uRainbowTime;
        uniform float uLiquidMinY;
        uniform float uLiquidHeight;
        uniform float uNightMix;
        varying vec3 vLiqLocalPos;
        ${DYE_GLSL}

        vec3 evalRainbowLiquidGradient(float t) {
          float p = fract(t);
          // Same vibrant 5-stop jewel palette as Rainbow Ice (linear RGB)
          vec3 cCyan    = vec3(0.012, 0.70, 1.00);
          vec3 cBlue    = vec3(0.045, 0.13, 1.00);
          vec3 cPurple  = vec3(0.40,  0.04, 0.98);
          vec3 cMagenta = vec3(1.00,  0.03, 0.40);
          vec3 cGold    = vec3(1.00,  0.50, 0.02);

          if (p < 0.22) return mix(cCyan, cBlue, smoothstep(0.0, 0.22, p));
          if (p < 0.46) return mix(cBlue, cPurple, smoothstep(0.22, 0.46, p));
          if (p < 0.72) return mix(cPurple, cMagenta, smoothstep(0.46, 0.72, p));
          if (p < 0.90) return mix(cMagenta, cGold, smoothstep(0.72, 0.90, p));
          return mix(cGold, cCyan, smoothstep(0.90, 1.0, p));
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float liqRainbowT = 0.0;
        vec3 liqRainbowCol = vec3(0.0);
        float liqHNorm = clamp((vLiqLocalPos.y - uLiquidMinY) / max(0.08, uLiquidHeight), 0.0, 1.0);
        if (uRainbowMix > 0.001) {
          float swirl = 0.09 * sin(vLiqLocalPos.x * 3.4 - vLiqLocalPos.z * 3.1 + uRainbowTime * 0.95)
                      + 0.055 * cos(liqHNorm * 5.2 + vLiqLocalPos.x * 2.6 - uRainbowTime * 0.75);
          liqRainbowT = liqHNorm * 0.86 + (vLiqLocalPos.x * 0.14 + vLiqLocalPos.z * 0.10) + swirl + uRainbowTime * 0.045;
          liqRainbowCol = evalRainbowLiquidGradient(liqRainbowT);
          diffuseColor.rgb = mix(diffuseColor.rgb, liqRainbowCol, uRainbowMix);
          diffuseColor.a = mix(diffuseColor.a, max(diffuseColor.a, 0.90), uRainbowMix);
        }
        diffuseColor.rgb = dyeMix(vLiqLocalPos, diffuseColor.rgb);
        vec3 liqOrigCol = diffuseColor.rgb;
        float dayGoldenMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
        if (dayGoldenMask > 0.001) {
          // Deepen chroma in Day/Golden Hour so AgX tone mapping keeps drinks rich & juicy (never pale salmon or beige)
          vec3 richTint = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.45)) * 0.86;
          diffuseColor.rgb = mix(diffuseColor.rgb, richTint, dayGoldenMask);
          diffuseColor.a = mix(diffuseColor.a, max(diffuseColor.a, 0.96), dayGoldenMask);
        }
        if (uNightMix > 0.001) {
          // Deep dark base so HDR neon emissive core stays rich & saturated instead of pastel
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.16, uNightMix);
          diffuseColor.a = mix(diffuseColor.a, max(diffuseColor.a, 0.92), uNightMix);
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        vec3 rViewDir = normalize(vViewPosition);
        float rFresnel = pow(clamp(1.0 - abs(dot(normal, rViewDir)), 0.0, 1.0), 2.2);
        if (dayGoldenMask > 0.001) {
          // Saturated matching emissive glow in Day/Golden Hour so the liquid looks rich & juicy from within
          vec3 juicyGlow = pow(max(liqOrigCol, vec3(0.001)), vec3(1.45)) * 0.32;
          totalEmissiveRadiance += juicyGlow * dayGoldenMask;
        }
        if (uRainbowMix > 0.001) {
          vec3 rimCol = evalRainbowLiquidGradient(liqRainbowT + 0.16);
          float rPulse = 0.90 + 0.12 * sin(uRainbowTime * 2.6);
          totalEmissiveRadiance += (liqRainbowCol * (0.20 * rPulse) + rimCol * (rFresnel * 0.34)) * uRainbowMix;
        }
        if (uNightMix > 0.001) {
          // Vibrant saturated juice core tuned cleanly below bloom threshold so glass edges & bubbles stay crisp
          float maxCh = max(0.02, max(liqOrigCol.r, max(liqOrigCol.g, liqOrigCol.b)));
          vec3 normHue = liqOrigCol / maxCh;
          vec3 neonCore = pow(max(normHue, vec3(0.001)), vec3(2.1));
          float neonPulse = 0.95 + 0.05 * sin(uRainbowTime * 2.3 + vLiqLocalPos.y * 3.6);
          float topEdgeHot = smoothstep(0.88, 1.0, liqHNorm);
          float baseHot = 1.0 - smoothstep(0.0, 0.14, liqHNorm);
          vec3 hotTint = mix(neonCore, vec3(1.0), 0.30);
          vec3 bodyGlow = neonCore * (0.84 * neonPulse);
          vec3 rimAndEnds = hotTint * (rFresnel * 0.24 + topEdgeHot * 0.28 + baseHot * 0.26);
          totalEmissiveRadiance += (bodyGlow + rimAndEnds) * uNightMix;
        }
        totalEmissiveRadiance *= dyeShine();`
      );
  };

  // Animated liquid surface shader with splash ripple waves, rim meniscus foam, Rainbow infusion, and Night neon glow
  const liquidSurfaceMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(initialDrink.liquidColor) },
      uFoamColor: { value: new THREE.Color(initialDrink.foamColor) },
      uOpacity: { value: Math.min(0.96, Math.max(0.92, initialDrink.liquidOpacity + 0.04)) },
      ...dye.uniforms,
      uFizz: { value: 0.0 },
      uRainbowMix: { value: 0.0 },
      uNightMix: { value: 0.0 },
    },
    vertexShader: `
      uniform float uTime;
      uniform float uFizz;
      varying vec2 vLocalPos;
      varying vec3 vN;
      varying vec3 vW;
      varying float vH;
      void main() {
        vec3 p = position;
        float r = length(p.xz);
        vLocalPos = p.xz;
        vH = p.y;
        // Calm water is never quite still
        float calm = 1.0 - smoothstep(0.80, 1.0, r);
        float a = p.x * 5.0 + uTime * 2.4, b = p.z * 5.0 - uTime * 1.9;
        p.y += sin(a) * cos(b) * 0.007 * calm;
        // The drink clings to the glass and curls up at the wall
        float cling = exp((r - 1.0) * 26.0);
        p.y += 0.020 * cling;
        vec2 simmer = uFizz * 0.11 * vec2(sin(p.z * 31.0 + uTime * 9.0) + sin(p.x * 23.0 - uTime * 7.0), cos(p.x * 29.0 - uTime * 8.0) + sin(p.z * 21.0 + uTime * 6.5));
        vN = normalize(normal + vec3(simmer.x, 0.0, simmer.y) + vec3(-cos(a) * cos(b), 0.0, sin(a) * sin(b)) * 0.05 * calm - vec3(p.x, 0.0, p.z) * 0.55 * cling);
        vec4 w = modelMatrix * vec4(p, 1.0);
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uFoamColor;
      uniform float uOpacity;
      uniform float uRainbowMix;
      uniform float uNightMix;
      varying vec2 vLocalPos;
      varying vec3 vN;
      varying vec3 vW;
      varying float vH;
      uniform float uFizz;
      uniform vec3 uDyeO;
      ${DYE_GLSL}

      vec2 hash2(vec2 p) { return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
      // Clear bubbles sitting on the drink. Each one swells, holds and pops on its own clock.
      // x = film, y = bright shell, z = glint
      vec3 floatingBubbles(vec2 p, float crowd) {
        vec2 c = floor(p), f = fract(p); vec3 sum = vec3(0.0);
        for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
          vec2 g = vec2(float(i), float(j)), h = hash2(c + g), k = hash2(c + g + 41.7);
          float life = fract(k.x + uTime * (0.22 + 0.30 * h.y));
          float size = (0.26 + 0.34 * k.y * k.y) * smoothstep(0.0, 0.25, life) * (1.0 - smoothstep(0.955, 0.985, life)) * smoothstep(h.x - 0.05, h.x + 0.08, crowd);
          if (size < 0.03) continue;
          vec2 q = (f - g - 0.22 - h.yx * 0.56) / size; float d = length(q);
          if (d > 1.0) continue;
          sum = max(sum, vec3(1.0 - smoothstep(0.90, 1.0, d), smoothstep(0.50, 0.86, d) * (1.0 - smoothstep(0.90, 1.0, d)), 1.0 - smoothstep(0.10, 0.30, length(q - vec2(-0.28, -0.42)))));
        }
        return sum;
      }

      vec3 evalRainbowSurfGradient(float t) {
        float p = fract(t);
        vec3 cCyan    = vec3(0.012, 0.70, 1.00);
        vec3 cBlue    = vec3(0.045, 0.13, 1.00);
        vec3 cPurple  = vec3(0.40,  0.04, 0.98);
        vec3 cMagenta = vec3(1.00,  0.03, 0.40);
        vec3 cGold    = vec3(1.00,  0.50, 0.02);

        if (p < 0.22) return mix(cCyan, cBlue, smoothstep(0.0, 0.22, p));
        if (p < 0.46) return mix(cBlue, cPurple, smoothstep(0.22, 0.46, p));
        if (p < 0.72) return mix(cPurple, cMagenta, smoothstep(0.46, 0.72, p));
        if (p < 0.90) return mix(cMagenta, cGold, smoothstep(0.72, 0.90, p));
        return mix(cGold, cCyan, smoothstep(0.90, 1.0, p));
      }

      void main() {
        float r = length(vLocalPos);
        float dayGoldenMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
        float nightEdgeFoam = smoothstep(0.68, 0.98, r) * 0.55;
        float dayEdgeFoam = smoothstep(0.88, 1.0, r) * 0.20;
        float edgeFoam = mix(nightEdgeFoam, dayEdgeFoam, dayGoldenMask);
        float waveHighlight = clamp(vH * 0.7, 0.0, 0.14);
        vec3 baseCol = uColor;
        vec3 foamCol = uFoamColor;
        if (uRainbowMix > 0.001) {
          float swirl = 0.08 * sin(vLocalPos.x * 4.2 - vLocalPos.y * 3.8 + uTime * 1.1)
                      + 0.06 * cos(r * 5.0 - uTime * 0.9);
          float gradT = 0.86 + vLocalPos.x * 0.28 + vLocalPos.y * 0.22 + r * 0.18 + swirl + uTime * 0.045;
          vec3 rainbowCol = evalRainbowSurfGradient(gradT);
          vec3 rainbowRim = evalRainbowSurfGradient(gradT + 0.18);
          baseCol = mix(baseCol, rainbowCol * 1.08, uRainbowMix);
          foamCol = mix(foamCol, mix(rainbowRim, vec3(1.0, 0.96, 1.0), 0.56), uRainbowMix);
        }
        if (uDyeN > 0) {
          vec3 at = vW - uDyeO; at.y = uDyeTop;
          vec3 inked = dyeMix(at, baseCol);
          foamCol = mix(foamCol, mix(inked, vec3(1.0), 0.45), 0.8);
          baseCol = inked;
        }
        if (dayGoldenMask > 0.001) {
          vec3 juicySurf = pow(max(baseCol, vec3(0.001)), vec3(1.45)) * 1.12;
          baseCol = mix(baseCol, juicySurf, dayGoldenMask);
        }
        vec3 col = mix(baseCol, foamCol, clamp(edgeFoam + waveHighlight, 0.0, 0.72));
        if (uNightMix > 0.001) {
          float maxCh = max(0.02, max(baseCol.r, max(baseCol.g, baseCol.b)));
          vec3 pureNeon = pow(max(baseCol / maxCh, vec3(0.001)), vec3(2.1));
          vec3 neonSurf = pureNeon * 0.80;
          vec3 neonEdge = mix(pureNeon, vec3(1.0, 0.98, 1.0), 0.32) * 1.10;
          vec3 nightCol = mix(neonSurf, neonEdge, clamp(edgeFoam * 1.35 + waveHighlight, 0.0, 0.92));
          col = mix(col, nightCol, uNightMix * 0.95);
        }
        col *= dyeShine();
        // Light and shade that follow the real shape of the water
        vec3 V = normalize(cameraPosition - vW);
        vec3 N = normalize(vN);
        if (dot(N, V) < 0.0) N = normalize(N - V * dot(N, V) * 1.02);
        vec3 L = normalize(vec3(0.42, 0.84, 0.34));
        float lit = dot(N, L) - L.y;
        col *= 1.0 + clamp(lit, -0.75, 0.4) * mix(0.62, 0.38, uNightMix);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        col = mix(col, mix(baseCol, vec3(1.0), 0.24), fres * 0.34);
        float spec = max(dot(N, normalize(L + V)), 0.0);
        col += vec3(1.0, 0.97, 0.94) * (pow(spec, 130.0) * 0.75 + pow(spec, 22.0) * 0.09) * mix(1.0, 0.55, uNightMix);
        // Fizz: clear bubbles crowd against the glass and drift inward as the bar fills
        float foam = 0.0;
        if (uFizz > 0.004) {
          float ang = atan(vLocalPos.y, vLocalPos.x);
          float drift = sin(vLocalPos.x * 6.3 + uTime * 0.5) * sin(vLocalPos.y * 5.7 - uTime * 0.4);
          float edge = 1.0 - r + 0.022 * sin(ang * 5.0 + uTime * 0.3) + 0.014 * sin(ang * 11.0 - uTime * 0.4);
          float crowd = (1.0 - smoothstep(0.03, 0.09 + 0.24 * uFizz, edge)) * (0.45 + 0.55 * uFizz) + uFizz * (0.16 + 0.16 * drift);
          vec3 big = floatingBubbles(vLocalPos * 12.5 + 3.7, crowd * 0.85), fine = floatingBubbles(vLocalPos * 27.0, crowd * 1.05);
          vec3 b = max(fine * vec3(0.8, 0.75, 0.8), big);
          // Lit film in the drink's own colour, so it never turns into a white lid
          vec3 shell = mix(baseCol, vec3(1.0, 0.97, 0.94), mix(0.50, 0.38, uNightMix));
          col = mix(col, mix(baseCol * 1.06, shell, 0.22), b.x * 0.6);
          col = mix(col, shell, b.y * 0.72);
          col += vec3(1.0, 0.98, 0.95) * b.z * 0.55;
          foam = b.x * 0.5;
        }
        float outAlpha = mix(uOpacity, max(uOpacity, 0.96), max(dayGoldenMask, max(uRainbowMix, uNightMix * 0.92)));
        // Looking straight down you see a little way into the drink, so ice fades out below the waterline
        outAlpha *= mix(0.93, 1.0, max(max(fres * 2.0, foam), smoothstep(0.75, 1.0, r)));
        gl_FragColor = vec4(col, min(outAlpha, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  // Glowing HDR meniscus ring right where the liquid surface meets the inner glass wall in Night Mode
  const meniscusRingGeo = new THREE.TorusGeometry(1.0, 0.018, 10, 48);
  meniscusRingGeo.rotateX(Math.PI / 2);
  const meniscusRingMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#140814'),
    emissive: new THREE.Color(initialDrink.liquidColor),
    emissiveIntensity: 0.0,
    roughness: 0.12,
    metalness: 0.0,
    toneMapped: false,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  meniscusRingMat.onBeforeCompile = (shader) => followWaves(shader, liquidEdge, '1.0');
  const meniscusRingMesh = new THREE.Mesh(meniscusRingGeo, meniscusRingMat);
  meniscusRingMesh.renderOrder = 2;
  meniscusRingMesh.visible = false;
  meniscusRingMesh.name = 'NeonMeniscusRing';

  // Crisp glossy circular bubble sprite shared by ambient fizz & drop-triggered carbonation plumes
  const bubbleTex = createBubbleSpriteTexture();
  textures.push(bubbleTex);

  // Rising ambient fizz bubbles inside the liquid (local to glassTiltGroup, single lightweight Points draw call)
  const MAX_FIZZ = 76;
  const fizzPositions = new Float32Array(MAX_FIZZ * 3);
  const fizzBubbles: FizzBubble[] = [];
  for (let i = 0; i < MAX_FIZZ; i++) {
    fizzBubbles.push({
      angle: Math.random() * Math.PI * 2,
      radFrac: Math.sqrt(Math.random()) * 0.88,
      yFrac: Math.random(),
      speed: 0.28 + Math.random() * 0.40,
      wobblePhase: Math.random() * Math.PI * 2,
    });
  }
  const fizzGeo = new THREE.BufferGeometry();
  fizzGeo.setAttribute('position', new THREE.BufferAttribute(fizzPositions, 3));
  const fizzMat = new THREE.PointsMaterial({
    color: new THREE.Color('#ffffff'),
    map: bubbleTex,
    size: 0.040,
    transparent: true,
    opacity: 0.90,
    depthWrite: false,
    sizeAttenuation: true,
    alphaTest: 0.02,
  });
  const fizzSizes = new Float32Array(MAX_FIZZ).fill(1);
  fizzGeo.setAttribute('aGrow', new THREE.BufferAttribute(fizzSizes, 1));
  fizzMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aGrow;')
      .replace('gl_PointSize = size;', 'gl_PointSize = size * aGrow;');
  };
  const fizzPoints = new THREE.Points(fizzGeo, fizzMat);
  fizzPoints.frustumCulled = false;
  fizzPoints.renderOrder = 2;

  // Drop-triggered & high-fizz ascending carbonation bubbles that pop crisply on the surface (pooled, 1 draw call)
  const MAX_DROP_BUBBLES = 96;
  const dropBubbleDpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
  const dropBubblePositions = new Float32Array(MAX_DROP_BUBBLES * 3);
  const dropBubbleSizes = new Float32Array(MAX_DROP_BUBBLES);
  const dropBubbleAlphas = new Float32Array(MAX_DROP_BUBBLES);
  const dropBubbles: DropBubble[] = [];
  for (let i = 0; i < MAX_DROP_BUBBLES; i++) {
    dropBubblePositions[i * 3 + 1] = -100;
    dropBubbleSizes[i] = 0;
    dropBubbleAlphas[i] = 0;
    dropBubbles.push({
      active: false,
      x: 0,
      y: -100,
      z: 0,
      riseSpeed: 0.7,
      age: 0,
      maxLife: 1.0,
      size: 0.055,
      wobblePhase: 0,
      wobbleAmp: 0.02,
      wobbleFreq: 7.0,
      popping: false,
      popAge: 0,
    });
  }
  let dropBubbleCursor = 0;
  let fizzBubbleSpawnAccum = 0;
  const dropBubbleGeo = new THREE.BufferGeometry();
  dropBubbleGeo.setAttribute('position', new THREE.BufferAttribute(dropBubblePositions, 3));
  dropBubbleGeo.setAttribute('aSize', new THREE.BufferAttribute(dropBubbleSizes, 1));
  dropBubbleGeo.setAttribute('aAlpha', new THREE.BufferAttribute(dropBubbleAlphas, 1));
  const dropBubbleMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMap: { value: bubbleTex },
      uPixelRatio: { value: dropBubbleDpr },
      uColor: { value: new THREE.Color(initialDrink.bubbleColor) },
      uNightMix: { value: 0.0 },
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
        gl_PointSize = clamp(aSize * (360.0 * uPixelRatio / dist), 1.0, 42.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uColor;
      uniform float uNightMix;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.004) discard;
        vec4 tex = texture2D(uMap, gl_PointCoord);
        float alpha = tex.a * vAlpha;
        if (alpha <= 0.01) discard;
        vec3 col = mix(uColor, uColor * 1.45 + vec3(0.18), uNightMix);
        gl_FragColor = vec4(col * tex.rgb, alpha);
      }
    `,
  });
  const dropBubblePoints = new THREE.Points(dropBubbleGeo, dropBubbleMat);
  dropBubblePoints.frustumCulled = false;
  dropBubblePoints.renderOrder = 2;

  // Subtle floating steam / condensation mist rising gently from the glass liquid surface (1 draw call)
  const MAX_STEAM = 26;
  const steamDpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, 2);
  const steamTexture = createGlassSteamTexture();
  textures.push(steamTexture);
  const steamPositions = new Float32Array(MAX_STEAM * 3);
  const steamSizes = new Float32Array(MAX_STEAM);
  const steamAlphas = new Float32Array(MAX_STEAM);
  const steamRots = new Float32Array(MAX_STEAM);
  const steamWisps: SteamWisp[] = [];
  const resetSteamWisp = (w: SteamWisp, staggerAge: boolean): void => {
    w.maxLife = 2.8 + Math.random() * 1.8;
    w.age = staggerAge ? Math.random() * w.maxLife : 0;
    w.angle = Math.random() * Math.PI * 2;
    w.radFrac = Math.sqrt(Math.random()) * 0.72;
    w.riseSpeed = 0.22 + Math.random() * 0.13;
    w.swayPhase = Math.random() * Math.PI * 2;
    w.swayFreq = 0.85 + Math.random() * 0.65;
    w.swayAmp = 0.042 + Math.random() * 0.045;
    w.startSize = 0.32 + Math.random() * 0.14;
    w.endSize = 0.76 + Math.random() * 0.30;
    w.maxAlpha = 0.17 + Math.random() * 0.09;
    w.rot = Math.random() * Math.PI * 2;
    w.rotSpeed = (Math.random() - 0.5) * 0.34;
  };
  for (let i = 0; i < MAX_STEAM; i++) {
    const w: SteamWisp = {
      age: 0,
      maxLife: 3.0,
      angle: 0,
      radFrac: 0.4,
      riseSpeed: 0.2,
      swayPhase: 0,
      swayFreq: 1.0,
      swayAmp: 0.04,
      startSize: 0.28,
      endSize: 0.62,
      maxAlpha: 0.11,
      rot: 0,
      rotSpeed: 0.1,
    };
    resetSteamWisp(w, true);
    steamWisps.push(w);
  }
  const steamGeo = new THREE.BufferGeometry();
  steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
  steamGeo.setAttribute('aSize', new THREE.BufferAttribute(steamSizes, 1));
  steamGeo.setAttribute('aAlpha', new THREE.BufferAttribute(steamAlphas, 1));
  steamGeo.setAttribute('aRot', new THREE.BufferAttribute(steamRots, 1));
  const steamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMap: { value: steamTexture },
      uPixelRatio: { value: steamDpr },
      uColor: { value: new THREE.Color('#eef7fc') },
    },
    vertexShader: `
      attribute float aSize;
      attribute float aAlpha;
      attribute float aRot;
      uniform float uPixelRatio;
      varying float vAlpha;
      varying float vRot;
      void main() {
        vAlpha = aAlpha;
        vRot = aRot;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(0.5, -mvPosition.z);
        gl_PointSize = clamp(aSize * (340.0 * uPixelRatio / dist), 1.0, 120.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uColor;
      varying float vAlpha;
      varying float vRot;
      void main() {
        if (vAlpha <= 0.002) discard;
        vec2 centered = gl_PointCoord - 0.5;
        float c = cos(vRot);
        float s = sin(vRot);
        vec2 uv = vec2(centered.x * c - centered.y * s, centered.x * s + centered.y * c) + 0.5;
        vec4 tex = texture2D(uMap, uv);
        float a = tex.a * vAlpha;
        if (a <= 0.002) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `,
  });
  const steamPoints = new THREE.Points(steamGeo, steamMat);
  steamPoints.frustumCulled = false;
  steamPoints.renderOrder = 5;
  steamPoints.name = 'GlassSteamMist';

  // The drink's surface: one live sheet of water, plus the few drops it throws
  const dropColor = { value: new THREE.Color(initialDrink.liquidColor) };
  const water = new DrinkSurface(liquidSurfaceMat.uniforms as unknown as ConstructorParameters<typeof DrinkSurface>[0], dropColor);
  liquidEdge.value = water.edge.value;
  group.add(water.drops);
  let surfaceRadius = 0.7;
  const liveFizz = new Fizz(liquidSurfaceMat.uniforms as unknown as ConstructorParameters<typeof Fizz>[0]);
  liveFizz.setShare(initialEcoMode ? 0.45 : initialLiteMode ? 0.7 : 1);
  let shownFizz = 0; // rises with the bar at once, dies down slowly like a real soda

  // Moving/tilting glass hierarchy
  const glassRoot = new THREE.Group();
  glassRoot.name = 'GlassRoot';
  group.add(glassRoot);

  const glassTiltGroup = new THREE.Group();
  glassTiltGroup.name = 'GlassTiltGroup';
  glassRoot.add(glassTiltGroup);

  // Pooled liquid neon point light for Night Mode (positioned off-center so it spills glow onto the table without dead-center glass hotspots)
  const neonLiquidLight = new THREE.PointLight(new THREE.Color(initialDrink.liquidColor), 0, 4.5, 2.0);
  neonLiquidLight.castShadow = false;
  neonLiquidLight.position.set(-1.15, 0.52, 0.35);
  neonLiquidLight.name = 'NeonLiquidLight';
  glassRoot.add(neonLiquidLight);

  // Pooled warm-amber specular PointLight off to the side/behind the glass for subtle side-wall rim highlights (environment map drives primary reflections)
  const glassSpecularLight = new THREE.PointLight(0xffdca8, 0, 8.0, 2.0);
  glassSpecularLight.castShadow = false;
  glassSpecularLight.position.set(2.35, 2.45, -1.65);
  glassSpecularLight.name = 'NightGlassSpecularLight';
  glassRoot.add(glassSpecularLight);

  const liquidGroup = new THREE.Group();
  liquidGroup.name = 'LiquidGroup';
  glassTiltGroup.add(liquidGroup);
  glassTiltGroup.add(meniscusRingMesh);
  glassTiltGroup.add(fizzPoints);
  glassTiltGroup.add(dropBubblePoints);
  glassTiltGroup.add(liveFizz.points, glow.mesh);
  glassTiltGroup.add(steamPoints);

  // Celebratory drink garnish rig (pre-built & pre-warmed; shown on level completion)
  const garnishGeos: THREE.BufferGeometry[] = [];
  const garnishMats: THREE.Material[] = [];

  const garnishRoot = new THREE.Group();
  garnishRoot.name = 'CelebratoryGarnish';
  garnishRoot.visible = false;
  glassTiltGroup.add(garnishRoot);

  const garnishWoodMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e6c28f'),
    roughness: 0.72,
    metalness: 0.0,
  });
  const garnishCherryMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#d4193b'),
    emissive: new THREE.Color('#400611'),
    emissiveIntensity: 0.2,
    roughness: 0.09,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });
  const garnishStemMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4f7a38'),
    roughness: 0.65,
  });
  const garnishCitrusRindMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6ec93a'),
    roughness: 0.38,
  });
  const garnishCitrusPithMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#fff9eb'),
    roughness: 0.55,
  });
  const garnishCitrusFleshMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#d8f24e'),
    roughness: 0.18,
    transmission: 0, // >0 would add a second full scene pass
    thickness: 0.25,
    clearcoat: 0.85,
    transparent: liteMode,
    opacity: liteMode ? 0.92 : 1.0,
  });
  const garnishUmbrellaCoralMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#f2786d'),
    roughness: 0.55,
    side: THREE.DoubleSide,
  });
  const garnishUmbrellaCreamMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#fff5e4'),
    roughness: 0.55,
    side: THREE.DoubleSide,
  });
  garnishMats.push(
    garnishWoodMat,
    garnishCherryMat,
    garnishStemMat,
    garnishCitrusRindMat,
    garnishCitrusPithMat,
    garnishCitrusFleshMat,
    garnishUmbrellaCoralMat,
    garnishUmbrellaCreamMat
  );

  // 1) Maraschino Cherry skewered on a horizontal bamboo cocktail pick resting cleanly across the glass rim
  const cherryGroup = new THREE.Group();
  const cherryBallGeo = new THREE.SphereGeometry(0.135, 20, 16);
  const cherryBall = new THREE.Mesh(cherryBallGeo, garnishCherryMat);
  cherryBall.position.set(0, 0.055, 0.02);
  cherryBall.castShadow = true;

  const stemCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0, 0.175, 0.02),
    new THREE.Vector3(0.04, 0.30, 0.01),
    new THREE.Vector3(0.13, 0.36, -0.02)
  );
  const cherryStemGeo = new THREE.TubeGeometry(stemCurve, 10, 0.013, 6, false);
  const cherryStem = new THREE.Mesh(cherryStemGeo, garnishStemMat);

  // Unit-length horizontal pick along local Z; scaled in showGarnish() to span the exact rim chord + overhangs
  const pickGeo = new THREE.CylinderGeometry(0.011, 0.011, 1.0, 10);
  pickGeo.rotateX(Math.PI / 2);
  const cherryPick = new THREE.Mesh(pickGeo, garnishWoodMat);
  // Rim torus top sits at local Y = +0.022; placing pick center at +0.033 rests it flush on top of the rim
  cherryPick.position.set(0, 0.033, 0);
  cherryPick.castShadow = true;

  const pickKnotGeo = new THREE.SphereGeometry(0.025, 12, 10);
  const cherryPickKnot = new THREE.Mesh(pickKnotGeo, garnishWoodMat);
  cherryPickKnot.position.set(0, 0.033, 0.5);

  const pickTipGeo = new THREE.ConeGeometry(0.011, 0.055, 8);
  pickTipGeo.rotateX(-Math.PI / 2);
  const cherryPickTip = new THREE.Mesh(pickTipGeo, garnishWoodMat);
  cherryPickTip.position.set(0, 0.033, -0.527);

  cherryGroup.add(cherryBall, cherryStem, cherryPick, cherryPickKnot, cherryPickTip);
  garnishRoot.add(cherryGroup);
  garnishGeos.push(cherryBallGeo, cherryStemGeo, pickGeo, pickKnotGeo, pickTipGeo);

  // 2) Zesty Half-Moon Citrus Wedge notched onto the glass rim
  const citrusWedgeGroup = new THREE.Group();
  const wedgeRindGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.082, 20, 1, false, 0, Math.PI);
  const wedgePithGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.086, 20, 1, false, 0, Math.PI);
  const wedgeFleshGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.090, 18, 1, false, 0, Math.PI);
  wedgeRindGeo.rotateX(Math.PI / 2);
  wedgePithGeo.rotateX(Math.PI / 2);
  wedgeFleshGeo.rotateX(Math.PI / 2);

  const wedgeRind = new THREE.Mesh(wedgeRindGeo, garnishCitrusRindMat);
  const wedgePith = new THREE.Mesh(wedgePithGeo, garnishCitrusPithMat);
  const wedgeFlesh = new THREE.Mesh(wedgeFleshGeo, garnishCitrusFleshMat);
  wedgeRind.castShadow = true;
  citrusWedgeGroup.add(wedgeRind, wedgePith, wedgeFlesh);
  citrusWedgeGroup.rotation.set(0.14, -0.35, -0.38);
  citrusWedgeGroup.position.set(0.02, 0.04, 0);
  garnishRoot.add(citrusWedgeGroup);
  garnishGeos.push(wedgeRindGeo, wedgePithGeo, wedgeFleshGeo);

  // 3) Tiny Cocktail Umbrella perched jauntily on the rim
  const umbrellaGroup = new THREE.Group();
  const shaftGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.62, 8);
  const shaftMesh = new THREE.Mesh(shaftGeo, garnishWoodMat);
  shaftMesh.position.set(0, 0.14, 0);

  const canopyGeo = new THREE.ConeGeometry(0.32, 0.14, 8, 1, true);
  const canopyMesh = new THREE.Mesh(canopyGeo, garnishUmbrellaCoralMat);
  canopyMesh.position.set(0, 0.42, 0);
  canopyMesh.castShadow = true;

  const stripeCanopyGeo = new THREE.ConeGeometry(0.324, 0.142, 4, 1, true);
  const stripeCanopyMesh = new THREE.Mesh(stripeCanopyGeo, garnishUmbrellaCreamMat);
  stripeCanopyMesh.position.set(0, 0.422, 0);
  stripeCanopyMesh.rotation.y = Math.PI / 8;

  const finialGeo = new THREE.SphereGeometry(0.026, 10, 8);
  const finialMesh = new THREE.Mesh(finialGeo, garnishWoodMat);
  finialMesh.position.set(0, 0.50, 0);

  umbrellaGroup.add(shaftMesh, canopyMesh, stripeCanopyMesh, finialMesh);
  umbrellaGroup.rotation.set(0.18, 0.25, -0.44);
  garnishRoot.add(umbrellaGroup);
  garnishGeos.push(shaftGeo, canopyGeo, stripeCanopyGeo, finialGeo);

  let garnishVisible = false;
  let garnishAnimT = 0;
  let garnishBasePos = new THREE.Vector3();

  const LIQUID_WALL_CLEARANCE = 0.0035;
  const LIQUID_RINGS = 20;
  const LIQUID_SEGS = EDGE; // same points as the surface's edge, so there is no gap between them

  // Glowing target fill ring for Perfect Glass Challenge (positioned on outer glass contour)
  const targetRingGeo = new THREE.TorusGeometry(1.0, 0.024, 12, 56);
  targetRingGeo.rotateX(Math.PI / 2);
  const targetRingMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffd34d'),
    emissive: new THREE.Color('#ffb81c'),
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.1,
    transparent: true,
    opacity: 0.92,
  });
  const targetRingMesh = new THREE.Mesh(targetRingGeo, targetRingMat);
  targetRingMesh.visible = false;
  targetRingMesh.renderOrder = 5;
  glassTiltGroup.add(targetRingMesh);

  // Subtle exterior glass condensation beads at silhouette (complements glassMat roughnessMap & normalMap)
  const MAX_CONDENSATION = 112;
  const condensationGeo = new THREE.SphereGeometry(1.0, 7, 6);
  const condensationMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#ffffff'),
    roughness: 0.03,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.8,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
  });
  const condensationMesh = new THREE.InstancedMesh(
    condensationGeo,
    condensationMat,
    MAX_CONDENSATION
  );
  condensationMesh.frustumCulled = false;
  condensationMesh.renderOrder = 4;
  condensationMesh.name = 'GlassCondensation';
  glassTiltGroup.add(condensationMesh);

  interface CondensationBead {
    angle: number;
    yFrac: number;
    baseRadius: number;
    appearAt: number;
    slideSpeed: number;
    slideOffset: number;
    stretchY: number;
  }
  const condensationBeads: CondensationBead[] = [];
  for (let i = 0; i < MAX_CONDENSATION; i++) {
    // Deterministic golden-angle distribution so beads look organic and even around the glass
    const angle = (i * 2.399963229728653) % (Math.PI * 2);
    const hHash = Math.abs(Math.sin(i * 12.9898 + 4.1414) * 43758.5453) % 1;
    const rHash = Math.abs(Math.sin(i * 78.233 + 1.234) * 24634.6345) % 1;
    const baseRadius = 0.0075 + Math.pow(rHash, 1.7) * 0.0155;
    condensationBeads.push({
      angle,
      yFrac: 0.08 + hHash * 0.78,
      baseRadius,
      appearAt: (i / MAX_CONDENSATION) * 0.86,
      slideSpeed: baseRadius > 0.0155 ? 0.012 + (rHash - 0.5) * 0.016 : 0,
      slideOffset: 0,
      stretchY: baseRadius > 0.015 ? 1.28 : 1.08,
    });
  }

  // Subtle damp coaster ring decal under the glass/coaster that darkens wood as glass chills
  const dampRingMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    uniforms: {
      uOpacity: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        if (uOpacity <= 0.004) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float ang = atan(p.y, p.x);
        float wobble = sin(ang * 4.0 + 0.7) * 0.025 + cos(ang * 7.0 - 1.2) * 0.014;
        float rr = r + wobble;
        // Soft damp ring just around and slightly outside the coaster perimeter
        float ring = smoothstep(0.54, 0.72, rr) * (1.0 - smoothstep(0.76, 0.98, rr));
        float innerMist = (1.0 - smoothstep(0.45, 0.78, rr)) * 0.25;
        float a = clamp(ring + innerMist, 0.0, 1.0) * uOpacity;
        if (a <= 0.004) discard;
        gl_FragColor = vec4(0.24, 0.14, 0.07, a);
      }
    `,
  });

  // Pooled organic wet patches on the wooden table (1 single InstancedMesh draw call)
  const MAX_WET_PATCHES = 28;
  const wetPatchGeo = new THREE.PlaneGeometry(1.0, 1.0);
  wetPatchGeo.rotateX(-Math.PI / 2);
  const wetAlphas = new Float32Array(MAX_WET_PATCHES);
  const wetSeeds = new Float32Array(MAX_WET_PATCHES);
  const wetAlphaAttr = new THREE.InstancedBufferAttribute(wetAlphas, 1);
  const wetSeedAttr = new THREE.InstancedBufferAttribute(wetSeeds, 1);
  wetPatchGeo.setAttribute('aAlpha', wetAlphaAttr);
  wetPatchGeo.setAttribute('aSeed', wetSeedAttr);

  const wetPatchMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    uniforms: {
      uWarmth: { value: 0.0 },
    },
    vertexShader: `
      attribute float aAlpha;
      attribute float aSeed;
      varying vec2 vUv;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        vUv = uv;
        vAlpha = aAlpha;
        vSeed = aSeed;
        vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uWarmth;
      varying vec2 vUv;
      varying float vAlpha;
      varying float vSeed;
      void main() {
        if (vAlpha <= 0.004) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float ang = atan(p.y, p.x);
        float organic = sin(ang * 3.0 + vSeed) * 0.095 + cos(ang * 5.0 - vSeed * 1.7) * 0.055;
        float dist = r + organic;
        float mask = 1.0 - smoothstep(0.42, 0.96, dist);
        if (mask <= 0.004) discard;
        // Darkened damp oak wood with a faint glossy water sheen highlight
        float sheen = smoothstep(0.18, 0.55, 1.0 - length(p - vec2(-0.18, -0.22))) * 0.24;
        vec3 sheenTint = mix(vec3(0.76, 0.87, 0.94), vec3(1.0, 0.82, 0.54), uWarmth);
        vec3 col = mix(vec3(0.24, 0.14, 0.08), sheenTint, sheen);
        gl_FragColor = vec4(col, mask * vAlpha);
      }
    `,
  });
  const wetPatchMesh = new THREE.InstancedMesh(wetPatchGeo, wetPatchMat, MAX_WET_PATCHES);
  wetPatchMesh.frustumCulled = false;
  wetPatchMesh.renderOrder = 1;
  wetPatchMesh.name = 'TableWetPatches';
  group.add(wetPatchMesh);

  interface TableWetPatch {
    x: number;
    z: number;
    radius: number;
    targetRadius: number;
    intensity: number;
    age: number;
    duration: number;
    active: boolean;
  }
  const wetPatches: TableWetPatch[] = [];
  const _zeroMat = new THREE.Matrix4().makeScale(0, 0, 0);
  const _dropMat = new THREE.Matrix4();
  const _dropPos = new THREE.Vector3();
  const _dropQuat = new THREE.Quaternion();
  const _dropScale = new THREE.Vector3();
  const _dropEuler = new THREE.Euler();
  const _wetMat = new THREE.Matrix4();
  const _wetPos = new THREE.Vector3();
  const _wetQuat = new THREE.Quaternion();
  const _wetScale = new THREE.Vector3();

  for (let i = 0; i < MAX_WET_PATCHES; i++) {
    wetPatches.push({
      x: 0,
      z: 0,
      radius: 0.2,
      targetRadius: 0.2,
      intensity: 0,
      age: 0,
      duration: 14,
      active: false,
    });
    wetAlphas[i] = 0;
    wetSeeds[i] = (i * 1.73205) % 6.28318;
    wetPatchMesh.setMatrixAt(i, _zeroMat);
  }
  wetPatchMesh.instanceMatrix.needsUpdate = true;
  wetSeedAttr.needsUpdate = true;
  let wetCursor = 0;

  let activeFizzCount = ecoMode ? 28 : liteMode ? 44 : MAX_FIZZ;
  let activeSteamCount = ecoMode ? 10 : liteMode ? 16 : MAX_STEAM;
  let activeCondensationCount = ecoMode ? 36 : liteMode ? 56 : MAX_CONDENSATION;
  fizzGeo.setDrawRange(0, activeFizzCount);
  steamGeo.setDrawRange(0, activeSteamCount);
  condensationMesh.count = activeCondensationCount;

  let glassMeshRef: THREE.Mesh | null = null;
  let rimMeshRef: THREE.Mesh | null = null;
  let glassBody: RAPIER.RigidBody | null = null;
  let activeGeos: THREE.BufferGeometry[] = [];
  let activeInnerProfile: InnerProfilePoint[] = [];
  let activeOuterProfile: InnerProfilePoint[] = [];
  let condensationLevel = 0.08;
  let targetCondensation = 0.08;
  let lastRenderedCondensation = -1;
  let coasterDampBoost = 0;
  let liquidBodyGeo: THREE.BufferGeometry | null = null;
  let liquidBodyMesh: THREE.Mesh | null = null;
  let liquidSurfaceMesh: THREE.Mesh | null = null;
  let lastRenderedFillY = -1;

  let activeConfig: GlassConfig = initialGlass;
  let activeDrink: DrinkThemeDef = initialDrink;
  let baseFillFrac = 0.58;
  let targetFillFrac = 0.58;
  let currentFillFrac = 0.58;
  let lastLiquidRatio = 0;
  let splashFizzBoost = 0;
  let goldenGlow = 0;
  let rainbowMix = 0;
  let rainbowTarget = 0;
  let currentFizzLevel = 0;
  let targetLineRatio: number | null = null;
  let targetLineState: 'below' | 'perfect' | 'over' = 'below';

  const _baseRimColor = new THREE.Color(initialDrink.rimColor);
  const _baseBubbleColor = new THREE.Color(initialDrink.bubbleColor);
  const _baseFoamColor = new THREE.Color(initialDrink.foamColor);
  const _goldColor = new THREE.Color('#ffd64a');
  const _goldFoamColor = new THREE.Color('#fff1b3');
  const _whiteColor = new THREE.Color('#ffffff');
  const _rainbowRimTint = new THREE.Color();
  const _rainbowBubbleTint = new THREE.Color();
  const _rainbowFoamTint = new THREE.Color();
  const _rainbowStops = [
    new THREE.Color().setRGB(0.012, 0.70, 1.0, THREE.LinearSRGBColorSpace),
    new THREE.Color().setRGB(0.045, 0.13, 1.0, THREE.LinearSRGBColorSpace),
    new THREE.Color().setRGB(0.40, 0.04, 0.98, THREE.LinearSRGBColorSpace),
    new THREE.Color().setRGB(1.0, 0.03, 0.40, THREE.LinearSRGBColorSpace),
    new THREE.Color().setRGB(1.0, 0.50, 0.02, THREE.LinearSRGBColorSpace),
  ];
  const sampleRainbowTint = (t: number, out: THREE.Color): THREE.Color => {
    const p = ((t % 1) + 1) % 1;
    if (p < 0.22) return out.lerpColors(_rainbowStops[0], _rainbowStops[1], p / 0.22);
    if (p < 0.46) return out.lerpColors(_rainbowStops[1], _rainbowStops[2], (p - 0.22) / 0.24);
    if (p < 0.72) return out.lerpColors(_rainbowStops[2], _rainbowStops[3], (p - 0.46) / 0.26);
    if (p < 0.90) return out.lerpColors(_rainbowStops[3], _rainbowStops[4], (p - 0.72) / 0.18);
    return out.lerpColors(_rainbowStops[4], _rainbowStops[0], (p - 0.90) / 0.10);
  };
  const _targetBelowColor = new THREE.Color('#ffbe3b');
  const _targetPerfectColor = new THREE.Color('#34d399');
  const _targetOverColor = new THREE.Color('#ff5e6c');
  const _steamDayColor = new THREE.Color('#eef7fc');
  const _steamSunsetColor = new THREE.Color('#ffe7cc');
  const _steamRainbowTint = new THREE.Color();
  const _steamWorkColor = new THREE.Color();

  let bounds: GlassBounds = {
    center: new THREE.Vector3(initialGlass.offsetX, 0.024, initialGlass.offsetZ),
    height: initialGlass.height,
    bowlBaseY: GLASS_BASE_THICKNESS,
    liquidSurfaceY: 0.024 + initialGlass.height * 0.58,
    bottomOuterR: initialGlass.bottomOuterR,
    bottomInnerR: initialGlass.bottomOuterR - initialGlass.wallThickness,
    topOuterR: initialGlass.topOuterR,
    topInnerR: initialGlass.topOuterR - initialGlass.wallThickness,
    tiltZ: 0,
    velX: 0,
    velZ: 0,
    getInnerRadiusAtY: (localY: number) => sampleInnerRadius(activeInnerProfile, localY),
    waveAt: (x, z) => water.heightAt(x, z),
    stir: (x, z, velY, dt) => water.push(x, z, velY, dt),
  };

  function clearGlass(): void {
    water.clear();
    shownFizz = 0;
    dye.clear();
    glow.begin(false, 0.8);
    // Remove all meshes except glassTiltGroup, neonLiquidLight & glassSpecularLight from glassRoot
    for (let i = glassRoot.children.length - 1; i >= 0; i--) {
      const child = glassRoot.children[i];
      if (child !== glassTiltGroup && child !== neonLiquidLight && child !== glassSpecularLight) {
        glassRoot.remove(child);
      }
    }
    for (let i = glassTiltGroup.children.length - 1; i >= 0; i--) {
      const child = glassTiltGroup.children[i];
      if (
        child !== liquidGroup &&
        child !== meniscusRingMesh &&
        child !== fizzPoints &&
        child !== dropBubblePoints &&
        child !== liveFizz.points &&
        child !== steamPoints &&
        child !== garnishRoot &&
        child !== targetRingMesh &&
        child !== condensationMesh &&
        child !== glow.mesh
      ) {
        glassTiltGroup.remove(child);
      }
    }
    while (liquidGroup.children.length > 0) {
      liquidGroup.remove(liquidGroup.children[0]);
    }
    glassMeshRef = null;
    rimMeshRef = null;
    liquidBodyGeo = null;
    liquidBodyMesh = null;
    liquidSurfaceMesh = null;
    lastRenderedFillY = -1;

    for (const geo of activeGeos) {
      geo.dispose();
    }
    activeGeos = [];

    if (glassBody) {
      world.removeRigidBody(glassBody);
      glassBody = null;
    }
    glassColliderHandles.clear();
  }

  function updateCondensationInstances(dt: number, force = false): void {
    const bowlSpan = Math.max(0.2, bounds.liquidSurfaceY - bounds.center.y - bounds.bowlBaseY - 0.09);
    const shouldSlide = condensationLevel > 0.42;
    if (!force && !shouldSlide && Math.abs(condensationLevel - lastRenderedCondensation) < 0.002) {
      return;
    }
    lastRenderedCondensation = condensationLevel;
    const minY = bounds.bowlBaseY + 0.03;
    // Only where the cold drink touches the glass, and fine enough not to be read as bubbles
    const maxY = Math.max(minY + 0.1, bounds.liquidSurfaceY - bounds.center.y - 0.06);

    for (let i = 0; i < activeCondensationCount; i++) {
      const b = condensationBeads[i];
      const growth = THREE.MathUtils.clamp((condensationLevel - b.appearAt) / 0.22, 0, 1);
      if (growth <= 0.005 || activeOuterProfile.length === 0) {
        condensationMesh.setMatrixAt(i, _zeroMat);
        continue;
      }

      if (shouldSlide && b.slideSpeed > 0 && dt > 0) {
        b.slideOffset += b.slideSpeed * condensationLevel * dt;
        if (b.slideOffset > 0.24) {
          b.slideOffset = 0;
        }
      }

      const effFrac = Math.max(0.04, b.yFrac - b.slideOffset);
      const localY = THREE.MathUtils.clamp(minY + bowlSpan * effFrac, minY, maxY);
      const outerR = sampleInnerRadius(activeOuterProfile, localY);
      const smooth = growth * growth * (3 - 2 * growth);
      const r = b.baseRadius * 0.5 * (0.45 + 0.55 * smooth);

      const cosA = Math.cos(b.angle);
      const sinA = Math.sin(b.angle);
      _dropPos.set(cosA * (outerR + r * 0.18), localY, sinA * (outerR + r * 0.18));
      _dropEuler.set(0, -b.angle, 0);
      _dropQuat.setFromEuler(_dropEuler);
      // Flatten bead along radial X axis so it clings organically to the glass wall
      _dropScale.set(r * 0.52, r * b.stretchY, r);
      _dropMat.compose(_dropPos, _dropQuat, _dropScale);
      condensationMesh.setMatrixAt(i, _dropMat);
    }
    condensationMesh.instanceMatrix.needsUpdate = true;
  }

  function updateLiquidScale(force = false): void {
    const bowlSpan = Math.max(0.4, bounds.height - bounds.bowlBaseY - 0.14);
    const localLiquidY = bounds.bowlBaseY + bowlSpan * currentFillFrac;
    bounds.liquidSurfaceY = bounds.center.y + localLiquidY;
    const minY = bounds.bowlBaseY + 0.003;
    liquidRainbowUniforms.uLiquidMinY.value = minY;
    liquidRainbowUniforms.uLiquidHeight.value = Math.max(0.12, localLiquidY - minY);

    if (liquidBodyGeo && (force || Math.abs(localLiquidY - lastRenderedFillY) > 0.0005)) {
      lastRenderedFillY = localLiquidY;
      updateDynamicLiquidGeometry(
        liquidBodyGeo,
        activeInnerProfile,
        activeOuterProfile,
        minY,
        localLiquidY,
        LIQUID_RINGS,
        LIQUID_SEGS,
        LIQUID_WALL_CLEARANCE
      );
    }
    const surfR = sampleRefractedLiquidRadius(
      activeInnerProfile,
      activeOuterProfile,
      localLiquidY,
      minY,
      LIQUID_WALL_CLEARANCE
    );
    surfaceRadius = surfR;
    if (liquidSurfaceMesh) {
      liquidSurfaceMesh.position.y = localLiquidY;
      // Match the refracted liquid body radius so liquid sits almost flush with outer glass wall
      liquidSurfaceMesh.scale.set(surfR, 1, surfR);
    }
    meniscusRingMesh.position.set(0, localLiquidY + 0.004, 0);
    meniscusRingMesh.scale.set(surfR, 1, surfR);
  }

  function rebuildGlass(cfg: GlassConfig, shape: GlassShapeDef, drink: DrinkThemeDef): void {
    clearGlass();
    activeConfig = cfg;
    activeDrink = drink;

    const bottomOuterR = cfg.bottomOuterR * shape.bottomScale;
    const topOuterR = cfg.topOuterR * shape.rimScale;
    const height = cfg.height * shape.heightScale;
    const wallT = cfg.wallThickness;
    const tiltZ = 0;

    const built = buildGlassLatheProfile(
      shape,
      bottomOuterR,
      topOuterR,
      wallT,
      height
    );
    const { profile, innerProfile, colliderProfile, bowlBaseY, bottomInnerR, topInnerR } = built;
    activeInnerProfile = innerProfile;

    // Extract monotonic outer wall contour for exterior condensation droplet placement
    activeOuterProfile = [];
    let prevY = -1;
    for (let i = 1; i < profile.length; i++) {
      const pt = profile[i];
      if (pt.y < prevY - 0.001) break;
      if (pt.y >= 0.01 && pt.x > 0.05) {
        activeOuterProfile.push({ y: pt.y, r: pt.x });
      }
      prevY = pt.y;
    }
    if (activeOuterProfile.length < 2) {
      activeOuterProfile = [
        { y: bowlBaseY, r: bottomOuterR },
        { y: height, r: topOuterR },
      ];
    }

    const center = new THREE.Vector3(cfg.offsetX, 0.024, cfg.offsetZ);
    baseFillFrac = 0.56;
    targetFillFrac = baseFillFrac;
    currentFillFrac = baseFillFrac;

    bounds = {
      center,
      height,
      bowlBaseY,
      liquidSurfaceY: center.y + bowlBaseY + (height - bowlBaseY - 0.14) * currentFillFrac,
      bottomOuterR,
      bottomInnerR,
      topOuterR,
      topInnerR,
      tiltZ,
      velX: 0,
      velZ: 0,
      getInnerRadiusAtY: (localY: number) => sampleInnerRadius(activeInnerProfile, localY),
    waveAt: (x, z) => water.heightAt(x, z),
    stir: (x, z, velY, dt) => water.push(x, z, velY, dt),
    };

    glassRoot.position.set(center.x, 0, center.z);
    glassRoot.rotation.set(0, 0, 0);
    glassTiltGroup.position.set(0, center.y, 0);
    glassTiltGroup.rotation.set(0, 0, 0);
    glassTiltGroup.scale.set(1, 1, 1);

    // Apply Drink Theme visuals to shared materials (no shader recompile)
    glassMat.color.lerpColors(dayGlassColor, nightGlassColor, nightAmount);
    paintGlassCausticShadowCanvas(causticShadowCanvas, drink.liquidColor);
    causticShadowTex.needsUpdate = true;
    _baseRimColor.set(drink.rimColor);
    _baseBubbleColor.set(drink.bubbleColor);
    _baseFoamColor.set(drink.foamColor);
    rainbowMix = 0;
    rainbowTarget = 0;
    liquidRainbowUniforms.uRainbowMix.value = 0;
    liquidSurfaceMat.uniforms.uRainbowMix.value = 0;
    rimMat.color.copy(_baseRimColor);
    liquidBodyMat.color.set(drink.liquidColor);
    liquidBodyMat.opacity = Math.min(0.95, Math.max(0.90, drink.liquidOpacity));
    liquidSurfaceMat.uniforms.uColor.value.set(drink.liquidColor);
    dropColor.value.set(drink.liquidColor);
    liquidSurfaceMat.uniforms.uFoamColor.value.set(drink.foamColor);
    liquidSurfaceMat.uniforms.uOpacity.value = Math.min(0.96, Math.max(0.92, drink.liquidOpacity + 0.04));
    fizzMat.color.copy(_baseBubbleColor).lerp(_whiteColor, 0.78);
    fizzMat.opacity = 0.68 + drink.fizziness * 0.24;
    updateTargetRingTransform();

    // Warm toasted cork coaster sized to the glass base
    const coasterR = Math.max(bottomOuterR + 0.26, topOuterR + 0.06);
    const coasterGeo = new THREE.CylinderGeometry(coasterR - 0.02, coasterR, 0.024, liteMode ? 32 : 48);
    const coasterMesh = new THREE.Mesh(coasterGeo, coasterMat);
    coasterMesh.position.set(0, 0.012, 0);
    coasterMesh.receiveShadow = true;
    coasterMesh.castShadow = true;
    glassRoot.add(coasterMesh);

    // Fake glass shadow & drink-tinted caustic plane right above the coaster (zero shadow acne)
    const causticBaseR = built.stemCollider ? built.stemCollider.footR : bottomOuterR;
    const causticShadowSize = Math.min(coasterR * 1.94, Math.max(causticBaseR * 2.55, topOuterR * 2.05));
    const causticShadowGeo = new THREE.PlaneGeometry(causticShadowSize, causticShadowSize);
    causticShadowGeo.rotateX(-Math.PI / 2);
    const causticShadowMesh = new THREE.Mesh(causticShadowGeo, causticShadowMat);
    causticShadowMesh.position.set(0, 0.0255, 0);
    causticShadowMesh.renderOrder = 0;
    causticShadowMesh.name = 'GlassCausticShadow';
    glassRoot.add(causticShadowMesh);

    // Soft contact-AO ring under the glass/coaster
    const aoSize = coasterR * 2.85;
    const aoGeo = new THREE.PlaneGeometry(aoSize, aoSize);
    aoGeo.rotateX(-Math.PI / 2);
    const aoMesh = new THREE.Mesh(aoGeo, aoMat);
    aoMesh.position.set(0, 0.004, 0);
    glassRoot.add(aoMesh);

    // Subtle damp coaster ring decal around the coaster edge (grows with cold condensation)
    const dampRingSize = coasterR * 2.65;
    const dampRingGeo = new THREE.PlaneGeometry(dampRingSize, dampRingSize);
    dampRingGeo.rotateX(-Math.PI / 2);
    const dampRingMesh = new THREE.Mesh(dampRingGeo, dampRingMat);
    dampRingMesh.position.set(0, 0.0045, 0);
    dampRingMesh.renderOrder = 1;
    glassRoot.add(dampRingMesh);

    // Outer/inner sculpted glass lathe mesh (castShadow = false to kill noisy coaster shadow acne)
    const glassSegs = liteMode ? 36 : 56;
    const glassGeo = new THREE.LatheGeometry(profile, glassSegs);
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.castShadow = false;
    glassMesh.receiveShadow = false;
    glassMesh.renderOrder = 3;
    glassMesh.name = `Glass_${shape.id}`;
    glassMeshRef = glassMesh;
    glassTiltGroup.add(glassMesh);

    // Frosted rim highlight ring
    const rimGeo = new THREE.TorusGeometry((topOuterR + topInnerR) * 0.5, 0.022, liteMode ? 10 : 12, glassSegs);
    rimGeo.rotateX(Math.PI / 2);
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.position.set(0, height, 0);
    rimMesh.castShadow = false;
    rimMesh.receiveShadow = false;
    rimMesh.renderOrder = 3;
    rimMeshRef = rimMesh;
    glassTiltGroup.add(rimMesh);

    // Profile-matched dynamic lathed liquid body (hugs every glass curve at any fill level)
    liquidBodyGeo = createDynamicLiquidGeometry(LIQUID_RINGS, LIQUID_SEGS);
    liquidBodyMesh = new THREE.Mesh(liquidBodyGeo, liquidBodyMat);
    liquidBodyMesh.castShadow = false;
    liquidBodyMesh.receiveShadow = false;
    liquidBodyMesh.renderOrder = 1.1; // after the surface, so the front of the drink covers the back of a wave
    liquidGroup.add(liquidBodyMesh);

    // Animated ripple surface disc (unit radius, scaled dynamically to inner profile)
    liquidSurfaceMesh = new THREE.Mesh(water.geometry, liquidSurfaceMat);
    liquidSurfaceMesh.frustumCulled = false;
    liquidSurfaceMesh.castShadow = false;
    liquidSurfaceMesh.receiveShadow = false;
    liquidSurfaceMesh.renderOrder = 1;
    liquidGroup.add(liquidSurfaceMesh);

    activeGeos.push(
      coasterGeo,
      causticShadowGeo,
      aoGeo,
      dampRingGeo,
      glassGeo,
      rimGeo,
      liquidBodyGeo
    );
    updateLiquidScale(true);
    updateCondensationInstances(0, true);

    // Rapier kinematic rigid body for hollow glass (supports static, tilted, AND gliding glasses!)
    const tiltQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), tiltZ);
    glassBody = world.createRigidBody(
      RAPIER.RigidBodyDesc.kinematicPositionBased()
        .setTranslation(center.x, center.y, center.z)
        .setRotation({ x: tiltQ.x, y: tiltQ.y, z: tiltQ.z, w: tiltQ.w })
    );

    // Floor collider sits right at bowlBaseY so ice rests inside the bowl (including raised stemmed goblet!)
    const isStemmed = Boolean(built.stemCollider);
    const floorHalfH = isStemmed ? 0.045 : Math.max(0.06, bowlBaseY * 0.5);
    const floorR = isStemmed
      ? Math.max(0.16, colliderProfile[0].r + 0.025)
      : Math.max(0.24, bottomOuterR - 0.04);
    const floorDesc = RAPIER.ColliderDesc.cylinder(floorHalfH, floorR)
      .setTranslation(0, bowlBaseY - floorHalfH, 0)
      .setFriction(0.18)
      .setRestitution(0.30)
      .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
    glassColliderHandles.add(world.createCollider(floorDesc, glassBody).handle);

    // Optional stem & pedestal foot colliders for stemmed glasses so missed cubes bounce off cleanly
    if (built.stemCollider) {
      const { footR, stemR, stemH } = built.stemCollider;
      const footHalfH = 0.025;
      const footDesc = RAPIER.ColliderDesc.cylinder(footHalfH, footR)
        .setTranslation(0, footHalfH, 0)
        .setFriction(0.20)
        .setRestitution(0.30)
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
      glassColliderHandles.add(world.createCollider(footDesc, glassBody).handle);

      const stemHalfH = Math.max(0.05, stemH * 0.5);
      const stemDesc = RAPIER.ColliderDesc.cylinder(stemHalfH, stemR + 0.01)
        .setTranslation(0, stemHalfH, 0)
        .setFriction(0.16)
        .setRestitution(0.32)
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
      glassColliderHandles.add(world.createCollider(stemDesc, glassBody).handle);
    }

    // Multi-tier compound wall colliders strictly matching each segment of colliderProfile
    const segments = 20;
    const wallThick = 0.06;
    const halfThick = wallThick * 0.5;
    const innerBias = 0.008;

    const qYaw = new THREE.Quaternion();
    const qTilt = new THREE.Quaternion();
    const qFinal = new THREE.Quaternion();
    const yAxis = new THREE.Vector3(0, 1, 0);
    const xAxis = new THREE.Vector3(1, 0, 0);

    for (let tIdx = 0; tIdx < colliderProfile.length - 1; tIdx++) {
      const p0 = colliderProfile[tIdx];
      const p1 = colliderProfile[tIdx + 1];
      const dy = p1.y - p0.y;
      const dr = p1.r - p0.r;
      const slantLen = Math.hypot(dr, dy);
      if (slantLen < 0.01) continue;

      const isTopTier = tIdx === colliderProfile.length - 2;
      const taperAngle = Math.atan2(dr, dy);
      const midInnerR = (p0.r + p1.r) * 0.5 - innerBias;
      const midY = (p0.y + p1.y) * 0.5;

      // Offset cuboid center along outward normal (cos(a), -sin(a)) so inner face lies flush on p0->p1
      const centerR = midInnerR + Math.cos(taperAngle) * halfThick;
      const centerY = midY - Math.sin(taperAngle) * halfThick;

      // Small seam overlap at bottom/internal joints; keep top flush with rim
      const bottomPad = 0.022;
      const topPad = isTopTier ? 0.0 : 0.022;
      const panelHalfH = (slantLen + bottomPad + topPad) * 0.5;
      const tangentShift = (topPad - bottomPad) * 0.5;
      const finalR = centerR + Math.sin(taperAngle) * tangentShift;
      const finalY = centerY + Math.cos(taperAngle) * tangentShift;
      const segHalfWidth = (Math.PI * Math.max(p0.r, p1.r)) / segments + 0.018;

      for (let i = 0; i < segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const wx = Math.sin(theta) * finalR;
        const wz = Math.cos(theta) * finalR;

        qYaw.setFromAxisAngle(yAxis, theta);
        qTilt.setFromAxisAngle(xAxis, taperAngle);
        qFinal.copy(qYaw).multiply(qTilt);

        const wallDesc = RAPIER.ColliderDesc.cuboid(segHalfWidth, panelHalfH, halfThick)
          .setTranslation(wx, finalY, wz)
          .setRotation({ x: qFinal.x, y: qFinal.y, z: qFinal.z, w: qFinal.w })
          .setFriction(0.14)
          .setRestitution(0.36)
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
        glassColliderHandles.add(world.createCollider(wallDesc, glassBody).handle);
      }
    }
  }

  function updateTargetRingTransform(): void {
    if (targetLineRatio === null) {
      targetRingMesh.visible = false;
      return;
    }
    const bowlSpan = Math.max(0.4, bounds.height - bounds.bowlBaseY - 0.14);
    const targetFrac = baseFillFrac + THREE.MathUtils.clamp(targetLineRatio, 0, 1.05) * 0.24;
    const localY = bounds.bowlBaseY + bowlSpan * targetFrac;
    const outerR = sampleInnerRadius(activeInnerProfile, localY) + activeConfig.wallThickness + 0.015;
    targetRingMesh.position.set(0, localY, 0);
    targetRingMesh.scale.set(outerR, 1, outerR);
    targetRingMesh.visible = true;
  }

  function setLiquidFillRatio(ratio: number): void {
    lastLiquidRatio = THREE.MathUtils.clamp(ratio, 0, 1.15);
    // Displace liquid up gently as ice/fruit lands (56% -> 80%+ max)
    targetFillFrac = baseFillFrac + Math.min(1.05, lastLiquidRatio) * 0.24;
  }

  function getLiquidFillRatio(): number {
    return lastLiquidRatio;
  }

  function setGoldenGlow(intensity: number): void {
    goldenGlow = THREE.MathUtils.clamp(intensity, 0, 1);
  }

  function setRainbowInfusion(active: boolean, immediate = false): void {
    rainbowTarget = active ? 1 : 0;
    glow.rainbowIn(active);
    if (immediate) {
      rainbowMix = rainbowTarget;
      liquidRainbowUniforms.uRainbowMix.value = rainbowMix;
      liquidSurfaceMat.uniforms.uRainbowMix.value = rainbowMix;
      if (rainbowMix <= 0.001) {
        rimMat.color.copy(_baseRimColor);
        fizzMat.color.copy(_baseBubbleColor).lerp(_whiteColor, 0.78);
      }
    }
  }

  function getRainbowInfusion(): number {
    return rainbowMix;
  }

  function setFizzLevel(level: number): void {
    currentFizzLevel = THREE.MathUtils.clamp(level, 0, 1.2);
  }

  function triggerFizzOverflow(): void {
    splashFizzBoost = 2.2;
    shownFizz = 1;
    // The whole drink heaves up and froths, but stays in the glass
    water.hit(bounds.center.x, bounds.center.z, 0.6);
  }

  function setTargetFillLine(
    targetRatio: number | null,
    state: 'below' | 'perfect' | 'over' = 'below'
  ): void {
    targetLineRatio = targetRatio;
    targetLineState = state;
    const col =
      state === 'perfect'
        ? _targetPerfectColor
        : state === 'over'
          ? _targetOverColor
          : _targetBelowColor;
    targetRingMat.color.copy(col);
    targetRingMat.emissive.copy(col);
    updateTargetRingTransform();
  }

  function setReplayPose(glassX: number, glassZ: number, liquidFill: number): void {
    bounds.center.set(glassX, 0.024, glassZ);
    glassRoot.position.set(glassX, 0, glassZ);
    currentFillFrac = baseFillFrac + THREE.MathUtils.clamp(liquidFill, 0, 1.05) * 0.24;
    targetFillFrac = currentFillFrac;
    updateLiquidScale(true);
  }

  function triggerLiquidSplash(worldPos: THREE.Vector3, strength = 0.85): void {
    splashFizzBoost = Math.min(1.5, splashFizzBoost + 0.75);

    water.hit(worldPos.x, worldPos.z, strength);

    // Spawn ascending fizzy carbonation bubbles rising from the splash/liquid interior to the surface
    const localLiqY = bounds.liquidSurfaceY - bounds.center.y;
    const minY = bounds.bowlBaseY + 0.05;
    const liqDepth = Math.max(0.18, localLiqY - minY);
    const localImpactX = worldPos.x - bounds.center.x;
    const localImpactZ = worldPos.z - bounds.center.z;
    const bubbleCount = ecoMode
      ? Math.round(8 + strength * 5)
      : Math.round(14 + strength * 8);

    for (let i = 0; i < bubbleCount; i++) {
      const b = dropBubbles[dropBubbleCursor];
      dropBubbleCursor = (dropBubbleCursor + 1) % MAX_DROP_BUBBLES;

      // Nucleate bubbles deeper around the plunging cube & splash column
      const depthFrac = 0.14 + Math.random() * 0.72;
      const startY = Math.max(minY, localLiqY - liqDepth * depthFrac);
      const maxR = Math.max(0.04, sampleInnerRadius(activeInnerProfile, startY) - 0.07);
      const angle = Math.random() * Math.PI * 2;
      const spread = (0.04 + Math.random() * 0.28) * Math.min(1, maxR / 0.38);
      let bx = localImpactX * 0.65 + Math.cos(angle) * spread;
      let bz = localImpactZ * 0.65 + Math.sin(angle) * spread;
      const radial = Math.hypot(bx, bz);
      if (radial > maxR) {
        const s = maxR / radial;
        bx *= s;
        bz *= s;
      }

      b.active = true;
      b.x = bx;
      b.y = startY;
      b.z = bz;
      b.riseSpeed = (0.62 + Math.random() * 0.58) * (0.85 + strength * 0.28);
      b.age = 0;
      b.maxLife = Math.min(2.2, (localLiqY - startY) / Math.max(0.25, b.riseSpeed) + 0.16);
      b.size = 0.032 + Math.random() * 0.034;
      b.wobblePhase = Math.random() * Math.PI * 2;
      b.wobbleAmp = 0.010 + Math.random() * 0.018;
      b.wobbleFreq = 5.5 + Math.random() * 4.5;
      b.popping = false;
      b.popAge = 0;
    }
  }

  let activeGarnishType: GarnishType = 'cherry';

  function showGarnish(type: GarnishType): void {
    activeGarnishType = type;
    cherryGroup.visible = type === 'cherry';
    citrusWedgeGroup.visible = type === 'citrus_wedge';
    umbrellaGroup.visible = type === 'umbrella';

    // Perch neatly on the right-front edge of the glass rim so it is clearly framed
    const rimR = (bounds.topOuterR + bounds.topInnerR) * 0.5;
    const angle = 0.42;
    if (type === 'cherry') {
      // Bridge the bamboo pick horizontally across a right-front chord of the circular rim
      // so both contact points rest flush on top of the rim torus and the cherry sits cleanly inside
      const chordDist = rimR * 0.66;
      const halfChord = Math.sqrt(Math.max(0.04, rimR * rimR - chordDist * chordDist));
      const pickTotalLen = halfChord * 2 + 0.34;
      cherryPick.scale.set(1, 1, pickTotalLen);
      cherryPickKnot.position.set(0, 0.033, pickTotalLen * 0.5);
      cherryPickTip.position.set(0, 0.033, -pickTotalLen * 0.5 - 0.025);
      garnishBasePos.set(Math.cos(angle) * chordDist, bounds.height, Math.sin(angle) * chordDist);
      garnishRoot.rotation.set(0, -angle, 0);
    } else {
      garnishBasePos.set(Math.cos(angle) * rimR, bounds.height, Math.sin(angle) * rimR);
      garnishRoot.rotation.set(0, 0, 0);
    }
    garnishRoot.position.copy(garnishBasePos).add(new THREE.Vector3(0, 0.78, 0));
    garnishRoot.scale.setScalar(0.35);
    garnishRoot.visible = true;
    garnishVisible = true;
    garnishAnimT = 0;
  }

  function hideGarnish(): void {
    garnishVisible = false;
    garnishAnimT = 0;
    garnishRoot.visible = false;
  }

  function setGarnishHiddenForReplay(hidden: boolean): void {
    garnishRoot.visible = !hidden && garnishVisible;
  }

  function isGarnishVisible(): boolean {
    return garnishVisible;
  }

  function addCondensation(amount: number): void {
    targetCondensation = THREE.MathUtils.clamp(targetCondensation + amount, 0.08, 1.0);
  }

  function resetCondensation(): void {
    targetCondensation = 0.08;
    condensationLevel = 0.08;
    coasterDampBoost = 0;
    glassCondensationUniforms.uCondensation.value = condensationLevel;
    glassMat.normalScale.set(0.06, 0.06);
    for (let i = 0; i < MAX_CONDENSATION; i++) {
      condensationBeads[i].slideOffset = 0;
    }
    dampRingMat.uniforms.uOpacity.value = 0.0;
    updateCondensationInstances(0, true);
  }

  function getCondensationLevel(): number {
    return condensationLevel;
  }

  function addTableWetPatch(
    worldX: number,
    worldZ: number,
    radius = 0.28,
    intensity = 0.50,
    duration = 16.0
  ): void {
    if (glow.dark.value || (glow.mesh.visible && nightAmount > 0.5)) return; // smudges only look grey in the dark
    // Keep patches strictly on the oak tabletop
    if (Math.abs(worldX) > 7.2 || Math.abs(worldZ - 0.5) > 5.8) return;

    // Merge/grow into a nearby existing patch so melting cubes build one cohesive damp spot
    for (let i = 0; i < MAX_WET_PATCHES; i++) {
      const p = wetPatches[i];
      if (!p.active) continue;
      const d = Math.hypot(p.x - worldX, p.z - worldZ);
      if (d < 0.24) {
        p.targetRadius = Math.min(0.68, Math.max(p.targetRadius, radius) + 0.055);
        p.intensity = Math.min(0.62, Math.max(p.intensity, intensity) + 0.04);
        p.age = Math.min(p.age, 0.45);
        p.duration = Math.max(p.duration, duration);
        return;
      }
    }

    const idx = wetCursor;
    wetCursor = (wetCursor + 1) % MAX_WET_PATCHES;
    const patch = wetPatches[idx];
    patch.x = worldX;
    patch.z = worldZ;
    patch.radius = Math.max(0.08, radius * 0.45);
    patch.targetRadius = Math.min(0.68, radius);
    patch.intensity = THREE.MathUtils.clamp(intensity, 0.14, 0.62);
    patch.age = 0;
    patch.duration = Math.max(4.0, duration);
    patch.active = true;
    wetSeeds[idx] = Math.random() * 6.28318;
    wetSeedAttr.needsUpdate = true;
  }

  function clearTableWetPatches(): void {
    for (let i = 0; i < MAX_WET_PATCHES; i++) {
      wetPatches[i].active = false;
      wetAlphas[i] = 0;
      wetPatchMesh.setMatrixAt(i, _zeroMat);
    }
    wetAlphaAttr.needsUpdate = true;
    wetPatchMesh.instanceMatrix.needsUpdate = true;
  }

  function step(dt: number, timeSec: number): void {
    // 1. Optional gliding / orbiting glass motion
    let gx = activeConfig.offsetX;
    let gz = activeConfig.offsetZ;
    if (activeConfig.motion) {
      const { type, amplitude, speed } = activeConfig.motion;
      if (type === 'swayX') {
        gx += Math.sin(timeSec * speed) * amplitude;
      } else if (type === 'orbit') {
        gx += Math.sin(timeSec * speed) * amplitude;
        gz += Math.cos(timeSec * speed) * (amplitude * 0.35);
      }
    }
    bounds.velX = dt > 0 ? (gx - bounds.center.x) / dt : 0;
    bounds.velZ = dt > 0 ? (gz - bounds.center.z) / dt : 0;
    bounds.center.set(gx, 0.024, gz);
    glassRoot.position.set(gx, 0, gz);

    if (glassBody) {
      glassBody.setNextKinematicTranslation({ x: gx, y: 0.024, z: gz });
    }

    // 2. Smooth liquid level displacement & ripple shader update
    currentFillFrac = THREE.MathUtils.lerp(currentFillFrac, targetFillFrac, Math.min(1, dt * 6));
    updateLiquidScale();

    // 2b. Subtle exterior glass condensation & damp coaster ring buildup
    // Cold drink slowly forms light condensation on its own once ice is inside
    if (lastLiquidRatio > 0.02) {
      targetCondensation = Math.min(1.0, targetCondensation + dt * 0.014 * Math.min(1, lastLiquidRatio));
    }
    condensationLevel = THREE.MathUtils.lerp(condensationLevel, targetCondensation, Math.min(1, dt * 1.4));
    glassCondensationUniforms.uCondensation.value = condensationLevel;
    const dropNormalScale = THREE.MathUtils.lerp(0.04, 0.36, condensationLevel);
    glassMat.normalScale.set(dropNormalScale, dropNormalScale);
    coasterDampBoost = Math.max(0, coasterDampBoost - dt * 0.045);
    dampRingMat.uniforms.uOpacity.value = Math.min(
      0.52,
      Math.max(0, (condensationLevel - 0.12) * 0.36) + coasterDampBoost * 0.32
    );
    updateCondensationInstances(dt, false);

    // 2c. Update wooden table wet patches (organic spread & gentle drying)
    let wetDirty = false;
    let wetMatrixDirty = false;
    for (let i = 0; i < MAX_WET_PATCHES; i++) {
      const p = wetPatches[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.duration) {
        p.active = false;
        wetAlphas[i] = 0;
        wetPatchMesh.setMatrixAt(i, _zeroMat);
        wetDirty = true;
        wetMatrixDirty = true;
        continue;
      }
      const prevR = p.radius;
      p.radius = THREE.MathUtils.lerp(p.radius, p.targetRadius, Math.min(1, dt * 2.8));
      const fadeIn = Math.min(1, p.age / 0.45);
      const dryStart = p.duration * 0.42;
      const dryFrac = p.age > dryStart ? (p.age - dryStart) / (p.duration - dryStart) : 0;
      const fadeOut = Math.pow(Math.max(0, 1 - dryFrac), 1.35);
      wetAlphas[i] = p.intensity * fadeIn * fadeOut;
      wetDirty = true;

      const effR = p.radius * (1 - dryFrac * 0.14);
      if (Math.abs(p.radius - prevR) > 0.0005 || dryFrac > 0 || p.age < 0.1) {
        _wetPos.set(p.x, 0.0048 + i * 0.00005, p.z);
        _wetQuat.identity();
        _wetScale.set(effR * 2, 1, effR * 2);
        _wetMat.compose(_wetPos, _wetQuat, _wetScale);
        wetPatchMesh.setMatrixAt(i, _wetMat);
        wetMatrixDirty = true;
      }
    }
    if (wetDirty) wetAlphaAttr.needsUpdate = true;
    if (wetMatrixDirty) wetPatchMesh.instanceMatrix.needsUpdate = true;

    // Smooth Rainbow Liquid infusion transition & prismatic rim/fizz/splash tint (zero shader recompiles)
    const rainbowRate = rainbowTarget > rainbowMix ? 2.4 : 3.8;
    rainbowMix = THREE.MathUtils.lerp(rainbowMix, rainbowTarget, Math.min(1, dt * rainbowRate));
    if (Math.abs(rainbowTarget - rainbowMix) < 0.002) {
      rainbowMix = rainbowTarget;
    }
    liquidRainbowUniforms.uRainbowMix.value = rainbowMix;
    liquidRainbowUniforms.uRainbowTime.value = timeSec;
    liquidSurfaceMat.uniforms.uRainbowMix.value = rainbowMix;

    // Golden Mode & Rainbow Liquid rim/bubble/foam glow (no shader recompile)
    const goldPulse = goldenGlow > 0.01 ? goldenGlow * (0.68 + 0.32 * Math.sin(timeSec * 7.5)) : 0;
    rimMat.color.copy(_baseRimColor);
    fizzMat.color.copy(_baseBubbleColor).lerp(_whiteColor, 0.78);
    if (rainbowMix > 0.005) {
      sampleRainbowTint(timeSec * 0.16, _rainbowRimTint).lerp(_whiteColor, 0.28);
      sampleRainbowTint(timeSec * 0.16 + 0.28, _rainbowBubbleTint).lerp(_whiteColor, 0.42);
      sampleRainbowTint(timeSec * 0.16 + 0.56, _rainbowFoamTint).lerp(_whiteColor, 0.52);
      rimMat.color.lerp(_rainbowRimTint, rainbowMix * 0.72);
      fizzMat.color.lerp(_rainbowBubbleTint, rainbowMix * 0.62);
    }
    if (goldPulse > 0.001) {
      rimMat.color.lerp(_goldColor, goldPulse * 0.85);
      fizzMat.color.lerp(_goldFoamColor, goldPulse * 0.55);
    }

    const bowlSpan = Math.max(0.4, bounds.height - bounds.bowlBaseY - 0.14);
    const localLiqY = bounds.bowlBaseY + bowlSpan * currentFillFrac;
    const wantedFizz = THREE.MathUtils.clamp((currentFizzLevel - 0.03) / 0.85, 0, 1);
    shownFizz = wantedFizz > shownFizz ? Math.min(wantedFizz, shownFizz + dt * 2.2) : Math.max(wantedFizz, shownFizz - dt * 0.22);
    liquidSurfaceMat.uniforms.uFizz.value = shownFizz;

    // Pulse Perfect Glass target line subtly
    if (targetRingMesh.visible) {
      targetRingMat.emissiveIntensity =
        targetLineState === 'perfect'
          ? 1.05 + 0.35 * Math.sin(timeSec * 7.0)
          : targetLineState === 'over'
            ? 0.95 + 0.35 * Math.sin(timeSec * 11.0)
            : 0.68 + 0.2 * Math.sin(timeSec * 3.5);
    }

    splashFizzBoost = Math.max(0, splashFizzBoost - dt * 0.85);
    liquidSurfaceMat.uniforms.uTime.value = timeSec;

    // 3. Animate crisp tiny bright-white rising fizz bubbles strictly inside the inner liquid volume
    const localLiqH = bowlSpan * currentFillFrac;
    const fizzSpeedMul =
      (0.48 + activeDrink.fizziness * 0.85) * (1 + splashFizzBoost * 0.95 + currentFizzLevel * 2.1);
    fizzMat.size = 0.048 + currentFizzLevel * 0.022;
    fizzMat.opacity = 0.82 + Math.min(0.18, currentFizzLevel * 0.20);
    const fizzPosAttr = fizzGeo.getAttribute('position') as THREE.BufferAttribute;

    for (let i = 0; i < activeFizzCount; i++) {
      const b = fizzBubbles[i];
      b.yFrac += b.speed * fizzSpeedMul * dt;
      if (b.yFrac > 1.0) {
        b.yFrac -= 1.0;
        b.angle = Math.random() * Math.PI * 2;
        b.radFrac = Math.sqrt(Math.random()) * 0.88;
      }
      let localY = bounds.bowlBaseY + 0.04 + b.yFrac * Math.max(0.15, localLiqH - 0.04);
      const maxR = Math.max(0.02, sampleInnerRadius(activeInnerProfile, localY) - 0.045);
      const r = b.radFrac * maxR;
      const wobble = Math.sin(timeSec * 4.5 + b.wobblePhase) * Math.min(0.022, maxR * 0.14);

      fizzPositions[i * 3] = Math.cos(b.angle) * r + wobble;
      fizzPositions[i * 3 + 2] = Math.sin(b.angle) * r;
      // Always under the moving surface; shrinks away as it gets there
      const top = localLiqY - 0.012 + water.heightAt(bounds.center.x + fizzPositions[i * 3], bounds.center.z + fizzPositions[i * 3 + 2]);
      localY = Math.min(localY, top);
      fizzPositions[i * 3 + 1] = localY;
      fizzSizes[i] = Math.min(1, 0.35 + b.yFrac * 4) * THREE.MathUtils.smoothstep(top - localY, 0, 0.11);
    }
    fizzPosAttr.needsUpdate = true;
    fizzGeo.getAttribute('aGrow').needsUpdate = true;

    // 3a. Continuously emit crisp tiny rising carbonation bubbles at high fizz & pop them on the liquid surface
    if (currentFizzLevel > 0.10) {
      const spawnRate = (ecoMode ? 14 : liteMode ? 24 : 38) * currentFizzLevel;
      fizzBubbleSpawnAccum += spawnRate * dt;
      const maxSpawnsThisStep = ecoMode ? 2 : 4;
      let spawned = 0;
      const liqDepth = Math.max(0.18, localLiqY - (bounds.bowlBaseY + 0.05));
      while (fizzBubbleSpawnAccum >= 1.0 && spawned < maxSpawnsThisStep) {
        fizzBubbleSpawnAccum -= 1.0;
        spawned++;
        const b = dropBubbles[dropBubbleCursor];
        dropBubbleCursor = (dropBubbleCursor + 1) % MAX_DROP_BUBBLES;
        const depthFrac = 0.08 + Math.random() * 0.84;
        const startY = Math.max(bounds.bowlBaseY + 0.05, localLiqY - liqDepth * depthFrac);
        const maxR = Math.max(0.04, sampleInnerRadius(activeInnerProfile, startY) - 0.05);
        const angle = Math.random() * Math.PI * 2;
        // Bias slightly toward outer half & scattered across interior so crisp bubbles dance without clumping
        const rad = Math.sqrt(Math.random()) * maxR;
        b.active = true;
        b.x = Math.cos(angle) * rad;
        b.y = startY;
        b.z = Math.sin(angle) * rad;
        b.riseSpeed = (0.68 + Math.random() * 0.65) * (0.9 + currentFizzLevel * 0.6);
        b.age = 0;
        b.maxLife = Math.min(2.0, (localLiqY - startY) / Math.max(0.3, b.riseSpeed) + 0.18);
        b.size = 0.038 + Math.random() * 0.034;
        b.wobblePhase = Math.random() * Math.PI * 2;
        b.wobbleAmp = 0.008 + Math.random() * 0.016;
        b.wobbleFreq = 6.0 + Math.random() * 4.5;
        b.popping = false;
        b.popAge = 0;
      }
      if (fizzBubbleSpawnAccum > 3.0) fizzBubbleSpawnAccum = 3.0;
    } else {
      fizzBubbleSpawnAccum = 0;
    }

    (dropBubbleMat.uniforms.uColor.value as THREE.Color).copy(fizzMat.color);
    const dropPosAttr = dropBubbleGeo.getAttribute('position') as THREE.BufferAttribute;
    const dropSizeAttr = dropBubbleGeo.getAttribute('aSize') as THREE.BufferAttribute;
    const dropAlphaAttr = dropBubbleGeo.getAttribute('aAlpha') as THREE.BufferAttribute;
    let dropBubblesDirty = false;
    const POP_DURATION = 0.13;
    for (let i = 0; i < MAX_DROP_BUBBLES; i++) {
      const b = dropBubbles[i];
      if (!b.active) continue;
      dropBubblesDirty = true;
      const surfTopY = localLiqY - 0.008 + water.heightAt(bounds.center.x + b.x, bounds.center.z + b.z);

      if (b.popping) {
        b.popAge += dt;
        if (b.popAge >= POP_DURATION) {
          b.active = false;
          b.popping = false;
          dropBubblePositions[i * 3 + 1] = -100;
          dropBubbleSizes[i] = 0;
          dropBubbleAlphas[i] = 0;
          continue;
        }
        const pt = b.popAge / POP_DURATION;
        dropBubblePositions[i * 3] = b.x;
        dropBubblePositions[i * 3 + 1] = surfTopY;
        dropBubblePositions[i * 3 + 2] = b.z;
        dropBubbleSizes[i] = b.size * 0.62 * (1 - pt);
        dropBubbleAlphas[i] = 0.96 * (1 - pt * pt);
        continue;
      }

      b.age += dt;
      // Gentle buoyant acceleration as bubbles approach the surface
      b.y += b.riseSpeed * (1 + b.age * 0.35) * dt;
      if (b.y >= surfTopY || b.age >= b.maxLife) {
        b.popping = true;
        b.popAge = 0;
        b.y = surfTopY;
        const maxSurfR = Math.max(0.03, sampleInnerRadius(activeInnerProfile, localLiqY) - 0.045);
        const surfRad = Math.hypot(b.x, b.z);
        if (surfRad > maxSurfR) {
          const s = maxSurfR / surfRad;
          b.x *= s;
          b.z *= s;
        }
        dropBubblePositions[i * 3] = b.x;
        dropBubblePositions[i * 3 + 1] = surfTopY;
        dropBubblePositions[i * 3 + 2] = b.z;
        dropBubbleSizes[i] = b.size * 0.62;
        dropBubbleAlphas[i] = 0.96;
        continue;
      }
      const maxR = Math.max(0.03, sampleInnerRadius(activeInnerProfile, b.y) - 0.05);
      const wobbleX = Math.sin(timeSec * b.wobbleFreq + b.wobblePhase) * b.wobbleAmp;
      const wobbleZ = Math.cos(timeSec * b.wobbleFreq * 0.85 + b.wobblePhase) * b.wobbleAmp;
      let px = b.x + wobbleX;
      let pz = b.z + wobbleZ;
      const rad = Math.hypot(px, pz);
      if (rad > maxR) {
        const s = maxR / rad;
        px *= s;
        pz *= s;
      }
      const fadeIn = THREE.MathUtils.smoothstep(b.age, 0, 0.06);

      dropBubblePositions[i * 3] = px;
      dropBubblePositions[i * 3 + 1] = b.y;
      dropBubblePositions[i * 3 + 2] = pz;
      dropBubbleSizes[i] = b.size * (0.62 + 0.38 * THREE.MathUtils.smoothstep(surfTopY - b.y, 0, 0.14));
      dropBubbleAlphas[i] = 0.94 * fadeIn;
    }
    if (dropBubblesDirty) {
      dropPosAttr.needsUpdate = true;
      dropSizeAttr.needsUpdate = true;
      dropAlphaAttr.needsUpdate = true;
    }

    // 3b. Animate subtle floating steam / condensation mist rising from the glass liquid surface
    _steamWorkColor.copy(_steamDayColor).lerp(_baseFoamColor, 0.16);
    if (goldenHourAmount > 0.002) {
      _steamWorkColor.lerp(_steamSunsetColor, goldenHourAmount * 0.78);
    }
    if (nightAmount > 0.002) {
      _steamWorkColor.lerp(_neonLightColor, nightAmount * 0.42);
    }
    if (rainbowMix > 0.005) {
      sampleRainbowTint(timeSec * 0.14 + 0.42, _steamRainbowTint).lerp(_whiteColor, 0.56);
      _steamWorkColor.lerp(_steamRainbowTint, rainbowMix * 0.36);
    }
    (steamMat.uniforms.uColor.value as THREE.Color).copy(_steamWorkColor);

    const steamBaseY = Math.min(bounds.height - 0.04, localLiqY + 0.06);
    const chillBoost = 1.0 + condensationLevel * 0.38;
    const steamPosAttr = steamGeo.getAttribute('position') as THREE.BufferAttribute;
    const steamSizeAttr = steamGeo.getAttribute('aSize') as THREE.BufferAttribute;
    const steamAlphaAttr = steamGeo.getAttribute('aAlpha') as THREE.BufferAttribute;
    const steamRotAttr = steamGeo.getAttribute('aRot') as THREE.BufferAttribute;

    for (let i = 0; i < activeSteamCount; i++) {
      const w = steamWisps[i];
      w.age += dt;
      if (w.age >= w.maxLife) {
        resetSteamWisp(w, false);
      }
      const t = THREE.MathUtils.clamp(w.age / w.maxLife, 0, 1);
      const localY = steamBaseY + w.age * w.riseSpeed;
      const sampleY = Math.min(bounds.height, localY);
      const baseInnerR = Math.max(0.14, sampleInnerRadius(activeInnerProfile, sampleY) - 0.04);
      const aboveRim = Math.max(0, localY - bounds.height);
      const spreadR = baseInnerR * 0.74 * w.radFrac + aboveRim * 0.20 * w.radFrac;

      const swayX = Math.sin(timeSec * w.swayFreq + w.swayPhase) * w.swayAmp * (0.45 + t * 1.15);
      const swayZ = Math.cos(timeSec * w.swayFreq * 0.82 + w.swayPhase * 1.3) * w.swayAmp * (0.45 + t * 1.15);

      steamPositions[i * 3] = Math.cos(w.angle) * spreadR + swayX;
      steamPositions[i * 3 + 1] = localY;
      steamPositions[i * 3 + 2] = Math.sin(w.angle) * spreadR + swayZ;

      steamSizes[i] = THREE.MathUtils.lerp(w.startSize, w.endSize, Math.pow(t, 0.78));
      const fadeIn = THREE.MathUtils.smoothstep(t, 0.0, 0.22);
      const fadeOut = Math.pow(Math.max(0, 1.0 - t), 1.55);
      steamAlphas[i] = Math.min(0.32, w.maxAlpha * chillBoost * fadeIn * fadeOut);
      steamRots[i] = w.rot + w.age * w.rotSpeed;
    }
    steamPosAttr.needsUpdate = true;
    steamSizeAttr.needsUpdate = true;
    steamAlphaAttr.needsUpdate = true;
    steamRotAttr.needsUpdate = true;

    // 4. Waves and drops
    water.step(dt, bounds, surfaceRadius);
    glow.step(dt, nightAmount);
    dye.step(dt, timeSec, bounds.center, localLiqY, bounds.bowlBaseY);
    liveFizz.step(dt, shownFizz, {
      floorY: bounds.bowlBaseY + 0.025,
      surfaceY: localLiqY,
      innerRadius: bounds.getInnerRadiusAtY,
      wave: (x, z) => water.heightAt(bounds.center.x + x, bounds.center.z + z),
    });

    // 5. Animate celebratory garnish drop + playful bounce
    if (garnishVisible) {
      garnishAnimT = Math.min(1, garnishAnimT + dt * 2.3);
      // Smooth elastic drop onto the rim
      const t = garnishAnimT;
      const easeOut = 1 - Math.pow(1 - t, 3);
      const bounce = t < 1 ? Math.sin(t * Math.PI * 2.5) * (1 - t) * 0.12 : 0;
      const dropY = (1 - easeOut) * 0.78 + Math.max(0, bounce);
      const scale = THREE.MathUtils.lerp(0.35, 1.0, easeOut) + (t < 1 ? Math.sin(t * Math.PI) * 0.14 : 0);

      garnishRoot.position.set(garnishBasePos.x, garnishBasePos.y + dropY, garnishBasePos.z);
      garnishRoot.scale.setScalar(scale);
      if (activeGarnishType === 'cherry') {
        garnishRoot.rotation.z = 0;
      } else {
        garnishRoot.rotation.z = Math.sin(timeSec * 2.6) * 0.038;
      }
    }

    // 6. Animate Golden Hour sunbeams & refracted glass caustic pool on the table (Day + Golden Hour)
    if (goldenHourAmount > 0.002) {
      sunbeamMat.uniforms.uTime.value = timeSec;
    }
    if (causticMesh.visible) {
      causticMat.uniforms.uTime.value = timeSec;
      causticMesh.position.set(
        bounds.center.x - THREE.MathUtils.lerp(0.86, 0.92, goldenHourAmount),
        0.009,
        bounds.center.z - THREE.MathUtils.lerp(0.14, 0.34, goldenHourAmount)
      );
    }

    // 7. Animate Night Mode starry sky, twinkling LED string lights, glowing meniscus ring & glass specular/neon point lights
    if (nightAmount > 0.002) {
      skyMat.uniforms.uTime.value = timeSec;
      ledHaloMat.uniforms.uTime.value = timeSec;
      updateNeonLiquidColor(timeSec);
      const neonPulse = 0.95 + 0.05 * Math.sin(timeSec * 2.5);
      neonLiquidLight.color.copy(_neonLightColor);
      neonLiquidLight.intensity = (ecoMode ? 0.55 : 0.78) * nightAmount * neonPulse;
      neonLiquidLight.position.set(-1.15, Math.max(0.32, localLiqY * 0.52), 0.35);

      glassSpecularLight.intensity = (ecoMode ? 0.85 : 1.15) * nightAmount;

      meniscusRingMesh.visible = true;
      meniscusRingMat.emissive.copy(_neonLightColor).lerp(_whiteColor, 0.30);
      meniscusRingMat.emissiveIntensity = 1.05 * nightAmount * neonPulse;
      meniscusRingMat.opacity = THREE.MathUtils.clamp(nightAmount * 0.72, 0, 0.65);

      // Keep glass rim subtly catching the active neon color (including Rainbow Liquid cycling)
      if (rainbowMix > 0.02) {
        rimMat.emissive.copy(_neonLightColor);
      }
    } else {
      if (neonLiquidLight.intensity !== 0) {
        neonLiquidLight.intensity = 0;
      }
      if (glassSpecularLight.intensity !== 0) {
        glassSpecularLight.intensity = 0;
      }
      if (meniscusRingMesh.visible) {
        meniscusRingMesh.visible = false;
        meniscusRingMat.emissiveIntensity = 0;
        meniscusRingMat.opacity = 0;
      }
    }
  }

  // Color presets for smooth Daylight <-> Golden Hour <-> Night Mode interpolation (zero allocations during toggle)
  const dayZenith = new THREE.Color('#a6d8ff');
  const dayHorizon = new THREE.Color('#fff9f0');
  const dayGround = new THREE.Color('#fff9f0');
  const sunsetZenith = new THREE.Color('#ff9e7d');
  const sunsetHorizon = new THREE.Color('#ffd59e');
  const sunsetGround = new THREE.Color('#ffd59e');
  const nightZenith = new THREE.Color('#040712');
  const nightHorizon = new THREE.Color('#0c1328');
  const nightGround = new THREE.Color('#060812');
  const dayGlassColor = new THREE.Color(0xffffff);
  const nightGlassColor = new THREE.Color(0xfff5e8);
  const dayCondColor = new THREE.Color('#eefaff');
  const sunsetCondColor = new THREE.Color('#fff0d2');
  const nightCondColor = new THREE.Color('#bceeff');
  const dayTableColor = new THREE.Color('#ce8e2c');
  const nightTableColor = new THREE.Color('#4c3e4c');
  const blackColor = new THREE.Color('#000000');
  const sunsetCondEmissive = new THREE.Color('#9e5a1e');
  const sunsetRimEmissive = new THREE.Color('#965018');
  const _neonLightColor = new THREE.Color('#48ebff');
  const _moodWorkA = new THREE.Color();
  let goldenHourAmount = 0;
  let nightAmount = 0;

  function updateNeonLiquidColor(timeSec: number): void {
    if (rainbowMix > 0.02) {
      sampleRainbowTint(timeSec * 0.16, _neonLightColor);
    } else {
      _neonLightColor.copy(liquidBodyMat.color);
      const maxCh = Math.max(0.02, _neonLightColor.r, _neonLightColor.g, _neonLightColor.b);
      _neonLightColor.setRGB(
        Math.pow(Math.max(0.001, _neonLightColor.r / maxCh), 2.0),
        Math.pow(Math.max(0.001, _neonLightColor.g / maxCh), 2.0),
        Math.pow(Math.max(0.001, _neonLightColor.b / maxCh), 2.0)
      );
    }
  }

  const baseTableColor = dayTableColor.clone();
  function setTheme(wall: string, glow: string, table: string): void {
    dayZenith.set(wall);
    dayHorizon.set(glow);
    dayGround.set(glow);
    dayTableColor.copy(baseTableColor).multiply(new THREE.Color(table));
    applyEnvironmentMood();
  }

  function applyEnvironmentMood(): void {
    const g = goldenHourAmount;
    const n = nightAmount;

    // Sky dome zenith / horizon / ground: Day -> Golden Hour -> Night
    const zenith = skyMat.uniforms.uZenith.value as THREE.Color;
    const horizon = skyMat.uniforms.uHorizon.value as THREE.Color;
    const ground = skyMat.uniforms.uGround.value as THREE.Color;
    zenith.lerpColors(dayZenith, sunsetZenith, g).lerp(nightZenith, n);
    horizon.lerpColors(dayHorizon, sunsetHorizon, g).lerp(nightHorizon, n);
    ground.lerpColors(dayGround, sunsetGround, g).lerp(nightGround, n);
    skyMat.uniforms.uSunGlow.value = g * (1 - n);
    skyMat.uniforms.uNightMix.value = n;

    // Prevent glass hazing in Day & Golden Hour; keep Night Mode reflections & opacity identical
    glassCondensationUniforms.uGoldenMix.value = g;
    glassCondensationUniforms.uNightMix.value = n;
    const dayGoldenEnv = THREE.MathUtils.lerp(0.68, 0.74, g);
    glassMat.envMapIntensity = THREE.MathUtils.lerp(dayGoldenEnv, 0.55, n);
    const dayGoldenOpacity = THREE.MathUtils.lerp(0.03, 0.04, g);
    glassMat.opacity = THREE.MathUtils.lerp(dayGoldenOpacity, 0.12, n);
    glassMat.clearcoat = THREE.MathUtils.lerp(1.0, 0.70, n);
    glassMat.color.lerpColors(dayGlassColor, nightGlassColor, n);

    // Rich honey-orange oak in Day mode, moody nighttime oak tint in Night mode
    tableMat.color.lerpColors(dayTableColor, nightTableColor, n);
    tableMat.envMapIntensity = THREE.MathUtils.lerp(0.08, 0.45, n);

    // Golden Hour sunbeams & table caustic (subtle pinkish-white in Day, warm amber in Golden Hour, off in Night)
    const sunVis = g * (1 - n);
    const dayVis = (1 - g) * (1 - n);
    sunbeamMat.uniforms.uIntensity.value = sunVis;
    sunbeamGroup.visible = sunVis > 0.002;
    const causticVis = sunVis + dayVis * 0.62;
    causticMat.uniforms.uIntensity.value = causticVis;
    causticMat.uniforms.uGoldenMix.value = g;
    causticMesh.visible = causticVis > 0.002;
    if (causticMesh.visible) {
      causticMesh.position.set(
        bounds.center.x - THREE.MathUtils.lerp(0.86, 0.92, g),
        0.009,
        bounds.center.z - THREE.MathUtils.lerp(0.14, 0.34, g)
      );
    }

    // Night Mode warm yellow LED string lights (emissiveIntensity: 2.0 naturally triggers UnrealBloomPass)
    nightLightsGroup.visible = n > 0.002;
    ledCordMat.transparent = n < 1;
    ledCordMat.opacity = THREE.MathUtils.smoothstep(n, 0.12, 0.7);
    ledBulbMat.opacity = THREE.MathUtils.clamp(n * 1.15, 0, 1);
    ledBulbMat.emissiveIntensity = 2.0 * n;
    // Dial back additive bokeh sprite slightly when bloom is active so halos stay crisp and warm
    ledHaloMat.uniforms.uIntensity.value = n * (ecoMode ? 0.95 : 0.45);

    // Liquid neon shaders & drop bubbles (reduce white env/specular washout on liquid front in Day & Golden Hour)
    liquidRainbowUniforms.uNightMix.value = n;
    liquidSurfaceMat.uniforms.uNightMix.value = n;
    dropBubbleMat.uniforms.uNightMix.value = n;
    liquidBodyMat.envMapIntensity = THREE.MathUtils.lerp(0.12, 0.85, n);
    liquidBodyMat.specularIntensity = THREE.MathUtils.lerp(0.08, 0.35, n);

    wetPatchMat.uniforms.uWarmth.value = g * (1 - n);

    // Condensation beads, glowing meniscus ring & glass rim catch sunset amber OR night neon glow
    updateNeonLiquidColor(0);
    condensationMat.color.lerpColors(dayCondColor, sunsetCondColor, g).lerp(nightCondColor, n);
    _moodWorkA.lerpColors(blackColor, sunsetCondEmissive, g).lerp(_neonLightColor, n * 0.65);
    condensationMat.emissive.copy(_moodWorkA);
    condensationMat.emissiveIntensity = Math.max(0.24 * g, 0.34 * n);
    condensationMat.opacity = THREE.MathUtils.lerp(0.26, 0.34, Math.max(g, n));

    // Glass rim subtly catches the liquid neon glow while glass walls catch crisp PointLight specular
    _moodWorkA.lerpColors(blackColor, sunsetRimEmissive, g).lerp(_neonLightColor, n * 0.80);
    rimMat.emissive.copy(_moodWorkA);
    rimMat.emissiveIntensity = Math.max(0.24 * g, 0.26 * n);

    if (n <= 0.002) {
      neonLiquidLight.intensity = 0;
      glassSpecularLight.intensity = 0;
      meniscusRingMesh.visible = false;
      meniscusRingMat.emissiveIntensity = 0;
      meniscusRingMat.opacity = 0;
    } else {
      neonLiquidLight.color.copy(_neonLightColor);
      neonLiquidLight.intensity = (ecoMode ? 0.55 : 0.78) * n;
      glassSpecularLight.intensity = (ecoMode ? 0.85 : 1.15) * n;
      meniscusRingMesh.visible = true;
      meniscusRingMat.emissive.copy(_neonLightColor).lerp(_whiteColor, 0.30);
      meniscusRingMat.emissiveIntensity = 1.05 * n;
      meniscusRingMat.opacity = THREE.MathUtils.clamp(n * 0.72, 0, 0.65);
    }
  }

  function setGoldenHourAmount(amount: number): void {
    goldenHourAmount = THREE.MathUtils.clamp(amount, 0, 1);
    applyEnvironmentMood();
  }

  function setNightModeAmount(amount: number): void {
    nightAmount = THREE.MathUtils.clamp(amount, 0, 1);
    applyEnvironmentMood();
  }

  function setLiteMode(nextLite: boolean, nextEco: boolean): void {
    const liteChanged = liteMode !== nextLite;
    liteMode = nextLite;
    ecoMode = nextEco;

    liveFizz.setShare(ecoMode ? 0.45 : liteMode ? 0.7 : 1);
    activeFizzCount = ecoMode ? 28 : liteMode ? 44 : MAX_FIZZ;
    activeSteamCount = ecoMode ? 10 : liteMode ? 16 : MAX_STEAM;
    activeCondensationCount = ecoMode ? 36 : liteMode ? 56 : MAX_CONDENSATION;
    fizzGeo.setDrawRange(0, activeFizzCount);
    steamGeo.setDrawRange(0, activeSteamCount);
    condensationMesh.count = activeCondensationCount;
    updateCondensationInstances(0, true);
    applyEnvironmentMood();

    if (liteChanged) {
      garnishCitrusFleshMat.transmission = 0;
      garnishCitrusFleshMat.transparent = liteMode;
      garnishCitrusFleshMat.opacity = liteMode ? 0.92 : 1.0;
      garnishCitrusFleshMat.needsUpdate = true;

      if (glassMeshRef) {
        glassMeshRef.castShadow = false;
        glassMeshRef.receiveShadow = false;
      }
      if (rimMeshRef) {
        rimMeshRef.castShadow = false;
        rimMeshRef.receiveShadow = false;
      }
      if (liquidBodyMesh) {
        liquidBodyMesh.castShadow = false;
        liquidBodyMesh.receiveShadow = false;
      }
      if (liquidSurfaceMesh) {
        liquidSurfaceMesh.castShadow = false;
        liquidSurfaceMesh.receiveShadow = false;
      }
    }
  }

  rebuildGlass(initialGlass, initialShape, initialDrink);

  return {
    group,
    textures,
    tableColliderHandle,
    glassColliderHandles,
    getGlassBounds() {
      return bounds;
    },
    addDye(worldPos, hex) {
      dye.add(worldPos.x - bounds.center.x, worldPos.z - bounds.center.z, hex);
      dropColor.value.set(hex);
      glow.plop();
    },
    beginGlow(on) {
      glow.begin(on, bounds.bottomOuterR);
      glow.rainbowIn(rainbowTarget > 0);
    },
    rebuildGlass,
    setLiquidFillRatio,
    getLiquidFillRatio,
    setGoldenGlow,
    setRainbowInfusion,
    getRainbowInfusion,
    setFizzLevel,
    triggerFizzOverflow() {
      triggerFizzOverflow();
      coasterDampBoost = Math.min(1.0, coasterDampBoost + 0.85);
      const ringR = Math.max(bounds.bottomOuterR, bounds.topOuterR) + 0.36;
      for (let i = 0; i < 3; i++) {
        const a = Math.random() * Math.PI * 2;
        addTableWetPatch(
          bounds.center.x + Math.cos(a) * (ringR + Math.random() * 0.28),
          bounds.center.z + Math.sin(a) * (ringR + Math.random() * 0.28),
          0.22 + Math.random() * 0.14,
          0.44,
          14.0
        );
      }
    },
    setTargetFillLine,
    setReplayPose,
    triggerLiquidSplash,
    showGarnish,
    hideGarnish,
    setGarnishHiddenForReplay,
    isGarnishVisible,
    addCondensation,
    resetCondensation,
    getCondensationLevel,
    addTableWetPatch,
    clearTableWetPatches,
    setTheme,
    setGoldenHourAmount,
    setNightModeAmount,
    setLiteMode,
    setShowcaseHidden(hidden: boolean) {
      for (const child of glassRoot.children) {
        if (child === neonLiquidLight || child === glassSpecularLight) continue;
        child.visible = !hidden;
      }
      water.drops.visible = !hidden;
      wetPatchMesh.visible = !hidden;
    },
    step,
    dispose() {
      clearGlass();
      skyGeo.dispose();
      skyMat.dispose();
      sunbeamGeo.dispose();
      sunbeamMat.dispose();
      causticGeo.dispose();
      causticMat.dispose();
      causticShadowMat.dispose();
      for (const geo of ledCordGeos) geo.dispose();
      ledCordMat.dispose();
      ledBulbGeo.dispose();
      ledBulbMat.dispose();
      ledHaloGeo.dispose();
      ledHaloMat.dispose();
      tableGeo.dispose();
      tableMat.dispose();
      coasterMat.dispose();
      aoMat.dispose();
      dampRingMat.dispose();
      condensationGeo.dispose();
      condensationMat.dispose();
      wetPatchGeo.dispose();
      wetPatchMat.dispose();
      glassMat.dispose();
      rimMat.dispose();
      liquidBodyMat.dispose();
      liquidSurfaceMat.dispose();
      meniscusRingGeo.dispose();
      meniscusRingMat.dispose();
      targetRingGeo.dispose();
      targetRingMat.dispose();
      fizzGeo.dispose();
      fizzMat.dispose();
      dropBubbleGeo.dispose();
      dropBubbleMat.dispose();
      steamGeo.dispose();
      steamMat.dispose();
      water.dispose();
      liveFizz.dispose();
      for (const geo of garnishGeos) geo.dispose();
      for (const mat of garnishMats) mat.dispose();
      for (const tex of textures) tex.dispose();
    },
  };
}

/**
 * Allocates a fixed-topology lathed liquid body (bottom cap + stacked rings)
 * whose vertices are updated in place to hug any inner glass profile without allocations.
 */
function createDynamicLiquidGeometry(rings: number, segs: number): THREE.BufferGeometry {
  const ringStride = segs + 1;
  const vertCount = 1 + rings * ringStride;
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const indices: number[] = [];

  // Bottom cap fan (outward normal pointing -Y)
  for (let s = 0; s < segs; s++) {
    indices.push(0, 1 + s, 1 + s + 1);
  }

  // Side surface quads (outward-facing winding)
  for (let r = 0; r < rings - 1; r++) {
    const rowA = 1 + r * ringStride;
    const rowB = 1 + (r + 1) * ringStride;
    for (let s = 0; s < segs; s++) {
      const a0 = rowA + s;
      const a1 = rowA + s + 1;
      const b0 = rowB + s;
      const b1 = rowB + s + 1;
      indices.push(a0, b0, a1);
      indices.push(a1, b0, b1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setIndex(indices);
  return geo;
}

/**
 * Computes the refracted liquid radius at `localY`: expands the liquid slightly beyond the inner
 * cavity wall toward the outer glass wall (leaving safe clearance to avoid Z-fighting) so the
 * drink appears to fill the glass edge-to-edge like real refracted liquid.
 */
function sampleRefractedLiquidRadius(
  innerProfile: readonly InnerProfilePoint[],
  outerProfile: readonly InnerProfilePoint[],
  localY: number,
  yMin: number,
  wallClearance: number
): number {
  const innerR = Math.max(0.01, sampleInnerRadius(innerProfile, localY) - wallClearance);
  if (outerProfile.length === 0) return innerR;
  const outerR = sampleInnerRadius(outerProfile, localY);
  // Leave 0.015 clearance inside the outer glass wall so it never pokes through or Z-fights
  const maxSafeR = Math.max(innerR, outerR - 0.015);
  // Smoothly ramp from inner floor radius up to edge-to-edge refracted radius above the base
  const heightAboveBase = Math.max(0, localY - yMin);
  const baseBlend = THREE.MathUtils.clamp(heightAboveBase / 0.055, 0, 1);
  // Expand toward outer wall (~78% of the wall thickness, ~3-5% wider than innerR)
  const targetR = THREE.MathUtils.lerp(innerR, maxSafeR, 0.78 * baseBlend);
  return Math.max(0.01, Math.min(maxSafeR, targetR));
}

/**
 * Updates the pre-allocated liquid BufferGeometry to match `innerProfile` from `yMin` to `yMax`,
 * placing exact rings on every profile bend so the liquid hugs curved/tapered walls without poking out.
 */
function updateDynamicLiquidGeometry(
  geo: THREE.BufferGeometry,
  innerProfile: readonly InnerProfilePoint[],
  outerProfile: readonly InnerProfilePoint[],
  yMin: number,
  yMax: number,
  rings: number,
  segs: number,
  wallClearance: number
): void {
  const safeMax = Math.max(yMin + 0.04, yMax);
  const ys: number[] = [];
  const knots: number[] = [yMin];
  for (const pt of innerProfile) {
    if (pt.y > yMin + 0.005 && pt.y < safeMax - 0.005) {
      knots.push(pt.y);
    }
  }
  knots.push(safeMax);

  const extra = Math.max(0, rings - knots.length);
  const totalSpan = Math.max(1e-4, safeMax - yMin);
  let assigned = 0;
  for (let i = 0; i < knots.length - 1; i++) {
    const a = knots[i];
    const b = knots[i + 1];
    const isLast = i === knots.length - 2;
    const sub = isLast ? extra - assigned : Math.round(((b - a) / totalSpan) * extra);
    assigned += sub;
    const steps = sub + 1;
    for (let s = 0; s < steps; s++) {
      ys.push(a + ((b - a) * s) / steps);
    }
  }
  ys.push(safeMax);
  while (ys.length < rings) ys.push(safeMax);
  if (ys.length > rings) ys.length = rings;

  const rs: number[] = new Array(rings);
  for (let r = 0; r < rings; r++) {
    rs[r] = sampleRefractedLiquidRadius(innerProfile, outerProfile, ys[r], yMin, wallClearance);
  }

  const posAttr = geo.getAttribute('position') as THREE.BufferAttribute;
  const normAttr = geo.getAttribute('normal') as THREE.BufferAttribute;
  const posArr = posAttr.array as Float32Array;
  const normArr = normAttr.array as Float32Array;

  // Bottom center vertex
  posArr[0] = 0;
  posArr[1] = yMin;
  posArr[2] = 0;
  normArr[0] = 0;
  normArr[1] = -1;
  normArr[2] = 0;

  const ringStride = segs + 1;
  for (let r = 0; r < rings; r++) {
    const y = ys[r];
    const rad = rs[r];
    const prevIdx = Math.max(0, r - 1);
    const nextIdx = Math.min(rings - 1, r + 1);
    const dy = ys[nextIdx] - ys[prevIdx];
    const dr = rs[nextIdx] - rs[prevIdx];
    const len = Math.hypot(dr, dy) || 1;
    // Outward normal in (r, y) plane: (dy/len, -dr/len)
    const nr = dy / len;
    const ny = -dr / len;

    const baseVert = 1 + r * ringStride;
    for (let s = 0; s <= segs; s++) {
      const a = (s / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const v3 = (baseVert + s) * 3;
      posArr[v3] = ca * rad;
      posArr[v3 + 1] = y;
      posArr[v3 + 2] = sa * rad;
      normArr[v3] = ca * nr;
      normArr[v3 + 1] = ny;
      normArr[v3 + 2] = sa * nr;
    }
  }

  posAttr.needsUpdate = true;
  normAttr.needsUpdate = true;
  geo.computeBoundingSphere();
}

