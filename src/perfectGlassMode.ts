import type { DrinkThemeId, GlassShapeId } from './shopCatalog';
import type { LevelConfig } from './types';

export interface PerfectGlassStage {
  index: number;
  id: string;
  name: string;
  subtitle: string;
  description: string;
  glassId: GlassShapeId;
  drinkId: DrinkThemeId;
  /** Target fill ratio of the glass displacement span (0..1, e.g. 0.65 = 65%) */
  targetFillRatio: number;
  /** How much fill ratio each caught piece adds in this stage */
  fillPerPiece: number;
  /** Base coin reward on 3-star perfect pour */
  bonusCoins: number;
  level: LevelConfig;
}

export interface PerfectGlassEvaluation {
  targetPct: number;
  actualPct: number;
  errorPct: number;
  accuracyPct: number;
  stars: number;
  isPerfect: boolean;
  score: number;
  coinsEarned: number;
}

export const PERFECT_GLASS_STAGES: readonly PerfectGlassStage[] = [
  {
    index: 1,
    id: 'pg-measured-tumbler',
    name: 'Measured Tumbler',
    subtitle: 'Target 65% · Classic Ice',
    description: 'Pop just enough cubes to kiss the glowing target line — zero spills, zero overflow!',
    glassId: 'tumbler',
    drinkId: 'fizzy_cola',
    targetFillRatio: 0.65,
    fillPerPiece: 0.11,
    bonusCoins: 45,
    level: {
      id: 'pg-measured-tumbler',
      index: 1,
      name: 'Measured Tumbler',
      subtitle: 'Perfect Glass · Target 65%',
      difficulty: 'Easy',
      description: 'Stop right at the target line without spilling or overflowing!',
      parTwists: 3,
      garnish: 'citrus_wedge',
      tray: {
        cols: 3,
        rows: 3,
        shape: 'rectangle',
        layout: 'grid',
        halfW: 1.24,
        halfD: 0.98,
        spacingX: 0.56,
        spacingZ: 0.56,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.28,
        cavityShape: 'square',
        stiffness: 1.0,
        releaseThresholdBase: 0.45,
        sweetMin: 0.44,
        sweetMax: 0.85,
        color: '#6bb8a8',
        stressColor: '#4c9687',
        sheenColor: '#d9f5ef',
        attenuationColor: '#367065',
      },
      ice: {
        shape: 'cube',
        count: 9,
        pieceName: 'ice cubes',
        size: [0.36, 0.32, 0.36],
        restitution: 0.25,
        friction: 0.16,
        tableLinearDamping: 1.15,
        tableAngularDamping: 1.2,
        launchSpread: 0.94,
        angularBias: 0.95,
        tint: '#dff5ff',
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.78,
        topOuterR: 1.02,
        wallThickness: 0.08,
        color: '#d8f1f5',
        attenuationColor: '#b7e3eb',
        rimColor: '#f5fcff',
      },
    },
  },
  {
    index: 2,
    id: 'pg-citrus-highball',
    name: 'Citrus Highball',
    subtitle: 'Target 72% · Zesty Slices',
    description: 'Pace your pops to keep fizz calm while hitting the 72% target line.',
    glassId: 'highball',
    drinkId: 'citrus_pop',
    targetFillRatio: 0.72,
    fillPerPiece: 0.12,
    bonusCoins: 55,
    level: {
      id: 'pg-citrus-highball',
      index: 2,
      name: 'Citrus Highball',
      subtitle: 'Perfect Glass · Target 72%',
      difficulty: 'Medium',
      description: 'Precision pour into a tall highball — control the fizz!',
      parTwists: 3,
      garnish: 'citrus_wedge',
      tray: {
        cols: 3,
        rows: 3,
        shape: 'rectangle',
        layout: 'staggered',
        halfW: 1.32,
        halfD: 0.98,
        spacingX: 0.56,
        spacingZ: 0.56,
        cavityHalfW: 0.215,
        cavityHalfD: 0.215,
        cavityDepth: 0.23,
        cavityShape: 'citrus',
        stiffness: 1.08,
        releaseThresholdBase: 0.48,
        sweetMin: 0.46,
        sweetMax: 0.83,
        color: '#e0a958',
        stressColor: '#c28836',
        sheenColor: '#fff2d1',
        attenuationColor: '#96631c',
      },
      ice: {
        shape: 'citrus',
        count: 9,
        pieceName: 'citrus slices',
        size: [0.38, 0.16, 0.38],
        restitution: 0.28,
        friction: 0.18,
        tableLinearDamping: 1.15,
        tableAngularDamping: 1.18,
        launchSpread: 0.98,
        angularBias: 1.15,
        density: 0.92,
        tint: '#ffe052',
        palette: ['#ffe052', '#ff9b42', '#9be34d'],
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.76,
        topOuterR: 1.00,
        wallThickness: 0.08,
        color: '#ffe0eb',
        attenuationColor: '#ffc2d7',
        rimColor: '#fff5f8',
      },
    },
  },
  {
    index: 3,
    id: 'pg-berry-goblet',
    name: 'Berry Goblet',
    subtitle: 'Target 58% · Plump Berries',
    description: 'A lower target line — resist popping too many from the heart mould!',
    glassId: 'goblet',
    drinkId: 'berry_blast',
    targetFillRatio: 0.58,
    fillPerPiece: 0.145,
    bonusCoins: 65,
    level: {
      id: 'pg-berry-goblet',
      index: 3,
      name: 'Berry Goblet',
      subtitle: 'Perfect Glass · Target 58%',
      difficulty: 'Medium',
      description: 'Land 4 berries cleanly in the stemmed goblet without spilling.',
      parTwists: 2,
      garnish: 'cherry',
      tray: {
        cols: 6,
        rows: 1,
        shape: 'heart',
        layout: 'heart',
        halfW: 1.34,
        halfD: 1.26,
        spacingX: 0,
        spacingZ: 0,
        cavityHalfW: 0.205,
        cavityHalfD: 0.205,
        cavityDepth: 0.27,
        cavityShape: 'strawberry',
        stiffness: 1.14,
        releaseThresholdBase: 0.49,
        sweetMin: 0.47,
        sweetMax: 0.82,
        color: '#d46c72',
        stressColor: '#b54c53',
        sheenColor: '#ffd9dc',
        attenuationColor: '#873238',
      },
      ice: {
        shape: 'strawberry',
        count: 6,
        pieceName: 'strawberries',
        size: [0.35, 0.30, 0.40],
        restitution: 0.27,
        friction: 0.19,
        tableLinearDamping: 1.18,
        tableAngularDamping: 1.22,
        launchSpread: 1.0,
        angularBias: 1.18,
        density: 1.02,
        tint: '#eb3b5a',
        palette: ['#eb3b5a', '#fc5c65', '#d6304c'],
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.78,
        topOuterR: 1.02,
        wallThickness: 0.08,
        color: '#ebd9ff',
        attenuationColor: '#d4b5ff',
        rimColor: '#f8f2ff',
      },
    },
  },
  {
    index: 4,
    id: 'pg-tropical-mason',
    name: 'Tropical Mason',
    subtitle: 'Target 80% · Starfruit Mix',
    description: 'Fill high to 80% in the mason jar while keeping fizzy bubbles under control!',
    glassId: 'mason',
    drinkId: 'tropical_punch',
    targetFillRatio: 0.80,
    fillPerPiece: 0.10,
    bonusCoins: 75,
    level: {
      id: 'pg-tropical-mason',
      index: 4,
      name: 'Tropical Mason',
      subtitle: 'Perfect Glass · Target 80%',
      difficulty: 'Tricky',
      description: 'High-fill precision test — let the fizz settle between twists!',
      parTwists: 4,
      garnish: 'umbrella',
      tray: {
        cols: 4,
        rows: 3,
        shape: 'rectangle',
        layout: 'grid',
        halfW: 1.48,
        halfD: 0.96,
        spacingX: 0.52,
        spacingZ: 0.52,
        cavityHalfW: 0.195,
        cavityHalfD: 0.195,
        cavityDepth: 0.23,
        cavityShape: 'starfruit',
        stiffness: 1.22,
        releaseThresholdBase: 0.50,
        sweetMin: 0.48,
        sweetMax: 0.80,
        color: '#5fa89c',
        stressColor: '#3f8a7d',
        sheenColor: '#cff5ee',
        attenuationColor: '#316e63',
      },
      ice: {
        shape: 'tropical_slice',
        count: 12,
        pieceName: 'tropical slices',
        size: [0.35, 0.15, 0.35],
        restitution: 0.29,
        friction: 0.17,
        tableLinearDamping: 1.14,
        tableAngularDamping: 1.18,
        launchSpread: 1.02,
        angularBias: 1.25,
        density: 0.94,
        tint: '#ff6b7d',
        palette: ['#ff5268', '#e8e04d', '#99e854'],
      },
      glass: {
        offsetX: 0,
        offsetZ: 0.78,
        height: 1.72,
        bottomOuterR: 0.78,
        topOuterR: 1.00,
        wallThickness: 0.08,
        color: '#d9f7ee',
        attenuationColor: '#b3ebd9',
        rimColor: '#f2fffb',
      },
    },
  },
];

export function getPerfectGlassStage(zeroBasedIndex: number): PerfectGlassStage {
  const safe = ((Math.floor(zeroBasedIndex) % PERFECT_GLASS_STAGES.length) + PERFECT_GLASS_STAGES.length) % PERFECT_GLASS_STAGES.length;
  return PERFECT_GLASS_STAGES[safe];
}

export function evaluatePerfectGlass(
  stage: PerfectGlassStage,
  caught: number,
  missed: number,
  overflows: number
): PerfectGlassEvaluation {
  const targetPct = Math.round(stage.targetFillRatio * 100);
  const actualFillRatio = Math.min(1.15, caught * stage.fillPerPiece);
  const actualPct = Math.round(actualFillRatio * 100);
  const errorPct = Math.abs(actualPct - targetPct);
  const accuracyPct = Math.max(0, Math.min(100, 100 - errorPct * 2));

  let stars = 0;
  if (caught > 0) {
    if (errorPct <= 6 && missed === 0 && overflows === 0) {
      stars = 3;
    } else if (errorPct <= 13 && missed <= 1 && overflows === 0) {
      stars = 2;
    } else if (errorPct <= 22 && overflows <= 1) {
      stars = 1;
    }
  }

  const isPerfect = stars === 3;
  const score = Math.max(
    0,
    Math.round(accuracyPct * 12 + stars * 250 - missed * 120 - overflows * 180)
  );
  const coinsEarned =
    stars === 3
      ? stage.bonusCoins
      : stars === 2
        ? Math.round(stage.bonusCoins * 0.6)
        : stars === 1
          ? Math.round(stage.bonusCoins * 0.3)
          : 5;

  return {
    targetPct,
    actualPct,
    errorPct,
    accuracyPct,
    stars,
    isPerfect,
    score,
    coinsEarned,
  };
}
