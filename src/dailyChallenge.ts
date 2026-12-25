import type {
  DailyChallengeConfig,
  DailyConstraintDef,
  DailyConstraintId,
  GarnishType,
  LevelConfig,
} from './types';
import type { DrinkThemeId, GlassShapeId } from './shopCatalog';
import { hashString, mulberry32 } from './rng';

export const DAILY_BONUS_COINS = 75;

const DAILY_CONSTRAINTS: readonly DailyConstraintDef[] = [
  {
    id: 'one_twist',
    name: 'One-Twist Wonder',
    shortLabel: '1 Twist Max',
    description: 'Empty the entire tray in a single twist (75%+ in glass).',
    maxTwists: 1,
  },
  {
    id: 'zero_waste',
    name: 'Zero Waste',
    shortLabel: '0 Misses Allowed',
    description: 'Every single piece must splash into the glass — no misses!',
  },
  {
    id: 'gentle_hands',
    name: 'Gentle Hands',
    shortLabel: 'No Over-Twist',
    description: 'Keep flex pressure below the red line throughout the pour.',
    maxEffort: 0.86,
  },
  {
    id: 'combo_master',
    name: 'Combo Master',
    shortLabel: '4x+ Combo',
    description: 'Land at least 4 pieces into the glass from a single twist.',
    minCombo: 4,
  },
];

interface DailyTrayPreset {
  name: string;
  subtitle: string;
  garnish: GarnishType;
  glassId: GlassShapeId;
  drinkId: DrinkThemeId;
  tray: LevelConfig['tray'];
  ice: LevelConfig['ice'];
  glass: LevelConfig['glass'];
}

const DAILY_PRESETS: readonly DailyTrayPreset[] = [
  {
    name: 'Diamond Fizz Special',
    subtitle: '9 Sparkling Diamond Gems',
    garnish: 'citrus_wedge',
    glassId: 'goblet',
    drinkId: 'blue_lagoon',
    tray: {
      cols: 3,
      rows: 3,
      layout: 'grid',
      halfW: 1.32,
      halfD: 1.04,
      spacingX: 0.60,
      spacingZ: 0.60,
      cavityHalfW: 0.23,
      cavityHalfD: 0.23,
      cavityDepth: 0.28,
      cavityShape: 'diamond',
      stiffness: 1.12,
      releaseThresholdBase: 0.49,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: '#5b8ec4',
      stressColor: '#3f6da3',
      sheenColor: '#d4ecff',
      attenuationColor: '#2f5380',
    },
    ice: {
      shape: 'diamond',
      count: 9,
      pieceName: 'diamond gems',
      size: [0.39, 0.34, 0.39],
      restitution: 0.28,
      friction: 0.14,
      tableLinearDamping: 1.12,
      tableAngularDamping: 1.18,
      launchSpread: 1.04,
      angularBias: 1.25,
      tint: '#d9f4ff',
      palette: ['#c7f0ff', '#e8dcff', '#ccf7f0'],
      goldenIndices: [4],
    },
    glass: {
      offsetX: 0.0,
      offsetZ: 0.78,
      height: 1.68,
      bottomOuterR: 0.78,
      topOuterR: 1.02,
      wallThickness: 0.08,
      color: '#d4f2ff',
      attenuationColor: '#6ab4db',
      rimColor: '#f2fbff',
    },
  },
  {
    name: 'Sweetheart Spritz Special',
    subtitle: '6 Rose & Berry Hearts · Heart Tray',
    garnish: 'cherry',
    glassId: 'retro_soda',
    drinkId: 'berry_blast',
    tray: {
      cols: 6,
      rows: 1,
      shape: 'heart',
      layout: 'heart',
      halfW: 1.34,
      halfD: 1.26,
      spacingX: 0.0,
      spacingZ: 0.0,
      cavityHalfW: 0.205,
      cavityHalfD: 0.205,
      cavityDepth: 0.27,
      cavityShape: 'heart',
      stiffness: 1.14,
      releaseThresholdBase: 0.49,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: '#cf6f8d',
      stressColor: '#b3496b',
      sheenColor: '#ffd9e5',
      attenuationColor: '#873853',
    },
    ice: {
      shape: 'heart',
      count: 6,
      pieceName: 'heart cubes',
      size: [0.39, 0.26, 0.39],
      restitution: 0.26,
      friction: 0.18,
      tableLinearDamping: 1.20,
      tableAngularDamping: 1.25,
      launchSpread: 1.04,
      angularBias: 1.15,
      density: 1.04,
      tint: '#ff7096',
      palette: ['#ff5c8a', '#ff8fab', '#e04f7b'],
      goldenIndices: [2, 4],
    },
    glass: {
      offsetX: 0.0,
      offsetZ: 0.78,
      height: 1.68,
      bottomOuterR: 0.76,
      topOuterR: 1.01,
      wallThickness: 0.08,
      color: '#ffd9e6',
      attenuationColor: '#cf7495',
      rimColor: '#fff2f7',
    },
  },
  {
    name: 'Zesty Lime Special',
    subtitle: '7 Half Lime Slices · Round Tray',
    garnish: 'citrus_wedge',
    glassId: 'tumbler',
    drinkId: 'citrus_pop',
    tray: {
      cols: 7,
      rows: 1,
      shape: 'round',
      layout: 'radial',
      halfW: 1.26,
      halfD: 1.20,
      spacingX: 0.64,
      spacingZ: 0.0,
      cavityHalfW: 0.215,
      cavityHalfD: 0.205,
      cavityDepth: 0.23,
      cavityShape: 'half_lime',
      stiffness: 1.15,
      releaseThresholdBase: 0.49,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: '#5fa89c',
      stressColor: '#3f8a7d',
      sheenColor: '#cff5ee',
      attenuationColor: '#316e63',
    },
    ice: {
      shape: 'half_lime',
      count: 7,
      pieceName: 'lime slices',
      size: [0.38, 0.15, 0.36],
      restitution: 0.31,
      friction: 0.17,
      tableLinearDamping: 1.12,
      tableAngularDamping: 1.16,
      launchSpread: 1.05,
      angularBias: 1.32,
      density: 0.90,
      tint: '#99e854',
      palette: ['#99e854', '#b5f268', '#7cd943'],
      goldenIndices: [0],
    },
    glass: {
      offsetX: 0.0,
      offsetZ: 0.78,
      height: 1.66,
      bottomOuterR: 0.77,
      topOuterR: 1.01,
      wallThickness: 0.08,
      color: '#e5f7cf',
      attenuationColor: '#8fc75c',
      rimColor: '#f6ffeb',
    },
  },
  {
    name: 'Golden Honeycomb Special',
    subtitle: '7 Honeycombs · Hexagon Tray',
    garnish: 'umbrella',
    glassId: 'mason',
    drinkId: 'peach_spritz',
    tray: {
      cols: 7,
      rows: 1,
      shape: 'hexagon',
      layout: 'honeycomb',
      halfW: 1.32,
      halfD: 1.22,
      spacingX: 0.62,
      spacingZ: 0.0,
      cavityHalfW: 0.21,
      cavityHalfD: 0.21,
      cavityDepth: 0.27,
      cavityShape: 'hexagon',
      stiffness: 1.18,
      releaseThresholdBase: 0.50,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: '#d49a42',
      stressColor: '#ba7327',
      sheenColor: '#fff0c7',
      attenuationColor: '#8f5d1a',
    },
    ice: {
      shape: 'honeycomb',
      count: 7,
      pieceName: 'honeycombs',
      size: [0.38, 0.25, 0.38],
      restitution: 0.26,
      friction: 0.19,
      tableLinearDamping: 1.22,
      tableAngularDamping: 1.25,
      launchSpread: 1.04,
      angularBias: 1.15,
      density: 1.06,
      tint: '#f7b733',
      palette: ['#f7b733', '#ffd452', '#e89623'],
      goldenIndices: [0, 4],
    },
    glass: {
      offsetX: 0.0,
      offsetZ: 0.78,
      height: 1.68,
      bottomOuterR: 0.78,
      topOuterR: 1.02,
      wallThickness: 0.08,
      color: '#ffecd1',
      attenuationColor: '#d49a55',
      rimColor: '#fff8ed',
    },
  },
  {
    name: 'Royal Mixology Special',
    subtitle: '7 Mixed Gems, Hearts & Starfruit · Blossom Tray',
    garnish: 'umbrella',
    glassId: 'highball',
    drinkId: 'lavender_lemonade',
    tray: {
      cols: 7,
      rows: 1,
      shape: 'flower',
      layout: 'radial',
      halfW: 1.34,
      halfD: 1.28,
      spacingX: 0.66,
      spacingZ: 0.0,
      cavityHalfW: 0.215,
      cavityHalfD: 0.215,
      cavityDepth: 0.27,
      cavityShape: 'hexagon',
      stiffness: 1.20,
      releaseThresholdBase: 0.50,
      sweetMin: 0.49,
      sweetMax: 0.83,
      color: '#8f74ba',
      stressColor: '#704fa6',
      sheenColor: '#e8dcff',
      attenuationColor: '#543c7a',
    },
    ice: {
      shape: 'royal_mix',
      count: 7,
      pieceName: 'royal treats',
      size: [0.38, 0.26, 0.38],
      restitution: 0.29,
      friction: 0.17,
      tableLinearDamping: 1.15,
      tableAngularDamping: 1.18,
      launchSpread: 1.06,
      angularBias: 1.25,
      density: 1.0,
      tint: '#d9c7ff',
      palette: ['#78d5ff', '#ff6b94', '#ffd042', '#f2a93b'],
      goldenIndices: [0, 3],
    },
    glass: {
      offsetX: 0.0,
      offsetZ: 0.78,
      height: 1.70,
      bottomOuterR: 0.77,
      topOuterR: 1.01,
      wallThickness: 0.08,
      color: '#ece0ff',
      attenuationColor: '#9b78d4',
      rimColor: '#f8f4ff',
    },
  },
  {
    name: 'Matcha Jewel Special',
    subtitle: '9 Gems & Hearts · Chevron Tray',
    garnish: 'cherry',
    glassId: 'goblet',
    drinkId: 'iced_matcha',
    tray: {
      cols: 3,
      rows: 3,
      layout: 'diagonal',
      halfW: 1.36,
      halfD: 1.08,
      spacingX: 0.58,
      spacingZ: 0.58,
      cavityHalfW: 0.22,
      cavityHalfD: 0.22,
      cavityDepth: 0.28,
      cavityShape: 'diamond',
      stiffness: 1.16,
      releaseThresholdBase: 0.49,
      sweetMin: 0.48,
      sweetMax: 0.84,
      color: '#7aa874',
      stressColor: '#588752',
      sheenColor: '#dbf5d5',
      attenuationColor: '#456e3f',
    },
    ice: {
      shape: 'gem_heart',
      count: 9,
      pieceName: 'jewel treats',
      size: [0.38, 0.28, 0.38],
      restitution: 0.27,
      friction: 0.16,
      tableLinearDamping: 1.16,
      tableAngularDamping: 1.20,
      launchSpread: 1.05,
      angularBias: 1.2,
      density: 1.0,
      tint: '#ff8aa8',
      palette: ['#d4f7ff', '#ff6b8f', '#b8f2d8'],
      goldenIndices: [4],
    },
    glass: {
      offsetX: 0.0,
      offsetZ: 0.78,
      height: 1.66,
      bottomOuterR: 0.77,
      topOuterR: 1.02,
      wallThickness: 0.08,
      color: '#e2f5da',
      attenuationColor: '#86ba75',
      rimColor: '#f5fcf2',
    },
  },
];

/** Returns local calendar date key as YYYY-MM-DD */
export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Returns yesterday's local calendar date key as YYYY-MM-DD */
export function getYesterdayDateKey(date = new Date()): string {
  const prev = new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1);
  return getLocalDateKey(prev);
}

/** Friendly British-English display date (e.g. "21 Dec") */
export function formatDisplayDate(date = new Date()): string {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${date.getDate()} ${months[date.getMonth()]}`;
}

/** Deterministically builds today's Daily Challenge from YYYY-MM-DD */
export function getDailyChallenge(date = new Date()): DailyChallengeConfig {
  const dateKey = getLocalDateKey(date);
  const displayDate = formatDisplayDate(date);
  const seed = hashString(`perfect-drink-daily-${dateKey}`);
  const rng = mulberry32(seed);

  // Rotate constraint deterministically by day index so consecutive days vary
  const dayNumber = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  const constraintIdx = ((dayNumber % DAILY_CONSTRAINTS.length) + DAILY_CONSTRAINTS.length) % DAILY_CONSTRAINTS.length;
  const baseConstraint = DAILY_CONSTRAINTS[constraintIdx];

  const presetIdx = Math.floor(rng() * DAILY_PRESETS.length);
  const preset = DAILY_PRESETS[presetIdx];

  const allowMotion = baseConstraint.id !== 'zero_waste' && baseConstraint.id !== 'one_twist' && rng() < 0.35;

  const glassCfg: LevelConfig['glass'] = {
    ...preset.glass,
    // Slightly widen rim on Zero Waste / One-Twist for fair, joyful completions
    topOuterR:
      baseConstraint.id === 'zero_waste' || baseConstraint.id === 'one_twist'
        ? Math.max(preset.glass.topOuterR, 1.04)
        : preset.glass.topOuterR,
    motion: allowMotion
      ? {
          type: 'swayX',
          amplitude: 0.30,
          speed: 0.85,
        }
      : undefined,
  };

  const constraint: DailyConstraintDef =
    baseConstraint.id === 'gentle_hands'
      ? {
          ...baseConstraint,
          maxEffort: Math.round((preset.tray.sweetMax + 0.04) * 100) / 100,
        }
      : { ...baseConstraint };

  const { goldenIndices: _ignoredGolden, ...presetIceRest } = preset.ice;

  const level: LevelConfig = {
    id: `daily-${dateKey}`,
    index: 0,
    name: preset.name,
    subtitle: `${preset.subtitle} · ${constraint.shortLabel}`,
    difficulty: 'Tricky',
    description: constraint.description,
    parTwists: constraint.id === 'one_twist' ? 1 : 2,
    garnish: preset.garnish,
    tray: { ...preset.tray },
    ice: {
      ...presetIceRest,
      palette: preset.ice.palette ? [...preset.ice.palette] : undefined,
    },
    glass: glassCfg,
  };

  return {
    dateKey,
    displayDate,
    constraint,
    glassId: preset.glassId,
    drinkId: preset.drinkId,
    bonusCoins: DAILY_BONUS_COINS,
    level,
  };
}

export function getConstraintById(id: DailyConstraintId): DailyConstraintDef {
  return DAILY_CONSTRAINTS.find((c) => c.id === id) ?? DAILY_CONSTRAINTS[0];
}
