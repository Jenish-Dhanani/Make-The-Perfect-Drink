import * as THREE from 'three';

/** Colour bombs: each piece that lands lets go a plume of colour that sinks, curls and marbles through the drink. */
const MAX = 12;

interface Plume {
  x: number;
  z: number;
  age: number;
  sink: number;
  grow: number;
}

export class Dye {
  /** Shared by the drink's surface and its side, so a plume seen through both is one shape */
  readonly uniforms = {
    uDyeN: { value: 0 },
    uDyeP: { value: Array.from({ length: MAX }, () => new THREE.Vector4(0, 0, 0, 0)) }, // x, z, head height, radius
    uDyeC: { value: Array.from({ length: MAX }, () => new THREE.Vector4(0, 0, 0, 0)) }, // colour, strength
    uDyeT: { value: 0 },
    uDyeTop: { value: 1 },
    uDyeO: { value: new THREE.Vector3() },
    uDyeDark: { value: 0 },
    uDyeFlash: { value: 0 },
  };
  private readonly list: Plume[] = [];
  private readonly col = new THREE.Color();

  add(x: number, z: number, hex: string): void {
    const i = this.list.length < MAX ? this.list.length : MAX - 1;
    this.list[i] = { x: x * 0.85, z: z * 0.85, age: 0, sink: 0.55 + Math.random() * 0.45, grow: 0.27 + Math.random() * 0.06 };
    this.col.set(hex);
    this.uniforms.uDyeC.value[i].set(this.col.r, this.col.g, this.col.b, 0);
    this.uniforms.uDyeN.value = this.list.length;
  }

  clear(): void {
    this.list.length = 0;
    this.uniforms.uDyeN.value = 0;
  }

  step(dt: number, time: number, origin: THREE.Vector3, surfaceY: number, floorY: number): void {
    const u = this.uniforms;
    u.uDyeT.value = time;
    u.uDyeTop.value = surfaceY;
    u.uDyeO.value.copy(origin);
    this.list.forEach((p, i) => {
      p.age += dt;
      // The whole drink turns slowly, so colours stretch into ribbons
      const turn = dt * 0.32 * Math.exp(-p.age * 0.10);
      const x = p.x * Math.cos(turn) - p.z * Math.sin(turn);
      p.z = p.x * Math.sin(turn) + p.z * Math.cos(turn);
      p.x = x;
      const fall = 1 - Math.exp(-p.age * 1.9);
      const r = 0.06 + 0.24 * (1 - Math.exp(-p.age * 8)) + p.grow * (1 - Math.exp(-p.age * 0.95));
      u.uDyeP.value[i].set(p.x, p.z, surfaceY - (surfaceY - floorY) * p.sink * fall, r);
      u.uDyeC.value[i].w = Math.min(1, p.age * 9);
    });
  }
}

export const DYE_GLSL = /* glsl */ `
  uniform float uDyeDark; uniform float uDyeFlash; float dyeCover = 0.0;
  uniform int uDyeN; uniform vec4 uDyeP[${MAX}]; uniform vec4 uDyeC[${MAX}]; uniform float uDyeT; uniform float uDyeTop;
  // Ink in water: space itself is folded, so every plume gets curls and ribbons
  vec3 inkFold(vec3 p) {
    float t = uDyeT;
    p += 0.105 * vec3(sin(p.y * 5.1 + t * 0.55 + p.z * 3.0), sin(p.x * 4.3 - t * 0.42 + p.z * 2.2), sin(p.x * 4.7 + t * 0.48 - p.y * 3.4));
    p += 0.052 * vec3(sin(p.z * 11.0 - t * 0.8), sin(p.x * 9.0 + p.z * 7.0 + t * 0.6), sin(p.y * 12.0 + p.x * 8.0 + t * 0.7));
    p += 0.020 * vec3(sin(p.y * 25.0 + t), sin(p.z * 23.0 - t * 1.1), sin(p.x * 27.0 + t * 0.9));
    return p;
  }
  vec3 dyeMix(vec3 p, vec3 base) {
    if (uDyeN == 0) return base;
    // Through the side you look into the drink, so plumes away from the glass still show; at the top it meets the surface
    p.xz *= mix(0.66, 1.0, smoothstep(uDyeTop - 0.34, uDyeTop, p.y));
    vec3 q = inkFold(p); vec3 sum = vec3(0.0); float total = 0.0, cover = 0.0;
    for (int i = 0; i < ${MAX}; i++) {
      if (i >= uDyeN) break;
      vec4 b = uDyeP[i]; vec4 c = uDyeC[i];
      vec3 d = vec3(q.x - b.x, 0.8 * max(0.0, b.z - q.y), q.z - b.y);
      float k = exp(-dot(d, d) / (b.w * b.w)) * c.a;
      cover += k;
      // Strongest colour wins: ribbons stay clean and bright, never mixing into brown
      float w = k * k * k * k + 1e-6; sum += c.rgb * w; total += w;
    }
    dyeCover = smoothstep(0.04, 0.34, cover);
    return mix(base, sum / total, dyeCover);
  }
  // Glow ice: the drink glows as usual, and flares where a piece has let go of its light
  float dyeShine() {
    return uDyeDark > 0.5 ? mix(1.0, 1.02 + 0.05 * sin(uDyeT * 2.2) + 0.85 * uDyeFlash, dyeCover) : 1.0;
  }`;
