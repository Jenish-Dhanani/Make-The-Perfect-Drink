import * as THREE from 'three';
import Delaunator from './delaunator';

export type Pt = [number, number];
export interface ProfileSample {
  topY: number;
  botY: number;
  topAo: number;
}
export interface TraySlabInput {
  /** Outer silhouette, positive signed area in (x, z) */
  boundary: ReadonlyArray<Pt>;
  /** For curved trays: centre z to scale the rim towards (keeps sharp tips clean). Omit for rectangles. */
  radialCentreZ?: number;
  /** Cavity outlines in tray space, positive signed area */
  cavities: ReadonlyArray<ReadonlyArray<Pt>>;
  /** Extra interior points, e.g. where the grip ridges need detail */
  detail: ReadonlyArray<Pt>;
  halfW: number;
  halfD: number;
  sample: (x: number, z: number) => ProfileSample;
  offset: (pts: ReadonlyArray<Pt>, d: number) => Pt[];
}
export interface MeshBuffers {
  positions: number[];
  uvs: number[];
  colors: number[];
  indices: number[];
}

const TOP_RINGS = [-0.024, -0.014, -0.005, 0.005, 0.015, 0.026];
const BOTTOM_RINGS = [-0.016, 0.004, 0.024, 0.05];
const EDGE_INSETS = [0.1, 0.07, 0.04, 0.016, 0];
const EDGE_SCALES = [0.88, 0.92, 0.955, 0.982, 1];

function inside(x: number, z: number, poly: ReadonlyArray<Pt>): boolean {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) hit = !hit;
  }
  return hit;
}

function boundsOf(p: ReadonlyArray<Pt>): [number, number, number, number] {
  let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
  for (const [x, z] of p) {
    a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, z); d = Math.max(d, z);
  }
  return [a, b, c, d];
}

/**
 * Builds the tray slab with vertices placed exactly along every cavity outline, so cavity edges
 * are smooth. (A regular grid cuts across the outlines and leaves stair-steps.)
 */
export function buildTraySlab(input: TraySlabInput): MeshBuffers {
  const out: MeshBuffers = { positions: [], uvs: [], colors: [], indices: [] };
  const { halfW, halfD, sample, offset } = input;

  const buildSide = (top: boolean): number[] => {
    const rings = top ? TOP_RINGS : BOTTOM_RINGS;
    const add = (x: number, z: number): number => {
      const s = sample(x, z);
      const ao = s.topAo;
      out.positions.push(x, top ? s.topY : s.botY, z);
      out.uvs.push(0.5 + x / (2 * halfW), 0.5 + z / (2 * halfD));
      if (!top) out.colors.push(0.88, 0.89, 0.91);
      else if (ao < 1) out.colors.push(ao * 0.97, ao * 0.985, Math.min(1, ao * 1.015));
      else out.colors.push(1, 1, 1);
      return out.positions.length / 3 - 1;
    };
    const tri = (a: number, b: number, c: number): void => {
      // (x, z) with positive area faces -Y, so flip for the top side
      const p = out.positions;
      const area =
        (p[b * 3] - p[a * 3]) * (p[c * 3 + 2] - p[a * 3 + 2]) -
        (p[b * 3 + 2] - p[a * 3 + 2]) * (p[c * 3] - p[a * 3]);
      if (area > 0 === top) out.indices.push(a, c, b);
      else out.indices.push(a, b, c);
    };
    const band = (a: number[], b: number[]): void => {
      for (let i = 0; i < a.length; i++) {
        const j = (i + 1) % a.length;
        tri(a[i], b[i], a[j]);
        tri(a[j], b[i], b[j]);
      }
    };

    const pts: Pt[] = [];
    const ids: number[] = [];
    const seed = (p: Pt, id: number): void => {
      pts.push(p);
      ids.push(id);
    };

    let edge: number[] = [];
    let innerEdge: Pt[] = [];
    EDGE_INSETS.forEach((d, k) => {
      const cz = input.radialCentreZ;
      const ring =
        cz === undefined
          ? offset(input.boundary, -d)
          : input.boundary.map(([x, z]): Pt => [x * EDGE_SCALES[k], cz + (z - cz) * EDGE_SCALES[k]]);
      const cur = ring.map(([x, z]) => add(x, z));
      if (k === 0) {
        innerEdge = ring;
        ring.forEach((p, i) => seed(p, cur[i]));
      } else band(edge, cur);
      edge = cur;
    });

    const holes = input.cavities.map((c) => {
      let prev: number[] = [];
      let floor: Pt[] = [];
      let lip: Pt[] = [];
      rings.forEach((d, k) => {
        const ring = offset(c, d);
        const cur = ring.map(([x, z]) => add(x, z));
        if (k === 0) floor = ring;
        if (k === 0 || k === rings.length - 1) ring.forEach((p, i) => seed(p, cur[i]));
        if (k === rings.length - 1) lip = ring;
        if (k > 0) band(prev, cur);
        prev = cur;
      });
      return { floor, lip, box: boundsOf(lip) };
    });

    // Light interior grid so the slab bends smoothly
    const fixed = pts.length;
    const tryAdd = (x: number, z: number, gap: number): void => {
      if (!inside(x, z, innerEdge)) return;
      for (const h of holes) {
        if (x < h.box[0] || x > h.box[1] || z < h.box[2] || z > h.box[3]) continue;
        if (inside(x, z, h.lip) && !inside(x, z, h.floor)) return;
      }
      for (let i = 0; i < fixed; i++) {
        const dx = pts[i][0] - x;
        const dz = pts[i][1] - z;
        if (dx * dx + dz * dz < gap * gap) return;
      }
      seed([x, z], add(x, z));
    };
    if (top) for (const [x, z] of input.detail) tryAdd(x, z, 0.02);
    const step = 0.09;
    for (let x = -halfW; x <= halfW; x += step) {
      for (let z = -halfD * 1.1; z <= halfD * 1.1; z += step) tryAdd(x, z, 0.036);
    }

    const t = (Delaunator.from(pts) as unknown as { triangles: Uint32Array }).triangles;
    for (let i = 0; i < t.length; i += 3) {
      const [a, b, c] = [t[i], t[i + 1], t[i + 2]];
      const x = (pts[a][0] + pts[b][0] + pts[c][0]) / 3;
      const z = (pts[a][1] + pts[b][1] + pts[c][1]) / 3;
      if (!inside(x, z, innerEdge)) continue;
      let wall = false;
      for (const h of holes) {
        if (x < h.box[0] || x > h.box[1] || z < h.box[2] || z > h.box[3]) continue;
        if (inside(x, z, h.lip) && !inside(x, z, h.floor)) {
          wall = true;
          break;
        }
      }
      if (!wall) tri(ids[a], ids[b], ids[c]);
    }
    return edge;
  };

  const topEdge = buildSide(true);
  const botEdge = buildSide(false);
  for (let i = 0; i < topEdge.length; i++) {
    const j = (i + 1) % topEdge.length;
    out.indices.push(topEdge[i], topEdge[j], botEdge[i], topEdge[j], botEdge[j], botEdge[i]);
  }
  return out;
}

/** Shared uniforms for the GPU version of SiliconeTray.deformLocalPoint() */
export function createTrayDeformUniforms(halfW: number, halfD: number, topY: number) {
  return {
    uTrayFlex: { value: new THREE.Vector3() }, // twist, bend, effort
    uTrayDims: { value: new THREE.Vector3(halfW, halfD, topY) },
  };
}
export type TrayDeformUniforms = ReturnType<typeof createTrayDeformUniforms>;

const DEFORM_GLSL = /* glsl */ `
uniform vec3 uTrayFlex;
uniform vec3 uTrayDims;
vec3 trayDeform(vec3 r) {
  float u = r.x / uTrayDims.x;
  float v = r.z / uTrayDims.y;
  float bend = uTrayFlex.y;
  float flare = 1.0 + min(0.055, uTrayFlex.z * 0.042) * max(0.0, (r.y - (uTrayDims.z - 0.14)) / 0.3);
  float x = r.x * (1.0 - 0.085 * bend * bend) * flare;
  float y = r.y - bend * u * u * 0.46 + bend * 0.12;
  float z = r.z * (1.0 + abs(bend) * 0.04 * (1.0 - u * u)) * flare;
  float a = u * uTrayFlex.x;
  float c = cos(a);
  float s = sin(a);
  return vec3(x, y * c - z * s - uTrayFlex.x * u * v * 0.08, y * s + z * c);
}
vec3 trayDeformNormal(vec3 r, vec3 n) {
  vec3 p = trayDeform(r);
  vec3 jx = trayDeform(r + vec3(0.01, 0.0, 0.0)) - p;
  vec3 jy = trayDeform(r + vec3(0.0, 0.01, 0.0)) - p;
  vec3 jz = trayDeform(r + vec3(0.0, 0.0, 0.01)) - p;
  return normalize(cross(jy, jz) * n.x + cross(jz, jx) * n.y + cross(jx, jy) * n.z);
}
`;

/** Injects the tray bend/twist into a material's vertex shader. Keep in sync with deformLocalPoint(). */
export function injectTrayDeform(
  shader: { uniforms: Record<string, THREE.IUniform>; vertexShader: string },
  uniforms: TrayDeformUniforms
): void {
  Object.assign(shader.uniforms, uniforms);
  shader.vertexShader =
    DEFORM_GLSL +
    shader.vertexShader
      .replace(
        '#include <beginnormal_vertex>',
        '#include <beginnormal_vertex>\n objectNormal = trayDeformNormal(position, objectNormal);'
      )
      .replace('#include <begin_vertex>', 'vec3 transformed = trayDeform(position);');
}
