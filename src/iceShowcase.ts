import * as THREE from 'three';
import { EXTRA, EXTRA_IDS, buildExtraGeometry, buildExtraMesh, isExtra } from './moreIce';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  createDiamondGeometry,
  createHalfLimeGeometries,
  createHeartGeometry,
  createHoneycombGeometry,
  createStarfruitGeometries,
  createStarGeometry,
  mergeSimpleGeometries,
  createStrawberryGeometries,
  createWatermelonGeometries,
  getWaterIceMaps,
} from './iceCubes';
import type { LightingMode } from './types';

export interface ShowcaseItemDef {
  id: string;
  label: string;
  sublabel?: string;
  category: 'shape' | 'variant';
  tiltX: number;
  baseY: number;
  spinOffset: number;
}

interface ShowcaseEntry {
  page: number;
  def: ShowcaseItemDef;
  root: THREE.Group;
  spinPivot: THREE.Group;
  shadowDisc: THREE.Mesh;
  labelEl: HTMLDivElement | null;
  worldX: number;
  worldZ: number;
  labelAnchorOffsetY: number;
  labelAnchorOffsetZ: number;
}

const SHOWCASE_ITEMS: readonly ShowcaseItemDef[] = [
  // 11 Ice Shapes
  { id: 'classic_cube', label: 'Classic Cube', category: 'shape', tiltX: 0.22, baseY: 0.30, spinOffset: 0.35 },
  { id: 'round_sphere', label: 'Round Sphere', category: 'shape', tiltX: 0.0, baseY: 0.30, spinOffset: 0.1 },
  { id: 'ice_stick', label: 'Ice Stick', category: 'shape', tiltX: 0.42, baseY: 0.30, spinOffset: 0.55 },
  { id: 'heart', label: 'Heart', category: 'shape', tiltX: 0.62, baseY: 0.31, spinOffset: 0.0 },
  { id: 'diamond_gem', label: 'Diamond Gem', category: 'shape', tiltX: 0.14, baseY: 0.32, spinOffset: 0.25 },
  { id: 'honeycomb', label: 'Hexagon Honeycomb', category: 'shape', tiltX: 0.52, baseY: 0.29, spinOffset: 0.15 },
  { id: 'half_lime', label: 'Half Lime Slice', category: 'shape', tiltX: 0.64, baseY: 0.30, spinOffset: -0.15 },
  { id: 'strawberry', label: 'Strawberry', category: 'shape', tiltX: 0.36, baseY: 0.31, spinOffset: 0.4 },
  { id: 'watermelon', label: 'Watermelon Wedge', category: 'shape', tiltX: 0.64, baseY: 0.30, spinOffset: 0.1 },
  { id: 'starfruit', label: 'Starfruit Slice', category: 'shape', tiltX: 0.64, baseY: 0.30, spinOffset: 0.2 },
  { id: 'fruit_popsicle', label: 'Fruit Popsicle', category: 'shape', tiltX: 0.52, baseY: 0.31, spinOffset: 0.35 },
  // 5 Special Variants
  {
    id: 'var_water',
    label: 'Standard Water Ice',
    sublabel: 'Frosty Core + Glossy Shell',
    category: 'variant',
    tiltX: 0.24,
    baseY: 0.30,
    spinOffset: 0.45,
  },
  {
    id: 'var_fruit',
    label: 'Colored / Fruit Ice',
    sublabel: 'Vibrant Candy Tint',
    category: 'variant',
    tiltX: 0.24,
    baseY: 0.30,
    spinOffset: 0.7,
  },
  {
    id: 'var_golden',
    label: 'Golden Ice',
    sublabel: 'Metallic Shimmer',
    category: 'variant',
    tiltX: 0.24,
    baseY: 0.30,
    spinOffset: 0.95,
  },
  {
    id: 'var_rainbow',
    label: 'Rainbow Ice',
    sublabel: 'Multi-Color Gradient',
    category: 'variant',
    tiltX: 0.24,
    baseY: 0.30,
    spinOffset: 1.2,
  },
  {
    id: 'var_surprise',
    label: 'Frozen Surprise',
    sublabel: 'Inner Silhouette',
    category: 'variant',
    tiltX: 0.24,
    baseY: 0.30,
    spinOffset: 1.45,
  },
];

const MORE_ITEMS: readonly ShowcaseItemDef[] = EXTRA_IDS.map((id, i) => ({
  id,
  label: EXTRA[id].name,
  category: 'shape',
  tiltX: 0.72,
  baseY: 0.31,
  spinOffset: i * 0.12,
}));

export class IceShowcase {
  /** 0 = original shapes and special ice, 1 = newer shapes */
  public page = 0;
  public readonly group = new THREE.Group();
  private readonly entries: ShowcaseEntry[] = [];
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  private readonly nightUniforms = {
    uNightMix: { value: 0.0 },
    uNightGlowColor: { value: new THREE.Color('#28eeff') },
  };
  private readonly rainbowUniforms = {
    uRainbowTime: { value: 0.0 },
    uRainbowInvSize: { value: 1.08 / 0.46 },
  };
  private readonly goldenMat: THREE.MeshPhysicalMaterial;
  private readonly accentMats: Array<{ mat: THREE.MeshStandardMaterial; nightEmissive: number }> = [];

  private readonly labelContainer: HTMLElement | null;
  private readonly _projVec = new THREE.Vector3();
  private readonly camPos = new THREE.Vector3(0, 5.4, 4.7);
  private readonly camLookAt = new THREE.Vector3(0, 0.16, 0.18);
  private camFov = 38;
  private isPortraitLayout = false;
  private spinAngle = 0;

  constructor(labelContainer: HTMLElement | null) {
    this.labelContainer = labelContainer;
    this.group.name = 'IceShowcaseGroup';
    this.group.visible = false;

    const waterIceMaps = getWaterIceMaps();

    const applyWaterIceShader = (mat: THREE.MeshPhysicalMaterial): void => {
      mat.customProgramCacheKey = () => 'showcase-water-ice-v1';
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uNightMix = this.nightUniforms.uNightMix;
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
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.96, 0.99, 1.0), wFrostMask * 0.38);`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            vec3 wViewDir = normalize(vViewPosition);
            float wNdotV = clamp(abs(dot(normal, wViewDir)), 0.0, 1.0);
            float wFresnel = pow(1.0 - wNdotV, 3.35);
            float wSharpRim = pow(1.0 - wNdotV, 5.5);
            float wDayMask = 1.0 - clamp(uNightMix, 0.0, 1.0);
            float wWetPatch = 1.0 - wFrostMask * 0.52;
            vec3 wWorldN = normalize(vWaterWorldNormal);
            vec3 wWorldV = normalize(cameraPosition - vWaterWorldPos);
            vec3 wKeyHalf = normalize(normalize(vec3(0.40, 0.84, 0.36)) + wWorldV);
            vec3 wTopHalf = normalize(normalize(vec3(-0.18, 0.94, 0.28)) + wWorldV);
            float wKeyGlint = pow(max(dot(wWorldN, wKeyHalf), 0.0), 48.0) * 0.62;
            float wTopSheen = pow(max(dot(wWorldN, wTopHalf), 0.0), 22.0) * smoothstep(0.45, 0.95, wWorldN.y) * 0.30;
            float wWetGlint = (wKeyGlint + wTopSheen) * wWetPatch;
            vec3 dayEdgeGlow = (vec3(0.96, 0.99, 1.0) * (wFresnel * 0.30 + wSharpRim * 0.28) + vec3(0.98, 0.995, 1.0) * wWetGlint) * wDayMask;
            vec3 nightEdgeGlow = (vec3(0.72, 0.95, 1.0) * (wFresnel * 0.82 + wSharpRim * 0.36) + vec3(0.88, 0.97, 1.0) * (wWetGlint * 0.55)) * uNightMix;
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

    const applyFruitShader = (mat: THREE.MeshPhysicalMaterial, cacheKey: string, cyanMix: number): void => {
      mat.customProgramCacheKey = () => cacheKey;
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uNightMix = this.nightUniforms.uNightMix;
        shader.uniforms.uNightGlowColor = this.nightUniforms.uNightGlowColor;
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
              vec3 richCube = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.55)) * 0.78;
              diffuseColor.rgb = mix(diffuseColor.rgb, richCube, dayMask);
            }
            if (uNightMix > 0.001) {
              vec3 nightBase = pow(max(diffuseColor.rgb, vec3(0.001)), vec3(1.25)) * 0.72;
              diffuseColor.rgb = mix(diffuseColor.rgb, nightBase, uNightMix);
            }`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
            if (dayMask > 0.001) {
              vec3 richGlow = pow(max(nOrigColor, vec3(0.001)), vec3(1.65)) * 0.16;
              totalEmissiveRadiance += richGlow * dayMask;
            }
            if (uNightMix > 0.001) {
              vec3 nViewDir = normalize(vViewPosition);
              float nFresnel = pow(clamp(1.0 - abs(dot(normal, nViewDir)), 0.0, 1.0), 2.4);
              float cMax = max(0.02, max(nOrigColor.r, max(nOrigColor.g, nOrigColor.b)));
              vec3 satOrig = pow(max(nOrigColor / cMax, vec3(0.001)), vec3(1.35));
              vec3 richNeon = mix(satOrig, uNightGlowColor, ${cyanMix.toFixed(2)});
              vec3 coreNeon = richNeon * 0.10;
              vec3 hotEdge = mix(richNeon, vec3(1.0), 0.28) * (nFresnel * 0.82);
              totalEmissiveRadiance += (coreNeon + hotEdge) * uNightMix;
            }`
          );
      };
    };

    const makeWaterIceMat = (opacity = 0.76): THREE.MeshPhysicalMaterial => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#e2f6ff'),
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
        opacity,
        depthWrite: true,
        envMapIntensity: 1.15,
      });
      applyWaterIceShader(mat);
      this.materials.push(mat);
      return mat;
    };

    const makeFruitMat = (hex: string, isCrystal = false): THREE.MeshPhysicalMaterial => {
      const col = new THREE.Color(hex);
      const specCol = col.clone().lerp(new THREE.Color('#ffffff'), 0.20);
      const mat = new THREE.MeshPhysicalMaterial({
        color: col,
        emissive: col.clone(),
        emissiveIntensity: 0.0,
        roughness: isCrystal ? 0.14 : 0.18,
        metalness: 0.0,
        transmission: 0,
        ior: isCrystal ? 1.31 : 1.34,
        clearcoat: isCrystal ? 0.18 : 0.12,
        clearcoatRoughness: 0.14,
        reflectivity: 0.35,
        specularIntensity: 0.24,
        specularColor: specCol,
        envMapIntensity: 0.12,
      });
      applyFruitShader(mat, isCrystal ? 'showcase-crystal-v1' : 'showcase-fruit-v1', isCrystal ? 0.12 : 0.0);
      this.materials.push(mat);
      return mat;
    };

    const registerAccent = (mat: THREE.MeshStandardMaterial, nightEmissive: number): THREE.MeshStandardMaterial => {
      mat.emissive.copy(mat.color);
      mat.emissiveIntensity = 0.0;
      this.materials.push(mat);
      this.accentMats.push({ mat, nightEmissive });
      return mat;
    };

    // Shared materials matching in-game IceCubeSystem
    const waterIceMat = makeWaterIceMat(0.76);
    const frostyCoreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f4fbff'),
      emissive: new THREE.Color('#d8f2ff'),
      emissiveIntensity: 0.18,
      roughness: 0.45,
      metalness: 0.0,
      transparent: true,
      opacity: 0.72,
    });
    this.materials.push(frostyCoreMat);

    const surpriseShellMat = makeWaterIceMat(0.54);
    const surpriseStarMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffd633'),
      emissive: new THREE.Color('#ffb703'),
      emissiveIntensity: 0.65,
      roughness: 0.10,
      metalness: 0.45,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    this.materials.push(surpriseStarMat);

    this.goldenMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffbe1a'),
      emissive: new THREE.Color('#ff8c00'),
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.72,
      clearcoat: 0.22,
      clearcoatRoughness: 0.12,
      reflectivity: 0.7,
      envMapIntensity: 0.6,
    });
    this.materials.push(this.goldenMat);

    const rainbowMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 1.0,
      roughness: 0.14,
      metalness: 0.04,
      transmission: 0,
      ior: 1.38,
      clearcoat: 0.15,
      clearcoatRoughness: 0.12,
      reflectivity: 0.40,
      specularIntensity: 0.28,
      envMapIntensity: 0.18,
    });
    rainbowMat.customProgramCacheKey = () => 'showcase-rainbow-v1';
    rainbowMat.onBeforeCompile = (shader) => {
      shader.uniforms.uRainbowTime = this.rainbowUniforms.uRainbowTime;
      shader.uniforms.uRainbowInvSize = this.rainbowUniforms.uRainbowInvSize;
      shader.uniforms.uNightMix = this.nightUniforms.uNightMix;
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
            vec3 cCyan    = vec3(0.004, 0.78, 1.00);
            vec3 cBlue    = vec3(0.025, 0.14, 1.00);
            vec3 cPurple  = vec3(0.48,  0.02, 1.00);
            vec3 cMagenta = vec3(1.00,  0.015, 0.44);
            vec3 cGold    = vec3(1.00,  0.54, 0.005);
            vec3 cMint    = vec3(0.04,  0.96, 0.36);

            vec3 rawCol;
            if (p < 0.18) rawCol = mix(cCyan, cBlue, smoothstep(0.0, 0.18, p));
            else if (p < 0.36) rawCol = mix(cBlue, cPurple, smoothstep(0.18, 0.36, p));
            else if (p < 0.56) rawCol = mix(cPurple, cMagenta, smoothstep(0.36, 0.56, p));
            else if (p < 0.74) rawCol = mix(cMagenta, cGold, smoothstep(0.56, 0.74, p));
            else if (p < 0.88) rawCol = mix(cGold, cMint, smoothstep(0.74, 0.88, p));
            else rawCol = mix(cMint, cCyan, smoothstep(0.88, 1.0, p));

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
    this.materials.push(rainbowMat);

    // Accent materials
    const woodStickMat = registerAccent(
      new THREE.MeshStandardMaterial({ color: '#e3be8d', roughness: 0.78, metalness: 0.0 }),
      0.34
    );
    const limeRindMat = registerAccent(
      new THREE.MeshPhysicalMaterial({ color: '#1f9e18', roughness: 0.20, clearcoat: 0.14, envMapIntensity: 0.12 }),
      0.42
    );
    const limePithMat = registerAccent(
      new THREE.MeshStandardMaterial({ color: '#f2fae0', roughness: 0.38 }),
      0.34
    );
    const berrySeedMat = registerAccent(
      new THREE.MeshStandardMaterial({ color: '#ffd447', roughness: 0.28 }),
      0.38
    );
    const leafGreenMat = registerAccent(
      new THREE.MeshPhysicalMaterial({ color: '#27a820', roughness: 0.24, clearcoat: 0.12, envMapIntensity: 0.12 }),
      0.42
    );
    const melonRindMat = registerAccent(
      new THREE.MeshPhysicalMaterial({ color: '#168a28', roughness: 0.20, clearcoat: 0.14, envMapIntensity: 0.12 }),
      0.42
    );
    const melonPithMat = registerAccent(
      new THREE.MeshStandardMaterial({ color: '#e6f5d5', roughness: 0.38 }),
      0.34
    );
    const darkSeedMat = registerAccent(
      new THREE.MeshStandardMaterial({ color: '#1f1210', roughness: 0.14, metalness: 0.05 }),
      0.05
    );
    const starfruitRindMat = registerAccent(
      new THREE.MeshPhysicalMaterial({ color: '#b0cf0e', roughness: 0.20, clearcoat: 0.14, envMapIntensity: 0.12 }),
      0.42
    );
    const starfruitSeedMat = registerAccent(
      new THREE.MeshStandardMaterial({ color: '#9e6c24', roughness: 0.24 }),
      0.36
    );

    // Fruit / crystal colour materials
    const heartMat = makeFruitMat('#ff1e70');
    const diamondMat = makeFruitMat('#00c8ff', true);
    const honeyOuterMat = makeFruitMat('#ffb400');
    const honeyCoreMat = makeFruitMat('#e08400');
    const limeFleshMat = makeFruitMat('#4ae028');
    const berryMat = makeFruitMat('#ff1e45');
    const melonFleshMat = makeFruitMat('#ff2244');
    const starfruitFleshMat = makeFruitMat('#ffe01a');
    const popsicleMat = makeFruitMat('#ff6a00');
    const variantFruitMat = makeFruitMat('#ff1e70');

    // Shared soft contact shadow disc for grounding each showcase piece on the table
    const shadowGeo = new THREE.PlaneGeometry(0.76, 0.76);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      uniforms: { uOpacity: { value: 0.34 } },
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
          float a = (1.0 - smoothstep(0.18, 1.0, d)) * uOpacity;
          gl_FragColor = vec4(0.14, 0.08, 0.04, a);
        }
      `,
    });
    this.geometries.push(shadowGeo);
    this.materials.push(shadowMat);

    // Shared standard cube geometry
    const cubeGeo = new RoundedBoxGeometry(0.46, 0.46, 0.46, 4, 0.055);
    const frostyCoreGeo = new RoundedBoxGeometry(0.24, 0.24, 0.24, 3, 0.06);
    this.geometries.push(cubeGeo, frostyCoreGeo);

    const extraDetails = registerAccent(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3 }), 0.04);
    const buildPieceMesh = (id: string): THREE.Object3D => {
      if (isExtra(id)) {
        const geo = buildExtraGeometry(id, 0.54, mergeSimpleGeometries);
        this.geometries.push(geo.body, ...(geo.details ? [geo.details] : []));
        const def = EXTRA[id];
        return buildExtraMesh(geo, id === 'snowflake' ? waterIceMat : makeFruitMat(def.colors[0], def.look === 'ice'), extraDetails);
      }
      if (id === 'classic_cube') {
        const m = new THREE.Mesh(cubeGeo, waterIceMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === 'round_sphere') {
        const g = new THREE.SphereGeometry(0.245, 24, 18);
        this.geometries.push(g);
        const m = new THREE.Mesh(g, waterIceMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === 'ice_stick') {
        const g = new THREE.CapsuleGeometry(0.115, 0.34, 8, 18);
        g.rotateX(Math.PI / 2);
        this.geometries.push(g);
        const m = new THREE.Mesh(g, waterIceMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === 'heart') {
        const g = createHeartGeometry(0.50, 0.25);
        this.geometries.push(g);
        const m = new THREE.Mesh(g, heartMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === 'diamond_gem') {
        const g = createDiamondGeometry(0.26, 0.48);
        this.geometries.push(g);
        const m = new THREE.Mesh(g, diamondMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === 'honeycomb') {
        const outerG = createHoneycombGeometry(0.25, 0.24);
        const coreG = createHoneycombGeometry(0.15, 0.265);
        this.geometries.push(outerG, coreG);
        const grp = new THREE.Group();
        const outer = new THREE.Mesh(outerG, honeyOuterMat);
        const core = new THREE.Mesh(coreG, honeyCoreMat);
        outer.castShadow = true;
        outer.receiveShadow = true;
        grp.add(outer, core);
        return grp;
      }
      if (id === 'half_lime') {
        const hl = createHalfLimeGeometries(0.29, 0.14);
        this.geometries.push(hl.rindGeo, hl.pithGeo, hl.fleshGeo);
        const grp = new THREE.Group();
        const rind = new THREE.Mesh(hl.rindGeo, limeRindMat);
        const pith = new THREE.Mesh(hl.pithGeo, limePithMat);
        const flesh = new THREE.Mesh(hl.fleshGeo, limeFleshMat);
        rind.castShadow = true;
        rind.receiveShadow = true;
        grp.add(rind, pith, flesh);
        return grp;
      }
      if (id === 'strawberry') {
        const sb = createStrawberryGeometries(0.42, 0.38, 0.50);
        this.geometries.push(sb.bodyGeo, sb.seedsGeo, sb.calyxGeo);
        const grp = new THREE.Group();
        const body = new THREE.Mesh(sb.bodyGeo, berryMat);
        const seeds = new THREE.Mesh(sb.seedsGeo, berrySeedMat);
        const calyx = new THREE.Mesh(sb.calyxGeo, leafGreenMat);
        body.castShadow = true;
        body.receiveShadow = true;
        calyx.castShadow = true;
        grp.add(body, seeds, calyx);
        return grp;
      }
      if (id === 'watermelon') {
        const wm = createWatermelonGeometries(0.27, 0.15);
        this.geometries.push(wm.rindGeo, wm.pithGeo, wm.fleshGeo, wm.seedsGeo);
        const grp = new THREE.Group();
        const rind = new THREE.Mesh(wm.rindGeo, melonRindMat);
        const pith = new THREE.Mesh(wm.pithGeo, melonPithMat);
        const flesh = new THREE.Mesh(wm.fleshGeo, melonFleshMat);
        const seeds = new THREE.Mesh(wm.seedsGeo, darkSeedMat);
        rind.castShadow = true;
        rind.receiveShadow = true;
        grp.add(rind, pith, flesh, seeds);
        return grp;
      }
      if (id === 'starfruit') {
        const sf = createStarfruitGeometries(0.28, 0.14);
        this.geometries.push(sf.rindGeo, sf.fleshGeo, sf.seedsGeo);
        const grp = new THREE.Group();
        const rind = new THREE.Mesh(sf.rindGeo, starfruitRindMat);
        const flesh = new THREE.Mesh(sf.fleshGeo, starfruitFleshMat);
        const seeds = new THREE.Mesh(sf.seedsGeo, starfruitSeedMat);
        rind.castShadow = true;
        rind.receiveShadow = true;
        grp.add(rind, flesh, seeds);
        return grp;
      }
      if (id === 'fruit_popsicle') {
        const barGeo = new RoundedBoxGeometry(0.32, 0.17, 0.42, 4, 0.055);
        barGeo.translate(0, 0, -0.09);
        const stickGeo = new RoundedBoxGeometry(0.08, 0.055, 0.28, 2, 0.012);
        stickGeo.translate(0, 0, 0.19);
        this.geometries.push(barGeo, stickGeo);
        const grp = new THREE.Group();
        const bar = new THREE.Mesh(barGeo, popsicleMat);
        const stick = new THREE.Mesh(stickGeo, woodStickMat);
        bar.castShadow = true;
        bar.receiveShadow = true;
        stick.castShadow = true;
        grp.add(bar, stick);
        return grp;
      }
      if (id === 'var_water') {
        const grp = new THREE.Group();
        const core = new THREE.Mesh(frostyCoreGeo, frostyCoreMat);
        core.renderOrder = 1;
        const shell = new THREE.Mesh(cubeGeo, waterIceMat);
        shell.castShadow = true;
        shell.receiveShadow = true;
        shell.renderOrder = 2;
        grp.add(core, shell);
        return grp;
      }
      if (id === 'var_fruit') {
        const m = new THREE.Mesh(cubeGeo, variantFruitMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === 'var_golden') {
        const m = new THREE.Mesh(cubeGeo, this.goldenMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      if (id === 'var_rainbow') {
        const m = new THREE.Mesh(cubeGeo, rainbowMat);
        m.castShadow = true;
        m.receiveShadow = true;
        return m;
      }
      // var_surprise: translucent frosted shell + glowing miniature inner star silhouette
      const grp = new THREE.Group();
      const innerStarGeo = createStarGeometry(0.16, 0.095);
      this.geometries.push(innerStarGeo);
      const innerStar = new THREE.Mesh(innerStarGeo, surpriseStarMat);
      innerStar.rotation.x = Math.PI / 2;
      innerStar.renderOrder = 1;
      const shell = new THREE.Mesh(cubeGeo, surpriseShellMat);
      shell.castShadow = true;
      shell.receiveShadow = true;
      shell.renderOrder = 2;
      grp.add(innerStar, shell);
      return grp;
    };

    for (const def of [...SHOWCASE_ITEMS, ...MORE_ITEMS]) {
      const root = new THREE.Group();
      root.name = `Showcase_${def.id}`;

      const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
      shadowDisc.position.y = 0.008;
      root.add(shadowDisc);

      const spinPivot = new THREE.Group();
      spinPivot.position.y = def.baseY;

      const mesh = buildPieceMesh(def.id);
      mesh.rotation.x = def.tiltX;
      spinPivot.add(mesh);
      root.add(spinPivot);

      this.group.add(root);

      let labelEl: HTMLDivElement | null = null;
      if (this.labelContainer) {
        labelEl = document.createElement('div');
        labelEl.className = `showcase-label${def.category === 'variant' ? ' variant' : ''}`;
        const titleSpan = document.createElement('span');
        titleSpan.className = 'showcase-label-title';
        titleSpan.textContent = def.label;
        labelEl.appendChild(titleSpan);
        if (def.sublabel) {
          const subSpan = document.createElement('span');
          subSpan.className = 'showcase-label-sub';
          subSpan.textContent = def.sublabel;
          labelEl.appendChild(subSpan);
        }
        this.labelContainer.appendChild(labelEl);
      }

      this.entries.push({
        page: isExtra(def.id) ? 1 : 0,
        def,
        root,
        spinPivot,
        shadowDisc,
        labelEl,
        worldX: 0,
        worldZ: 0,
        labelAnchorOffsetY: 0.02,
        labelAnchorOffsetZ: 0.36,
      });
    }

    this.updateLayout(16 / 9);
  }

  public setNightModeAmount(n: number): void {
    const clamped = THREE.MathUtils.clamp(n, 0, 1);
    this.nightUniforms.uNightMix.value = clamped;
    for (const entry of this.accentMats) {
      entry.mat.emissiveIntensity = entry.nightEmissive * clamped;
    }
  }

  public updateLayout(aspect: number): void {
    const shown = this.entries.filter((e) => e.page === this.page);
    for (const e of this.entries) {
      e.root.visible = e.page === this.page;
      if (e.labelEl) e.labelEl.style.display = e.page === this.page ? '' : 'none';
    }
    const portrait = aspect < 0.98;
    this.isPortraitLayout = portrait;

    if (!portrait) {
      // Landscape: 3 clean rows (6 shapes + 5 shapes + 5 special variants = 16 items)
      const colSpacing = 1.08;
      const rowZs = [-1.28, -0.02, 1.32];
      const rowCounts = this.page ? [4, 4, 4] : [6, 5, 5];

      let idx = 0;
      for (let r = 0; r < rowCounts.length; r++) {
        const count = rowCounts[r];
        const rowWidth = (count - 1) * colSpacing;
        for (let c = 0; c < count && idx < shown.length; c++) {
          const entry = shown[idx++];
          entry.worldX = -rowWidth * 0.5 + c * colSpacing;
          entry.worldZ = rowZs[r];
          entry.root.position.set(entry.worldX, 0, entry.worldZ);
          entry.labelAnchorOffsetZ = 0.37;
        }
      }

      const halfSpanX = 2.72;
      const halfSpanZ = 1.48;
      const pitch = THREE.MathUtils.degToRad(50);
      this.camFov = 38;
      const vFovRad = THREE.MathUtils.degToRad(this.camFov);
      const tanHalfV = Math.tan(vFovRad * 0.5);
      const tanHalfH = tanHalfV * Math.max(0.8, aspect);

      const distX = (halfSpanX + 0.62) / tanHalfH;
      const distZ = ((halfSpanZ + 0.68) * Math.sin(pitch) + 0.58) / tanHalfV;
      const dist = Math.max(distX, distZ) * 1.12;

      this.camLookAt.set(0, 0.16, 0.12);
      this.camPos.set(
        0,
        this.camLookAt.y + Math.sin(pitch) * dist,
        this.camLookAt.z + Math.cos(pitch) * dist
      );
    } else {
      // Portrait: 6 clean rows (3+3+3+2 shapes, 3+2 special variants = 16 items)
      // Max 3 columns gives generous horizontal width per label on narrow phone screens
      const colSpacing = 1.74; // wide enough that neighbouring labels never overlap
      const rowSpacing = 1.32;
      const rowCounts = this.page ? [3, 3, 3, 3] : [3, 3, 3, 2, 3, 2];
      const totalRows = rowCounts.length;
      const gridD = (totalRows - 1) * rowSpacing;

      let idx = 0;
      for (let r = 0; r < totalRows; r++) {
        const count = rowCounts[r];
        const rowWidth = (count - 1) * colSpacing;
        // Add a subtle extra visual gap before the Special Variants rows (row 4+)
        const sectionGap = r >= 4 ? 0.22 : 0.0;
        const z = -gridD * 0.5 + r * rowSpacing + sectionGap - 0.12;
        for (let c = 0; c < count && idx < shown.length; c++) {
          const entry = shown[idx++];
          entry.worldX = -rowWidth * 0.5 + c * colSpacing;
          entry.worldZ = z;
          entry.root.position.set(entry.worldX, 0, entry.worldZ);
          entry.labelAnchorOffsetZ = 0.28;
        }
      }

      const halfSpanX = colSpacing; // 3 cols => -colSpacing .. +colSpacing
      const halfSpanZ = gridD * 0.5 + 0.18;
      const pitch = THREE.MathUtils.degToRad(58);
      this.camFov = 44;
      const vFovRad = THREE.MathUtils.degToRad(this.camFov);
      const tanHalfV = Math.tan(vFovRad * 0.5);
      const tanHalfH = tanHalfV * Math.max(0.35, aspect);

      const distX = (halfSpanX + 0.56) / tanHalfH;
      const distZ = ((halfSpanZ + 0.85) * Math.sin(pitch) + 0.72) / tanHalfV;
      const dist = Math.max(distX, distZ) * 1.10;

      this.camLookAt.set(0, 0.14, 0.56);
      this.camPos.set(
        0,
        this.camLookAt.y + Math.sin(pitch) * dist,
        this.camLookAt.z + Math.cos(pitch) * dist
      );
    }
  }

  public applyCamera(camera: THREE.PerspectiveCamera): void {
    if (camera.fov !== this.camFov) {
      camera.fov = this.camFov;
      camera.updateProjectionMatrix();
    }
    camera.position.copy(this.camPos);
    camera.lookAt(this.camLookAt);
    camera.updateMatrixWorld();
  }

  public step(dt: number, timeSec: number): void {
    this.spinAngle += dt * 0.48;
    this.rainbowUniforms.uRainbowTime.value = timeSec;
    this.goldenMat.emissiveIntensity = 0.40 + Math.sin(timeSec * 4.2) * 0.12;

    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      entry.spinPivot.rotation.y = this.spinAngle + entry.def.spinOffset;
      entry.spinPivot.position.y =
        entry.def.baseY + Math.sin(timeSec * 1.8 + i * 0.55) * 0.014;
    }
  }

  public updateHtmlLabels(camera: THREE.PerspectiveCamera, viewW: number, viewH: number): void {
    camera.updateMatrixWorld();
    for (const entry of this.entries) {
      if (!entry.labelEl) continue;
      this._projVec.set(
        entry.worldX,
        entry.labelAnchorOffsetY,
        entry.worldZ + entry.labelAnchorOffsetZ
      );
      this._projVec.project(camera);
      const sx = (this._projVec.x * 0.5 + 0.5) * viewW;
      const sy = (-this._projVec.y * 0.5 + 0.5) * viewH;
      entry.labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, 0)`;
    }
  }

  /**
   * Synchronously renders the WebGL frame, composites all projected piece labels + header onto
   * a full-resolution 2D canvas, and triggers a PNG download (`ice-showcase.png`).
   */
  public exportPng(
    webglCanvas: HTMLCanvasElement,
    camera: THREE.PerspectiveCamera,
    renderNow: () => void,
    lightingMode: LightingMode
  ): boolean {
    try {
      // Render immediately before reading the WebGL drawing buffer so it is never blank
      this.applyCamera(camera);
      renderNow();

      const w = webglCanvas.width;
      const h = webglCanvas.height;
      if (w <= 0 || h <= 0) return false;

      const out = document.createElement('canvas');
      out.width = w;
      out.height = h;
      const ctx = out.getContext('2d');
      if (!ctx) return false;

      // 1. Copy the live WebGL frame
      ctx.drawImage(webglCanvas, 0, 0, w, h);

      const scale = Math.max(1, w / Math.max(1, webglCanvas.clientWidth || window.innerWidth || w));
      const isNight = lightingMode === 'night';

      // Helper for crisp rounded pill rectangles
      const drawPill = (x: number, y: number, pw: number, ph: number, r: number): void => {
        const rr = Math.min(r, pw * 0.5, ph * 0.5);
        ctx.beginPath();
        ctx.moveTo(x + rr, y);
        ctx.lineTo(x + pw - rr, y);
        ctx.quadraticCurveTo(x + pw, y, x + pw, y + rr);
        ctx.lineTo(x + pw, y + ph - rr);
        ctx.quadraticCurveTo(x + pw, y + ph, x + pw - rr, y + ph);
        ctx.lineTo(x + rr, y + ph);
        ctx.quadraticCurveTo(x, y + ph, x, y + ph - rr);
        ctx.lineTo(x, y + rr);
        ctx.quadraticCurveTo(x, y, x + rr, y);
        ctx.closePath();
      };

      // 2. Top reference header badge
      const headerFontPx = Math.round((this.isPortraitLayout ? 18 : 22) * scale);
      const subFontPx = Math.round((this.isPortraitLayout ? 11 : 13) * scale);
      const headerTitle = 'Make the Perfect Drink — Ice Showcase';
      const headerSub = '23 Ice Shapes · 5 Special Variants';

      ctx.font = `700 ${headerFontPx}px "Lilita One", system-ui, sans-serif`;
      const titleW = ctx.measureText(headerTitle).width;
      ctx.font = `600 ${subFontPx}px "Varela Round", system-ui, sans-serif`;
      const subW = ctx.measureText(headerSub).width;

      const padX = Math.round(18 * scale);
      const padY = Math.round(10 * scale);
      const headerW = Math.max(titleW, subW) + padX * 2;
      const headerH = headerFontPx + subFontPx + padY * 2 + Math.round(4 * scale);
      const headerX = (w - headerW) * 0.5;
      const headerY = Math.round(16 * scale);

      ctx.save();
      drawPill(headerX, headerY, headerW, headerH, 16 * scale);
      ctx.fillStyle = isNight ? 'rgba(18, 24, 48, 0.88)' : 'rgba(255, 250, 243, 0.92)';
      ctx.fill();
      ctx.lineWidth = Math.max(1.5, 1.5 * scale);
      ctx.strokeStyle = isNight ? 'rgba(130, 190, 255, 0.38)' : 'rgba(145, 112, 92, 0.28)';
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.font = `700 ${headerFontPx}px "Lilita One", system-ui, sans-serif`;
      ctx.fillStyle = isNight ? '#f4f8ff' : '#3c2f28';
      ctx.fillText(headerTitle, w * 0.5, headerY + padY);

      ctx.font = `600 ${subFontPx}px "Varela Round", system-ui, sans-serif`;
      ctx.fillStyle = isNight ? '#9ec2eb' : '#766257';
      ctx.fillText(headerSub, w * 0.5, headerY + padY + headerFontPx + Math.round(3 * scale));
      ctx.restore();

      // 3. Project and composite all 16 piece labels onto the 2D canvas
      const labelTitlePx = Math.round((this.isPortraitLayout ? 10.5 : 13) * scale);
      const labelSubPx = Math.round((this.isPortraitLayout ? 8.5 : 10) * scale);

      camera.updateMatrixWorld();
      for (const entry of this.entries) {
        if (entry.page !== this.page) continue;
        this._projVec.set(
          entry.worldX,
          entry.labelAnchorOffsetY,
          entry.worldZ + entry.labelAnchorOffsetZ
        );
        this._projVec.project(camera);
        const cx = (this._projVec.x * 0.5 + 0.5) * w;
        const topY = (-this._projVec.y * 0.5 + 0.5) * h;

        const isVariant = entry.def.category === 'variant';
        ctx.font = `700 ${labelTitlePx}px "Varela Round", system-ui, sans-serif`;
        const tW = ctx.measureText(entry.def.label).width;
        let sW = 0;
        if (entry.def.sublabel) {
          ctx.font = `600 ${labelSubPx}px "Varela Round", system-ui, sans-serif`;
          sW = ctx.measureText(entry.def.sublabel).width;
        }

        const pillPadX = Math.round(9 * scale);
        const pillPadY = Math.round(5 * scale);
        const pw = Math.max(tW, sW) + pillPadX * 2;
        const ph =
          labelTitlePx +
          (entry.def.sublabel ? labelSubPx + Math.round(2 * scale) : 0) +
          pillPadY * 2;
        const px = THREE.MathUtils.clamp(cx - pw * 0.5, 6 * scale, w - pw - 6 * scale);
        const py = THREE.MathUtils.clamp(topY, 6 * scale, h - ph - 6 * scale);

        ctx.save();
        drawPill(px, py, pw, ph, 10 * scale);
        if (isNight) {
          ctx.fillStyle = isVariant ? 'rgba(30, 38, 72, 0.90)' : 'rgba(18, 24, 48, 0.86)';
          ctx.strokeStyle = isVariant ? 'rgba(255, 206, 92, 0.55)' : 'rgba(130, 190, 255, 0.34)';
        } else {
          ctx.fillStyle = isVariant ? 'rgba(255, 246, 224, 0.94)' : 'rgba(255, 250, 243, 0.92)';
          ctx.strokeStyle = isVariant ? 'rgba(217, 147, 38, 0.52)' : 'rgba(145, 112, 92, 0.28)';
        }
        ctx.fill();
        ctx.lineWidth = Math.max(1.2, 1.3 * scale);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.font = `700 ${labelTitlePx}px "Varela Round", system-ui, sans-serif`;
        ctx.fillStyle = isNight ? '#f4f8ff' : isVariant ? '#6e4206' : '#3c2f28';
        ctx.fillText(entry.def.label, px + pw * 0.5, py + pillPadY);

        if (entry.def.sublabel) {
          ctx.font = `600 ${labelSubPx}px "Varela Round", system-ui, sans-serif`;
          ctx.fillStyle = isNight ? '#a7c6e8' : '#7c624d';
          ctx.fillText(
            entry.def.sublabel,
            px + pw * 0.5,
            py + pillPadY + labelTitlePx + Math.round(2 * scale)
          );
        }
        ctx.restore();
      }

      const dataUrl = out.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'ice-showcase.png';
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
      return true;
    } catch {
      return false;
    }
  }

  public dispose(): void {
    for (const entry of this.entries) {
      entry.labelEl?.remove();
    }
    this.entries.length = 0;
    for (const geo of this.geometries) {
      geo.dispose();
    }
    for (const mat of this.materials) {
      mat.dispose();
    }
  }
}
