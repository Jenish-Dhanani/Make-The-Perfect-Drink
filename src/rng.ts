import type { FrozenSurpriseKind } from './types';

/**
 * Rare special cube spawn probabilities per eligible tray (count >= 4).
 * Mutually exclusive roll => 5% Golden, 4% Rainbow (9% combined), at most 1 special cube.
 */
export const SPECIAL_CUBE_RATES = {
  golden: 0.05,
  rainbow: 0.04,
} as const;

/** Deterministic FNV-1a 32-bit hash of a string */
export function hashString(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/** 32-bit avalanche mix combining a base seed with a salt value */
export function mixSeed(seed: number, salt: number): number {
  let h = ((seed >>> 0) ^ Math.imul(salt >>> 0, 0x9e3779b1)) >>> 0;
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35) >>> 0;
  h ^= h >>> 16;
  return (h >>> 0) || 1;
}

/** Generates a fresh randomized non-zero 32-bit seed */
export function createRandomSeed(): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    if (buf[0] !== 0) return buf[0] >>> 0;
  }
  const mixed = mixSeed(Date.now() >>> 0, Math.floor(Math.random() * 0xffffffff) >>> 0);
  return mixed || 1;
}

/** Mulberry32 deterministic 32-bit PRNG returning floats in [0, 1) */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface SpecialCubeRollResult {
  goldenIndices: number[];
  rainbowIndex: number;
  surpriseIndex: number;
  surpriseKind: FrozenSurpriseKind;
}

/**
 * Deterministically rolls rare Golden, Rainbow, and Frozen Surprise cube slots
 * for a tray given a 32-bit seed and cube count.
 *
 * - Explicit `explicitGoldenIndices` (if non-empty) are respected as overrides.
 * - Otherwise, eligible trays (count >= 4) roll once with a mutually exclusive
 *   chance: 5% Golden, 4% Rainbow (9% total), guaranteeing at most 1 special cube.
 */
export function rollSpecialCubes(
  seed: number,
  cubeCount: number,
  explicitGoldenIndices?: readonly number[]
): SpecialCubeRollResult {
  const rng = mulberry32(mixSeed(seed, 0x517cc1b7));
  const goldenIndices: number[] = [];
  let rainbowIndex = -1;

  if (explicitGoldenIndices && explicitGoldenIndices.length > 0) {
    for (const idx of explicitGoldenIndices) {
      if (idx >= 0 && idx < cubeCount && !goldenIndices.includes(idx)) {
        goldenIndices.push(idx);
      }
    }
  } else if (cubeCount >= 4) {
    const specialRoll = rng();
    if (specialRoll < SPECIAL_CUBE_RATES.golden) {
      goldenIndices.push(Math.floor(rng() * cubeCount));
    } else if (specialRoll < SPECIAL_CUBE_RATES.golden + SPECIAL_CUBE_RATES.rainbow) {
      rainbowIndex = Math.floor(rng() * cubeCount);
    }
  }

  // Pick 1 Frozen Surprise cube on larger trays (count >= 5) on a non-special slot
  let surpriseIndex = -1;
  let surpriseKind: FrozenSurpriseKind = 'star';
  if (cubeCount >= 5 && rng() < 0.35) {
    const candidates: number[] = [];
    for (let i = 0; i < cubeCount; i++) {
      if (!goldenIndices.includes(i) && i !== rainbowIndex) {
        candidates.push(i);
      }
    }
    if (candidates.length > 0) {
      surpriseIndex = candidates[Math.floor(rng() * candidates.length)];
      const kinds: readonly FrozenSurpriseKind[] = ['tiny_fruit', 'star', 'bonus_coin'];
      surpriseKind = kinds[Math.floor(rng() * kinds.length)];
    }
  }

  return {
    goldenIndices,
    rainbowIndex,
    surpriseIndex,
    surpriseKind,
  };
}
