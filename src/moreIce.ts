import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import type { ExtraShape, IceConfig } from './types';

/**
 * Extra ice shapes. Each one is a drawing in a unit square (x right, y up, about -0.5..0.5) that
 * gives the chunky body, the matching tray pocket and the physics hull, plus small raised details.
 * To add a shape: add its id to ExtraShape in types.ts and one entry here.
 */
type P = [number, number];
interface Parts {
  /** Raised detail: `h` is how far above and below the body it reaches, both faces get it */
  dome(hex: string, x: number, y: number, rx: number, ry?: number, h?: number, rot?: number): void;
  line(hex: string, a: P, b: P, w: number): void;
  slab(hex: string, outline: P[], thick: number): void;
}
interface ExtraDef {
  name: string;
  piece: string;
  /** 'ice' is clear or jewel ice, 'fruit' is solid coloured ice */
  look: 'ice' | 'fruit';
  colors: string[];
  tray: string;
  flight: 'standard' | 'half_lime' | 'strawberry' | 'watermelon' | 'starfruit';
  thick: number;
  bevel?: number;
  facet?: boolean;
  outline: () => P[];
  /** Body outline when it differs from the full silhouette */
  body?: () => P[];
  geo?: (s: number, h: number) => THREE.BufferGeometry;
  details?: (p: Parts) => void;
}

const TAU = Math.PI * 2;
/** Outline of overlapping circles [x, y, r], as seen from a point inside them all */
function blob(circles: number[][], ox = 0, oy = 0, n = 84): P[] {
  const rad: number[] = [];
  for (let i = 0; i < n; i++) {
    const dx = Math.cos((i / n) * TAU);
    const dy = Math.sin((i / n) * TAU);
    let far = 0.02;
    for (const [cx, cy, r] of circles) {
      const b = (cx - ox) * dx + (cy - oy) * dy;
      const disc = b * b - ((cx - ox) ** 2 + (cy - oy) ** 2 - r * r);
      if (disc >= 0) far = Math.max(far, b + Math.sqrt(disc));
    }
    rad.push(far);
  }
  return rad.map((_, i): P => {
    const r = (rad[(i + n - 1) % n] + rad[i] * 2 + rad[(i + 1) % n]) / 4;
    return [ox + Math.cos((i / n) * TAU) * r, oy + Math.sin((i / n) * TAU) * r];
  });
}
/** Polygon with rounded corners */
function rounded(pts: P[], r: number): P[] {
  const out: P[] = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const [p, c, q] = [pts[(i + n - 1) % n], pts[i], pts[(i + 1) % n]];
    const dp = Math.hypot(p[0] - c[0], p[1] - c[1]);
    const dq = Math.hypot(q[0] - c[0], q[1] - c[1]);
    const k = Math.min(r, dp * 0.45, dq * 0.45);
    const a: P = [c[0] + ((p[0] - c[0]) * k) / dp, c[1] + ((p[1] - c[1]) * k) / dp];
    const b: P = [c[0] + ((q[0] - c[0]) * k) / dq, c[1] + ((q[1] - c[1]) * k) / dq];
    for (let t = 0; t <= 4; t++) {
      const u = t / 4;
      const w = 1 - u;
      out.push([w * w * a[0] + 2 * w * u * c[0] + u * u * b[0], w * w * a[1] + 2 * w * u * c[1] + u * u * b[1]]);
    }
  }
  return out;
}
const smooth = (pts: P[], n: number): P[] =>
  new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'centripetal')
    .getPoints(n)
    .slice(0, -1)
    .map((v): P => [v.x, v.y]);
const turn = (x: number, y: number, a: number): P => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];

const PINEAPPLE = blob([[0, -0.14, 0.3], [0, -0.2, 0.3]], 0, -0.17);
const LEAVES: P[] = rounded([[-0.1, 0.05], [-0.27, 0.24], [-0.13, 0.25], [-0.17, 0.42], [-0.05, 0.34], [0, 0.5], [0.05, 0.34], [0.17, 0.42], [0.13, 0.25], [0.27, 0.24], [0.1, 0.05]], 0.03);
const INK = '#2a1a3a';
const CREAM = '#fff4e2';

export const EXTRA: Record<ExtraShape, ExtraDef> = {
  snowflake: {
    name: 'Snowflake', piece: 'snowflakes', look: 'ice', colors: ['#d8f4ff', '#c7e9ff', '#e8f9ff'], tray: '#5b8ec4', flight: 'starfruit', thick: 0.5, bevel: 0.05,
    outline: () => {
      const arm: P[] = [[0.17, -0.055], [0.26, -0.055], [0.32, -0.16], [0.4, -0.12], [0.37, -0.055], [0.5, -0.05], [0.5, 0.05], [0.37, 0.055], [0.4, 0.12], [0.32, 0.16], [0.26, 0.055], [0.17, 0.055]];
      return rounded(Array.from({ length: 6 }, (_, k) => arm.map(([x, y]) => turn(x, y, (k * TAU) / 6 + Math.PI / 6))).flat(), 0.02);
    },
    details: (p) => {
      for (let k = 0; k < 6; k++) p.line('#ffffff', turn(0.06, 0, (k * TAU) / 6 + Math.PI / 6), turn(0.42, 0, (k * TAU) / 6 + Math.PI / 6), 0.022);
      p.dome('#ffffff', 0, 0, 0.07);
    },
  },
  moon: {
    name: 'Moon', piece: 'moons', look: 'fruit', colors: ['#4aa8ff', '#8f6bff', '#3fd0e8'], tray: '#4b4a8f', flight: 'watermelon', thick: 0.56,
    outline: () => {
      const pts: P[] = [];
      for (let i = 0; i <= 26; i++) { const a = 0.92 + (i / 26) * (TAU - 1.84) ; pts.push([Math.cos(a) * 0.5, Math.sin(a) * 0.5]); }
      for (let i = 1; i < 16; i++) { const a = -2.02 - (i / 16) * (TAU - 4.04); pts.push([0.4 + Math.cos(a) * 0.42, Math.sin(a) * 0.42]); }
      return smooth(pts, 64);
    },
    details: (p) => {
      for (let i = 0; i < 5; i++) { const a = Math.PI + 0.75 - i * 0.16; const b = a - 0.16; p.line(INK, [-0.25 + Math.cos(a) * 0.075, 0.1 + Math.sin(a) * 0.075], [-0.25 + Math.cos(b + 0) * 0.075, 0.1 + Math.sin(b) * 0.075], 0.016); }
      p.dome(CREAM, -0.16, 0.33, 0.045); p.dome(CREAM, -0.3, -0.16, 0.055); p.dome(CREAM, -0.08, -0.35, 0.04);
    },
  },
  blossom: {
    name: 'Blossom', piece: 'blossoms', look: 'fruit', colors: ['#ff6fae', '#c77dff', '#ff8a5c'], tray: '#6fae7c', flight: 'starfruit', thick: 0.48,
    outline: () => blob(Array.from({ length: 5 }, (_, k) => [...turn(0.27, 0, (k * TAU) / 5 + TAU / 4), 0.215]).concat([[0, 0, 0.22]])),
    details: (p) => {
      for (let k = 0; k < 5; k++) { const a = (k * TAU) / 5 + TAU / 4; p.line(CREAM, turn(0.15, 0, a), turn(0.33, 0, a), 0.018); }
      p.dome('#ffd23f', 0, 0, 0.125, 0.125, 0.09);
    },
  },
  donut: {
    name: 'Donut', piece: 'donuts', look: 'fruit', colors: ['#ff5fa2', '#7a5cff', '#22c7b8'], tray: '#e2a35c', flight: 'half_lime', thick: 0.62,
    outline: () => blob([[0, 0, 0.5]], 0, 0, 40),
    geo: (s, h) => {
      const g = new THREE.TorusGeometry(s * 0.325, s * 0.175, 10, 28);
      g.scale(1, 1, h / (s * 0.35));
      return g;
    },
    details: (p) => {
      const c = ['#ffffff', '#ffe14d', '#6ff0ff', '#ffffff', '#ffb02e'];
      for (let k = 0; k < 13; k++) { const a = k * 2.399; const r = 0.27 + ((k * 7) % 5) * 0.028; const m = turn(r, 0, a); const d = turn(0.032, 0, k * 1.7); p.line(c[k % 5], [m[0] - d[0], m[1] - d[1]], [m[0] + d[0], m[1] + d[1]], 0.021); }
    },
  },
  bear: {
    name: 'Bear', piece: 'bears', look: 'fruit', colors: ['#ff4f5e', '#2fc46b', '#ff9a2e', '#3fa9ff'], tray: '#c98a5a', flight: 'standard', thick: 0.6,
    outline: () => blob([[0, -0.06, 0.4], [-0.31, 0.29, 0.165], [0.31, 0.29, 0.165], [0.08, -0.08, 0.4], [-0.08, -0.08, 0.4]]),
    details: (p) => {
      p.dome(CREAM, 0, -0.17, 0.17, 0.125, 0.07); p.dome(INK, 0, -0.115, 0.06, 0.042, 0.105);
      p.dome(INK, -0.17, 0.05, 0.043, 0.052); p.dome(INK, 0.17, 0.05, 0.043, 0.052);
      p.dome(CREAM, -0.31, 0.3, 0.085); p.dome(CREAM, 0.31, 0.3, 0.085);
    },
  },
  paw: {
    name: 'Paw', piece: 'paws', look: 'fruit', colors: ['#8a63ff', '#29b8d8', '#ff7a9c'], tray: '#8d7bb8', flight: 'standard', thick: 0.54,
    outline: () => blob([[0, -0.16, 0.32], [-0.12, -0.18, 0.3], [0.12, -0.18, 0.3], [-0.36, 0.09, 0.14], [-0.14, 0.31, 0.16], [0.14, 0.31, 0.16], [0.36, 0.09, 0.14], [0, 0.1, 0.3]]),
    details: (p) => {
      p.dome(CREAM, 0, -0.17, 0.19, 0.15, 0.06); p.dome(CREAM, -0.11, -0.24, 0.1, 0.09, 0.055); p.dome(CREAM, 0.11, -0.24, 0.1, 0.09, 0.055);
      p.dome(CREAM, -0.35, 0.09, 0.07, 0.09); p.dome(CREAM, 0.35, 0.09, 0.07, 0.09); p.dome(CREAM, -0.14, 0.31, 0.075, 0.1); p.dome(CREAM, 0.14, 0.31, 0.075, 0.1);
    },
  },
  fish: {
    name: 'Fish', piece: 'fish', look: 'fruit', colors: ['#ff7a2f', '#2f9bff', '#ff4f8b'], tray: '#36b5a2', flight: 'standard', thick: 0.54,
    outline: () => smooth([[-0.5, 0], [-0.4, 0.17], [-0.2, 0.28], [0.04, 0.25], [0.22, 0.1], [0.36, 0.24], [0.49, 0.27], [0.43, 0], [0.49, -0.27], [0.36, -0.24], [0.22, -0.1], [0.04, -0.25], [-0.2, -0.28], [-0.4, -0.17]], 72),
    details: (p) => {
      p.dome('#ffffff', -0.29, 0.07, 0.075, 0.075, 0.06); p.dome(INK, -0.305, 0.07, 0.04, 0.04, 0.085);
      for (const [x, h] of [[-0.12, 0.19], [0.03, 0.17]]) { p.line(CREAM, [x, h], [x + 0.035, 0], 0.026); p.line(CREAM, [x + 0.035, 0], [x, -h], 0.026); }
      for (const y of [0.13, 0, -0.13]) p.line(CREAM, [0.33, y * 0.8], [0.4, y * 1.1], 0.016);
    },
  },
  shell: {
    name: 'Seashell', piece: 'seashells', look: 'fruit', colors: ['#ff8f70', '#ff6fae', '#5cc8ff'], tray: '#d9a85f', flight: 'watermelon', thick: 0.5,
    outline: () => {
      const pts: P[] = [[-0.17, -0.44], [0.17, -0.44], [0.17, -0.31]];
      for (let i = 0; i <= 42; i++) { const u = i / 42; const a = 0.38 + u * (Math.PI - 0.76); const r = 0.72 + 0.045 * Math.abs(Math.sin(u * Math.PI * 7)); pts.push([Math.cos(a) * r * 0.68, -0.32 + Math.sin(a) * r]); }
      pts.push([-0.17, -0.31]);
      return rounded(pts, 0.015);
    },
    details: (p) => { for (let i = 0; i < 6; i++) { const a = 0.38 + ((i + 1) / 7) * (Math.PI - 0.76); p.line(CREAM, [Math.cos(a) * 0.09, -0.3 + Math.sin(a) * 0.1], [Math.cos(a) * 0.45, -0.32 + Math.sin(a) * 0.63], 0.02); } },
  },
  butterfly: {
    name: 'Butterfly', piece: 'butterflies', look: 'fruit', colors: ['#3f8cff', '#ff5c93', '#9b5cff'], tray: '#7fb84c', flight: 'starfruit', thick: 0.46,
    outline: () => blob([[-0.27, 0.17, 0.225], [0.27, 0.17, 0.225], [-0.21, -0.2, 0.185], [0.21, -0.2, 0.185], [0, 0, 0.13]], 0, 0, 96),
    details: (p) => {
      p.line(INK, [0, 0.2], [0, -0.24], 0.045); p.dome(INK, 0, 0.24, 0.058);
      for (const s of [-1, 1]) { p.dome(CREAM, 0.29 * s, 0.19, 0.1); p.dome('#ffd23f', 0.22 * s, -0.21, 0.075); p.dome(CREAM, 0.38 * s, 0.04, 0.032); }
    },
  },
  crown: {
    name: 'Crown', piece: 'crowns', look: 'fruit', colors: ['#7b3ff2', '#e0325c', '#1f8fe0'], tray: '#4f8f86', flight: 'standard', thick: 0.56,
    outline: () => rounded([[-0.41, -0.36], [0.41, -0.36], [0.5, 0.26], [0.235, 0.03], [0, 0.4], [-0.235, 0.03], [-0.5, 0.26]], 0.05),
    details: (p) => {
      p.line(CREAM, [-0.35, -0.25], [0.35, -0.25], 0.03);
      p.dome('#6ff0ff', 0, -0.06, 0.075, 0.095, 0.07); p.dome('#ffffff', -0.24, -0.09, 0.05); p.dome('#ffffff', 0.24, -0.09, 0.05);
      p.dome('#ffffff', 0, 0.31, 0.045); p.dome('#ffffff', -0.43, 0.18, 0.04); p.dome('#ffffff', 0.43, 0.18, 0.04);
    },
  },
  pineapple: {
    name: 'Pineapple', piece: 'pineapples', look: 'fruit', colors: ['#ff9420', '#ffab1f'], tray: '#3f9f8c', flight: 'strawberry', thick: 0.62,
    outline: () => blob([[0, -0.14, 0.3], [0, -0.2, 0.3], [0, 0.18, 0.17], [-0.17, 0.27, 0.08], [0.17, 0.27, 0.08], [0, 0.38, 0.11]]),
    body: () => PINEAPPLE,
    details: (p) => {
      p.slab('#27a820', LEAVES, 0.4);
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const x = (i + (j & 1) / 2) * 0.125; const y = -0.17 + j * 0.1; if (Math.hypot(x, (y + 0.17) * 0.9) < 0.235) p.dome('#c9551a', x, y, 0.024, 0.03); }
    },
  },
  emerald: {
    name: 'Emerald Gem', piece: 'emeralds', look: 'ice', colors: ['#18d66b', '#ff3b7f', '#3fa2ff'], tray: '#4f6f8f', flight: 'standard', thick: 0.78, facet: true,
    outline: () => [[-0.24, -0.5], [0.24, -0.5], [0.4, -0.34], [0.4, 0.34], [0.24, 0.5], [-0.24, 0.5], [-0.4, 0.34], [-0.4, -0.34]],
    geo: (s, h) => {
      // Step cut: flat table, two sloping rings, widest girdle, two rings back in underneath
      const base = EXTRA.emerald.outline();
      const rings: Array<[number, number]> = [[0.56, 0.5], [0.8, 0.34], [1, 0.08], [0.86, -0.2], [0.5, -0.5]];
      const v: number[] = [];
      const at = (r: number, i: number): number[] => { const [k, z] = rings[r]; const [x, y] = base[(i + 8) % 8]; return [x * k * s, y * k * s, z * h]; };
      for (let i = 0; i < 8; i++) {
        v.push(0, 0, rings[0][1] * h, ...at(0, i), ...at(0, i + 1));
        for (let r = 0; r < 4; r++) v.push(...at(r, i), ...at(r + 1, i), ...at(r + 1, i + 1), ...at(r, i), ...at(r + 1, i + 1), ...at(r, i + 1));
        v.push(0, 0, rings[4][1] * h, ...at(4, i + 1), ...at(4, i));
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
      g.computeVertexNormals();
      return g;
    },
  },
};
export const EXTRA_IDS = Object.keys(EXTRA) as ExtraShape[];
export const isExtra = (s: string): s is ExtraShape => s in EXTRA;

/** Which extra shape sits in a tray slot, or null when the tray holds one of the original treats */
export function extraAt(ice: IceConfig, index: number): ExtraShape | null {
  if (ice.shape === 'assorted') return ice.mix?.[index % ice.mix.length] ?? 'snowflake';
  return isExtra(ice.shape) ? ice.shape : null;
}

/** Tray pocket: a slightly simplified outline in (x, z), so narrow gaps never fold the silicone */
export function extraPocket(id: ExtraShape, s: number, gap: number): P[] {
  const pts = EXTRA[id].outline();
  const n = 60;
  const far = new Array<number>(n).fill(0.14);
  for (let i = 0; i < n; i++) {
    const dx = Math.cos((i / n) * TAU);
    const dy = Math.sin((i / n) * TAU);
    for (let k = 0; k < pts.length; k++) {
      const [ax, ay] = pts[k];
      const [bx, by] = pts[(k + 1) % pts.length];
      const den = dx * (by - ay) - dy * (bx - ax);
      if (Math.abs(den) < 1e-7) continue;
      const t = (ax * (by - ay) - ay * (bx - ax)) / den;
      const u = (ax * dy - ay * dx) / den;
      if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6) far[i] = Math.max(far[i], t);
    }
  }
  const wide = far.map((_, i) => Math.max(far[(i + n - 1) % n], far[i], far[(i + 1) % n]));
  return wide.map((_, i): P => {
    const r = ((wide[(i + n - 1) % n] + wide[i] * 2 + wide[(i + 1) % n]) / 4) * s + gap;
    return [Math.cos((i / n) * TAU) * r, -Math.sin((i / n) * TAU) * r];
  });
}

/** Points for the physics hull */
export function extraHull(id: ExtraShape, s: number, h: number): Float32Array {
  const out: number[] = [];
  for (const [x, y] of EXTRA[id].outline()) {
    out.push(x * s * 0.97, h * 0.32, -y * s * 0.97, x * s * 0.97, -h * 0.32, -y * s * 0.97);
    out.push(x * s * 0.84, h * 0.5, -y * s * 0.84, x * s * 0.84, -h * 0.5, -y * s * 0.84);
  }
  return new Float32Array(out);
}

export interface ExtraGeometry {
  body: THREE.BufferGeometry;
  /** All raised details in one coloured mesh, so a piece costs two draws at most */
  details: THREE.BufferGeometry | null;
}
const toShape = (pts: P[], s: number): THREE.Shape => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x * s, y * s)));

export function buildExtraGeometry(
  id: ExtraShape,
  s: number,
  merge: (g: THREE.BufferGeometry[]) => THREE.BufferGeometry
): ExtraGeometry {
  const def = EXTRA[id];
  const h = def.thick * s;
  const slabGeo = (pts: P[], thick: number, bevel: number): THREE.BufferGeometry => {
    const raw = new THREE.ExtrudeGeometry(toShape(pts, s), {
      depth: thick - bevel * 2, steps: 1, bevelEnabled: true, bevelSegments: 3, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel,
    });
    raw.translate(0, 0, -(thick - bevel * 2) / 2);
    const out = toCreasedNormals(raw, 0.85);
    raw.dispose();
    return out;
  };
  const body = def.geo ? def.geo(s, h) : slabGeo((def.body ?? def.outline)(), h, (def.bevel ?? 0.11) * s);
  body.rotateX(-Math.PI / 2);

  const groups = new Map<string, THREE.BufferGeometry[]>();
  const add = (hex: string, g: THREE.BufferGeometry): void => {
    g.rotateX(-Math.PI / 2);
    groups.set(hex, [...(groups.get(hex) ?? []), g]);
  };
  def.details?.({
    dome: (hex, x, y, rx, ry = rx, up = 0.045, rot = 0) => {
      for (const side of [1, -1]) {
        const g = new THREE.SphereGeometry(1, 10, 6);
        g.scale(rx * s, ry * s, up * s * 1.6);
        g.rotateZ(rot);
        g.translate(x * s, y * s, side * (h / 2 - up * s * 0.6));
        add(hex, g);
      }
    },
    line: (hex, a, b, w) => {
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * s;
      for (const side of [1, -1]) {
        const g = new THREE.CapsuleGeometry(w * s, len, 2, 6);
        g.rotateZ(Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2);
        g.translate(((a[0] + b[0]) / 2) * s, ((a[1] + b[1]) / 2) * s, side * (h / 2 - w * s * 0.25));
        add(hex, g);
      }
    },
    slab: (hex, pts, thick) => add(hex, slabGeo(pts, thick * s, 0.03 * s)),
  });
  if (!groups.size) return { body, details: null };
  const colors: number[] = [];
  const parts = [...groups].map(([hex, g]) => {
    const geo = merge(g);
    const c = new THREE.Color(hex);
    for (let i = geo.getAttribute('position').count; i > 0; i--) colors.push(c.r, c.g, c.b);
    return geo;
  });
  const details = merge(parts);
  details.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return { body, details };
}

/** The body is the piece itself; details are its children, so golden, rainbow and surprise ice keep working */
export function buildExtraMesh(geo: ExtraGeometry, bodyMat: THREE.Material, detailMat: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(geo.body, bodyMat);
  m.castShadow = true;
  m.receiveShadow = true;
  if (geo.details) m.add(new THREE.Mesh(geo.details, detailMat));
  return m;
}
