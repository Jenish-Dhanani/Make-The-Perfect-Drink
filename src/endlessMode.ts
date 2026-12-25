import { DRINK_THEMES, type DrinkThemeId } from './shopCatalog';
import { mulberry32 } from './rng';
import { EXTRA, EXTRA_IDS } from './moreIce';
import { shade } from './levels';
import type {
  CavityShape,
  GarnishType,
  IceShape,
  LevelConfig,
  LevelDifficulty,
  TrayLayout,
} from './types';

export const ENDLESS_MAX_MISSES = 3;
export const WAVES_PER_DRINK = 2;

export interface EndlessWaveSpec {
  wave: number;
  drinkNumber: number;
  waveInDrink: number; // 1..WAVES_PER_DRINK
  drinkId: DrinkThemeId;
  level: LevelConfig;
}

interface TreatArchetype {
  name: string;
  pieceName: string;
  shape: IceShape;
  cavityShape: CavityShape;
  size: [number, number, number];
  cavityHalfW: number;
  cavityHalfD: number;
  cavityDepth: number;
  restitution: number;
  friction: number;
  tableLinearDamping: number;
  tableAngularDamping: number;
  launchSpread: number;
  angularBias: number;
  density?: number;
  tint: string;
  palette?: string[];
  trayColor: string;
  stressColor: string;
  sheenColor: string;
  attenuationColor: string;
  garnish: GarnishType;
  /** Minimum wave before this archetype enters rotation */
  minWave: number;
}

const ARCHETYPES: readonly TreatArchetype[] = [
  {
    name: 'Classic Ice',
    pieceName: 'ice cubes',
    shape: 'cube',
    cavityShape: 'square',
    size: [0.36, 0.32, 0.36],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.28,
    restitution: 0.26,
    friction: 0.16,
    tableLinearDamping: 1.15,
    tableAngularDamping: 1.2,
    launchSpread: 0.98,
    angularBias: 1.0,
    tint: '#dff5ff',
    trayColor: '#76b5a9',
    stressColor: '#56978b',
    sheenColor: '#d9f5ef',
    attenuationColor: '#3f786d',
    garnish: 'citrus_wedge',
    minWave: 1,
  },
  {
    name: 'Crystal Spheres',
    pieceName: 'round cubes',
    shape: 'sphere',
    cavityShape: 'round',
    size: [0.36, 0.36, 0.36],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.28,
    restitution: 0.31,
    friction: 0.14,
    tableLinearDamping: 1.08,
    tableAngularDamping: 1.12,
    launchSpread: 1.02,
    angularBias: 1.15,
    tint: '#e2f7ff',
    trayColor: '#7b9ec9',
    stressColor: '#5b7ea8',
    sheenColor: '#dcecff',
    attenuationColor: '#436085',
    garnish: 'cherry',
    minWave: 1,
  },
  {
    name: 'Zesty Citrus',
    pieceName: 'citrus slices',
    shape: 'citrus',
    cavityShape: 'citrus',
    size: [0.38, 0.16, 0.38],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.23,
    restitution: 0.29,
    friction: 0.18,
    tableLinearDamping: 1.15,
    tableAngularDamping: 1.18,
    launchSpread: 1.04,
    angularBias: 1.25,
    density: 0.92,
    tint: '#ffe052',
    palette: ['#ffe052', '#ff9b42', '#9be34d'],
    trayColor: '#e0a958',
    stressColor: '#c28836',
    sheenColor: '#fff2d1',
    attenuationColor: '#96631c',
    garnish: 'citrus_wedge',
    minWave: 2,
  },
  {
    name: 'Berry Fruit Cubes',
    pieceName: 'fruit cubes',
    shape: 'fruit_cube',
    cavityShape: 'square',
    size: [0.36, 0.31, 0.36],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.27,
    restitution: 0.27,
    friction: 0.18,
    tableLinearDamping: 1.18,
    tableAngularDamping: 1.22,
    launchSpread: 1.01,
    angularBias: 1.08,
    density: 1.02,
    tint: '#ff7b9c',
    palette: ['#ff6b8b', '#ffb347', '#9c72e8', '#6fd68f'],
    trayColor: '#d9897c',
    stressColor: '#bd685b',
    sheenColor: '#ffe3dd',
    attenuationColor: '#8f473c',
    garnish: 'cherry',
    minWave: 2,
  },
  {
    name: 'Chilled Ice Sticks',
    pieceName: 'ice sticks',
    shape: 'stick',
    cavityShape: 'stick',
    size: [0.22, 0.24, 0.56],
    cavityHalfW: 0.15,
    cavityHalfD: 0.31,
    cavityDepth: 0.26,
    restitution: 0.28,
    friction: 0.16,
    tableLinearDamping: 1.16,
    tableAngularDamping: 1.2,
    launchSpread: 1.04,
    angularBias: 1.22,
    tint: '#d9f6ff',
    trayColor: '#6aa9c4',
    stressColor: '#4c8ba6',
    sheenColor: '#d9f2fc',
    attenuationColor: '#36687d',
    garnish: 'citrus_wedge',
    minWave: 3,
  },
  {
    name: 'Mini Popsicles',
    pieceName: 'popsicles',
    shape: 'popsicle',
    cavityShape: 'popsicle',
    size: [0.25, 0.22, 0.54],
    cavityHalfW: 0.165,
    cavityHalfD: 0.31,
    cavityDepth: 0.26,
    restitution: 0.26,
    friction: 0.18,
    tableLinearDamping: 1.2,
    tableAngularDamping: 1.24,
    launchSpread: 1.05,
    angularBias: 1.25,
    density: 1.0,
    tint: '#ff8aa3',
    palette: ['#ff7096', '#ffb347', '#7dd87d', '#70c8ff'],
    trayColor: '#d67892',
    stressColor: '#b55671',
    sheenColor: '#ffdce6',
    attenuationColor: '#85394f',
    garnish: 'umbrella',
    minWave: 3,
  },
  {
    name: 'Sparkling Diamonds',
    pieceName: 'diamond gems',
    shape: 'diamond',
    cavityShape: 'diamond',
    size: [0.37, 0.33, 0.37],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.28,
    restitution: 0.29,
    friction: 0.14,
    tableLinearDamping: 1.12,
    tableAngularDamping: 1.18,
    launchSpread: 1.05,
    angularBias: 1.28,
    tint: '#d9f4ff',
    palette: ['#c7f0ff', '#e8dcff', '#ccf7f0'],
    trayColor: '#5b8ec4',
    stressColor: '#3f6da3',
    sheenColor: '#d4ecff',
    attenuationColor: '#2f5380',
    garnish: 'citrus_wedge',
    minWave: 3,
  },
  {
    name: 'Rose Berry Hearts',
    pieceName: 'heart cubes',
    shape: 'heart',
    cavityShape: 'heart',
    size: [0.38, 0.25, 0.38],
    cavityHalfW: 0.21,
    cavityHalfD: 0.21,
    cavityDepth: 0.27,
    restitution: 0.27,
    friction: 0.18,
    tableLinearDamping: 1.2,
    tableAngularDamping: 1.25,
    launchSpread: 1.05,
    angularBias: 1.18,
    density: 1.04,
    tint: '#ff7096',
    palette: ['#ff5c8a', '#ff8fab', '#e04f7b'],
    trayColor: '#cf6f8d',
    stressColor: '#b3496b',
    sheenColor: '#ffd9e5',
    attenuationColor: '#873853',
    garnish: 'cherry',
    minWave: 4,
  },
  {
    name: 'Half Lime Slices',
    pieceName: 'lime slices',
    shape: 'half_lime',
    cavityShape: 'half_lime',
    size: [0.38, 0.15, 0.36],
    cavityHalfW: 0.21,
    cavityHalfD: 0.20,
    cavityDepth: 0.22,
    restitution: 0.31,
    friction: 0.17,
    tableLinearDamping: 1.12,
    tableAngularDamping: 1.16,
    launchSpread: 1.06,
    angularBias: 1.32,
    density: 0.90,
    tint: '#99e854',
    palette: ['#99e854', '#b5f268', '#7cd943'],
    trayColor: '#5fa874',
    stressColor: '#408a56',
    sheenColor: '#d5f7de',
    attenuationColor: '#2c6b3f',
    garnish: 'citrus_wedge',
    minWave: 4,
  },
  {
    name: 'Plump Strawberries',
    pieceName: 'strawberries',
    shape: 'strawberry',
    cavityShape: 'strawberry',
    size: [0.35, 0.30, 0.40],
    cavityHalfW: 0.20,
    cavityHalfD: 0.22,
    cavityDepth: 0.27,
    restitution: 0.27,
    friction: 0.19,
    tableLinearDamping: 1.18,
    tableAngularDamping: 1.22,
    launchSpread: 1.04,
    angularBias: 1.22,
    density: 1.02,
    tint: '#eb3b5a',
    palette: ['#eb3b5a', '#fc5c65', '#d6304c'],
    trayColor: '#d46c72',
    stressColor: '#b54c53',
    sheenColor: '#ffd9dc',
    attenuationColor: '#873238',
    garnish: 'cherry',
    minWave: 4,
  },
  {
    name: 'Watermelon Wedges',
    pieceName: 'watermelon wedges',
    shape: 'watermelon',
    cavityShape: 'watermelon',
    size: [0.38, 0.16, 0.40],
    cavityHalfW: 0.21,
    cavityHalfD: 0.215,
    cavityDepth: 0.24,
    restitution: 0.29,
    friction: 0.18,
    tableLinearDamping: 1.16,
    tableAngularDamping: 1.2,
    launchSpread: 1.06,
    angularBias: 1.28,
    density: 0.96,
    tint: '#ff5268',
    palette: ['#ff5268', '#ff6b7d', '#eb3d56'],
    trayColor: '#66a87f',
    stressColor: '#488a62',
    sheenColor: '#d6f5e2',
    attenuationColor: '#316947',
    garnish: 'umbrella',
    minWave: 5,
  },
  {
    name: 'Starfruit Slices',
    pieceName: 'starfruit slices',
    shape: 'starfruit',
    cavityShape: 'starfruit',
    size: [0.39, 0.15, 0.39],
    cavityHalfW: 0.215,
    cavityHalfD: 0.215,
    cavityDepth: 0.23,
    restitution: 0.31,
    friction: 0.17,
    tableLinearDamping: 1.12,
    tableAngularDamping: 1.16,
    launchSpread: 1.08,
    angularBias: 1.36,
    density: 0.91,
    tint: '#e8e04d',
    palette: ['#e8e04d', '#f5ec69', '#d6cf3a'],
    trayColor: '#c9b355',
    stressColor: '#ab9435',
    sheenColor: '#faf2c8',
    attenuationColor: '#7d6b1f',
    garnish: 'umbrella',
    minWave: 5,
  },
  {
    name: 'Citrus & Berry Mix',
    pieceName: 'citrus & berries',
    shape: 'citrus_berry',
    cavityShape: 'round',
    size: [0.36, 0.24, 0.36],
    cavityHalfW: 0.205,
    cavityHalfD: 0.205,
    cavityDepth: 0.25,
    restitution: 0.29,
    friction: 0.18,
    tableLinearDamping: 1.15,
    tableAngularDamping: 1.2,
    launchSpread: 1.06,
    angularBias: 1.25,
    density: 0.96,
    tint: '#ff6b81',
    palette: ['#99e854', '#eb3b5a', '#ffd23f', '#fc5c65'],
    trayColor: '#d6896b',
    stressColor: '#b8684a',
    sheenColor: '#ffe4d6',
    attenuationColor: '#87462e',
    garnish: 'citrus_wedge',
    minWave: 6,
  },
  {
    name: 'Tropical Slice Party',
    pieceName: 'tropical slices',
    shape: 'tropical_slice',
    cavityShape: 'starfruit',
    size: [0.37, 0.16, 0.37],
    cavityHalfW: 0.205,
    cavityHalfD: 0.205,
    cavityDepth: 0.23,
    restitution: 0.30,
    friction: 0.17,
    tableLinearDamping: 1.14,
    tableAngularDamping: 1.18,
    launchSpread: 1.07,
    angularBias: 1.32,
    density: 0.94,
    tint: '#ff6b7d',
    palette: ['#ff5268', '#e8e04d', '#99e854'],
    trayColor: '#5fa89c',
    stressColor: '#3f8a7d',
    sheenColor: '#cff5ee',
    attenuationColor: '#316e63',
    garnish: 'umbrella',
    minWave: 6,
  },
  {
    name: 'Royal Mixology',
    pieceName: 'royal treats',
    shape: 'royal_mix',
    cavityShape: 'hexagon',
    size: [0.36, 0.25, 0.36],
    cavityHalfW: 0.20,
    cavityHalfD: 0.20,
    cavityDepth: 0.26,
    restitution: 0.29,
    friction: 0.17,
    tableLinearDamping: 1.15,
    tableAngularDamping: 1.18,
    launchSpread: 1.07,
    angularBias: 1.26,
    density: 1.0,
    tint: '#d9c7ff',
    palette: ['#78d5ff', '#ff6b94', '#ffd042', '#f2a93b'],
    trayColor: '#8f74ba',
    stressColor: '#704fa6',
    sheenColor: '#e8dcff',
    attenuationColor: '#543c7a',
    garnish: 'cherry',
    minWave: 7,
  },
  {
    name: 'Summer Feast Mix',
    pieceName: 'summer treats',
    shape: 'summer_mix',
    cavityShape: 'round',
    size: [0.36, 0.22, 0.36],
    cavityHalfW: 0.20,
    cavityHalfD: 0.20,
    cavityDepth: 0.25,
    restitution: 0.30,
    friction: 0.17,
    tableLinearDamping: 1.14,
    tableAngularDamping: 1.18,
    launchSpread: 1.08,
    angularBias: 1.30,
    density: 0.96,
    tint: '#ff8a65',
    palette: ['#99e854', '#eb3b5a', '#ff5268', '#e8e04d'],
    trayColor: '#e08963',
    stressColor: '#c26942',
    sheenColor: '#ffe3d4',
    attenuationColor: '#8f4729',
    garnish: 'umbrella',
    minWave: 8,
  },
  ...EXTRA_IDS.map((id, i): TreatArchetype => {
    const e = EXTRA[id];
    return {
      name: e.name, pieceName: e.piece, shape: id, cavityShape: 'round',
      size: [0.38, 0.38 * e.thick, 0.38], cavityHalfW: 0.21, cavityHalfD: 0.21, cavityDepth: 0.27,
      restitution: 0.28, friction: 0.16, tableLinearDamping: 1.15, tableAngularDamping: 1.2, launchSpread: 1.05, angularBias: 1.2,
      tint: e.colors[0], palette: e.colors,
      trayColor: e.tray, stressColor: shade(e.tray, -0.28), sheenColor: shade(e.tray, 0.7), attenuationColor: shade(e.tray, -0.45),
      garnish: 'umbrella', minWave: 2 + (i % 6),
    };
  }),
];

/** Coins rewarded for clearing a wave (scales with wave number) */
export function computeWaveClearCoins(wave: number): number {
  return 15 + Math.min(85, wave * 5);
}

/** Bonus coins rewarded when a stacked drink is full and served */
export function computeDrinkServedCoins(drinksStacked: number): number {
  return 25 + Math.min(75, drinksStacked * 5);
}

/** Bonus coins for 3+ multi-pop combos in Endless Mode */
export function computeComboBonusCoins(comboCount: number): number {
  if (comboCount >= 5) return 15;
  if (comboCount === 4) return 10;
  if (comboCount === 3) return 5;
  return 0;
}

/**
 * Generates an Endless Mode wave with progressive tray grids, trickier mixed
 * treat shapes, rising silicone stiffness, narrower sweet spots, occasional
 * Golden Bonus pieces, and gentle glass motion on deeper waves.
 */
export function generateEndlessWave(
  wave: number,
  runSeed: number,
  startDrinkIndex = 0
): EndlessWaveSpec {
  const safeWave = Math.max(1, Math.floor(wave));
  const rng = mulberry32((runSeed ^ (safeWave * 2654435761)) >>> 0);

  const drinkNumber = Math.floor((safeWave - 1) / WAVES_PER_DRINK) + 1;
  const waveInDrink = ((safeWave - 1) % WAVES_PER_DRINK) + 1;
  const drinkTheme = DRINK_THEMES[(startDrinkIndex + drinkNumber - 1) % DRINK_THEMES.length];

  // Filter archetypes unlocked by this wave, prioritising newer ones on higher waves
  const eligible = ARCHETYPES.filter((a) => a.minWave <= safeWave);
  let archetype: TreatArchetype;
  if (safeWave === 1) {
    archetype = ARCHETYPES[0]; // Friendly Classic Ice opener
  } else if (safeWave === 2) {
    archetype = eligible[1 + Math.floor(rng() * Math.min(3, eligible.length - 1))];
  } else {
    // Bias toward trickier shapes as waves climb
    const recentPool = eligible.filter((a) => a.minWave >= Math.min(5, Math.floor(safeWave / 2)));
    const pool = recentPool.length >= 3 && rng() < 0.72 ? recentPool : eligible;
    archetype = pool[Math.floor(rng() * pool.length)];
  }

  // Pick tray shape variant (non-rectangular moulds appear from Wave 2+ for visual & mechanical variety)
  let trayShape: import('./types').TrayShape = 'rectangle';
  let layout: TrayLayout = 'grid';
  let cols: number;
  let rows: number;
  let count: number;
  let cavHalfW: number;
  let cavHalfD: number;
  let spacingX: number;
  let spacingZ: number;
  let halfW: number;
  let halfD: number;
  let denseScale = 1.0;

  const isLong = archetype.shape === 'stick' || archetype.shape === 'popsicle';
  const useShapedTray = safeWave >= 2 && !isLong && rng() < (safeWave === 2 ? 0.65 : 0.55);

  if (useShapedTray) {
    if (archetype.shape === 'heart' || archetype.shape === 'strawberry') {
      trayShape = 'heart';
      layout = 'heart';
      cols = 6;
      rows = 1;
      count = 6;
      halfW = 1.34;
      halfD = 1.26;
      spacingX = 0;
      spacingZ = 0;
      cavHalfW = 0.205;
      cavHalfD = 0.205;
    } else if (archetype.shape === 'diamond' || archetype.shape === 'royal_mix') {
      trayShape = 'hexagon';
      layout = 'honeycomb';
      cols = 7;
      rows = 1;
      count = 7;
      halfW = 1.32;
      halfD = 1.22;
      spacingX = 0.62;
      spacingZ = 0;
      cavHalfW = 0.21;
      cavHalfD = 0.21;
    } else if (
      archetype.shape === 'starfruit' ||
      archetype.shape === 'tropical_slice' ||
      archetype.shape === 'summer_mix'
    ) {
      trayShape = 'flower';
      layout = 'radial';
      cols = 7;
      rows = 1;
      count = 7;
      halfW = 1.34;
      halfD = 1.28;
      spacingX = 0.66;
      spacingZ = 0;
      cavHalfW = 0.21;
      cavHalfD = 0.21;
    } else {
      const shapes: import('./types').TrayShape[] = ['round', 'hexagon', 'flower'];
      trayShape = shapes[Math.floor(rng() * shapes.length)];
      layout = trayShape === 'hexagon' ? 'honeycomb' : 'radial';
      cols = 7;
      rows = 1;
      count = 7;
      halfW = trayShape === 'round' ? 1.24 : 1.32;
      halfD = trayShape === 'round' ? 1.18 : 1.24;
      spacingX = trayShape === 'flower' ? 0.66 : 0.63;
      spacingZ = 0;
      cavHalfW = 0.21;
      cavHalfD = 0.21;
    }
  } else {
    // Grid dimensions scale cleanly from 3x2 -> 3x3 -> 4x2 -> 4x3 -> 4x4
    if (safeWave === 1) {
      cols = 3;
      rows = 2;
    } else if (safeWave === 2) {
      cols = 3;
      rows = 3;
    } else if (safeWave <= 4) {
      if (isLong) {
        cols = 4;
        rows = 2;
      } else {
        cols = rng() < 0.5 ? 3 : 4;
        rows = cols === 4 ? 2 : 3;
      }
    } else if (safeWave <= 7) {
      cols = 4;
      rows = isLong ? 2 : 3;
    } else if (safeWave <= 10) {
      cols = 4;
      rows = isLong ? 3 : rng() < 0.65 ? 3 : 4;
    } else {
      cols = 4;
      rows = isLong ? 3 : rng() < 0.45 ? 3 : 4;
    }

    count = cols * rows;

    // Layout variety enters from wave 3+
    if (safeWave >= 3 && !isLong && rows <= 3) {
      const r = rng();
      if (safeWave >= 6 && r < 0.28) layout = 'chevron';
      else if (safeWave >= 5 && r < 0.54) layout = 'diagonal';
      else if (r < 0.78) layout = 'staggered';
    }

    // Scale piece & cavity dimensions slightly down for dense 4x3 / 4x4 trays so everything fits cleanly
    denseScale = rows >= 4 ? 0.84 : cols >= 4 && rows >= 3 ? 0.91 : 1.0;
    cavHalfW = Number((archetype.cavityHalfW * denseScale).toFixed(3));
    cavHalfD = Number((archetype.cavityHalfD * denseScale).toFixed(3));
    spacingX = Number(
      (isLong ? Math.max(0.44, cavHalfW * 2 + 0.14) : Math.max(0.48, cavHalfW * 2 + 0.13)).toFixed(3)
    );
    spacingZ = Number(
      (isLong ? Math.max(0.70, cavHalfD * 2 + 0.12) : Math.max(0.48, cavHalfD * 2 + 0.13)).toFixed(3)
    );

    const staggerPadX = layout === 'staggered' ? spacingX * 0.24 : 0;
    const diagPadZ = layout === 'diagonal' || layout === 'chevron' ? 0.16 : 0;
    halfW = Number((((cols - 1) * spacingX) * 0.5 + cavHalfW + staggerPadX + 0.40).toFixed(3));
    halfD = Number((((rows - 1) * spacingZ) * 0.5 + cavHalfD + diagPadZ + 0.24).toFixed(3));
  }

  // Progressive stiffness & sweet-spot narrowing (capped so high waves stay skill-based and fair)
  const tier = Math.min(14, safeWave - 1);
  const stiffness = Number((1.0 + tier * 0.032).toFixed(2)); // 1.00 -> 1.45
  const releaseThresholdBase = Number((0.46 + tier * 0.006).toFixed(3)); // 0.46 -> 0.544
  const sweetMin = Number((0.45 + tier * 0.005).toFixed(3)); // 0.45 -> 0.52
  const sweetMax = Number((0.86 - tier * 0.0065).toFixed(3)); // 0.86 -> 0.769

  // Gentle glass motion from Wave 6+
  const enableMotion = safeWave >= 6 && (safeWave >= 9 || rng() < 0.55);
  const motionType = safeWave >= 10 && rng() < 0.4 ? 'orbit' : 'swayX';
  const motionAmp = Number(Math.min(0.36, 0.20 + (safeWave - 6) * 0.022).toFixed(2));
  const motionSpeed = Number(Math.min(1.18, 0.72 + (safeWave - 6) * 0.055).toFixed(2));

  // Glass rim slightly tightens on deeper waves while staying fair
  const topOuterR = Number(Math.max(0.97, 1.03 - Math.max(0, safeWave - 3) * 0.005).toFixed(3));
  const bottomOuterR = Number((topOuterR - 0.24).toFixed(3));

  const difficulty: LevelDifficulty =
    safeWave <= 2 ? 'Easy' : safeWave <= 5 ? 'Medium' : safeWave <= 8 ? 'Tricky' : 'Master';

  const scaledSize: [number, number, number] = [
    Number((archetype.size[0] * denseScale).toFixed(3)),
    Number((archetype.size[1] * denseScale).toFixed(3)),
    Number((archetype.size[2] * denseScale).toFixed(3)),
  ];

  const shapeLabel =
    trayShape === 'round'
      ? 'Round'
      : trayShape === 'hexagon'
        ? 'Hex'
        : trayShape === 'heart'
          ? 'Heart'
          : trayShape === 'flower'
            ? 'Blossom'
            : `${cols}×${rows}`;

  const level: LevelConfig = {
    id: `endless-wave-${safeWave}`,
    index: safeWave,
    name: archetype.name,
    subtitle: `Wave ${safeWave} · ${shapeLabel} ${archetype.pieceName}`,
    difficulty,
    description: `Stack ${archetype.pieceName} into your ${drinkTheme.name} — don't miss 3!`,
    parTwists: count >= 12 ? 3 : 2,
    garnish: archetype.garnish,
    tray: {
      cols,
      rows,
      shape: trayShape,
      layout,
      halfW,
      halfD,
      spacingX,
      spacingZ,
      cavityHalfW: cavHalfW,
      cavityHalfD: cavHalfD,
      cavityDepth: archetype.cavityDepth,
      cavityShape: archetype.cavityShape,
      stiffness,
      releaseThresholdBase,
      sweetMin,
      sweetMax,
      color: archetype.trayColor,
      stressColor: archetype.stressColor,
      sheenColor: archetype.sheenColor,
      attenuationColor: archetype.attenuationColor,
    },
    ice: {
      shape: archetype.shape,
      count,
      pieceName: archetype.pieceName,
      size: scaledSize,
      restitution: archetype.restitution,
      friction: archetype.friction,
      tableLinearDamping: archetype.tableLinearDamping,
      tableAngularDamping: archetype.tableAngularDamping,
      launchSpread: Number((archetype.launchSpread + Math.min(0.12, tier * 0.008)).toFixed(3)),
      angularBias: archetype.angularBias,
      density: archetype.density,
      tint: archetype.tint,
      palette: archetype.palette ? [...archetype.palette] : undefined,
    },
    glass: {
      offsetX: 0.0,
      offsetZ: 0.78,
      height: 1.68,
      bottomOuterR,
      topOuterR,
      wallThickness: 0.08,
      color: drinkTheme.glassTint,
      attenuationColor: drinkTheme.glassAttenuation,
      rimColor: drinkTheme.rimColor,
      motion: enableMotion
        ? {
            type: motionType,
            amplitude: motionAmp,
            speed: motionSpeed,
          }
        : undefined,
    },
  };

  return {
    wave: safeWave,
    drinkNumber,
    waveInDrink,
    drinkId: drinkTheme.id,
    level,
  };
}
