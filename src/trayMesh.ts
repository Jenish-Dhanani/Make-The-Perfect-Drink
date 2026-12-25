import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { buildTraySlab, createTrayDeformUniforms, injectTrayDeform } from './trayGeometry';
import { extraAt, extraPocket, isExtra } from './moreIce';
import type { CavityShape, ExtraShape, IceConfig, TrayConfig, TrayDeformState } from './types';

export const TRAY_BASE_POS = new THREE.Vector3(0, 2.74, -0.78);
export const TRAY_BASE_PITCH = 0.25; // ~14.3 deg forward tilt toward glass & viewer
export const TRAY_TOP_Y = 0.16;

interface TrayColliderPanel {
  lx: number;
  ly: number;
  lz: number;
  body: RAPIER.RigidBody;
}

export interface CavityTransform {
  worldPos: THREE.Vector3;
  worldNormal: THREE.Vector3;
  worldQuat: THREE.Quaternion;
  /** Local normalized flex strain at this cavity (0..1.5+) */
  localStrain: number;
}

export type ResolvedSlotShape =
  | ExtraShape
  | 'square'
  | 'round'
  | 'stick'
  | 'star'
  | 'hex_prism'
  | 'popsicle'
  | 'citrus'
  | 'diamond'
  | 'heart'
  | 'hexagon'
  | 'half_lime'
  | 'strawberry'
  | 'watermelon'
  | 'starfruit';

interface CavitySlotData {
  col: number;
  row: number;
  index: number;
  cx: number;
  cz: number;
  shape: ResolvedSlotShape;
  /** Closed contour polygon in cavity-local (x, z) coordinates, positive signed area */
  contour: ReadonlyArray<[number, number]>;
  /** Bounding radius of contour for fast AABB/circle rejection */
  boundR: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Ensures a 2D polygon in (x, z) has positive signed area so (+ez, -ex) is always the outward normal */
function ensurePositiveArea(pts: Array<[number, number]>): Array<[number, number]> {
  let area2 = 0;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    area2 += a[0] * b[1] - b[0] * a[1];
  }
  if (area2 < 0) pts.reverse();
  return pts;
}

/** Offsets a closed positive-area 2D polygon outward by `offset` with miter clamping */
function offsetContourOutward(
  pts: ReadonlyArray<[number, number]>,
  offset: number
): Array<[number, number]> {
  const n = pts.length;
  const out: Array<[number, number]> = new Array(n);
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];

    let e0x = curr[0] - prev[0];
    let e0z = curr[1] - prev[1];
    const l0 = Math.hypot(e0x, e0z) || 1;
    e0x /= l0;
    e0z /= l0;

    let e1x = next[0] - curr[0];
    let e1z = next[1] - curr[1];
    const l1 = Math.hypot(e1x, e1z) || 1;
    e1x /= l1;
    e1z /= l1;

    // Outward normals for positive signed area in (x, z)
    const n0x = e0z;
    const n0z = -e0x;
    const n1x = e1z;
    const n1z = -e1x;

    let bx = n0x + n1x;
    let bz = n0z + n1z;
    const bLen = Math.hypot(bx, bz);
    if (bLen < 1e-5) {
      bx = n0x;
      bz = n0z;
    } else {
      bx /= bLen;
      bz /= bLen;
    }

    const dot = Math.max(0.55, bx * n0x + bz * n0z);
    const miter = Math.min(1.42, 1 / dot);
    out[i] = [curr[0] + bx * miter * offset, curr[1] + bz * miter * offset];
  }
  return out;
}

/** Exact signed distance from (px, pz) to a closed 2D polygon (negative inside, positive outside) */
function signedDistanceToContour(
  px: number,
  pz: number,
  pts: ReadonlyArray<[number, number]>
): number {
  let minDistSq = Infinity;
  let inside = false;
  const n = pts.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const ax = pts[j][0];
    const az = pts[j][1];
    const bx = pts[i][0];
    const bz = pts[i][1];

    const ex = bx - ax;
    const ez = bz - az;
    const lenSq = ex * ex + ez * ez;
    let t = lenSq > 1e-10 ? ((px - ax) * ex + (pz - az) * ez) / lenSq : 0;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const dx = px - (ax + t * ex);
    const dz = pz - (az + t * ez);
    const dSq = dx * dx + dz * dz;
    if (dSq < minDistSq) minDistSq = dSq;

    if ((az > pz) !== (bz > pz)) {
      const xIntersect = ax + ((pz - az) * (bx - ax)) / (bz - az);
      if (px < xIntersect) inside = !inside;
    }
  }
  const dist = Math.sqrt(minDistSq);
  return inside ? -dist : dist;
}

/** Subdivides long straight segments of a polygon so tray bending/twisting deforms smoothly */
function subdivideContour(
  pts: ReadonlyArray<[number, number]>,
  maxSegLen = 0.065
): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(1, Math.ceil(len / maxSegLen));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

/**
 * Resolves the exact treat shape & dimensions for a given cavity slot,
 * matching IceCubeSystem's per-slot spawning rules 1:1 (including all mixed-shape trays).
 */
export function resolveSlotShapeAndSize(
  col: number,
  row: number,
  index: number,
  cfg: TrayConfig,
  ice?: IceConfig
): { shape: ResolvedSlotShape; sx: number; sz: number } {
  const fallbackSx = cfg.cavityHalfW * 1.84;
  const fallbackSz = cfg.cavityHalfD * 1.84;
  const baseSx = ice ? ice.size[0] : fallbackSx;
  const baseSz = ice ? ice.size[2] : fallbackSz;

  if (!ice) {
    const fallbackMap: Record<CavityShape, ResolvedSlotShape> = {
      square: 'square',
      round: 'round',
      stick: 'stick',
      star: 'star',
      popsicle: 'popsicle',
      citrus: 'citrus',
      diamond: 'diamond',
      heart: 'heart',
      hexagon: 'hexagon',
      half_lime: 'half_lime',
      strawberry: 'strawberry',
      watermelon: 'watermelon',
      starfruit: 'starfruit',
    };
    return { shape: fallbackMap[cfg.cavityShape] ?? 'square', sx: baseSx, sz: baseSz };
  }

  const extra = extraAt(ice, index);
  if (extra) return { shape: extra, sx: baseSx, sz: baseSz };

  const s = ice.shape;
  switch (s) {
    case 'cube':
    case 'fruit_cube':
      return { shape: 'square', sx: baseSx, sz: baseSz };
    case 'sphere':
      return { shape: 'round', sx: baseSx, sz: baseSz };
    case 'citrus':
      return { shape: 'citrus', sx: baseSx, sz: baseSz };
    case 'stick':
      return { shape: 'stick', sx: baseSx, sz: baseSz };
    case 'popsicle':
      return { shape: 'popsicle', sx: baseSx, sz: baseSz };
    case 'diamond':
      return { shape: 'diamond', sx: baseSx, sz: baseSz };
    case 'heart':
      return { shape: 'heart', sx: baseSx * 0.98, sz: baseSz * 0.98 };
    case 'honeycomb':
      return { shape: 'hexagon', sx: baseSx, sz: baseSz };
    case 'half_lime':
      return { shape: 'half_lime', sx: baseSx, sz: baseSz };
    case 'strawberry':
      return { shape: 'strawberry', sx: baseSx, sz: baseSz };
    case 'watermelon':
      return { shape: 'watermelon', sx: baseSx, sz: baseSz };
    case 'starfruit':
      return { shape: 'starfruit', sx: baseSx, sz: baseSz };
    case 'mixed':
      return (col + row) % 2 === 1
        ? { shape: 'hex_prism', sx: baseSx, sz: baseSz }
        : { shape: 'star', sx: baseSx, sz: baseSz };
    case 'party_mix': {
      const kind = index % 3;
      if (kind === 0) return { shape: 'square', sx: baseSx * 0.92, sz: baseSz * 0.92 };
      if (kind === 1) return { shape: 'citrus', sx: baseSx * 0.96, sz: baseSz * 0.96 };
      return { shape: 'star', sx: baseSx, sz: baseSz };
    }
    case 'berry_citrus':
      return index % 2 === 0
        ? { shape: 'round', sx: baseSx * 0.90, sz: baseSz * 0.90 }
        : { shape: 'citrus', sx: baseSx, sz: baseSz };
    case 'sphere_cube':
      return (col + row) % 2 === 0
        ? { shape: 'round', sx: baseSx * 0.96, sz: baseSz * 0.96 }
        : { shape: 'square', sx: baseSx * 0.94, sz: baseSz * 0.94 };
    case 'gem_heart':
      return (col + row) % 2 === 0
        ? { shape: 'diamond', sx: baseSx * 0.96, sz: baseSz * 0.96 }
        : { shape: 'heart', sx: baseSx * 0.95, sz: baseSz * 0.95 };
    case 'royal_mix': {
      const kind = index % 4;
      if (kind === 0) return { shape: 'diamond', sx: baseSx * 0.96, sz: baseSz * 0.96 };
      if (kind === 1) return { shape: 'heart', sx: baseSx * 0.94, sz: baseSz * 0.94 };
      if (kind === 2) return { shape: 'starfruit', sx: baseSx * 0.96, sz: baseSz * 0.96 };
      return { shape: 'hexagon', sx: baseSx * 0.96, sz: baseSz * 0.96 };
    }
    case 'citrus_berry':
      return index % 2 === 0
        ? { shape: 'half_lime', sx: baseSx * 0.96, sz: baseSz * 0.96 }
        : { shape: 'strawberry', sx: baseSx * 0.88, sz: baseSz * 1.04 };
    case 'tropical_slice': {
      const kind = index % 3;
      if (kind === 0) return { shape: 'half_lime', sx: baseSx, sz: baseSz };
      if (kind === 1) return { shape: 'watermelon', sx: baseSx * 0.96, sz: baseSz * 0.96 };
      return { shape: 'starfruit', sx: baseSx * 0.96, sz: baseSz * 0.96 };
    }
    case 'summer_mix': {
      const kind = index % 4;
      if (kind === 0) return { shape: 'half_lime', sx: baseSx, sz: baseSz };
      if (kind === 1) return { shape: 'strawberry', sx: baseSx * 0.88, sz: baseSz * 1.04 };
      if (kind === 2) return { shape: 'watermelon', sx: baseSx * 0.96, sz: baseSz * 0.96 };
      return { shape: 'starfruit', sx: baseSx * 0.96, sz: baseSz * 0.96 };
    }
    default:
      return { shape: 'square', sx: baseSx, sz: baseSz };
  }
}

/**
 * Generates an exact closed 2D cavity contour polygon in local (x, z) coordinates
 * matching the corresponding treat geometry in IceCubeSystem with snug silicone clearance.
 */
function buildSlotCavityContour(
  shape: ResolvedSlotShape,
  sx: number,
  sz: number,
  clearance = 0.020
): Array<[number, number]> {
  if (isExtra(shape)) return ensurePositiveArea(extraPocket(shape, sx, clearance));
  const pts: Array<[number, number]> = [];

  if (shape === 'round' || shape === 'citrus') {
    const r = sx * 0.5 + clearance;
    const segs = 32;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return ensurePositiveArea(pts);
  }

  if (shape === 'square') {
    const hw = sx * 0.5 + clearance;
    const hd = sz * 0.5 + clearance;
    const cr = Math.min(hw, hd) * 0.28 + 0.012;
    const corners: Array<[number, number, number]> = [
      [hw - cr, hd - cr, 0],
      [-(hw - cr), hd - cr, Math.PI * 0.5],
      [-(hw - cr), -(hd - cr), Math.PI],
      [hw - cr, -(hd - cr), Math.PI * 1.5],
    ];
    const arcSteps = 5;
    for (const [cx, cz, startA] of corners) {
      for (let k = 0; k <= arcSteps; k++) {
        const a = startA + (k / arcSteps) * (Math.PI * 0.5);
        pts.push([cx + Math.cos(a) * cr, cz + Math.sin(a) * cr]);
      }
    }
    return ensurePositiveArea(subdivideContour(pts, 0.07));
  }

  if (shape === 'stick') {
    const hw = sx * 0.5 + clearance;
    const hd = sz * 0.5 + clearance;
    const capR = hw;
    const straightHalf = Math.max(0.02, hd - capR);
    const arcSteps = 12;
    // Bottom (+Z) semicircle
    for (let i = 0; i <= arcSteps; i++) {
      const a = (i / arcSteps) * Math.PI;
      pts.push([Math.cos(a) * capR, straightHalf + Math.sin(a) * capR]);
    }
    // Top (-Z) semicircle
    for (let i = 0; i <= arcSteps; i++) {
      const a = Math.PI + (i / arcSteps) * Math.PI;
      pts.push([Math.cos(a) * capR, -straightHalf + Math.sin(a) * capR]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.07));
  }

  if (shape === 'popsicle') {
    const barHalfW = sx * 0.5 + clearance;
    const barHalfD = sz * 0.34 + clearance;
    const barCenterZ = -sz * 0.14;
    const barTopZ = barCenterZ - barHalfD;
    const barBotZ = barCenterZ + barHalfD;
    const stickHalfW = sx * 0.12 + clearance * 0.85;
    const stickEndZ = sz * 0.51 + clearance;
    const topR = Math.min(barHalfW * 0.85, 0.075);
    const botR = Math.min(barHalfW * 0.35, 0.032);
    const stickR = Math.min(stickHalfW * 0.9, 0.022);

    // Trace clockwise/CCW around bar + stick notch
    // Top-right corner arc (-Z, +X)
    for (let k = 0; k <= 5; k++) {
      const a = -Math.PI * 0.5 + (k / 5) * (Math.PI * 0.5);
      pts.push([barHalfW - topR + Math.cos(a) * topR, barTopZ + topR + Math.sin(a) * topR]);
    }
    // Bottom-right corner of bar (+Z, +X)
    for (let k = 0; k <= 3; k++) {
      const a = (k / 3) * (Math.PI * 0.5);
      pts.push([barHalfW - botR + Math.cos(a) * botR, barBotZ - botR + Math.sin(a) * botR]);
    }
    // Step in to right side of stick
    pts.push([stickHalfW, barBotZ]);
    // Stick bottom cap (+Z)
    for (let k = 0; k <= 6; k++) {
      const a = (k / 6) * Math.PI;
      pts.push([Math.cos(a) * stickHalfW, stickEndZ - stickR + Math.sin(a) * stickR]);
    }
    // Step back up left side of stick
    pts.push([-stickHalfW, barBotZ]);
    // Bottom-left corner of bar (+Z, -X)
    for (let k = 0; k <= 3; k++) {
      const a = Math.PI * 0.5 + (k / 3) * (Math.PI * 0.5);
      pts.push([-(barHalfW - botR) + Math.cos(a) * botR, barBotZ - botR + Math.sin(a) * botR]);
    }
    // Top-left corner arc (-Z, -X)
    for (let k = 0; k <= 5; k++) {
      const a = Math.PI + (k / 5) * (Math.PI * 0.5);
      pts.push([-(barHalfW - topR) + Math.cos(a) * topR, barTopZ + topR + Math.sin(a) * topR]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.065));
  }

  if (shape === 'diamond') {
    // 8-facet brilliant-cut diamond matches LatheGeometry(profile, 8)
    const r = sx * 0.52 + clearance;
    const sides = 8;
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      pts.push([Math.sin(a) * r, Math.cos(a) * r]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.06));
  }

  if (shape === 'hexagon' || shape === 'hex_prism') {
    // honeycomb: pointy at +-Z (+PI/6); hex_prism: pointy at +-X (0)
    const baseR = shape === 'hexagon' ? sx * 0.50 + 0.024 : sx * 0.46 + 0.028;
    const r = baseR + clearance;
    const angleOffset = shape === 'hexagon' ? Math.PI / 6 : 0;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6 + angleOffset;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.06));
  }

  if (shape === 'star') {
    // Matches createStarGeometry: 5-pointed star with point at -Z (after rotateX(+PI/2))
    const outerR = sx * 0.52 + 0.025 + clearance;
    const innerR = sx * 0.52 * 0.48 + 0.025 + clearance;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return ensurePositiveArea(subdivideContour(pts, 0.055));
  }

  if (shape === 'starfruit') {
    // Matches createStarfruitGeometries: 5-lobed carambola with point at -Z (after rotateX(-PI/2))
    const r = sx * 0.52;
    const extra = 0.010 + clearance;
    const samples = 45;
    for (let i = 0; i < samples; i++) {
      const theta = (i / samples) * Math.PI * 2;
      const lobe = Math.cos(5 * (theta - Math.PI / 2));
      const rad = r * (0.74 + 0.27 * lobe + 0.03 * Math.cos(10 * (theta - Math.PI / 2))) + extra;
      // rotateX(-PI/2) maps (x, y) -> (x, -y)
      pts.push([Math.cos(theta) * rad, -Math.sin(theta) * rad]);
    }
    return ensurePositiveArea(pts);
  }

  if (shape === 'half_lime') {
    // Matches createHalfLimeGeometries: semicircular arc toward -Z, straight cut at +Z
    const r = sx * 0.52;
    const flatZ = r * 0.44;
    const pad = 0.009 + clearance;
    const outerR = r + pad;
    const arcSteps = 22;
    // Semicircular arc from angle 0 (+X) through PI/2 (-Z) to PI (-X)
    for (let i = 0; i <= arcSteps; i++) {
      const a = (i / arcSteps) * Math.PI;
      pts.push([Math.cos(a) * outerR, flatZ - Math.sin(a) * outerR]);
    }
    // Slight bevel at corners down to flat edge z = flatZ + pad
    const flatEdgeZ = flatZ + pad;
    pts.push([-outerR * 0.96, flatEdgeZ]);
    pts.push([outerR * 0.96, flatEdgeZ]);
    return ensurePositiveArea(subdivideContour(pts, 0.06));
  }

  if (shape === 'watermelon') {
    // Matches createWatermelonGeometries: curved rind at -Z, pointed apex at +Z
    const r = sx * 0.52;
    const halfAngle = 0.56;
    const wedgeR = r * 1.72;
    const apexZ = wedgeR * 0.52;
    const a0 = Math.PI / 2 - halfAngle;
    const a1 = Math.PI / 2 + halfAngle;
    const raw: Array<[number, number]> = [[0, apexZ]];
    const arcSteps = 16;
    for (let i = 0; i <= arcSteps; i++) {
      const a = a0 + (a1 - a0) * (i / arcSteps);
      // rotateX(-PI/2): z = apexZ - sin(a) * wedgeR
      raw.push([Math.cos(a) * wedgeR, apexZ - Math.sin(a) * wedgeR]);
    }
    const clean = ensurePositiveArea(raw);
    const expanded = offsetContourOutward(clean, 0.010 + clearance);
    return ensurePositiveArea(subdivideContour(expanded, 0.055));
  }

  if (shape === 'strawberry') {
    // Matches createStrawberryGeometries: crown at -Z, tapered tip at +Z
    const len = sz * 0.96;
    const maxR = sx * 0.48;
    const steps = 16;
    const rightSide: Array<[number, number]> = [];
    const leftSide: Array<[number, number]> = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 = tip (+Z), 1 = crown (-Z)
      const yLocal = -len * 0.50 + t * len * 0.96;
      const z = -yLocal; // after rotateX(-PI/2)
      let rFrac: number;
      if (t < 0.04) {
        rFrac = 0.08 + (t / 0.04) * 0.16;
      } else if (t > 0.94) {
        rFrac = THREE.MathUtils.lerp(0.68, 0.12, (t - 0.94) / 0.06);
      } else {
        rFrac = Math.pow(Math.sin(Math.pow(t, 0.74) * Math.PI * 0.92), 0.72);
      }
      const x = Math.max(0.015, maxR * rFrac);
      rightSide.push([x, z]);
      if (i > 0 && i < steps) {
        leftSide.push([-x, z]);
      }
    }
    const raw: Array<[number, number]> = [...rightSide, ...leftSide.reverse()];
    const clean = ensurePositiveArea(raw);
    return ensurePositiveArea(offsetContourOutward(clean, clearance));
  }

  if (shape === 'heart') {
    // Matches createHeartGeometry: Bezier heart centered + rotateX(-PI/2) -> lobes at -Z, tip at +Z
    const s = sx * 0.52;
    const shape2d = new THREE.Shape();
    shape2d.moveTo(0, -s * 0.92);
    shape2d.bezierCurveTo(s * 0.15, -s * 0.82, s * 1.02, -s * 0.20, s * 0.96, s * 0.36);
    shape2d.bezierCurveTo(s * 0.92, s * 0.84, s * 0.36, s * 0.98, 0, s * 0.52);
    shape2d.bezierCurveTo(-s * 0.36, s * 0.98, -s * 0.92, s * 0.84, -s * 0.96, s * 0.36);
    shape2d.bezierCurveTo(-s * 1.02, -s * 0.20, -s * 0.15, -s * 0.82, 0, -s * 0.92);
    shape2d.closePath();

    const sampled = shape2d.getSpacedPoints(36);
    // Remove duplicate closing vertex
    if (sampled.length > 1) sampled.pop();

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of sampled) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    const midX = (minX + maxX) * 0.5;
    const midY = (minY + maxY) * 0.5;
    // rotateX(-PI/2) maps (x, y) -> (x, -y) in XZ
    const centered: Array<[number, number]> = sampled.map((p) => [p.x - midX, midY - p.y]);
    const clean = ensurePositiveArea(centered);
    return ensurePositiveArea(offsetContourOutward(clean, 0.024 + clearance));
  }

  return ensurePositiveArea(pts);
}

/** Polar interior origin Z offset so heart rays never self-intersect at the top cleft */
function getTrayPolarOriginZ(cfg: TrayConfig): number {
  return cfg.shape === 'heart' ? cfg.halfD * 0.12 : 0;
}

/** Evaluates a smooth outer boundary point (x, z) for non-rectangular tray shapes at polar angle theta */
export function getTrayBoundaryPoint(
  theta: number,
  cfg: TrayConfig
): { x: number; z: number } {
  const shape = cfg.shape ?? 'rectangle';

  if (shape === 'round') {
    return {
      x: Math.cos(theta) * cfg.halfW,
      z: Math.sin(theta) * cfg.halfD,
    };
  }

  if (shape === 'hexagon') {
    // Pointy-left/right regular hexagon with soft silicone corner rounding
    const sector = Math.PI / 3;
    const localA = (((theta % sector) + sector) % sector) - sector * 0.5;
    // Exact flat-edge polar radius is cos(pi/6)/cos(localA); blend slightly with circle to round corners
    const rawR = Math.cos(Math.PI / 6) / Math.max(0.5, Math.cos(localA));
    const roundedR = rawR * 0.88 + 0.12;
    return {
      x: Math.cos(theta) * cfg.halfW * roundedR * 0.94,
      z: Math.sin(theta) * cfg.halfD * roundedR * 0.94,
    };
  }

  if (shape === 'flower') {
    // 6-petal lush silicone blossom silhouette (petals aligned at 0, 60, 120, 180, 240, 300 deg)
    const petal = 0.86 + 0.14 * Math.cos(6 * theta);
    return {
      x: Math.cos(theta) * cfg.halfW * petal,
      z: Math.sin(theta) * cfg.halfD * petal,
    };
  }

  if (shape === 'heart') {
    // Parametric smooth heart curve with rounded lobes at -Z (back) and point at +Z (toward glass)
    // Shift parameter so t = 0 is at the top cleft (-Z) and t = pi is at the bottom tip (+Z)
    const t = theta + Math.PI * 0.5;
    const sinT = Math.sin(t);
    const hx = 16 * sinT * sinT * sinT;
    const hz = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    // Normalize: hx in [-16, 16], hz in [-11.9, 17.0] -> centre vertically around +2.2
    const nx = hx / 16.0;
    let nz = (hz - 2.0) / 14.8;
    // Short, rounded point: a full-length one hangs over the glass and knocks falling pieces away
    if (nz > 0) nz = HEART_TIP * (1 - Math.pow(1 - Math.min(1, nz / 1.014), 1.5));
    return {
      x: nx * cfg.halfW,
      z: nz * cfg.halfD,
    };
  }

  // Fallback rectangle boundary
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const tx = Math.abs(c) > 1e-5 ? cfg.halfW / Math.abs(c) : 1e6;
  const tz = Math.abs(s) > 1e-5 ? cfg.halfD / Math.abs(s) : 1e6;
  const t = Math.min(tx, tz);
  return { x: c * t, z: s * t };
}

/** How far the heart's point reaches forward, as a share of the tray's half depth */
const HEART_TIP = 0.66;

/** Tests whether a local (x, z) point lies inside the tray's outer silhouette */
function isInsideTrayShape(x: number, z: number, cfg: TrayConfig, marginScale = 1.0): boolean {
  const shape = cfg.shape ?? 'rectangle';
  if (shape === 'rectangle') {
    return Math.abs(x) <= cfg.halfW * marginScale && Math.abs(z) <= cfg.halfD * marginScale;
  }

  const originZ = getTrayPolarOriginZ(cfg);
  const dx = x;
  const dz = z - originZ;
  const r = Math.hypot(dx, dz);
  if (r < 1e-5) return true;

  if (shape === 'heart') {
    // Sample boundary angle closest to (dx, dz) from heart origin
    const targetAng = Math.atan2(dz, dx);
    let bestR = 0;
    let bestDiff = 1e9;
    const steps = 64;
    for (let i = 0; i < steps; i++) {
      const th = (i / steps) * Math.PI * 2 - Math.PI;
      const bp = getTrayBoundaryPoint(th, cfg);
      const bx = bp.x;
      const bz = bp.z - originZ;
      const bAng = Math.atan2(bz, bx);
      let diff = Math.abs(bAng - targetAng);
      if (diff > Math.PI) diff = Math.PI * 2 - diff;
      if (diff < bestDiff) {
        bestDiff = diff;
        bestR = Math.hypot(bx, bz);
      }
    }
    return r <= bestR * marginScale;
  }

  const theta = Math.atan2(dz, dx);
  const bp = getTrayBoundaryPoint(theta, cfg);
  const boundR = Math.hypot(bp.x, bp.z - originZ);
  return r <= boundR * marginScale;
}

/** Computes local (cx, cz) centre for a cavity supporting grid, staggered, diagonal, chevron, radial, honeycomb, and heart layouts */
export function getCavityLocalOffset(
  col: number,
  row: number,
  cfg: TrayConfig
): { cx: number; cz: number } {
  const idx = row * cfg.cols + col;
  const total = cfg.cols * cfg.rows;

  if (cfg.layout === 'radial' || cfg.layout === 'honeycomb') {
    const ringR = cfg.spacingX;
    if (total <= 1) return { cx: 0, cz: 0 };
    if (total <= 6) {
      const a = (idx / total) * Math.PI * 2;
      return { cx: Math.cos(a) * ringR, cz: Math.sin(a) * ringR };
    }
    // Index 0 at centre; remaining cavities evenly spaced around the outer ring
    if (idx === 0) return { cx: 0, cz: 0 };
    const outerCount = total - 1;
    const angleOffset = cfg.layout === 'honeycomb' ? 0 : 0;
    const a = ((idx - 1) / outerCount) * Math.PI * 2 + angleOffset;
    return {
      cx: Math.cos(a) * ringR,
      cz: Math.sin(a) * ringR * (cfg.halfD / Math.max(0.01, cfg.halfW)),
    };
  }

  if (cfg.layout === 'heart') {
    // Curated symmetric 6-cavity (or 7-cavity) heart arrangement matching the heart silicone outline
    const w = cfg.halfW;
    const d = cfg.halfD;
    const heartSlots6: ReadonlyArray<[number, number]> = [
      [-0.43 * w, -0.56 * d], // Upper-left lobe
      [0.43 * w, -0.56 * d], // Upper-right lobe
      [-0.54 * w, -0.13 * d], // Mid-left
      [0.0, -0.13 * d], // Centre
      [0.54 * w, -0.13 * d], // Mid-right
      [0.0, 0.33 * d], // Lower tip
    ];
    const heartSlots7: ReadonlyArray<[number, number]> = [
      [-0.43 * w, -0.56 * d],
      [0.43 * w, -0.56 * d],
      [-0.56 * w, -0.14 * d],
      [0.0, -0.16 * d],
      [0.56 * w, -0.14 * d],
      [-0.21 * w, 0.27 * d],
      [0.21 * w, 0.27 * d],
    ];
    const slots = total >= 7 ? heartSlots7 : heartSlots6;
    const pt = slots[idx % slots.length];
    return { cx: pt[0], cz: pt[1] };
  }

  const colOffset = (cfg.cols - 1) * 0.5;
  const rowOffset = (cfg.rows - 1) * 0.5;
  let cx = (col - colOffset) * cfg.spacingX;
  let cz = (row - rowOffset) * cfg.spacingZ;

  if (cfg.layout === 'staggered' && cfg.rows > 1) {
    const staggerDir = row % 2 === 0 ? -1 : 1;
    cx += staggerDir * cfg.spacingX * 0.22;
  } else if (cfg.layout === 'diagonal') {
    cz += (col - colOffset) * 0.11;
  } else if (cfg.layout === 'chevron' && colOffset > 0) {
    const uAbs = Math.abs(col - colOffset) / colOffset;
    cz += (uAbs - 0.5) * 0.26;
  }

  return { cx, cz };
}

/** Precomputes exact per-slot cavity contours for every slot on the tray */
function buildCavitySlots(cfg: TrayConfig, ice?: IceConfig): CavitySlotData[] {
  const slots: CavitySlotData[] = [];
  const maxCount = ice ? ice.count : cfg.cols * cfg.rows;
  let idx = 0;
  for (let row = 0; row < cfg.rows && idx < maxCount; row++) {
    for (let col = 0; col < cfg.cols && idx < maxCount; col++) {
      const { cx, cz } = getCavityLocalOffset(col, row, cfg);
      const { shape, sx, sz } = resolveSlotShapeAndSize(col, row, idx, cfg, ice);
      const contour = buildSlotCavityContour(shape, sx, sz, 0.019);
      let boundR = 0;
      for (const [px, pz] of contour) {
        const r = Math.hypot(px, pz);
        if (r > boundR) boundR = r;
      }
      slots.push({ col, row, index: idx, cx, cz, shape, contour, boundR });
      idx++;
    }
  }
  return slots;
}

let heartOutline: { w: number; d: number; pts: Array<[number, number]> } | null = null;
/** Exact distance from the heart's origin to its outline in the direction (dx, dz) */
function heartReach(dx: number, dz: number, originZ: number, cfg: TrayConfig): number {
  if (!heartOutline || heartOutline.w !== cfg.halfW || heartOutline.d !== cfg.halfD) {
    const pts = Array.from({ length: 160 }, (_, i): [number, number] => {
      const p = getTrayBoundaryPoint((i / 160) * Math.PI * 2, cfg);
      return [p.x, p.z - originZ];
    });
    heartOutline = { w: cfg.halfW, d: cfg.halfD, pts };
  }
  const len = Math.hypot(dx, dz);
  const ux = dx / len;
  const uz = dz / len;
  const { pts } = heartOutline;
  let reach = 0;
  for (let i = 0, k = pts.length - 1; i < pts.length; k = i++) {
    const ex = pts[i][0] - pts[k][0];
    const ez = pts[i][1] - pts[k][1];
    const den = ux * ez - uz * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = (pts[k][0] * ez - pts[k][1] * ex) / den;
    const along = (pts[k][0] * uz - pts[k][1] * ux) / den;
    if (t > reach && along >= -1e-6 && along <= 1 + 1e-6) reach = t;
  }
  return Math.max(reach, 0.05);
}

/** Evaluates outer rim bevel factor at local (x, z) */
function evalOuterBevel(x: number, z: number, cfg: TrayConfig): number {
  const shape = cfg.shape ?? 'rectangle';
  if (shape === 'rectangle') {
    const edgeX = smoothstep(cfg.halfW - 0.10, cfg.halfW, Math.abs(x));
    const edgeZ = smoothstep(cfg.halfD - 0.10, cfg.halfD, Math.abs(z));
    return Math.max(edgeX, edgeZ);
  }
  const originZ = getTrayPolarOriginZ(cfg);
  const dx = x;
  const dz = z - originZ;
  const r = Math.hypot(dx, dz);
  if (r < 1e-5) return 0;
  if (shape === 'heart') return smoothstep(0.88, 1.0, r / heartReach(dx, dz, originZ, cfg));
  const theta = Math.atan2(dz, dx);
  const bp = getTrayBoundaryPoint(theta, cfg);
  const boundR = Math.hypot(bp.x, bp.z - originZ);
  const frac = boundR > 1e-5 ? r / boundR : 0;
  return smoothstep(0.88, 1.0, frac);
}

/** Analytical top and bottom height + AO profile using exact per-slot cavity contours */
function sampleTrayProfile(
  x: number,
  z: number,
  cfg: TrayConfig,
  slots: ReadonlyArray<CavitySlotData>,
  outerBevelOverride?: number
): { topY: number; botY: number; topAo: number } {
  const isRect = (cfg.shape ?? 'rectangle') === 'rectangle';
  const outerBevel =
    outerBevelOverride !== undefined ? outerBevelOverride : evalOuterBevel(x, z, cfg);

  // Subtle tactile grip ridges on left & right handle tabs (rectangular trays)
  const gripStart = cfg.halfW - 0.30;
  let gripBump = 0;
  if (
    isRect &&
    Math.abs(x) > gripStart &&
    Math.abs(x) < cfg.halfW - 0.08 &&
    Math.abs(z) < cfg.halfD * 0.56
  ) {
    const ridgeWave = Math.sin((Math.abs(x) - gripStart) * 58) * 0.5 + 0.5;
    gripBump =
      ridgeWave *
      0.016 *
      (1 - smoothstep(cfg.halfD * 0.42, cfg.halfD * 0.56, Math.abs(z)));
  }

  let topY = TRAY_TOP_Y + gripBump - outerBevel * 0.06;
  let botY = TRAY_TOP_Y - 0.10 - outerBevel * 0.01;
  let maxRecess = 0;

  for (let i = 0; i < slots.length; i++) {
    const slot = slots[i];
    const lx = x - slot.cx;
    const lz = z - slot.cz;
    const limit = slot.boundR + 0.07;
    if (Math.abs(lx) > limit || Math.abs(lz) > limit) continue;

    const dist = signedDistanceToContour(lx, lz, slot.contour);
    if (dist < 0.055) {
      // Crisp silicone cavity wall transition matching the sculpted rim collar
      const recess = 1 - smoothstep(-0.022, 0.024, dist);
      if (recess > maxRecess) maxRecess = recess;
      topY = Math.min(topY, TRAY_TOP_Y - recess * cfg.cavityDepth);

      const cup = 1 - smoothstep(-0.015, 0.048, dist);
      botY = Math.min(botY, TRAY_TOP_Y - 0.10 - cup * (cfg.cavityDepth - 0.03));
    }
  }

  botY = Math.min(botY, topY - 0.038);
  const topAo = 1.0 - maxRecess * 0.24;
  return { topY, botY, topAo };
}

/**
 * Appends sculpted silicone mould rim collars for every cavity slot directly into
 * the tray geometry buffers so every cavity has a razor-clean, shape-matched
 * raised silicone lip and recessed wall that deforms in lockstep with the tray.
 */
function appendCavityRimCollars(
  cfg: TrayConfig,
  slots: ReadonlyArray<CavitySlotData>,
  positions: number[],
  uvs: number[],
  colors: number[],
  indices: number[]
): void {
  const halfW = cfg.halfW;
  const halfD = cfg.halfD;

  // 5-ring smooth silicone rim profile:
  // deep inner wall -> upper inner edge -> subtle raised lip crest -> outer slope -> tucked skirt
  const rings: ReadonlyArray<{ offset: number; dy: number; ao: number }> = [
    { offset: -0.005, dy: -cfg.cavityDepth * 0.68, ao: 0.76 },
    { offset: 0.000, dy: -0.006, ao: 0.90 },
    { offset: 0.011, dy: 0.015, ao: 1.04 },
    { offset: 0.023, dy: 0.004, ao: 1.00 },
    { offset: 0.031, dy: -0.014, ao: 0.98 },
  ];
  const ringCount = rings.length;

  for (const slot of slots) {
    const contour = slot.contour;
    const n = contour.length;
    if (n < 3) continue;

    // Precompute miter-clamped outward normals along this cavity contour
    const normalsX = new Float32Array(n);
    const normalsZ = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const prev = contour[(i - 1 + n) % n];
      const curr = contour[i];
      const next = contour[(i + 1) % n];

      let e0x = curr[0] - prev[0];
      let e0z = curr[1] - prev[1];
      const l0 = Math.hypot(e0x, e0z) || 1;
      e0x /= l0;
      e0z /= l0;

      let e1x = next[0] - curr[0];
      let e1z = next[1] - curr[1];
      const l1 = Math.hypot(e1x, e1z) || 1;
      e1x /= l1;
      e1z /= l1;

      const n0x = e0z;
      const n0z = -e0x;
      const n1x = e1z;
      const n1z = -e1x;

      let bx = n0x + n1x;
      let bz = n0z + n1z;
      const bLen = Math.hypot(bx, bz);
      if (bLen < 1e-5) {
        bx = n0x;
        bz = n0z;
      } else {
        bx /= bLen;
        bz /= bLen;
      }

      const dot = Math.max(0.55, bx * n0x + bz * n0z);
      const miter = Math.min(1.38, 1 / dot);
      normalsX[i] = bx * miter;
      normalsZ[i] = bz * miter;
    }

    const baseVertex = positions.length / 3;

    for (let r = 0; r < ringCount; r++) {
      const spec = rings[r];
      // Cool-tinted subtle AO in recessed wall, crisp clean highlight on rim crest
      const cr = spec.ao < 1 ? spec.ao * 0.97 : spec.ao;
      const cg = spec.ao < 1 ? spec.ao * 0.985 : spec.ao;
      const cb = spec.ao < 1 ? Math.min(1, spec.ao * 1.015) : spec.ao;

      for (let i = 0; i < n; i++) {
        const wx = slot.cx + contour[i][0] + normalsX[i] * spec.offset;
        const wz = slot.cz + contour[i][1] + normalsZ[i] * spec.offset;
        const bevel = evalOuterBevel(wx, wz, cfg);
        const wy = TRAY_TOP_Y - bevel * 0.06 + spec.dy;

        positions.push(wx, wy, wz);
        uvs.push(0.5 + wx / (2 * halfW), 0.5 + wz / (2 * halfD));
        colors.push(cr, cg, cb);
      }
    }

    // Stitch consecutive profile rings (winding produces inward wall normals + upward/outward lip normals)
    for (let r = 0; r < ringCount - 1; r++) {
      const rowA = baseVertex + r * n;
      const rowB = baseVertex + (r + 1) * n;
      for (let i = 0; i < n; i++) {
        const next = (i + 1) % n;
        const a0 = rowA + i;
        const a1 = rowA + next;
        const b0 = rowB + i;
        const b1 = rowB + next;
        indices.push(a0, a1, b0);
        indices.push(a1, b1, b0);
      }
    }
  }
}

/**
 * Flexible JSON-configured silicone ice tray with real-time vertex deformation,
 * per-slot shape-matched cavity moulds, kinematic rigid-body colliders tracking
 * the deformed surface, and tactile grip-edge indicators.
 */
export class SiliconeTray {
  public readonly group: THREE.Group;
  public readonly mesh: THREE.Mesh;
  public readonly colliderHandles = new Set<number>();
  public readonly config: TrayConfig;
  public readonly iceConfig?: IceConfig;
  public readonly cavitySlots: ReadonlyArray<CavitySlotData>;

  private readonly world: RAPIER.World;
  private readonly geometry: THREE.BufferGeometry;
  private readonly siliconeMat: THREE.MeshPhysicalMaterial;
  private readonly depthMat: THREE.MeshDepthMaterial;
  private readonly deformUniforms: ReturnType<typeof createTrayDeformUniforms>;
  private readonly leftGripGlow: THREE.Mesh;
  private readonly rightGripGlow: THREE.Mesh;
  private readonly leftGripMat: THREE.MeshStandardMaterial;
  private readonly rightGripMat: THREE.MeshStandardMaterial;
  private readonly colliderPanels: TrayColliderPanel[] = [];

  private readonly restColor: THREE.Color;
  private readonly stressColor: THREE.Color;
  private readonly daySheenColor: THREE.Color;
  private readonly nightRestColor = new THREE.Color('#303744');
  private readonly nightStressColor = new THREE.Color('#424d61');
  private readonly nightSheenColor = new THREE.Color('#7c8da8');
  private readonly rimUniforms = {
    uNightMix: { value: 0 },
  };
  private readonly _dayColor = new THREE.Color();
  private readonly _nightColor = new THREE.Color();
  private nightModeAmount = 0;
  private lastStressBlend = 0;
  private lastEffort = 0;
  private readonly gripRestColor = new THREE.Color('#f7d6cb');
  private readonly gripSweetColor = new THREE.Color('#9de0d1');
  private readonly gripStressColor = new THREE.Color('#ff8972');
  private readonly gripRestEmissive = new THREE.Color('#f4a68e');
  private readonly gripSweetEmissive = new THREE.Color('#5ea89b');
  private readonly gripStressEmissive = new THREE.Color('#e85b42');

  // Scratch vectors/matrices to avoid per-frame allocations
  private readonly _p = new THREE.Vector3();
  private readonly _px = new THREE.Vector3();
  private readonly _pz = new THREE.Vector3();
  private readonly _tx = new THREE.Vector3();
  private readonly _tz = new THREE.Vector3();
  private readonly _n = new THREE.Vector3();
  private readonly _mat4 = new THREE.Matrix4();
  private readonly _localQuat = new THREE.Quaternion();
  private readonly _groupQuat = new THREE.Quaternion();
  private readonly _panelPos = new THREE.Vector3();
  private readonly _panelQuat = new THREE.Quaternion();
  private readonly _cavityPos = new THREE.Vector3();
  private readonly _cavityNormal = new THREE.Vector3();
  private readonly _cavityQuat = new THREE.Quaternion();

  constructor(world: RAPIER.World, config: TrayConfig, iceConfig?: IceConfig) {
    this.world = world;
    this.config = config;
    this.iceConfig = iceConfig;
    this.cavitySlots = buildCavitySlots(config, iceConfig);
    this.restColor = new THREE.Color(config.color);
    this.stressColor = new THREE.Color(config.stressColor);
    this.daySheenColor = new THREE.Color(config.sheenColor);

    this.group = new THREE.Group();
    this.group.position.copy(TRAY_BASE_POS);
    this.group.rotation.x = TRAY_BASE_PITCH;

    this.geometry = this.buildTrayGeometry();
    this.deformUniforms = createTrayDeformUniforms(config.halfW, config.halfD, TRAY_TOP_Y);

    this.siliconeMat = new THREE.MeshPhysicalMaterial({
      color: this.restColor.clone(),
      vertexColors: true,
      roughness: 0.50,
      metalness: 0.0,
      envMapIntensity: 0.92,
      clearcoat: 0.14,
      clearcoatRoughness: 0.46,
      sheen: 0.42,
      sheenRoughness: 0.58,
      sheenColor: this.daySheenColor.clone(),
      // No `transmission`: any value above 0 makes three.js draw the whole scene a second time.
    });
    this.siliconeMat.customProgramCacheKey = () => 'silicone-tray-rim-v2-gpu';
    this.siliconeMat.onBeforeCompile = (shader) => {
      injectTrayDeform(shader, this.deformUniforms);
      shader.uniforms.uNightMix = this.rimUniforms.uNightMix;
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uNightMix;`
        )
        .replace(
          '#include <opaque_fragment>',
          `{
            vec3 trayViewDir = normalize(vViewPosition);
            float ndv = clamp(dot(normal, trayViewDir), 0.0, 1.0);
            float fresnel = pow(1.0 - ndv, 2.6);
            float topCatch = smoothstep(0.15, 0.92, normal.y);
            float nightMix = uNightMix;
            vec3 rimTint = mix(vec3(0.75, 0.80, 0.88), vec3(0.42, 0.50, 0.64), nightMix);
            float rimStrength = mix(0.025, 0.14, nightMix);
            float topLift = mix(0.0, 0.042, nightMix) * topCatch;
            outgoingLight += rimTint * (fresnel * rimStrength + topLift);
          }
          #include <opaque_fragment>`
        );
    };

    this.mesh = new THREE.Mesh(this.geometry, this.siliconeMat);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.name = 'SiliconeTrayMesh';
    this.mesh.frustumCulled = false; // bounds don't follow the GPU deformation
    this.depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
    this.depthMat.customProgramCacheKey = () => 'silicone-tray-depth';
    this.depthMat.onBeforeCompile = (shader) => injectTrayDeform(shader, this.deformUniforms);
    this.mesh.customDepthMaterial = this.depthMat;
    this.group.add(this.mesh);

    // Tactile grip-edge accent strips on left & right handle tabs
    const isRectTray = (config.shape ?? 'rectangle') === 'rectangle';
    const gripLen = isRectTray
      ? Math.min(0.76, config.halfD * 1.15)
      : Math.min(0.42, config.halfD * 0.44);
    const gripGeo = new THREE.CapsuleGeometry(0.032, gripLen, 6, 12);
    gripGeo.rotateX(Math.PI / 2);

    this.leftGripMat = new THREE.MeshStandardMaterial({
      color: this.gripRestColor.clone(),
      emissive: this.gripRestEmissive.clone(),
      emissiveIntensity: 0.18,
      roughness: 0.45,
    });
    this.rightGripMat = this.leftGripMat.clone();

    this.leftGripGlow = new THREE.Mesh(gripGeo, this.leftGripMat);
    this.rightGripGlow = new THREE.Mesh(gripGeo, this.rightGripMat);
    this.group.add(this.leftGripGlow, this.rightGripGlow);

    // Build overlapping kinematic slab colliders matching the deformed silicone tray silhouette
    const panelCols = 5;
    const panelRows = isRectTray ? 3 : 5;
    const panelHalfX = config.halfW / panelCols + (isRectTray ? 0.028 : 0.015);
    const panelHalfY = 0.10;
    const panelHalfZ = config.halfD / panelRows + (isRectTray ? 0.028 : 0.015);

    for (let iz = 0; iz < panelRows; iz++) {
      const lz = (((iz + 0.5) / panelRows) * 2 - 1) * (config.halfD - 0.04);
      for (let ix = 0; ix < panelCols; ix++) {
        const lx = (((ix + 0.5) / panelCols) * 2 - 1) * (config.halfW - 0.04);
        if (!isRectTray && !isInsideTrayShape(lx, lz, config, 0.94)) {
          continue;
        }
        // No invisible ledge toward the glass: the blocks must end where the silicone does
        if (!isRectTray && lz > 0 && !isInsideTrayShape(lx, lz + panelHalfZ * 0.7, config)) {
          continue;
        }
        const ly = -panelHalfY;

        const body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
        const colDesc = RAPIER.ColliderDesc.cuboid(panelHalfX, panelHalfY, panelHalfZ)
          .setFriction(0.45)
          .setRestitution(0.28)
          .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
        const collider = world.createCollider(colDesc, body);
        this.colliderHandles.add(collider.handle);
        this.colliderPanels.push({ lx, ly, lz, body });
      }
    }

    const zeroDeform: TrayDeformState = {
      twist: 0,
      bend: 0,
      tiltX: 0,
      tiltZ: 0,
      effort: 0,
      snapSpeed: 0,
    };
    this.group.updateMatrixWorld(true);
    this.syncColliderPanels(zeroDeform, true);
    this.updateGripIndicators(zeroDeform, 0, false, 0);
  }

  /** Slab with exact cavity outlines, plus the sculpted rim collars */
  private buildTrayGeometry(): THREE.BufferGeometry {
    const cfg = this.config;
    const { halfW, halfD } = cfg;
    const isRect = (cfg.shape ?? 'rectangle') === 'rectangle';
    const raw: Array<[number, number]> = [];
    if (isRect) {
      const r = 0.16;
      const corners: Array<[number, number]> = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
      corners.forEach(([sx, sz], q) => {
        for (let k = 0; k <= 8; k++) {
          const a = (q + k / 8) * Math.PI * 0.5;
          raw.push([sx * (halfW - r) + Math.cos(a) * r, sz * (halfD - r) + Math.sin(a) * r]);
        }
      });
    } else {
      for (let i = 0; i < 160; i++) {
        const p = getTrayBoundaryPoint((i / 160) * Math.PI * 2, cfg);
        raw.push([p.x, p.z]);
      }
    }
    // Drop near-duplicate points (the heart tip bunches them up), then even out the spacing
    const spaced = raw.filter((p, i) => {
      const q = raw[(i + raw.length - 1) % raw.length];
      return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.004;
    });
    const boundary = ensurePositiveArea(subdivideContour(spaced, 0.06));

    const cavities = this.cavitySlots.map((slot) =>
      subdivideContour(slot.contour, 0.035).map(
        ([x, z]): [number, number] => [x + slot.cx, z + slot.cz]
      )
    );
    const detail: Array<[number, number]> = [];
    if (isRect) {
      for (const side of [-1, 1]) {
        for (let x = halfW - 0.3; x <= halfW - 0.1; x += 0.0136) {
          for (let z = -halfD * 0.56; z <= halfD * 0.56; z += halfD * 0.07) detail.push([side * x, z]);
        }
      }
    }

    const { positions, uvs, colors, indices } = buildTraySlab({
      boundary,
      radialCentreZ: isRect ? undefined : getTrayPolarOriginZ(cfg),
      cavities,
      detail,
      halfW,
      halfD,
      sample: (x, z) => sampleTrayProfile(x, z, cfg, this.cavitySlots),
      offset: offsetContourOutward,
    });
    appendCavityRimCollars(cfg, this.cavitySlots, positions, uvs, colors, indices);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }

  private deformLocalPoint(
    rx: number,
    ry: number,
    rz: number,
    deform: TrayDeformState,
    out: THREE.Vector3
  ): THREE.Vector3 {
    const u = rx / this.config.halfW;
    const v = rz / this.config.halfD;

    const flare = Math.min(0.055, deform.effort * 0.042);
    const flareScale = 1 + flare * Math.max(0, (ry - (TRAY_TOP_Y - 0.14)) / 0.3);

    const bendAngle = deform.bend;
    const xScaled = rx * (1 - 0.085 * bendAngle * bendAngle) * flareScale;
    const yArch = ry - bendAngle * (u * u) * 0.46 + bendAngle * 0.12;
    const zScaled = rz * (1 + Math.abs(bendAngle) * 0.04 * (1 - u * u)) * flareScale;

    const twistAngle = u * deform.twist;
    const cosT = Math.cos(twistAngle);
    const sinT = Math.sin(twistAngle);
    const yTwisted = yArch * cosT - zScaled * sinT;
    const zTwisted = yArch * sinT + zScaled * cosT;

    const saddleY = -deform.twist * u * v * 0.08;

    return out.set(xScaled, yTwisted + saddleY, zTwisted);
  }

  public applyDeformation(
    deform: TrayDeformState,
    timeSec: number,
    isGrabbing: boolean,
    grabSide: number,
    snapImmediate = false
  ): void {
    const overStress = Math.max(0, deform.effort - this.config.sweetMax);
    const tremor = overStress > 0 ? Math.min(0.012, overStress * 0.022) : 0;
    const tremorX = tremor > 0 ? Math.sin(timeSec * 68) * tremor : 0;
    const tremorY = tremor > 0 ? Math.cos(timeSec * 82) * tremor * 0.7 : 0;

    this.group.rotation.x = TRAY_BASE_PITCH + deform.tiltX;
    this.group.rotation.z = deform.tiltZ;
    this.group.position.set(
      TRAY_BASE_POS.x + tremorX,
      TRAY_BASE_POS.y + Math.sin(timeSec * 1.6) * 0.015 - Math.abs(deform.bend) * 0.04 + tremorY,
      TRAY_BASE_POS.z
    );

    // The bend/twist runs in the vertex shader: no CPU vertex work and no buffer uploads.
    this.deformUniforms.uTrayFlex.value.set(deform.twist, deform.bend, deform.effort);

    const stressBlend = Math.min(1, overStress * 1.6);
    this.lastStressBlend = stressBlend;
    this.lastEffort = deform.effort;
    this.updateSiliconeAppearance(stressBlend, deform.effort);

    this.group.updateMatrixWorld(true);
    this.syncColliderPanels(deform, snapImmediate);
    this.updateGripIndicators(deform, timeSec, isGrabbing, grabSide);
  }

  private updateSiliconeAppearance(stressBlend: number, effort: number): void {
    const n = this.nightModeAmount;
    this.rimUniforms.uNightMix.value = n;
    this._dayColor.lerpColors(this.restColor, this.stressColor, stressBlend * 0.55);
    const daySheen = 0.42 + Math.min(0.38, effort * 0.28);
    if (n <= 0.001) {
      this.siliconeMat.color.copy(this._dayColor);
      this.siliconeMat.roughness = 0.50;
      this.siliconeMat.envMapIntensity = 0.92;
      this.siliconeMat.clearcoat = 0.14;
      this.siliconeMat.sheen = daySheen;
      this.siliconeMat.sheenColor.copy(this.daySheenColor);
      return;
    }
    this._nightColor.lerpColors(this.nightRestColor, this.nightStressColor, stressBlend * 0.55);
    this.siliconeMat.color.lerpColors(this._dayColor, this._nightColor, n);
    this.siliconeMat.roughness = THREE.MathUtils.lerp(0.50, 0.48, n);
    this.siliconeMat.envMapIntensity = THREE.MathUtils.lerp(0.92, 1.0, n);
    this.siliconeMat.clearcoat = THREE.MathUtils.lerp(0.14, 0.12, n);
    const nightSheen = 0.34 + Math.min(0.22, effort * 0.18);
    this.siliconeMat.sheen = THREE.MathUtils.lerp(daySheen, nightSheen, n);
    this.siliconeMat.sheenColor.lerpColors(this.daySheenColor, this.nightSheenColor, n);
  }

  public setNightModeAmount(amount: number): void {
    const t = THREE.MathUtils.clamp(amount, 0, 1);
    if (Math.abs(this.nightModeAmount - t) < 0.001 && t !== 0 && t !== 1) return;
    this.nightModeAmount = t;
    this.updateSiliconeAppearance(this.lastStressBlend, this.lastEffort);
  }

  private computeDeformedSurfaceTransform(
    lx: number,
    ly: number,
    lz: number,
    deform: TrayDeformState,
    outPos: THREE.Vector3,
    outQuat: THREE.Quaternion,
    outNormal?: THREE.Vector3
  ): void {
    const eps = 0.06;
    this.deformLocalPoint(lx, ly, lz, deform, this._p);
    this.deformLocalPoint(lx + eps, ly, lz, deform, this._px);
    this.deformLocalPoint(lx, ly, lz + eps, deform, this._pz);

    this._tx.subVectors(this._px, this._p).normalize();
    this._tz.subVectors(this._pz, this._p).normalize();
    this._n.crossVectors(this._tz, this._tx).normalize();
    this._tz.crossVectors(this._tx, this._n).normalize();

    this._mat4.makeBasis(this._tx, this._n, this._tz);
    this._localQuat.setFromRotationMatrix(this._mat4);

    outPos.copy(this._p).applyMatrix4(this.group.matrixWorld);
    this.group.getWorldQuaternion(this._groupQuat);
    outQuat.copy(this._groupQuat).multiply(this._localQuat);

    if (outNormal) {
      outNormal.copy(this._n).applyQuaternion(this._groupQuat).normalize();
    }
  }

  private syncColliderPanels(deform: TrayDeformState, snapImmediate: boolean): void {
    for (const panel of this.colliderPanels) {
      this.computeDeformedSurfaceTransform(
        panel.lx,
        panel.ly,
        panel.lz,
        deform,
        this._panelPos,
        this._panelQuat
      );
      if (snapImmediate) {
        panel.body.setTranslation(
          { x: this._panelPos.x, y: this._panelPos.y, z: this._panelPos.z },
          false
        );
        panel.body.setRotation(
          {
            x: this._panelQuat.x,
            y: this._panelQuat.y,
            z: this._panelQuat.z,
            w: this._panelQuat.w,
          },
          false
        );
      } else {
        panel.body.setNextKinematicTranslation({
          x: this._panelPos.x,
          y: this._panelPos.y,
          z: this._panelPos.z,
        });
        panel.body.setNextKinematicRotation({
          x: this._panelQuat.x,
          y: this._panelQuat.y,
          z: this._panelQuat.z,
          w: this._panelQuat.w,
        });
      }
    }
  }

  private updateGripIndicators(
    deform: TrayDeformState,
    timeSec: number,
    isGrabbing: boolean,
    grabSide: number
  ): void {
    const pulse = isGrabbing ? 0.55 : 0.16 + (Math.sin(timeSec * 3.0) * 0.5 + 0.5) * 0.24;
    const inSweet =
      deform.effort >= this.config.sweetMin && deform.effort <= this.config.sweetMax;
    const overStress = deform.effort > this.config.sweetMax;

    const targetColor = overStress
      ? this.gripStressColor
      : inSweet
        ? this.gripSweetColor
        : this.gripRestColor;
    const targetEmissive = overStress
      ? this.gripStressEmissive
      : inSweet
        ? this.gripSweetEmissive
        : this.gripRestEmissive;

    this.leftGripMat.color.copy(targetColor);
    this.leftGripMat.emissive.copy(targetEmissive);
    this.rightGripMat.color.copy(targetColor);
    this.rightGripMat.emissive.copy(targetEmissive);

    const stressBoost = overStress ? 0.88 + Math.sin(timeSec * 36) * 0.18 : inSweet ? 0.68 : 0.72;

    const isRect = (this.config.shape ?? 'rectangle') === 'rectangle';
    const leftBound = isRect
      ? { x: -this.config.halfW, z: 0 }
      : getTrayBoundaryPoint(Math.PI, this.config);
    const rightBound = isRect
      ? { x: this.config.halfW, z: 0 }
      : getTrayBoundaryPoint(0, this.config);
    const inset = isRect ? 0.05 : 0.08;

    this.deformLocalPoint(leftBound.x + inset, TRAY_TOP_Y - 0.01, leftBound.z, deform, this._p);
    this.leftGripGlow.position.copy(this._p);
    this.leftGripGlow.rotation.x = -deform.twist;
    this.leftGripMat.emissiveIntensity = isGrabbing && grabSide <= 0 ? stressBoost : pulse;

    this.deformLocalPoint(rightBound.x - inset, TRAY_TOP_Y - 0.01, rightBound.z, deform, this._p);
    this.rightGripGlow.position.copy(this._p);
    this.rightGripGlow.rotation.x = deform.twist;
    this.rightGripMat.emissiveIntensity = isGrabbing && grabSide >= 0 ? stressBoost : pulse;
  }

  public getCavityTransform(col: number, row: number, deform: TrayDeformState): CavityTransform {
    const { cx, cz } = getCavityLocalOffset(col, row, this.config);
    const cy = TRAY_TOP_Y - this.config.cavityDepth * 0.36;

    this.computeDeformedSurfaceTransform(
      cx,
      cy,
      cz,
      deform,
      this._cavityPos,
      this._cavityQuat,
      this._cavityNormal
    );

    const uNorm = THREE.MathUtils.clamp(cx / Math.max(0.01, this.config.halfW), -1, 1);
    const vNorm = THREE.MathUtils.clamp(cz / Math.max(0.01, this.config.halfD), -1, 1);
    const absTwist = Math.abs(deform.twist);
    const absBend = Math.abs(deform.bend);

    const diagBoost = Math.max(0, Math.sign(deform.twist) * uNorm * vNorm) * 0.12;
    const edgeFactor = Math.abs(uNorm) > 0.35 ? 1.06 : 0.94;
    const centerBendFactor = Math.abs(uNorm) <= 0.35 ? 1.12 : 0.96;

    const localStrain =
      Math.hypot((absTwist / 0.72) * edgeFactor, (absBend / 0.56) * centerBendFactor) + diagBoost;

    return {
      worldPos: this._cavityPos,
      worldNormal: this._cavityNormal,
      worldQuat: this._cavityQuat,
      localStrain,
    };
  }

  public dispose(): void {
    for (const panel of this.colliderPanels) {
      this.world.removeRigidBody(panel.body);
    }
    this.colliderPanels.length = 0;
    this.colliderHandles.clear();

    this.geometry.dispose();
    this.siliconeMat.dispose();
    this.depthMat.dispose();
    this.leftGripGlow.geometry.dispose();
    this.leftGripMat.dispose();
    this.rightGripMat.dispose();
  }
}
