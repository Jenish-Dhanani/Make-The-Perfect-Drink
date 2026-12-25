import * as THREE from 'three';

/**
 * The drink's surface: one unbroken sheet, moved by a small live wave simulation inside the glass.
 * Ice pushes it down, the water it displaces rises around it as a soft crown, falls back and ripples away.
 * Because it is a single height map clipped to the glass, it cannot tear, overlap itself or leave the glass.
 */
const N = 46; // simulation cells across the glass
const RINGS = 26;
export const EDGE = 64; // points around the wall, shared with the side of the drink
const WAVE = 1.9; // wave speed, world units per second
const DROPS = 34;
const HIDDEN = new THREE.Matrix4().makeScale(0, 0, 0);

export interface WaterGlass {
  center: THREE.Vector3;
  height: number;
  liquidSurfaceY: number;
  velX: number;
  velZ: number;
  getInnerRadiusAtY(localY: number): number;
}
interface Drop {
  p: THREE.Vector3;
  v: THREE.Vector3;
  r: number;
  wait: number;
  on: boolean;
}
type Look = Record<'uColor' | 'uFoamColor' | 'uTime' | 'uRainbowMix' | 'uNightMix', THREE.IUniform>;

export class DrinkSurface {
  /** Unit disc; the glass code scales it to the wall. Heights are world units. */
  readonly geometry = new THREE.BufferGeometry();
  readonly drops: THREE.InstancedMesh;
  /** Height of the surface along the wall, so the side of the drink rises and falls with it */
  readonly edge = { value: new Float32Array(EDGE) };

  private h = new Float32Array(N * N);
  private v = new Float32Array(N * N);
  private readonly lap = new Float32Array(N * N);
  private readonly cells: number[] = [];
  private readonly inside = new Uint8Array(N * N);
  private readonly pos: THREE.BufferAttribute;
  private readonly nor: THREE.BufferAttribute;
  private readonly list: Drop[] = [];
  private readonly dropGeo = new THREE.IcosahedronGeometry(1, 2);
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly s = new THREE.Vector3();
  private readonly dir = new THREE.Vector3();
  private readonly up = new THREE.Vector3(0, 1, 0);
  private readonly center = new THREE.Vector3();
  private radius = 0.7;
  private room = 0.4;
  private surfaceY = 1;
  private lastVx = 0;
  private lastVz = 0;
  private still = false;
  private cursor = 0;

  constructor(look: Look, dropColor: THREE.IUniform = look.uColor) {
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = ((i + 0.5) / N) * 2 - 1;
      const z = ((j + 0.5) / N) * 2 - 1;
      if (x * x + z * z <= 1.0) {
        this.inside[j * N + i] = 1;
        this.cells.push(j * N + i);
      }
    }
    const count = 1 + RINGS * EDGE;
    const p = new Float32Array(count * 3);
    for (let r = 1; r <= RINGS; r++) for (let k = 0; k < EDGE; k++) {
      const at = (1 + (r - 1) * EDGE + k) * 3;
      const rad = r / RINGS;
      p[at] = Math.cos((k / EDGE) * Math.PI * 2) * rad;
      p[at + 2] = Math.sin((k / EDGE) * Math.PI * 2) * rad;
    }
    const n = new Float32Array(count * 3);
    for (let i = 1; i < n.length; i += 3) n[i] = 1;
    const idx: number[] = [];
    for (let k = 0; k < EDGE; k++) idx.push(0, 1 + ((k + 1) % EDGE), 1 + k);
    for (let r = 1; r < RINGS; r++) for (let k = 0; k < EDGE; k++) {
      const a0 = 1 + (r - 1) * EDGE + k;
      const a1 = 1 + (r - 1) * EDGE + ((k + 1) % EDGE);
      idx.push(a0, a1, a0 + EDGE, a1, a1 + EDGE, a0 + EDGE);
    }
    this.pos = new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage);
    this.nor = new THREE.BufferAttribute(n, 3).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.pos);
    this.geometry.setAttribute('normal', this.nor);
    this.geometry.setIndex(idx);
    this.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 2);

    this.drops = new THREE.InstancedMesh(
      this.dropGeo,
      new THREE.ShaderMaterial({
        uniforms: { uColor: dropColor, uFoamColor: look.uFoamColor, uTime: look.uTime, uRainbowMix: look.uRainbowMix, uNightMix: look.uNightMix },
        vertexShader: `varying vec3 vW; varying vec3 vN;
          void main() { vec4 p = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = p.xyz; vN = mat3(modelMatrix) * mat3(instanceMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }`,
        fragmentShader: `uniform vec3 uColor; uniform vec3 uFoamColor; uniform float uTime; uniform float uRainbowMix; uniform float uNightMix; varying vec3 vW; varying vec3 vN;
          ${JEWEL}
          void main() {
            vec3 V = normalize(cameraPosition - vW), N = normalize(vN); float nv = max(dot(N, V), 0.0);
            vec3 base = mix(uColor, jewel(0.86 + vW.x * 0.4 + uTime * 0.045) * 1.08, uRainbowMix);
            vec3 neon = pow(max(base / max(0.02, max(base.r, max(base.g, base.b))), vec3(0.001)), vec3(2.1)) * 0.85;
            vec3 col = mix(pow(max(base, vec3(0.001)), vec3(1.45)) * 1.12, neon, uNightMix);
            base = mix(base, neon, uNightMix);
            col *= 0.86 + 0.28 * (dot(N, normalize(vec3(0.42, 0.84, 0.34))) * 0.5 + 0.5);
            col = mix(col, mix(base, vec3(1.0), 0.25), pow(1.0 - nv, 2.0) * 0.6);
            col += pow(max(dot(N, normalize(normalize(vec3(0.42, 0.84, 0.34)) + V)), 0.0), 60.0) * 0.9;
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      }),
      DROPS
    );
    this.drops.frustumCulled = false;
    this.drops.name = 'DrinkDrops';
    for (let i = 0; i < DROPS; i++) {
      this.list.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), r: 0, wait: 0, on: false });
      this.drops.setMatrixAt(i, HIDDEN);
    }
  }

  /** Soft limits: water never climbs out of the glass or drops through the ice */
  private shape(h: number): number {
    return h > 0 ? this.room * Math.tanh(h / this.room) : 0.2 * Math.tanh(h / 0.2);
  }
  /** Raw height at a point of the unit disc */
  private sample(x: number, z: number): number {
    const k = Math.hypot(x, z);
    const f = k > 0.965 ? 0.965 / k : 1;
    const fx = THREE.MathUtils.clamp((x * f * 0.5 + 0.5) * N - 0.5, 0, N - 1.001);
    const fz = THREE.MathUtils.clamp((z * f * 0.5 + 0.5) * N - 0.5, 0, N - 1.001);
    const i = Math.floor(fx);
    const j = Math.floor(fz);
    let sum = 0;
    let w = 0;
    for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) {
      const c = (j + b) * N + i + a;
      if (!this.inside[c]) continue;
      const g = (a ? fx - i : 1 - fx + i) * (b ? fz - j : 1 - fz + j) + 1e-4;
      sum += this.h[c] * g;
      w += g;
    }
    return w ? sum / w : 0;
  }
  /** Height above the resting level at a world position */
  heightAt(wx: number, wz: number): number {
    return this.shape(this.sample((wx - this.center.x) / this.radius, (wz - this.center.z) / this.radius));
  }

  /** Something enters the water: it opens a hollow and the displaced water rises around it */
  hit(wx: number, wz: number, power: number): void {
    const cx = THREE.MathUtils.clamp((wx - this.center.x) / this.radius, -0.72, 0.72);
    const cz = THREE.MathUtils.clamp((wz - this.center.z) / this.radius, -0.72, 0.72);
    const s = 0.165 / this.radius;
    const a = Math.random() * 6.28;
    let net = 0;
    for (const c of this.cells) {
      const x = (((c % N) + 0.5) / N) * 2 - 1 - cx;
      const z = ((Math.floor(c / N) + 0.5) / N) * 2 - 1 - cz;
      const q = (x * x + z * z) / (2 * s * s);
      if (q > 7) continue;
      const t = Math.atan2(z, x);
      // A few broad lobes, so the crown looks poured and not stamped
      const lobes = 1 + (q > 1 ? 0.3 * Math.sin(t * 5 + a) + 0.16 * Math.sin(t * 3 - a * 2) : 0);
      const dv = -(1 - q) * Math.exp(-q) * lobes * 5.8 * power;
      this.v[c] += dv;
      net += dv;
    }
    net /= this.cells.length;
    for (const c of this.cells) this.v[c] -= net;
    this.still = false;
    // A handful of drops leave the top of the crown a moment later
    const count = Math.round(2 + power * 4);
    for (let i = 0; i < count; i++) {
      const t = a + ((i + Math.random() * 0.5) / count) * 6.28;
      const d = this.take();
      d.wait = 0.1 + Math.random() * 0.07;
      d.r = 0.011 + Math.random() ** 2 * 0.02;
      d.p.set(this.center.x + (cx + Math.cos(t) * s * 1.7) * this.radius, 0, this.center.z + (cz + Math.sin(t) * s * 1.7) * this.radius);
      d.v.set(Math.cos(t) * 0.25, 1.1 + Math.random() * 1.0 * power, Math.sin(t) * 0.25);
    }
  }

  /** A floating piece moving up or down keeps nudging the water around it */
  push(wx: number, wz: number, vy: number, dt: number): void {
    if (Math.abs(vy) < 0.05) return;
    const cx = (wx - this.center.x) / this.radius;
    const cz = (wz - this.center.z) / this.radius;
    const s = 0.16 / this.radius;
    const k = THREE.MathUtils.clamp(vy, -2, 2) * dt * 5;
    const reach = Math.ceil(s * 2.2 * N * 0.5);
    const ci = Math.round((cx * 0.5 + 0.5) * N - 0.5);
    const cj = Math.round((cz * 0.5 + 0.5) * N - 0.5);
    for (let j = Math.max(0, cj - reach); j <= Math.min(N - 1, cj + reach); j++) for (let i = Math.max(0, ci - reach); i <= Math.min(N - 1, ci + reach); i++) {
      const x = ((i + 0.5) / N) * 2 - 1 - cx;
      const z = ((j + 0.5) / N) * 2 - 1 - cz;
      const q = (x * x + z * z) / (2 * s * s);
      if (this.inside[j * N + i]) this.v[j * N + i] += k * (1 - q) * Math.exp(-q);
    }
    this.still = false;
  }

  private take(): Drop {
    const d = this.list[this.cursor];
    this.cursor = (this.cursor + 1) % DROPS;
    d.on = true;
    return d;
  }

  clear(): void {
    this.h.fill(0);
    this.v.fill(0);
    this.still = false;
    this.list.forEach((d, i) => {
      d.on = false;
      this.drops.setMatrixAt(i, HIDDEN);
    });
    this.drops.instanceMatrix.needsUpdate = true;
  }

  step(dt: number, g: WaterGlass, radius: number): void {
    this.center.copy(g.center);
    this.radius = radius;
    this.surfaceY = g.liquidSurfaceY;
    this.room = THREE.MathUtils.clamp(g.center.y + g.height - g.liquidSurfaceY - 0.05, 0.08, 0.44);
    // A sliding glass makes the drink lean
    const ax = THREE.MathUtils.clamp((g.velX - this.lastVx) / Math.max(dt, 0.001), -6, 6);
    const az = THREE.MathUtils.clamp((g.velZ - this.lastVz) / Math.max(dt, 0.001), -6, 6);
    this.lastVx = g.velX;
    this.lastVz = g.velZ;
    if (Math.abs(ax) + Math.abs(az) > 0.02) this.still = false;
    if (!this.still) {
      this.waves(dt, ax, az);
      this.mesh();
    }
    this.stepDrops(dt, g);
  }

  private waves(dt: number, ax: number, az: number): void {
    const { h, v, lap, cells, inside } = this;
    const dx = (2 * this.radius) / N;
    const sub = 2;
    const t = dt / sub;
    const k = Math.min(0.46, ((WAVE * t) / dx) ** 2) / t;
    const damp = Math.exp(-2.1 * t);
    let peak = 0;
    for (let n = 0; n < sub; n++) {
      let mean = 0;
      for (const c of cells) {
        const o = h[c];
        // Walls reflect: a missing neighbour counts as level with this cell
        lap[c] = (inside[c - 1] ? h[c - 1] : o) + (inside[c + 1] ? h[c + 1] : o) + (inside[c - N] ? h[c - N] : o) + (inside[c + N] ? h[c + N] : o) - 4 * o;
        mean += o;
      }
      mean /= cells.length;
      for (const c of cells) v[c] = (v[c] + lap[c] * k) * damp;
      // Thickness of the drink: rounds off anything sharper than a drop
      for (const c of cells) {
        const o = v[c];
        lap[c] = (inside[c - 1] ? v[c - 1] : o) + (inside[c + 1] ? v[c + 1] : o) + (inside[c - N] ? v[c - N] : o) + (inside[c + N] ? v[c + N] : o) - 4 * o;
      }
      for (const c of cells) {
        const x = ((c % N) + 0.5) / N - 0.5;
        const z = (Math.floor(c / N) + 0.5) / N - 0.5;
        v[c] += lap[c] * 0.1 - (ax * x + az * z) * t * 0.9;
        h[c] = THREE.MathUtils.clamp(h[c] + v[c] * t - mean * 0.2, -0.5, 0.9);
        peak = Math.max(peak, Math.abs(h[c]), Math.abs(v[c]) * 0.1);
      }
    }
    if (peak < 0.0006) {
      h.fill(0);
      v.fill(0);
      this.still = true;
    }
  }

  private mesh(): void {
    const p = this.pos.array as Float32Array;
    const n = this.nor.array as Float32Array;
    const e = 1.4 / N;
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i];
      const z = p[i + 2];
      p[i + 1] = this.shape(this.sample(x, z));
      const gx = (this.shape(this.sample(x + e, z)) - this.shape(this.sample(x - e, z))) / (2 * e * this.radius);
      const gz = (this.shape(this.sample(x, z + e)) - this.shape(this.sample(x, z - e))) / (2 * e * this.radius);
      const l = 1 / Math.sqrt(gx * gx + 1 + gz * gz);
      n[i] = -gx * l;
      n[i + 1] = l;
      n[i + 2] = -gz * l;
    }
    const rim = 1 + (RINGS - 1) * EDGE;
    for (let k = 0; k < EDGE; k++) this.edge.value[k] = p[(rim + k) * 3 + 1];
    this.pos.needsUpdate = true;
    this.nor.needsUpdate = true;
  }

  private stepDrops(dt: number, g: WaterGlass): void {
    let dirty = false;
    this.list.forEach((d, i) => {
      if (!d.on) return;
      dirty = true;
      if (d.wait > 0) {
        d.wait -= dt;
        if (d.wait <= 0) d.p.y = this.surfaceY + Math.max(0.02, this.heightAt(d.p.x, d.p.z));
        return;
      }
      d.v.y -= 9.81 * dt;
      d.p.addScaledVector(d.v, dt);
      // The wall, carried straight up past the rim, so a splash drop always falls back into the drink
      const wall = g.getInnerRadiusAtY(Math.min(g.height, d.p.y - g.center.y)) - d.r - 0.02;
      const x = d.p.x - g.center.x;
      const z = d.p.z - g.center.z;
      const r = Math.hypot(x, z);
      if (r > wall) {
        const nx = x / r;
        const nz = z / r;
        d.p.x = g.center.x + nx * wall;
        d.p.z = g.center.z + nz * wall;
        const out = d.v.x * nx + d.v.z * nz;
        if (out > 0) {
          d.v.x -= nx * out * 1.35;
          d.v.z -= nz * out * 1.35;
        }
      }
      if (d.v.y < 0 && d.p.y < this.surfaceY + this.heightAt(d.p.x, d.p.z)) {
        d.on = false;
        this.push(d.p.x, d.p.z, -2, 0.012 + d.r * 0.5);
      }
      if (!d.on) {
        this.drops.setMatrixAt(i, HIDDEN);
        return;
      }
      const speed = d.v.length();
      const long = 1 + Math.min(0.7, speed * 0.2);
      this.q.setFromUnitVectors(this.up, this.dir.copy(d.v).divideScalar(Math.max(0.001, speed)));
      this.drops.setMatrixAt(i, this.m.compose(d.p, this.q, this.s.set(d.r / Math.sqrt(long), d.r * long, d.r / Math.sqrt(long))));
    });
    if (dirty) this.drops.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    this.geometry.dispose();
    this.dropGeo.dispose();
    (this.drops.material as THREE.Material).dispose();
    this.drops.dispose();
  }
}

export const JEWEL = /* glsl */ `
  vec3 jewel(float t) {
    float p = fract(t);
    vec3 a = vec3(0.012, 0.70, 1.0), b = vec3(0.045, 0.13, 1.0), c = vec3(0.40, 0.04, 0.98), d = vec3(1.0, 0.03, 0.40), e = vec3(1.0, 0.50, 0.02);
    if (p < 0.22) return mix(a, b, smoothstep(0.0, 0.22, p));
    if (p < 0.46) return mix(b, c, smoothstep(0.22, 0.46, p));
    if (p < 0.72) return mix(c, d, smoothstep(0.46, 0.72, p));
    if (p < 0.90) return mix(d, e, smoothstep(0.72, 0.90, p));
    return mix(e, a, smoothstep(0.90, 1.0, p));
  }`;

/** Makes the top of the drink's side wall follow the waves, so side and surface stay one body */
export function followWaves(
  shader: { uniforms: Record<string, THREE.IUniform>; vertexShader: string },
  edge: THREE.IUniform,
  /** GLSL expression, 0 = stays put, 1 = moves with the surface */
  amount: string
): void {
  shader.uniforms.uEdge = edge;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>
      uniform float uEdge[${EDGE}];
      float waveAt(vec3 p) {
        float a = fract(atan(p.z, p.x) / 6.2831853 + 1.0) * ${EDGE}.0; int i = int(a) % ${EDGE}; int j = (i + 1) % ${EDGE};
        return mix(uEdge[i], uEdge[j], fract(a));
      }`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      transformed.y += (waveAt(position) + 0.020) * (${amount});`);
}
