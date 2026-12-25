import * as THREE from 'three';

const W = 2 * Math.PI * 3.9; // wobbles per second
/** How a soft piece leans, stretches and squashes. Works on the finished picture only: the physics stays the same, so aim and difficulty do too. */
export class Wobble {
  private e = 0;
  private ve = 0;
  private x = 0;
  private vx = 0;
  private z = 0;
  private vz = 0;
  private lx = 0;
  private ly = 0;
  private lz = 0;
  private held = 1;

  constructor(mesh: THREE.Object3D, private readonly half: number) {
    const m = mesh.matrix;
    mesh.updateMatrix = () => {
      m.compose(mesh.position, mesh.quaternion, mesh.scale);
      const h = 1 + this.e;
      const w = 1 / Math.sqrt(h); // taller means thinner: jelly never grows
      const el = m.elements;
      for (let c = 0; c < 12; c += 4) {
        const y = el[c + 1];
        el[c] = el[c] * w + y * this.x;
        el[c + 1] = y * h;
        el[c + 2] = el[c + 2] * w + y * this.z;
      }
      // While it still sticks to the tray it stretches from its foot
      el[13] += this.held * Math.max(0, this.e) * this.half;
      mesh.matrixWorldNeedsUpdate = true;
    };
  }
  /** In the tray: pulled longer and longer, trembling, until it lets go */
  hold(dt: number, pull: number, time: number, id: number): void {
    this.held = 1;
    const goal = 0.80 * pull * pull * (3 - 2 * pull) + pull * 0.035 * Math.sin(time * 34 + id * 2.1);
    this.e += (goal - this.e) * Math.min(1, dt * 16);
    this.ve = this.lx = this.ly = this.lz = 0;
    this.x = pull * 0.07 * Math.sin(time * 11 + id);
    this.z = pull * 0.05 * Math.cos(time * 9 + id * 1.7);
  }
  /** Free: every push the body feels sets it swinging */
  free(dt: number, vx: number, vy: number, vz: number, wet: number): void {
    this.held = Math.max(0, this.held - dt * 9);
    this.ve -= THREE.MathUtils.clamp(vy - this.ly, -3, 3) * 2.5;
    this.vx -= THREE.MathUtils.clamp(vx - this.lx, -2, 2) * 2.2;
    this.vz -= THREE.MathUtils.clamp(vz - this.lz, -2, 2) * 2.2;
    this.lx = vx;
    this.ly = vy;
    this.lz = vz;
    const calm = 2 * W * (0.10 + 0.05 * wet);
    const n = Math.max(1, Math.ceil(dt / 0.006));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.ve += (-W * W * this.e - calm * this.ve) * h;
      this.vx += (-W * W * 0.72 * this.x - calm * this.vx) * h;
      this.vz += (-W * W * 0.72 * this.z - calm * this.vz) * h;
      this.e = THREE.MathUtils.clamp(this.e + this.ve * h, -0.44, 0.85);
      this.x = THREE.MathUtils.clamp(this.x + this.vx * h, -0.42, 0.42);
      this.z = THREE.MathUtils.clamp(this.z + this.vz * h, -0.42, 0.42);
    }
  }
  /** Bumped by another piece */
  bump(speed: number): void {
    const k = Math.min(3, speed) * 2.6;
    this.ve -= k;
    this.vx += (Math.random() - 0.5) * k;
    this.vz += (Math.random() - 0.5) * k;
  }
}

/** Gummy candy: deep colour in the thick middle, light pouring out of the thin edges and the side away from the lamp, and a wet shine */
export function makeJellyMat(hex: string, night: THREE.IUniform<number>): THREE.MeshPhysicalMaterial {
  const mat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(hex), roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.10, specularIntensity: 0.25, envMapIntensity: 0.14, transparent: true });
  mat.customProgramCacheKey = () => 'jelly-v2';
  mat.onBeforeCompile = (s) => {
    s.uniforms.uNightMix = night;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vJN; varying vec3 vJW; varying vec3 vJL;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvJL = position; vJN = normalize(mat3(modelMatrix) * objectNormal); vJW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uNightMix; varying vec3 vJN; varying vec3 vJW; varying vec3 vJL;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 jCol = diffuseColor.rgb; float jTop = max(jCol.r, max(jCol.g, jCol.b)); vec3 jHue = jCol / max(0.05, jTop);
        vec3 jDeep = pow(jHue, vec3(2.3)); diffuseColor.rgb = jDeep * 0.55;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        vec3 jV = normalize(cameraPosition - vJW), jN = normalize(vJN); float jF = 1.0 - clamp(abs(dot(jN, jV)), 0.0, 1.0);
        // Light goes in at the top and glows out at the far lower side
        float jThrough = pow(clamp(dot(jN, normalize(vec3(-0.45, -0.55, 0.55))) * 0.5 + 0.5, 0.0, 1.0), 2.2);
        vec3 jLight = pow(jHue, vec3(1.25));
        // Thick in the middle, thin at the rim: you see further into a gummy than into candy
        diffuseColor.a = 0.80 + 0.16 * smoothstep(0.35, 0.0, jF);
        totalEmissiveRadiance += jDeep * 0.15 + jLight * (jThrough * 0.40 + smoothstep(0.35, 1.0, jF) * 0.55) * mix(1.0, 0.75, uNightMix);
        // A few tiny air bubbles set in the jelly
        vec3 jq = vJL * 15.0, jc = floor(jq); vec3 jh = fract(sin(vec3(dot(jc, vec3(12.9, 78.2, 37.7)), dot(jc, vec3(39.3, 11.1, 83.1)), dot(jc, vec3(73.1, 52.2, 9.7)))) * 43758.5);
        float jb = length(fract(jq) - 0.3 - 0.4 * jh) / (0.10 + 0.12 * jh.y); if (jh.x > 0.72) totalEmissiveRadiance += jLight * (smoothstep(1.0, 0.8, jb) * smoothstep(0.35, 0.8, jb) * 0.55 + smoothstep(0.35, 0.1, jb) * 0.18);
        vec3 jH = normalize(normalize(vec3(0.40, 0.84, 0.36)) + jV);
        totalEmissiveRadiance += vec3(1.0, 0.97, 0.95) * pow(max(dot(jN, jH), 0.0), 110.0) * 0.38;`);
  };
  return mat;
}
