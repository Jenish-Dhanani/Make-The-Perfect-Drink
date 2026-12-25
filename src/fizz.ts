import * as THREE from 'three';

/**
 * Live soda fizz, driven by the fizz bar: strings of tiny bubbles climbing from points on the glass,
 * loose bubbles between them, and a fine spray jumping off the surface. One draw call.
 */
const STREAMS = 26;
const PER_STREAM = 13;
const LOOSE = 130;
const SPRAY = 56;
const COUNT = STREAMS * PER_STREAM + LOOSE + SPRAY;

export interface FizzGlass {
  /** Glass-local heights */
  floorY: number;
  surfaceY: number;
  innerRadius(localY: number): number;
  /** Wave height above the resting surface, at a glass-local point */
  wave(x: number, z: number): number;
}
interface Bubble {
  cos: number;
  sin: number;
  rad: number;
  from: number;
  phase: number;
  speed: number;
  size: number;
  rank: number;
  wob: number;
}

export class Fizz {
  readonly points: THREE.Points;
  private readonly geo = new THREE.BufferGeometry();
  private readonly mat: THREE.ShaderMaterial;
  private readonly pos = new Float32Array(COUNT * 3);
  private readonly look = new Float32Array(COUNT * 2); // radius, strength
  private readonly list: Bubble[] = [];
  private clock = 0;
  private share = 1;

  constructor(colors: Record<'uColor' | 'uRainbowMix' | 'uNightMix', THREE.IUniform>) {
    const rnd = Math.random;
    for (let s = 0; s < STREAMS; s++) {
      // Streams start at specks on the glass: most on the wall, some on the floor
      const a = ((s * 0.618034) % 1) * Math.PI * 2;
      const wall = s % 4 !== 0;
      const rad = wall ? 0.9 + rnd() * 0.07 : 0.2 + rnd() * 0.6;
      const from = wall ? rnd() * 0.5 : 0;
      const speed = 0.55 + rnd() * 0.35;
      const size = 0.0065 + rnd() * 0.0055;
      const start = rnd();
      for (let k = 0; k < PER_STREAM; k++) {
        this.list.push({ cos: Math.cos(a), sin: Math.sin(a), rad, from, phase: start + (k + rnd() * 0.35) / PER_STREAM, speed, size: size * (0.85 + rnd() * 0.3), rank: (s + 0.5) / STREAMS, wob: rnd() * 6.28 });
      }
    }
    for (let i = 0; i < LOOSE + SPRAY; i++) {
      const a = rnd() * Math.PI * 2;
      this.list.push({ cos: Math.cos(a), sin: Math.sin(a), rad: Math.sqrt(rnd()) * 0.93, from: rnd() * 0.6, phase: rnd(), speed: 0.45 + rnd() * 0.6, size: 0.0045 + rnd() ** 2 * 0.011, rank: rnd(), wob: rnd() * 6.28 });
    }
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('aLook', new THREE.BufferAttribute(this.look, 2).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...colors, uPx: { value: 800 } },
      vertexShader: `
        attribute vec2 aLook; uniform float uPx; varying float vA; varying float vPx;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float px = aLook.x * uPx * projectionMatrix[1][1] / max(0.3, -mv.z);
          // Bubbles thinner than a pixel fade instead of turning into hard dots
          vPx = max(px, 2.2); vA = aLook.y * clamp(px / 2.2, 0.35, 1.0);
          gl_PointSize = vPx;
          gl_Position = vA > 0.01 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uColor; uniform float uRainbowMix; uniform float uNightMix; varying float vA; varying float vPx;
        void main() {
          vec2 p = gl_PointCoord * 2.0 - 1.0; float d = length(p);
          float soft = 2.4 / vPx;
          float disc = 1.0 - smoothstep(1.0 - soft, 1.0, d);
          // Thin bright shell, clear middle, one small glint: a bubble, not a white dot
          float shell = smoothstep(0.35, 0.88, d);
          float glint = 1.0 - smoothstep(0.10, 0.34, length(p - vec2(-0.32, -0.36)));
          vec3 tint = mix(mix(uColor, vec3(1.0), 0.50), vec3(0.90, 0.93, 1.0), uRainbowMix * 0.7);
          vec3 col = mix(tint, vec3(1.0, 0.98, 0.96), glint * 0.85);
          float a = disc * vA * (0.16 + 0.56 * shell + 0.65 * glint);
          gl_FragColor = vec4(col * mix(1.0, 0.85, uNightMix), min(a, 0.95));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 2;
    this.points.name = 'LiveFizz';
    const size = new THREE.Vector2();
    this.points.onBeforeRender = (r) => {
      this.mat.uniforms.uPx.value = r.getDrawingBufferSize(size).y;
      this.mat.uniformsNeedUpdate = true;
    };
  }

  /** Fewer bubbles on slower phones and in battery saver */
  setShare(share: number): void {
    this.share = share;
  }

  step(dt: number, amount: number, g: FizzGlass): void {
    this.points.visible = amount > 0.02;
    if (!this.points.visible) return;
    this.clock += dt * (0.55 + amount * 0.75);
    const { pos, look, list, clock } = this;
    const depth = Math.max(0.1, g.surfaceY - g.floorY);
    const loose = STREAMS * PER_STREAM;
    const spray = loose + LOOSE;
    for (let i = 0; i < COUNT; i++) {
      const b = list[i];
      const on = THREE.MathUtils.smoothstep(amount * 1.12 * this.share - b.rank, 0, 0.12);
      look[i * 2 + 1] = on;
      if (on === 0) continue;
      if (i < spray) {
        const t = (b.phase + clock * b.speed) % 1;
        // Bubbles speed up and swell as they climb
        const climb = b.from + (1 - b.from) * t ** 1.25;
        let y = g.floorY + depth * climb;
        const sway = Math.sin(clock * 5 + b.wob + climb * 9) * 0.008 * climb;
        const r = Math.max(0.01, g.innerRadius(y) - 0.02) * b.rad;
        const x = b.cos * r - b.sin * sway;
        const z = b.sin * r + b.cos * sway;
        const top = g.surfaceY + g.wave(x, z) - 0.012;
        y = Math.min(y, top);
        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;
        look[i * 2] = b.size * (0.55 + 0.75 * climb) * Math.min(1, t * 14) * THREE.MathUtils.smoothstep(top - y, 0, 0.03);
      } else {
        // Popping bubbles flick droplets a finger's width off the surface; they land back in the drink
        const t = (b.phase + clock * (1.5 + b.speed)) % 1;
        const r = Math.max(0.01, g.innerRadius(g.surfaceY) - 0.05) * b.rad;
        const x = b.cos * r * (0.97 + 0.03 * t);
        const z = b.sin * r * (0.97 + 0.03 * t);
        pos[i * 3] = x;
        pos[i * 3 + 1] = g.surfaceY + g.wave(x, z) + 4 * t * (1 - t) * (0.04 + b.from * 0.16) * (0.5 + 0.5 * amount);
        pos[i * 3 + 2] = z;
        look[i * 2] = 0.0035 + b.size * 0.28;
        look[i * 2 + 1] = on * 0.9 * Math.min(1, t * 8) * (1 - t * 0.5) * THREE.MathUtils.smoothstep(amount, 0.2, 0.5);
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aLook.needsUpdate = true;
  }

  dispose(): void {
    this.geo.dispose();
    this.mat.dispose();
  }
}
