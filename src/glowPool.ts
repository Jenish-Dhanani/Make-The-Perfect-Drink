import * as THREE from 'three';

/** Glow ice and rainbow ice: the drink's light falling on the table, in rippling lines like the light around a swimming pool. One flat disc. */
export class GlowPool {
  readonly mesh: THREE.Mesh;
  /** 1 = this is a glow level */
  readonly dark = { value: 0 };
  /** Jumps at every plop, then fades */
  readonly flash = { value: 0 };
  private readonly power = { value: 0 };
  private readonly foot = { value: 0.8 };
  private readonly rain = { value: 0 };
  private readonly day = { value: 0 };
  /** How far the light has run out from the glass */
  private readonly front = { value: 9 };
  private lit = 0;
  private wantRain = false;

  constructor(dye: Record<string, THREE.IUniform>, glsl: string) {
    const geo = new THREE.CircleGeometry(3.4, 48);
    geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      // Adds light, and on a bright table also tints what is under it, so the colours stay clean in daylight
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { ...dye, uPower: this.power, uFoot: this.foot, uRain: this.rain, uDay: this.day, uFront: this.front },
      vertexShader: 'varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `
        varying vec2 vP; uniform float uPower; uniform float uFoot; uniform float uRain; uniform float uDay; uniform float uFront; ${glsl}
        // The rainbow drink's own colours, running round the glass
        vec3 rainbow(float t) {
          float p = fract(t); vec3 a = vec3(0.012, 0.70, 1.00), b = vec3(0.045, 0.13, 1.00), c = vec3(0.40, 0.04, 0.98), d = vec3(1.00, 0.03, 0.40), e = vec3(1.00, 0.50, 0.02);
          if (p < 0.22) return mix(a, b, smoothstep(0.0, 0.22, p));
          if (p < 0.46) return mix(b, c, smoothstep(0.22, 0.46, p));
          if (p < 0.72) return mix(c, d, smoothstep(0.46, 0.72, p));
          if (p < 0.90) return mix(d, e, smoothstep(0.72, 0.90, p));
          return mix(e, a, smoothstep(0.90, 1.0, p));
        }
        float web(vec2 p) {
          p += 0.24 * vec2(sin(p.y * 2.6 + uDyeT * 0.9), cos(p.x * 2.9 - uDyeT * 0.7)); p += 0.13 * vec2(sin(p.y * 6.1 - uDyeT * 1.2), cos(p.x * 5.3 + uDyeT));
          float a = abs(sin(p.x * 4.2 + sin(p.y * 3.1 + uDyeT * 0.5))), b = abs(sin(p.y * 4.6 + sin(p.x * 3.4 - uDyeT * 0.6)));
          return pow(1.0 - min(a, b), 2.6);
        }
        void main() {
          float r = length(vP); vec2 d = vP / max(r, 0.001); vec3 sum = vec3(0.0); float w = 0.0;
          for (int i = 0; i < 12; i++) {
            if (i >= uDyeN) break;
            vec2 q = uDyeP[i].xy; float near = exp(dot(d, normalize(q + 0.001)) * 1.9 * min(1.0, length(q) * 4.0)) * uDyeC[i].w;
            sum += uDyeC[i].rgb * near; w += near;
          }
          vec3 c = sum / max(w, 0.001); c = pow(c / max(0.05, max(c.r, max(c.g, c.b))), vec3(1.35));
          c = mix(c, rainbow(atan(vP.y, vP.x) / 6.2831853 + 0.10 * sin(r * 3.0 - uDyeT * 0.8) + uDyeT * 0.045), uRain);
          float fall = smoothstep(uFoot * 0.7, uFoot * 1.02, r) * exp(-(r - uFoot) * 1.75) * (1.0 - smoothstep(2.6, 3.4, r));
          float run = 1.0 - smoothstep(uFront - 0.55, uFront, r), crest = run * smoothstep(uFront - 0.95, uFront - 0.35, r) * step(uFront, 5.0); fall *= run * (1.0 + crest);
          float l = fall * uPower * (0.34 + 0.40 * web(vP * 0.95));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          vec3 nightLight = gl_FragColor.rgb * clamp(l * 1.35, 0.0, 1.0);
          // By day light alone would wash out, so the colour is laid on the wood like stained glass: soft pools, bright lines
          float lines = web(vP * 0.95), reach = smoothstep(uFoot * 0.7, uFoot * 1.02, r) * exp(-(r - uFoot) * 0.95) * (1.0 - smoothstep(2.3, 3.4, r));
          reach *= run * (1.0 + 0.6 * crest);
          float k = clamp(reach * uPower * 1.7 * (0.26 + 0.78 * lines), 0.0, 0.86); vec3 vivid = mix(pow(c, vec3(0.62)), vec3(1.0), 0.05 + 0.22 * lines * lines);
          gl_FragColor = mix(vec4(nightLight, 0.0), vec4(vivid * k * 1.04, k), uDay);
        }`,
    }));
    this.mesh.name = 'GlowPool';
    this.mesh.position.y = 0.032;
    this.mesh.renderOrder = 0.5;
    this.mesh.visible = false;
  }
  begin(on: boolean, foot: number): void {
    this.dark.value = on ? 1 : 0;
    this.wantRain = false;
    this.rain.value = 0;
    this.foot.value = foot;
    this.flash.value = this.power.value = this.lit = 0;
    this.front.value = 9;
    this.mesh.visible = false;
  }
  /** Rainbow ice melted in: the whole drink throws rainbow light until it fades */
  rainbowIn(on: boolean): void {
    if (this.dark.value || (!on && !this.wantRain)) return;
    const already = this.wantRain;
    this.wantRain = on;
    if (on) {
      if (!already) this.front.value = this.foot.value * 0.7;
      this.flash.value = 1;
      this.rain.value = 1;
      this.mesh.visible = true;
    }
    this.lit = on ? 1 : 0;
  }
  plop(): void {
    if (!this.dark.value) return;
    this.flash.value = 1;
    this.lit = Math.min(1, this.lit + 0.2);
    this.mesh.visible = true;
  }
  step(dt: number, night: number): void {
    if (!this.mesh.visible) return;
    this.day.value = 1 - night;
    if (this.front.value < 6) this.front.value += dt * 3.4;
    this.flash.value *= Math.exp(-dt * 3.2);
    this.power.value += (this.lit * 0.55 - this.power.value) * Math.min(1, dt * 5);
    this.power.value = Math.max(this.power.value, this.lit * (0.5 + 0.55 * this.flash.value) * Math.min(1, this.lit * 4));
  }
  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}
