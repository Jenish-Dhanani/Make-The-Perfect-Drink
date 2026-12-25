import rawLevels from './levels.json';
import { EXTRA, isExtra } from './moreIce';
import type { ChapterConfig, ExtraShape, LevelConfig } from './types';

interface LevelsFile {
  levels: LevelConfig[];
}

const parsed = rawLevels as unknown as LevelsFile;

export const shade = (hex: string, k: number): string =>
  '#' + [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16);
    return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)).toString(16).padStart(2, '0');
  }).join('');

/** Swaps the treat in a hand-made level for one or more of the newer shapes. Count and layout stay. */
function withShapes(level: LevelConfig, shapes: readonly ExtraShape[], name = level.name): LevelConfig {
  const first = EXTRA[shapes[0]];
  const s = Math.min(0.39, level.tray.cavityHalfW * 1.82);
  const piece = shapes.length > 1 ? 'mixed shapes' : first.piece;
  return {
    ...level,
    name,
    subtitle: `${level.ice.count} ${piece}`,
    description: `${level.ice.count} ${piece} in a silicone tray.`,
    tray: {
      ...level.tray,
      color: first.tray,
      stressColor: shade(first.tray, -0.28),
      sheenColor: shade(first.tray, 0.7),
      attenuationColor: shade(first.tray, -0.45),
    },
    ice: {
      ...level.ice,
      shape: shapes.length > 1 ? 'assorted' : shapes[0],
      mix: shapes.length > 1 ? [...shapes] : undefined,
      pieceName: piece,
      size: [s, s * first.thick, s],
      tint: first.colors[0],
      palette: first.colors,
    },
  };
}

/** Where each newer shape makes its first appearance */
const DEBUTS: Record<number, [string, ...ExtraShape[]]> = {
  9: ['Snowflake Nine', 'snowflake'],
  19: ['Bear Hug', 'bear'],
  21: ['Moon Rise', 'moon'],
  22: ['Blossom Bloom', 'blossom'],
  25: ['Gliding Fish', 'fish'],
  29: ['Butterfly Garden', 'butterfly'],
  30: ['Paw Parade', 'paw'],
  31: ['Donut Dozen', 'donut'],
  36: ['Pineapple Orchard', 'pineapple'],
  40: ['Crown Master', 'crown'],
  41: ['Seashell Cascade', 'shell'],
  42: ['Emerald Precision', 'emerald'],
  43: ['Party Mix Royale', 'donut', 'bear', 'blossom', 'fish'],
};
const BASE = parsed.levels.map((l) => {
  const d = DEBUTS[l.index];
  return d ? withShapes(l, d.slice(1) as ExtraShape[], d[0]) : l;
});
/** The new shape a level introduces, if any */
export function debutShape(n: number): string | null {
  const d = DEBUTS[n];
  return d && d.length === 2 ? EXTRA[d[1]].name : null;
}
/** Mixed trays for the later chapters, by theme */
const CHAPTER_MIX: Record<number, ExtraShape[]> = {
  60: ['fish', 'shell', 'pineapple'],
  75: ['blossom', 'butterfly', 'bear'],
  90: ['snowflake', 'moon', 'emerald'],
  105: ['donut', 'paw', 'fish', 'bear'],
  120: ['crown', 'emerald', 'moon'],
};
export const TOTAL_LEVELS = 120;

interface ChapterSpec {
  name: string;
  subtitle: string;
  end: number;
  trays: readonly string[];
}
/** Chapter list. Levels unlock in order; stars open reward chests instead of blocking progress. */
const CHAPTER_SPECS: readonly ChapterSpec[] = [
  { name: 'Kitchen Classics', subtitle: 'Learn the twist', end: 10, trays: [] },
  { name: 'Café Creations', subtitle: 'Shaped trays & fruity pours', end: 20, trays: [] },
  { name: 'Artisan Bar', subtitle: 'Moving glasses', end: 30, trays: [] },
  { name: 'Master Mixology', subtitle: 'Big trays, orbiting glasses', end: 45, trays: [] },
  { name: 'Mango Beach', subtitle: 'Sun, sand and slices', end: 60, trays: ['#f4a63c', '#36b5a2', '#ef6f6c'] },
  { name: 'Berry Garden', subtitle: 'Sweet and slippery', end: 75, trays: ['#d9538a', '#7fb84c', '#9b6fd6'] },
  { name: 'Frost Peak', subtitle: 'Firm trays, narrow rims', end: 90, trays: ['#4f9ce0', '#53c3d6', '#7d8df0'] },
  { name: 'Neon Diner', subtitle: 'Fast glasses', end: 105, trays: ['#e0508f', '#2fb8b0', '#8a5be0'] },
  { name: 'Royal Lounge', subtitle: 'For true mixologists', end: 120, trays: ['#c9973a', '#7c4fc4', '#c74a5b'] },
];

export const CHAPTERS: readonly ChapterConfig[] = CHAPTER_SPECS.map((c, i) => ({
  id: `chapter-${i + 1}`,
  index: i + 1,
  name: c.name,
  subtitle: c.subtitle,
  startLevel: i === 0 ? 1 : CHAPTER_SPECS[i - 1].end + 1,
  endLevel: c.end,
  requiredStars: 0,
}));

const MOODS = ['Sunny', 'Dizzy', 'Velvet', 'Breezy', 'Crystal', 'Twilight', 'Jolly', 'Turbo', 'Golden', 'Mellow', 'Zesty', 'Dreamy', 'Lucky'];
const TREATS: Record<string, string> = {
  cube: 'Cubes', fruit_cube: 'Berries', sphere: 'Pearls', stick: 'Sticks', popsicle: 'Popsicles', citrus: 'Citrus',
  strawberry: 'Strawberries', watermelon: 'Melons', heart: 'Hearts', honeycomb: 'Honeycombs', diamond: 'Diamonds',
  starfruit: 'Starfruit', half_lime: 'Limes', sphere_cube: 'Duet', mixed: 'Stars', berry_citrus: 'Medley',
  gem_heart: 'Jewels', citrus_berry: 'Spritz', party_mix: 'Party', tropical_slice: 'Tropics', royal_mix: 'Royals', summer_mix: 'Summer',
};
/** Levels 46+ remix the hand-made trays with new colours, rims and glass movement. */
function buildExtraLevel(n: number): LevelConfig {
  const chapter = CHAPTER_SPECS.find((c) => n <= c.end) ?? CHAPTER_SPECS[8];
  const plain = structuredClone(BASE[10 + ((n * 17) % 35)]);
  const long = plain.ice.shape === 'stick' || plain.ice.shape === 'popsicle';
  const base = n % 3 === 1 && !long ? withShapes(plain, CHAPTER_MIX[chapter.end]) : plain;
  const color = chapter.trays[n % chapter.trays.length];
  // Sawtooth: each group of five builds up, then the next one opens with a breather
  const wave = [0.05, 0.35, 0.6, 0.85, 1][n % 5];
  const depth = (n - 46) / 74;
  const hard = Math.min(1, 0.25 + depth * 0.45 + wave * 0.3);
  const s = base.ice.shape;
  const treat = isExtra(s) ? EXTRA[s].piece.replace(/^./, (c) => c.toUpperCase()) : (TREATS[s] ?? 'Mix');
  const sweetMin = 0.47 + hard * 0.05;
  const sweetMax = 0.84 - hard * 0.06;
  // Absolute rim size, so remixes of early trays are as demanding as late ones
  const rim = (0.95 - hard * 0.13) / base.glass.topOuterR;
  return {
    ...base,
    id: `lv-${n}`,
    index: n,
    name: `${MOODS[(n * 5) % MOODS.length]} ${treat}`,
    subtitle: `${base.ice.count} ${base.ice.pieceName}`,
    difficulty: hard > 0.75 ? 'Master' : 'Tricky',
    description: chapter.subtitle,
    tray: {
      ...base.tray,
      sweetMin,
      sweetMax,
      stiffness: 1.1 + hard * 0.35,
      releaseThresholdBase: Math.min(base.tray.releaseThresholdBase, sweetMin + 0.016),
      color,
      stressColor: shade(color, -0.28),
      sheenColor: shade(color, 0.7),
      attenuationColor: shade(color, -0.45),
    },
    glass: {
      ...base.glass,
      topOuterR: base.glass.topOuterR * rim,
      bottomOuterR: base.glass.bottomOuterR * rim,
      motion:
        wave < 0.1
          ? undefined
          : { type: n % 2 ? 'swayX' : 'orbit', amplitude: 0.28 + hard * 0.14, speed: 0.85 + hard * 0.5 },
    },
  };
}

function withGolden(level: LevelConfig): LevelConfig {
  // "Golden" goal levels carry enough golden pieces that one unlucky bounce doesn't end the try
  if (goalKind(level.index) !== 'golden') return level;
  const c = level.ice.count;
  const spots = c >= 9 ? [0.12, 0.38, 0.62, 0.88] : [0.2, 0.5, 0.8];
  return { ...level, ice: { ...level.ice, goldenIndices: spots.map((p) => Math.floor(c * p)) } };
}

export type GoalKind = 'catch' | 'golden' | 'combo' | 'tidy';

/** Each goal is introduced alone on an easy level, then rotates in. */
export function goalKind(n: number): GoalKind {
  if (n < 6) return 'catch';
  if (n % 10 === 0 || n % 10 === 4) return 'golden';
  if (n % 5 === 1) return 'combo';
  if (n % 5 === 3 && n > 10) return 'tidy';
  return 'catch';
}

/** One tougher level near the end of every five, flagged on the map so a loss feels fair */
export const isHardLevel = (n: number): boolean => n > 10 && n % 5 === 4;

/** Chunky shapes land more easily, so these Hard levels and one other get a narrower glass */
const NARROWER: Record<number, number> = { 19: 0.86, 54: 0.88, 94: 0.86, 97: 0.92, 109: 0.94 };
function tighten(level: LevelConfig): LevelConfig {
  const k = NARROWER[level.index];
  if (!k) return level;
  const g = level.glass;
  return { ...level, glass: { ...g, topOuterR: g.topOuterR * k, bottomOuterR: g.bottomOuterR * k } };
}

/** Colour bombs: every piece bursts into its own colour in the drink the player picked. Same tray, glass and goal as before. */
const BOMBS = ['#ff2459', '#1e8cff', '#ffc916', '#8a38ff', '#17c765', '#ff7a14'];
/** Plain one-colour pieces only: a blue strawberry would look wrong */
const BOMB_SHAPES = new Set<string>(['cube', 'fruit_cube', 'sphere', 'stick', 'popsicle', 'heart', 'honeycomb', 'diamond', 'sphere_cube', 'gem_heart', 'moon', 'bear', 'crown', 'emerald', 'blossom', 'butterfly', 'fish', 'shell', 'snowflake', 'paw', 'donut']);
function withBombs(levels: LevelConfig[]): LevelConfig[] {
  let last = -1; // so the first one is level 3
  return levels.map((level) => {
    const n = level.index;
    // About one in four, never on a golden goal or on a level that shows off a new shape
    if (n - last < 4 || goalKind(n) === 'golden' || DEBUTS[n] || !(level.ice.mix ?? [level.ice.shape]).every((x) => BOMB_SHAPES.has(x))) return level;
    last = n;
    return { ...level, name: n === 3 ? 'Colour Bombs' : `Colour Bomb ${isExtra(level.ice.shape) ? EXTRA[level.ice.shape].piece.replace(/^./, (c) => c.toUpperCase()) : (TREATS[level.ice.shape] ?? 'Mix')}`, ice: { ...level.ice, palette: BOMBS }, fx: { dye: true } };
  });
}

const NEON = ['#ff1e70', '#00c8ff', '#ffd400', '#8440ff', '#16e060', '#ff6a00'];
const GUMMY = ['#ff2b3f', '#22c23f', '#ff9a12', '#2f8cff', '#ff4fa0', '#ffd21a'];
/** Glow ice (played in dark mode) and jelly take turns between the colour bomb levels. Same tray, glass and goal as before. */
function withGlowAndJelly(levels: LevelConfig[]): LevelConfig[] {
  let last = 0;
  let glow = false;
  return levels.map((level) => {
    const n = level.index;
    const shapes = level.ice.mix ?? [level.ice.shape];
    if (level.fx || n < 5 || n - last < 4 || goalKind(n) === 'golden' || DEBUTS[n] || !shapes.every((x) => BOMB_SHAPES.has(x))) return level;
    last = n;
    glow = !glow;
    const kind = glow ? 'Glow' : 'Jelly';
    const treat = isExtra(level.ice.shape) ? EXTRA[level.ice.shape].piece.replace(/^./, (c) => c.toUpperCase()) : (TREATS[level.ice.shape] ?? 'Mix');
    return { ...level, name: `${kind} ${treat}`, ice: { ...level.ice, palette: glow ? NEON : GUMMY }, fx: glow ? { glow: true } : { jelly: true } };
  });
}

export const LEVELS: readonly LevelConfig[] = withGlowAndJelly(withBombs([
  ...BASE,
  ...Array.from({ length: TOTAL_LEVELS - BASE.length }, (_, i) => buildExtraLevel(BASE.length + 1 + i)),
].map(withGolden).map(tighten)));

export function getChapterForLevelIndex(oneBasedLevelIndex: number): ChapterConfig {
  const found = CHAPTERS.find(
    (ch) => oneBasedLevelIndex >= ch.startLevel && oneBasedLevelIndex <= ch.endLevel
  );
  return found ?? CHAPTERS[CHAPTERS.length - 1];
}

export function isChapterUnlocked(chapter: ChapterConfig, totalStars: number): boolean {
  return totalStars >= chapter.requiredStars;
}

export interface LevelPlayability {
  playable: boolean;
  reason: 'unlocked' | 'star_gate' | 'sequential';
  chapter: ChapterConfig;
  starsNeeded: number;
}

export function checkLevelPlayability(
  oneBasedLevelIndex: number,
  highestUnlockedLevel: number,
  totalStars: number
): LevelPlayability {
  const chapter = getChapterForLevelIndex(oneBasedLevelIndex);
  if (totalStars < chapter.requiredStars) {
    return {
      playable: false,
      reason: 'star_gate',
      chapter,
      starsNeeded: chapter.requiredStars - totalStars,
    };
  }
  if (oneBasedLevelIndex > highestUnlockedLevel) {
    return {
      playable: false,
      reason: 'sequential',
      chapter,
      starsNeeded: 0,
    };
  }
  return {
    playable: true,
    reason: 'unlocked',
    chapter,
    starsNeeded: 0,
  };
}

export function getLevelById(id: string): LevelConfig | undefined {
  return LEVELS.find((lvl) => lvl.id === id);
}

export function getLevelByIndex(zeroBasedIndex: number): LevelConfig {
  const clamped = Math.max(0, Math.min(LEVELS.length - 1, Math.floor(zeroBasedIndex)));
  return LEVELS[clamped];
}

export function computeStars(
  caught: number,
  total: number,
  twists: number,
  parTwists: number
): number {
  if (total <= 0) return 0;
  const effectiveTwists = Math.max(1, twists);
  if (caught === total && effectiveTwists <= parTwists) {
    return 3;
  }
  if (caught === total || (caught >= Math.ceil(total * 0.75) && effectiveTwists <= parTwists + 1)) {
    return 2;
  }
  if (caught >= Math.ceil(total * 0.45)) {
    return 1;
  }
  return 0;
}
