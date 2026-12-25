import type { DrinkThemeId, GlassShapeId } from './shopCatalog';

export type GameScreen = 'title' | 'playing' | 'gameover';

export type LightingMode = 'daylight' | 'golden_hour' | 'night';

export type CubeStatus = 'seated' | 'airborne' | 'in_glass' | 'missed';

export type CavityShape =
  | 'square'
  | 'round'
  | 'stick'
  | 'star'
  | 'popsicle'
  | 'citrus'
  | 'diamond'
  | 'heart'
  | 'hexagon'
  | 'half_lime'
  | 'strawberry'
  | 'watermelon'
  | 'starfruit';

export type TrayShape = 'rectangle' | 'round' | 'hexagon' | 'heart' | 'flower';

export type TrayLayout =
  | 'grid'
  | 'staggered'
  | 'diagonal'
  | 'chevron'
  | 'radial'
  | 'honeycomb'
  | 'heart';

export type GarnishType = 'cherry' | 'citrus_wedge' | 'umbrella';

export type ExtraShape =
  | 'snowflake'
  | 'moon'
  | 'blossom'
  | 'donut'
  | 'bear'
  | 'paw'
  | 'fish'
  | 'shell'
  | 'butterfly'
  | 'crown'
  | 'pineapple'
  | 'emerald';

export type IceShape =
  | ExtraShape
  | 'assorted'
  | 'cube'
  | 'sphere'
  | 'stick'
  | 'mixed'
  | 'popsicle'
  | 'citrus'
  | 'fruit_cube'
  | 'party_mix'
  | 'berry_citrus'
  | 'sphere_cube'
  | 'diamond'
  | 'heart'
  | 'honeycomb'
  | 'gem_heart'
  | 'royal_mix'
  | 'half_lime'
  | 'strawberry'
  | 'watermelon'
  | 'starfruit'
  | 'citrus_berry'
  | 'tropical_slice'
  | 'summer_mix';

export type DailyConstraintId =
  | 'one_twist'
  | 'zero_waste'
  | 'gentle_hands'
  | 'combo_master';

export interface DailyConstraintDef {
  id: DailyConstraintId;
  name: string;
  shortLabel: string;
  description: string;
  /** Optional max effort limit for Gentle Hands */
  maxEffort?: number;
  /** Optional min combo target for Combo Master */
  minCombo?: number;
  /** Optional max twists for One-Twist Wonder */
  maxTwists?: number;
}

export interface DailyChallengeConfig {
  dateKey: string;
  displayDate: string;
  constraint: DailyConstraintDef;
  glassId: GlassShapeId;
  drinkId: DrinkThemeId;
  bonusCoins: number;
  level: LevelConfig;
}

export interface DailyProgress {
  lastCompletedDate: string | null;
  streak: number;
  bestStreak: number;
  totalCompleted: number;
}

export type LevelDifficulty = 'Easy' | 'Medium' | 'Tricky' | 'Master';

export interface TrayConfig {
  cols: number;
  rows: number;
  /** Optional outer tray silhouette shape (default 'rectangle') */
  shape?: TrayShape;
  /** Optional cavity arrangement pattern (default 'grid') */
  layout?: TrayLayout;
  halfW: number;
  halfD: number;
  spacingX: number;
  spacingZ: number;
  cavityHalfW: number;
  cavityHalfD: number;
  cavityDepth: number;
  cavityShape: CavityShape;
  /** Multiplier on silicone spring stiffness (1.0 = classic soft, 1.55 = firm master) */
  stiffness: number;
  releaseThresholdBase: number;
  sweetMin: number;
  sweetMax: number;
  color: string;
  stressColor: string;
  sheenColor: string;
  attenuationColor: string;
}

export interface IceConfig {
  shape: IceShape;
  count: number;
  pieceName: string;
  size: [number, number, number];
  restitution: number;
  friction: number;
  tableLinearDamping: number;
  tableAngularDamping: number;
  launchSpread: number;
  angularBias: number;
  tint: string;
  /** Optional multi-colour palette for fruit cubes, citrus slices, and popsicles */
  palette?: string[];
  /** Shapes that alternate through an 'assorted' tray */
  mix?: ExtraShape[];
  /** Optional density override (default 0.92 for ice) */
  density?: number;
  /** Optional 0-based cavity indices that spawn as shimmering Golden Bonus pieces (+10 coins when caught) */
  goldenIndices?: number[];
}

export interface GlassMotionConfig {
  type: 'swayX' | 'orbit';
  amplitude: number;
  speed: number;
}

export interface GlassConfig {
  offsetX: number;
  offsetZ: number;
  height: number;
  bottomOuterR: number;
  topOuterR: number;
  wallThickness: number;
  color: string;
  attenuationColor: string;
  rimColor: string;
  /** Optional subtle angle in radians around Z */
  tiltZ?: number;
  /** Optional gentle horizontal/orbital motion for late-game challenges */
  motion?: GlassMotionConfig;
}

export interface LevelConfig {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  difficulty: LevelDifficulty;
  description: string;
  parTwists: number;
  /** Optional celebratory drink garnish dropped/popped on level completion */
  garnish?: GarnishType;
  tray: TrayConfig;
  ice: IceConfig;
  glass: GlassConfig;
  /** Special fun: colour bombs */
  fx?: { dye?: boolean; glow?: boolean; jelly?: boolean };
  /** Always has a rainbow piece in this slot */
  rainbowAt?: number;
  /** Which instrument the pieces play when they land */
  voice?: number;
}

export interface TrayDeformState {
  /** Antisymmetric twist along X-axis (radians at outer edges, roughly -0.95..+0.95) */
  twist: number;
  /** Symmetric arch/bow along X-axis (-0.75..+0.75) */
  bend: number;
  /** Gentle ergonomic forward/back tilt (radians) */
  tiltX: number;
  /** Gentle ergonomic side roll (radians) */
  tiltZ: number;
  /** Overall normalized flex effort 0..1.4 */
  effort: number;
  /** Instantaneous twist/bend speed for aggressive snap detection */
  snapSpeed: number;
}

export type FrozenSurpriseKind = 'tiny_fruit' | 'star' | 'bonus_coin';

export interface PerfectGlassProgress {
  bestStars: number;
  bestAccuracyPct: number;
  perfectCount: number;
  totalPlayed: number;
}

export interface RoundSummary {
  levelId: string;
  levelIndex: number;
  levelName: string;
  pieceName: string;
  parTwists: number;
  caught: number;
  missed: number;
  total: number;
  twists: number;
  stars: number;
  perfectOneTwist: boolean;
  score: number;
  coinsEarned: number;
  goldenCaught: number;
  goldenTotal: number;
  goldenBonusCoins: number;
  goldenStreakCompleted?: boolean;
  goldenStreakBonusCoins?: number;
  goldenMaxMultiplier?: number;
  rainbowCaught?: number;
  rainbowTotal?: number;
  rainbowBonusCoins?: number;
  surpriseCaught?: number;
  surpriseBonusCoins?: number;
  surpriseLabels?: string[];
  fizzOverflows?: number;
  fizzPrecisionBonusCoins?: number;
  hasReplay?: boolean;
  replayLabel?: string | null;
  maxCombo: number;
  isNewBest: boolean;
  hasNextLevel: boolean;
  /** Daily Challenge specific fields */
  isDaily?: boolean;
  dailyDateKey?: string;
  dailyDisplayDate?: string;
  dailyConstraintName?: string;
  dailyPassed?: boolean;
  dailyFailReason?: string;
  dailyBonusCoins?: number;
  dailyAlreadyClaimed?: boolean;
  dailyStreak?: number;
  /** Perfect Glass Challenge specific fields */
  isPerfectGlass?: boolean;
  perfectGlassStageName?: string;
  perfectGlassTargetPct?: number;
  perfectGlassActualPct?: number;
  perfectGlassErrorPct?: number;
  perfectGlassAccuracyPct?: number;
  perfectGlassHasNextStage?: boolean;
}

export interface LevelRecord {
  bestScore: number;
  bestStars: number;
  bestCaught: number;
  fewestTwistsAllCaught: number | null;
  perfectOneTwist: boolean;
}

export interface EndlessProgress {
  bestWave: number;
  bestDrinksStacked: number;
  bestCoinsRun: number;
  totalRuns: number;
}

export interface EndlessRunSummary {
  wavesCleared: number;
  stoppedOnWave: number;
  drinksStacked: number;
  piecesCaught: number;
  misses: number;
  maxMisses: number;
  coinsEarned: number;
  goldenCaught: number;
  maxCombo: number;
  bestWave: number;
  isNewBestWave: boolean;
  hasReplay?: boolean;
  replayLabel?: string | null;
}

export interface ChapterConfig {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  /** 1-based inclusive start level index */
  startLevel: number;
  /** 1-based inclusive end level index */
  endLevel: number;
  /** Total campaign stars required to unlock this chapter's Star Gate */
  requiredStars: number;
}

export interface ProgressSave {
  schemaVersion: number;
  lastLevelId: string;
  levels: Record<string, LevelRecord>;
  /** Highest star count achieved per level ID (0..3) */
  levelStars: Record<string, number>;
  /** 1-based highest sequentially unlocked level (starts at 1) */
  highestUnlockedLevel: number;
  /** Highest coins earned per level ID for High-Score Delta payouts */
  maxCoinsEarned: Record<string, number>;
  /** Whether the player has completed or skipped the new-player tutorial */
  tutorialCompleted: boolean;
  coins: number;
  unlockedGlasses: GlassShapeId[];
  unlockedDrinks: DrinkThemeId[];
  selectedGlassId: GlassShapeId;
  selectedDrinkId: DrinkThemeId;
  daily: DailyProgress;
  endless: EndlessProgress;
  perfectGlass?: PerfectGlassProgress;
}

export interface GamePublicState {
  screen: GameScreen;
  levelId: string;
  levelIndex: number;
  levelName: string;
  levelCount: number;
  highestUnlockedLevel: number;
  totalStars: number;
  pendingSessionCoins: number;
  tutorialActive: boolean;
  tutorialStep: number;
  trayShape: TrayShape;
  isDaily: boolean;
  dailyDateKey: string | null;
  dailyConstraintId: DailyConstraintId | null;
  dailyConstraintName: string | null;
  dailyFailed: boolean;
  dailyFailReason: string | null;
  dailyStreak: number;
  dailyCompletedToday: boolean;
  isEndless: boolean;
  endlessWave: number;
  endlessWavesCleared: number;
  endlessDrinksStacked: number;
  endlessMisses: number;
  endlessMaxMisses: number;
  endlessRunCoins: number;
  endlessBestWave: number;
  isPerfectGlass: boolean;
  perfectGlassStageIndex: number;
  perfectGlassTargetPct: number;
  perfectGlassFillPct: number;
  score: number;
  stars: number;
  coins: number;
  selectedGlassId: GlassShapeId;
  selectedDrinkId: DrinkThemeId;
  lives: number;
  cubesInGlass: number;
  cubesSeated: number;
  cubesMissed: number;
  totalCubes: number;
  goldenCaught: number;
  goldenTotal: number;
  rainbowCaught: number;
  rainbowTotal: number;
  currentSeed: number;
  shatteredCount: number;
  condensationLevel: number;
  hardwareAccelerated: boolean;
  webgpuSupported: boolean;
  rendererBackend: string;
  lightingMode: LightingMode;
  ecoMode: boolean;
  rainbowLiquidEnabled: boolean;
  rainbowLiquidMix: number;
  goldenModeActive: boolean;
  goldenModeTimeLeft: number;
  goldenMultiplier: number;
  goldenStreakPops: number;
  goldenStreakCompleted: boolean;
  surpriseTotal: number;
  surpriseRevealed: number;
  fizzLevel: number;
  fizzOverflows: number;
  hasReplay: boolean;
  replayActive: boolean;
  replayLabel: string | null;
  showcaseOpen: boolean;
  maxCombo: number;
  garnishVisible: boolean;
  twists: number;
  parTwists: number;
  effort: number;
  perfectOneTwist: boolean;
  player: {
    twist: number;
    bend: number;
    grabbing: boolean;
  };
}

export interface GameHandle {
  state: GamePublicState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  reset(): void;
  selectLevel(levelIndexOrId: number | string): void;
  startDailyChallenge(): void;
  startEndlessMode(): void;
  startPerfectGlass(stageIndex?: number): void;
  servePerfectGlass(): void;
  playReplay(): boolean;
  stopReplay(): void;
  openIceShowcase(): void;
  closeIceShowcase(): void;
  exportIceShowcasePng(): boolean;
  backToMenu(): void;
  nextLevel(): void;
  selectGlass(glassId: GlassShapeId): void;
  selectDrink(drinkId: DrinkThemeId): void;
  setLightingMode(mode: LightingMode): void;
  toggleLightingMode(): LightingMode;
  setNightMode(enabled: boolean): void;
  toggleNightMode(): LightingMode;
  setEcoMode(enabled: boolean): void;
  toggleEcoMode(): boolean;
  setRainbowLiquidEnabled(enabled: boolean): void;
  toggleRainbowLiquid(): boolean;
  /** Locks a deterministic 32-bit RNG seed for subsequent rounds, or pass null to restore randomized seeds */
  setSeed(seed: number | null): void;
  addTestCoins(amount: number): void;
  /** Deterministic test helper to apply a twist & bend pulse */
  applyTestTwist(twist: number, bend?: number, duration?: number): void;
  /** Diagnostic helper returning liquid surface height and frozen piece positions/submersion */
  getIcePositions(): {
    liquidSurfaceY: number;
    bowlBaseY: number;
    cubes: Array<{
      status: CubeStatus;
      x?: number;
      y: number;
      z?: number;
      radialDist?: number;
      innerR?: number;
      submergedFrac: number;
    }>;
  };
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
