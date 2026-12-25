import { CHAPTERS } from './levels';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import RAPIER from '@dimforge/rapier3d-compat';
import { SiliconeTray } from './trayMesh';
import { createGlassAndTable, type EnvironmentRig } from './glassAndTable';
import { IceCubeSystem, type IceCubeEntity } from './iceCubes';
import { IceShowcase } from './iceShowcase';
import { SoundEngine } from './audio';
import { HudController } from './hud';
import { warmupShaders } from './shaderWarmup';
import { createRandomSeed, hashString, mixSeed, rollSpecialCubes } from './rng';
import { computeStars, getLevelById, getChapterForLevelIndex,
  getLevelByIndex, LEVELS } from './levels';
import { getDailyChallenge } from './dailyChallenge';
import {
  computeComboBonusCoins,
  computeDrinkServedCoins,
  computeWaveClearCoins,
  ENDLESS_MAX_MISSES,
  generateEndlessWave,
  WAVES_PER_DRINK,
  type EndlessWaveSpec,
} from './endlessMode';
import {
  evaluatePerfectGlass,
  getPerfectGlassStage,
  PERFECT_GLASS_STAGES,
  type PerfectGlassStage,
} from './perfectGlassMode';
import { Backdrop, themeFor } from './backdrop';
import { MetaUi } from './meta/ui';
import { goalMet } from './meta/goals';
import { TUNING, type BoosterId } from './meta/economy';
import { ReplaySystem } from './replaySystem';
import {
  DRINK_THEMES,
  getDrinkTheme,
  getGlassShape,
  type DrinkThemeId,
  type GlassShapeId,
} from './shopCatalog';
import type {
  DailyChallengeConfig,
  EndlessRunSummary,
  GameHandle,
  GamePublicState,
  GameScreen,
  GarnishType,
  LevelConfig,
  LightingMode,
  RoundSummary,
  TrayDeformState,
} from './types';

interface PointerTrack {
  id: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  side: -1 | 1;
}

const FIXED_DT = 1 / 60;
const GOLDEN_MODE_DURATION = 10.0;
const LIGHTING_MODE_STORAGE_KEY = 'pop_the_tray_lighting_mode_v1';
const ECO_MODE_STORAGE_KEY = 'pop_the_tray_eco_mode_v1';
const GARNISH_CYCLE: readonly GarnishType[] = ['cherry', 'citrus_wedge', 'umbrella'];

// Reusable Daylight <-> Golden Hour <-> Night Mode palette & vector presets (zero per-frame allocations)
const DAY_BG_COLOR = new THREE.Color('#fff9f0');
const SUNSET_BG_COLOR = new THREE.Color('#ffd59e');
const NIGHT_BG_COLOR = new THREE.Color(0x060916);
const DAY_HEMI_SKY = new THREE.Color('#dceeff');
const DAY_HEMI_GROUND = new THREE.Color('#946339');
const SUNSET_HEMI_SKY = new THREE.Color('#ffcca8');
const SUNSET_HEMI_GROUND = new THREE.Color('#a65e3c');
const NIGHT_HEMI_SKY = new THREE.Color(0x0b1026);
const NIGHT_HEMI_GROUND = new THREE.Color(0x070914);
const DAY_KEY_COLOR = new THREE.Color('#fff8e7');
const SUNSET_KEY_COLOR = new THREE.Color('#ffd28a');
const NIGHT_KEY_COLOR = new THREE.Color('#5a7cc4');
const DAY_KEY_POS = new THREE.Vector3(3.6, 7.6, 3.2);
const SUNSET_KEY_POS = new THREE.Vector3(6.8, 2.35, 2.6);
const NIGHT_KEY_POS = new THREE.Vector3(-3.2, 7.2, 2.8);
const DAY_RIM_COLOR = new THREE.Color('#fff4e0');
const SUNSET_RIM_COLOR = new THREE.Color('#ffbe8a');
const NIGHT_RIM_COLOR = new THREE.Color('#ffb732');
const DAY_RIM_POS = new THREE.Vector3(-4.2, 4.2, -3.4);
const SUNSET_RIM_POS = new THREE.Vector3(-5.2, 3.0, -2.6);
const NIGHT_RIM_POS = new THREE.Vector3(-3.8, 3.2, -4.4);

declare global {
  interface Window {
    __splash?: {
      step(progress: number): void;
      ready(info: { drink: string; level: number; onPlay?: () => void; onGone?: () => void }): void;
      fail(): void;
      skip(): void;
    };
  }
}
/** Tells the loading screen how far we are and gives it a moment to draw */
function bootStep(progress: number): Promise<void> {
  window.__splash?.step(progress);
  return new Promise((done) => window.setTimeout(done, 24));
}

export class PerfectDrinkGame {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private readonly timer = new THREE.Timer();

  private readonly sound = new SoundEngine();
  private readonly hud: HudController;
  private readonly replay = new ReplaySystem();
  private readonly backdrop = new Backdrop();
  private readonly meta: MetaUi;

  private world!: RAPIER.World;
  private eventQueue!: RAPIER.EventQueue;
  private envRig!: EnvironmentRig;
  private tray: SiliconeTray | null = null;
  private cubeSystem: IceCubeSystem | null = null;
  private iceShowcase: IceShowcase | null = null;
  private showcaseOpen = false;
  private cubeMeshes: THREE.Object3D[] = [];
  private readonly stackedSystems: IceCubeSystem[] = [];
  private envMapTex: THREE.Texture | null = null;
  private nightEnvMapTex: THREE.Texture | null = null;

  // Lighting rig & Golden Hour / Night Mode state
  private hemiLight: THREE.HemisphereLight | null = null;
  private keyLight: THREE.DirectionalLight | null = null;
  private rimLight: THREE.DirectionalLight | null = null;
  private lightingMode: LightingMode = 'daylight';
  private goldenHourBlend = 0;
  private goldenHourTarget = 0;
  private nightBlend = 0;
  private nightTarget = 0;

  // Performance & hardware acceleration telemetry
  private readonly isMobileDevice: boolean;
  private readonly webgpuSupported: boolean;
  private readonly hardwareAccelerated: boolean;
  private readonly rendererBackend: string;
  private ecoMode = false;
  private lastRenderMs = 0;
  /** Performance-clock time until which a paused scene keeps drawing (then it freezes) */
  private redrawUntilMs = 0;
  private frameClockMs = 0;
  private lastBusySec = 0;
  private wasModalOpen = false;
  private shadowTick = 0;

  private currentLevelIndex = 0;
  private currentLevel: LevelConfig = LEVELS[0];
  private activeDaily: DailyChallengeConfig | null = null;
  private selectedGlassId: GlassShapeId = 'tumbler';
  private selectedDrinkId: DrinkThemeId = 'fizzy_cola';

  // Seeded RNG state (randomized per session & attempt; deterministic for Daily Challenge)
  private customSeedOverride: number | null = null;
  private currentSeed = 0;

  // Endless Mode state
  private isEndless = false;
  private endlessRunSeed = 1;
  private endlessStartDrinkIdx = 0;
  private endlessWaveSpec: EndlessWaveSpec | null = null;
  private endlessWave = 1;
  private endlessWavesCleared = 0;
  private endlessDrinksStacked = 0;
  private endlessMisses = 0;
  private endlessPiecesCaught = 0;
  private endlessGoldenCaught = 0;
  private endlessRunCoins = 0;
  private endlessRunCoinsBanked = 0;
  private endlessMaxCombo = 0;
  private endlessRunStartBestWave = 0;
  private endlessWaveTransitionTimer = 0;
  private endlessWaveTransitionPending = false;
  private endlessPendingDrinkServe = false;
  private endlessRunOverTriggered = false;
  private endlessRunOverDelay = 0;

  // Perfect Glass Challenge state
  private isPerfectGlass = false;
  private perfectGlassStageIndex = 0;
  private activePerfectGlassStage: PerfectGlassStage | null = null;

  // Golden Pop Streak state
  private goldenModeActive = false;
  private goldenModeTimer = 0;
  private goldenMultiplier = 1;
  private goldenMaxMultiplier = 1;
  private goldenStreakPops = 0;
  private goldenStreakCompleted = false;
  private goldenStreakBonusCoins = 0;
  private goldenStreakBonusScore = 0;

  // Rainbow Ice state
  private rainbowLiquidEnabled = true;
  private rainbowCaughtCount = 0;
  /** The rainbow piece has touched the drink and coloured it */
  private rainbowMixed = false;
  private notesOwed = 0;
  /** What each caught piece does when it meets the drink. `wait` is for the rare piece that stays dry on top of the others */
  private onTouch: Array<{ cube: IceCubeEntity; wait: number; run: (at: THREE.Vector3) => void }> = [];
  private rainbowBonusCoins = 0;
  private rainbowBonusScore = 0;

  // Frozen Surprise state
  private surpriseCaughtCount = 0;
  private surpriseBonusCoins = 0;
  private surpriseBonusScore = 0;
  private surpriseLabels: string[] = [];

  // Fizz Explosion state
  private fizzLevel = 0;
  private fizzPeak = 0;
  private fizzOverflows = 0;
  private fizzOverflowCooldown = 0;
  private lastSplashTimeSec = -10;

  // Satisfying Replay state
  private replayReturnScreen: GameScreen = 'playing';
  private replayCamPos = new THREE.Vector3();
  private replayCamLook = new THREE.Vector3();
  private readonly replayDeformScratch: TrayDeformState = {
    twist: 0,
    bend: 0,
    tiltX: 0,
    tiltZ: 0,
    effort: 0,
    snapSpeed: 0,
  };

  private screen: GameScreen = 'title';
  private paused = false;
  private ready = false;
  private rafId = 0;
  private elapsedSec = 0;
  private accumulator = 0;

  // Tray spring deformation state
  private readonly deform: TrayDeformState = {
    twist: 0,
    bend: 0,
    tiltX: 0,
    tiltZ: 0,
    effort: 0,
    snapSpeed: 0,
  };
  private twistVel = 0;
  private bendVel = 0;
  private tiltXVel = 0;
  private tiltZVel = 0;

  private targetTwist = 0;
  private targetBend = 0;
  private targetTiltX = 0;
  private targetTiltZ = 0;

  // Input state
  private readonly pointers = new Map<number, PointerTrack>();
  private readonly keysDown = new Set<string>();
  private primaryGrabSide: -1 | 0 | 1 = 0;
  private initialPinchDist = 0;
  private grabPeakEffort = 0;
  private grabPoppedCount = 0;
  private grabCountedTwist = false;

  // Test pulse helper (for deterministic playtests)
  private testPulseTimer = 0;
  private testPulseTwist = 0;
  private testPulseBend = 0;

  // Round stats & juice
  private twists = 0;
  private currentTwistId = 0;
  private readonly twistLandings = new Map<number, number>();
  private maxCombo = 0;
  private garnishTriggered = false;
  private score = 0;
  private lastStars = 0;
  private perfectOneTwist = false;
  private settleFinishDelay = 0;
  private dailyFailed = false;
  private dailyFailReason: string | null = null;
  private dailyFailDelay = 0;
  private announcedOneLeft = false;
  private lastAggressiveToastAt = -10;
  private cameraShake = 0;
  private bombStep = 0;
  private tuneEnded = false;
  /** Rainbow ice landed: the lights went down for the rest of this drink */
  private rainbowDusk = false;
  private titleCameraShift = 0;
  private readonly cameraBasePos = new THREE.Vector3(0, 5.15, 5.25);
  private readonly cameraLookAt = new THREE.Vector3(0, 1.36, 0.14);
  private readonly _camTarget = new THREE.Vector3();
  private readonly _glassCenterTop = new THREE.Vector3();

  public readonly state: GamePublicState = {
    screen: 'title',
    levelId: LEVELS[0].id,
    levelIndex: LEVELS[0].index,
    levelName: LEVELS[0].name,
    levelCount: LEVELS.length,
    highestUnlockedLevel: 1,
    totalStars: 0,
    pendingSessionCoins: 0,
    tutorialActive: false,
    tutorialStep: 0,
    trayShape: LEVELS[0].tray.shape ?? 'rectangle',
    isDaily: false,
    dailyDateKey: null,
    dailyConstraintId: null,
    dailyConstraintName: null,
    dailyFailed: false,
    dailyFailReason: null,
    dailyStreak: 0,
    dailyCompletedToday: false,
    isEndless: false,
    endlessWave: 1,
    endlessWavesCleared: 0,
    endlessDrinksStacked: 0,
    endlessMisses: 0,
    endlessMaxMisses: ENDLESS_MAX_MISSES,
    endlessRunCoins: 0,
    endlessBestWave: 0,
    isPerfectGlass: false,
    perfectGlassStageIndex: 0,
    perfectGlassTargetPct: 65,
    perfectGlassFillPct: 0,
    score: 0,
    stars: 0,
    coins: 0,
    selectedGlassId: 'tumbler',
    selectedDrinkId: 'fizzy_cola',
    lives: 1,
    cubesInGlass: 0,
    cubesSeated: LEVELS[0].ice.count,
    cubesMissed: 0,
    totalCubes: LEVELS[0].ice.count,
    goldenCaught: 0,
    goldenTotal: 0,
    rainbowCaught: 0,
    rainbowTotal: 0,
    currentSeed: 0,
    shatteredCount: 0,
    condensationLevel: 0.08,
    hardwareAccelerated: true,
    webgpuSupported: false,
    rendererBackend: 'webgl2',
    lightingMode: 'daylight',
    ecoMode: false,
    rainbowLiquidEnabled: true,
    rainbowLiquidMix: 0,
    goldenModeActive: false,
    goldenModeTimeLeft: 0,
    goldenMultiplier: 1,
    goldenStreakPops: 0,
    goldenStreakCompleted: false,
    surpriseTotal: 0,
    surpriseRevealed: 0,
    fizzLevel: 0,
    fizzOverflows: 0,
    hasReplay: false,
    replayActive: false,
    replayLabel: null,
    showcaseOpen: false,
    maxCombo: 0,
    garnishVisible: false,
    twists: 0,
    parTwists: LEVELS[0].parTwists,
    effort: 0,
    perfectOneTwist: false,
    player: {
      twist: 0,
      bend: 0,
      grabbing: false,
    },
  };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    this.isMobileDevice =
      (typeof window !== 'undefined' &&
        (window.matchMedia?.('(pointer: coarse)').matches ?? false)) ||
      (typeof navigator !== 'undefined' &&
        ((navigator.maxTouchPoints ?? 0) > 0 ||
          /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent ?? '')));
    this.webgpuSupported = typeof navigator !== 'undefined' && 'gpu' in navigator;

    // On mobile, use 'default' powerPreference so the OS does not lock the GPU to max thermal boost clocks
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: this.isMobileDevice ? 'default' : 'high-performance',
      stencil: false,
      preserveDrawingBuffer: false,
      precision: 'highp',
    });

    // Probe GPU hardware acceleration vs software rasterizer to tune DPR & shadow/transmission passes
    let isSoftwareGpu = false;
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const gpuName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? '') : '';
      isSoftwareGpu = /swiftshader|llvmpipe|software|mesa offscreen/i.test(gpuName);
    } catch {
      isSoftwareGpu = false;
    }
    this.hardwareAccelerated = !isSoftwareGpu;
    this.rendererBackend = this.webgpuSupported ? 'webgl2-gpu-ready' : 'webgl2';

    // Hydrate Battery Saver / Eco Mode preference
    this.ecoMode = this.readSavedEcoMode();
    this.applyRendererPixelRatio();
    // Half-res transmission buffer on mobile/software/eco (0.75 on desktop GPU)
    this.renderer.transmissionResolutionScale =
      isSoftwareGpu || this.isMobileDevice || this.ecoMode ? 0.5 : 0.75;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = DAY_BG_COLOR.clone();
    this.scene.fog = new THREE.Fog(DAY_BG_COLOR.getHex(), 12, 26);

    this.camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 60);

    // Hydrate saved lighting mode preference (Daylight / Golden Hour / Night Mode)
    this.lightingMode = this.readSavedLightingMode();
    this.goldenHourTarget = this.lightingMode === 'golden_hour' ? 1 : 0;
    this.goldenHourBlend = this.goldenHourTarget;
    this.nightTarget = this.lightingMode === 'night' ? 1 : 0;
    this.nightBlend = this.nightTarget;

    // Rainbow Liquid is a permanent live feature
    this.rainbowLiquidEnabled = true;

    this.hud = new HudController({
      onStart: () => this.startGame(),
      onStartTutorial: () => this.startTutorialFromMenu(),
      onStartDaily: () => this.startDailyChallenge(),
      onStartEndless: () => this.startEndlessMode(),
      onStartPerfectGlass: () => this.startPerfectGlass(),
      onServePerfectGlass: () => this.servePerfectGlass(),
      onPlayReplay: () => {
        this.playReplay();
      },
      onStopReplay: () => this.stopReplay(),
      onShareReplay: () => this.shareReplayClip(),
      onBackToMenu: () => this.backToMenu(),
      onReset: () => this.resetRound(),
      onNextLevel: () => this.nextLevel(),
      onSelectLevel: (idx) => this.selectLevel(idx, true, false),
      onSelectGlass: (glassId) => this.applyGlassAndDrink(glassId, this.selectedDrinkId),
      onSelectDrink: (drinkId) => this.applyGlassAndDrink(this.selectedGlassId, drinkId),
      onShopPurchase: () => {
        this.sound.unlockAndStartBgm();
        this.sound.playShopBuy();
      },
      onToggleMute: () => {
        const muted = this.sound.toggleMute();
        if (!muted) this.sound.playUiClick();
        return muted;
      },
      onToggleLightingMode: () => this.toggleLightingMode(),
      onToggleNightMode: () => this.toggleNightMode(),
      onToggleEcoMode: () => this.toggleEcoMode(),
      onOpenShowcase: () => this.openIceShowcase(),
      onCloseShowcase: () => this.closeIceShowcase(),
      onShowcasePage: () => this.flipShowcasePage(),
      onExportShowcase: () => {
        this.exportIceShowcasePng();
      },
      onUiClick: () => {
        this.sound.unlockAndStartBgm();
        this.sound.playUiClick();
      },
    });
    this.meta = new MetaUi({
      coins: () => this.hud.getCoins(),
      addCoins: (n) => this.hud.addCoins(n),
      starsOf: (level) => this.hud.getLevelRecord(LEVELS[level - 1].id).bestStars,
      totalStars: () => this.hud.getTotalStars().earned,
      highestLevel: () => this.hud.getHighestUnlockedLevel(),
      play: (level) => this.selectLevel(level - 1, true, false),
      exitToHome: () => this.backToMenu(),
      openSkins: () => this.hud.openShop(),
      mode: (id) => {
        if (id === 'daily') this.startDailyChallenge();
        else if (id === 'endless') this.startEndlessMode();
        else this.startPerfectGlass();
      },
      legacyClick: (id) => document.getElementById(id)?.click(),
      resetProgress: () => this.hud.resetProgress(),
      setModal: (open) => this.hud.setExternalModal(open),
      applyBooster: (id) => this.applyBooster(id),
      sound: (id) => {
        this.sound.unlockAndStartBgm();
        if (id === 'tap') this.sound.playUiClick();
        else if (id === 'buy') this.sound.playShopBuy();
        else if (id === 'chest') this.sound.playSurpriseReveal();
        else if (id === 'fail') this.sound.playConstraintFailed();
        else this.sound.playComboChime(4);
      },
    });
    // The level map replaces the old level list and title menu
    const toMap = (id: string): void =>
      document.getElementById(id)?.addEventListener(
        'click',
        (e) => {
          e.stopImmediatePropagation();
          this.backToMenu();
        },
        true
      );
    ['btn-levels', 'btn-summary-levels'].forEach(toMap);
    this.hud.setMutedIcon(this.sound.isMuted());
    this.hud.setLightingModeUi(this.lightingMode);
    this.hud.setEcoModeUi(this.ecoMode);

    this.handleResize();
    this.bindEvents();
  }

  private boostGlass(level: LevelConfig, id: BoosterId): LevelConfig {
    const g = level.glass;
    if (id === 'still') return { ...level, glass: { ...g, motion: undefined } };
    if (id === 'wide') {
      const k = TUNING.wideGlassScale;
      return { ...level, glass: { ...g, topOuterR: g.topOuterR * k, bottomOuterR: g.bottomOuterR * k } };
    }
    return level;
  }

  private applyBooster(id: BoosterId): void {
    this.requestRedraw();
    if (!this.envRig || (id !== 'wide' && id !== 'still')) return;
    this.currentLevel = this.boostGlass(this.currentLevel, id);
    this.applyGlassAndDrink(this.selectedGlassId, this.selectedDrinkId);
    this.handleResize();
  }

  /** Ice Magnet: bends the path of flying pieces so they come down inside the rim */
  private steerIce(): void {
    if (!this.cubeSystem) return;
    const g = this.envRig.getGlassBounds();
    const rimY = g.center.y + g.height;
    for (const cube of this.cubeSystem.cubes) {
      if (cube.status !== 'airborne') continue;
      const p = cube.body.translation();
      const v = cube.body.linvel();
      if (p.y < rimY - 0.15) continue;
      const h = Math.max(0.02, p.y - rimY);
      const t = Math.max(0.12, (v.y + Math.sqrt(v.y * v.y + 19.62 * h)) / 9.81);
      const k = 0.009;
      cube.body.setLinvel(
        {
          x: v.x + ((g.center.x - p.x) / t - v.x) * k,
          y: v.y,
          z: v.z + ((g.center.z - p.z) / t - v.z) * k,
        },
        true
      );
    }
  }

  private popAtGlass(at: THREE.Vector3, text: string): void {
    const p = this._camTarget.copy(at).project(this.camera);
    const spread = (Math.random() - 0.5) * 70;
    this.meta.popText(text, (p.x * 0.5 + 0.5) * window.innerWidth + spread, (0.5 - p.y * 0.5) * window.innerHeight);
  }

  private piecesMoving(): boolean {
    for (const cube of this.cubeSystem?.cubes ?? []) {
      if (cube.status === 'airborne') return true;
      if (cube.status === 'in_glass' && cube.settledTime < 0.35 && cube.airTime < 4.5) return true;
    }
    return false;
  }

  private roundFacts() {
    const c = this.cubeSystem!.getCounts();
    return {
      caught: c.inGlass,
      missed: c.missed,
      golden: c.goldenCaught,
      combo: this.maxCombo,
    };
  }

  private applyChapterTheme(): void {
    const chapter = getChapterForLevelIndex(this.currentLevel.index).index;
    if (!this.backdrop.setChapter(chapter)) return;
    const t = themeFor(chapter);
    DAY_BG_COLOR.set(t.glow);
    this.envRig.setTheme(t.wall, t.glow, t.table);
    this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
  }

  private isLiteMode(): boolean {
    return this.ecoMode;
  }

  private getTargetShadowSize(): number {
    if (this.isMobileDevice || !this.hardwareAccelerated) return 512;
    return 1024;
  }

  private applyRendererPixelRatio(): void {
    const maxDpr = this.ecoMode
      ? this.isMobileDevice || !this.hardwareAccelerated
        ? 1.0
        : 1.25
      : !this.hardwareAccelerated
        ? 1.25
        : this.isMobileDevice
          ? 1.5
          : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.renderer.setPixelRatio(dpr);
    if (this.composer) {
      this.composer.setPixelRatio(dpr);
    }
  }

  public async init(): Promise<void> {
    await bootStep(0.3);
    await RAPIER.init();
    this.world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
    // Firmer contacts, so a pile of ice settles without pieces sinking into each other or the glass
    this.world.integrationParameters.numSolverIterations = 8;
    this.world.integrationParameters.contact_natural_frequency = 60;
    this.eventQueue = new RAPIER.EventQueue(true);

    // Lighting rig: balanced sky fill paired with crisp warm-white key sun for rich wood & shadow contrast
    const hemiLight = new THREE.HemisphereLight('#dceeff', '#946339', 0.48);
    this.hemiLight = hemiLight;
    this.scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff8e7', 2.25);
    keyLight.position.copy(DAY_KEY_POS);
    keyLight.castShadow = true;
    const shadowSize = this.getTargetShadowSize();
    keyLight.shadow.mapSize.set(shadowSize, shadowSize);
    keyLight.shadow.radius = 2.4;
    keyLight.shadow.camera.near = 2.0;
    keyLight.shadow.camera.far = 16.0;
    const d = 4.0;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.camera.updateProjectionMatrix();
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    this.keyLight = keyLight;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#fff4e0', 0.42);
    rimLight.position.copy(DAY_RIM_POS);
    this.rimLight = rimLight;
    this.scene.add(rimLight);

    // Lightweight built-in RoomEnvironment baked once at startup (zero external HDRI downloads)
    const textureLoader = new THREE.TextureLoader();
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnvironment = new RoomEnvironment();
    this.envMapTex = pmremGenerator.fromScene(roomEnvironment, 0.04).texture;

    // Tint RoomEnvironment lights to softer warm-amber (#ffd9a8) for cozy Night Mode glass reflections
    const warmPanelColor = new THREE.Color('#ffd9a8');
    roomEnvironment.traverse((obj) => {
      if (obj instanceof THREE.PointLight) {
        obj.color.copy(warmPanelColor);
        obj.intensity *= 0.45;
      } else if (obj instanceof THREE.Mesh) {
        const mat = obj.material;
        if (mat instanceof THREE.MeshLambertMaterial) {
          mat.emissive.copy(warmPanelColor);
          mat.emissiveIntensity *= 0.45;
        } else if (mat instanceof THREE.MeshStandardMaterial) {
          mat.color.set('#2c221b');
        }
      }
    });
    this.nightEnvMapTex = pmremGenerator.fromScene(roomEnvironment, 0.06).texture;

    this.scene.environment = this.nightBlend >= 0.5 ? this.nightEnvMapTex : this.envMapTex;
    this.scene.environmentIntensity = 0.85;
    roomEnvironment.dispose();
    pmremGenerator.dispose();

    await bootStep(0.5);
    // Load saved progress (levels, coins, unlocked glasses & drinks)
    const saved = await this.hud.loadProgress().catch(() => null);
    if (saved) {
      const idx = LEVELS.findIndex((l) => l.id === saved.lastLevelId);
      if (idx >= 0) {
        this.currentLevelIndex = idx;
        this.currentLevel = LEVELS[idx];
      }
      this.selectedGlassId = saved.selectedGlassId;
      this.selectedDrinkId = saved.selectedDrinkId;
    }

    // Build 3D environment, selected glass shape & drink liquid, tray, and frozen items
    this.envRig = createGlassAndTable(
      this.world,
      textureLoader,
      this.currentLevel.glass,
      getGlassShape(this.selectedGlassId),
      getDrinkTheme(this.selectedDrinkId),
      this.isLiteMode(),
      this.ecoMode
    );
    this.scene.add(this.envRig.group, this.backdrop.mesh);
    this.applyChapterTheme();

    // Apply initial lighting mode immediately before shader warm-up
    this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);

    this.buildLevelEntities(this.currentLevel);

    // Post-processing threshold bloom pipeline for Night Mode (only HDR emissive > 1.0 glows)
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const bloomScale = this.isMobileDevice || !this.hardwareAccelerated ? 0.5 : 1.0;
    const composer = new EffectComposer(this.renderer);
    composer.setPixelRatio(this.renderer.getPixelRatio());
    composer.setSize(width, height);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(
        Math.max(1, Math.floor(width * bloomScale)),
        Math.max(1, Math.floor(height * bloomScale))
      ),
      0.44,
      0.4,
      1.25
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
    this.composer = composer;
    this.bloomPass = bloomPass;

    await bootStep(0.75);
    // Load audio in parallel with shader warm-up
    await Promise.all([
      this.sound.preload().catch(() => undefined),
      warmupShaders({
        renderer: this.renderer,
        scene: this.scene,
        camera: this.camera,
        composer: this.composer,
        textures: this.envRig.textures,
      }),
    ]);

    // From here on renderScene() decides when the shadow map is worth redrawing
    this.renderer.shadowMap.autoUpdate = false;

    this.ready = true;
    this.hud.setReady();
    this.hud.setCurrentLevel(this.currentLevel);
    this.hud.setScreen('title');
    await this.meta.eco.load();
    this.meta.showHome();
    this.syncPublicState();

    this.timer.reset();
    this.loop(performance.now());
    window.__splash?.ready({
      drink: this.selectedDrinkId,
      level: Math.min(this.hud.getHighestUnlockedLevel(), LEVELS.length),
      // This tap also lets the browser play sound, so the music is on when the map appears
      onPlay: () => {
        this.sound.playLiquidSplash(3.4);
        this.sound.playTuneEnd();
      },
    });
  }

  private applyGlassAndDrink(glassId: GlassShapeId, drinkId: DrinkThemeId): void {
    try {
      window.localStorage?.setItem('mpd_drink_v1', drinkId); // the loading screen pours the same drink
    } catch {
      // storage blocked: it falls back to cola
    }
    this.requestRedraw();
    this.selectedGlassId = glassId;
    this.selectedDrinkId = drinkId;
    if (this.envRig) {
      const effectiveDrinkId =
        this.isEndless && this.endlessWaveSpec
          ? this.endlessWaveSpec.drinkId
          : this.activeDaily
            ? this.activeDaily.drinkId
            : this.selectedDrinkId;
      this.envRig.rebuildGlass(
        this.currentLevel.glass,
        getGlassShape(this.selectedGlassId),
        getDrinkTheme(effectiveDrinkId)
      );
      this.envRig.beginGlow(!!this.currentLevel.fx?.glow);
      if (this.cubeSystem) {
        const counts = this.cubeSystem.getCounts();
        if (this.isEndless && this.endlessWaveSpec) {
          const waveFrac = counts.inGlass / Math.max(1, this.currentLevel.ice.count);
          this.envRig.setLiquidFillRatio(
            (this.endlessWaveSpec.waveInDrink - 1 + waveFrac) / WAVES_PER_DRINK
          );
        } else {
          this.envRig.setLiquidFillRatio(counts.inGlass / Math.max(1, this.currentLevel.ice.count));
        }
      }
      if (this.rainbowLiquidEnabled && this.rainbowMixed) {
        this.envRig.setRainbowInfusion(true, true);
      }
      this.syncCubeDrinkColor(getDrinkTheme(effectiveDrinkId).liquidColor);
    }
    this.syncPublicState();
  }

  private syncCubeDrinkColor(liquidColorHex: string): void {
    this.cubeSystem?.setDrinkColor(liquidColorHex);
    for (const sys of this.stackedSystems) {
      sys.setDrinkColor(liquidColorHex);
    }
  }

  private clearStackedSystems(): void {
    for (const sys of this.stackedSystems) {
      this.scene.remove(sys.group);
      sys.dispose();
    }
    this.stackedSystems.length = 0;
  }

  private bankUnbankedEndlessCoins(): void {
    if (!this.isEndless) return;
    const unbanked = Math.max(0, this.endlessRunCoins - this.endlessRunCoinsBanked);
    if (unbanked > 0) {
      this.endlessRunCoinsBanked += unbanked;
      this.hud.addCoins(unbanked);
    }
  }

  private resolveTraySeed(
    level: LevelConfig,
    daily: DailyChallengeConfig | null = null,
    endlessWave?: number
  ): number {
    if (this.customSeedOverride !== null) {
      if (this.isEndless && endlessWave !== undefined) {
        return mixSeed(this.customSeedOverride, endlessWave * 0x9e3779b1);
      }
      return this.customSeedOverride;
    }
    if (daily) {
      return hashString(`perfect-drink-daily-tray-${daily.dateKey}`);
    }
    if (this.isEndless) {
      const wave = endlessWave ?? this.endlessWave;
      return mixSeed(this.endlessRunSeed, wave * 0x9e3779b1);
    }
    // Campaign trays are fixed: "Play again" gives the same golden, rainbow and surprise pieces
    const base = hashString(`perfect-drink-level-${level.index}`);
    if (level.index % 6 !== 3 || level.ice.goldenIndices?.length) return base;
    // Every sixth level always carries a rainbow piece
    for (let salt = 0; salt < 200; salt++) {
      const seed = mixSeed(base, salt * 0x9e3779b1);
      if (rollSpecialCubes(seed, level.ice.count).rainbowIndex >= 0) return seed;
    }
    return base;
  }

  private buildLevelEntities(level: LevelConfig, daily: DailyChallengeConfig | null = null): void {
    this.clearStackedSystems();
    if (this.tray) {
      this.scene.remove(this.tray.group);
      this.tray.dispose();
      this.tray = null;
    }
    if (this.cubeSystem) {
      this.scene.remove(this.cubeSystem.group);
      this.cubeSystem.dispose();
      this.cubeSystem = null;
    }

    const glassId = daily ? daily.glassId : this.selectedGlassId;
    const drinkId = daily ? daily.drinkId : this.selectedDrinkId;

    // Always the drink the player picked: special levels never swap it
    const theme = getDrinkTheme(drinkId);
    this.envRig.rebuildGlass(
      level.glass,
      getGlassShape(glassId),
      theme
    );
    this.bombStep = 0;
    this.envRig.setLiquidFillRatio(0);

    this.tray = new SiliconeTray(this.world, level.tray, level.ice);
    this.scene.add(this.tray.group);

    const traySeed = this.resolveTraySeed(level, daily);
    this.currentSeed = traySeed;
    this.cubeSystem = new IceCubeSystem(this.world, level, traySeed, this.isLiteMode());
    this.syncCubeDrinkColor(getDrinkTheme(drinkId).liquidColor);
    this.cubeMeshes = this.cubeSystem.cubes.map((c) => c.mesh);
    this.scene.add(this.cubeSystem.group);

    this.applyChapterTheme();
    this.handleResize();
    this.hud.setCurrentLevel(level, daily);
    this.resetRoundInternal();
  }

  private loadEndlessWave(waveNumber: number, keepGlassAndStack: boolean): void {
    const spec = generateEndlessWave(waveNumber, this.endlessRunSeed, this.endlessStartDrinkIdx);
    this.endlessWaveSpec = spec;
    this.endlessWave = waveNumber;
    this.currentLevel = spec.level;

    if (keepGlassAndStack && this.cubeSystem) {
      this.cubeSystem.freezeInGlassForStacking(this.envRig.getGlassBounds());
      this.stackedSystems.push(this.cubeSystem);
      this.cubeSystem = null;
    } else {
      this.clearStackedSystems();
      if (this.cubeSystem) {
        this.scene.remove(this.cubeSystem.group);
        this.cubeSystem.dispose();
        this.cubeSystem = null;
      }
      this.envRig.rebuildGlass(
        spec.level.glass,
        getGlassShape(this.selectedGlassId),
        getDrinkTheme(spec.drinkId)
      );
      this.envRig.setLiquidFillRatio(0);
      this.envRig.hideGarnish();
    }

    if (this.tray) {
      this.scene.remove(this.tray.group);
      this.tray.dispose();
      this.tray = null;
    }

    this.tray = new SiliconeTray(this.world, spec.level.tray, spec.level.ice);
    this.scene.add(this.tray.group);

    const waveSeed = this.resolveTraySeed(spec.level, null, waveNumber);
    this.currentSeed = waveSeed;
    this.cubeSystem = new IceCubeSystem(this.world, spec.level, waveSeed, this.isLiteMode());
    this.syncCubeDrinkColor(getDrinkTheme(spec.drinkId).liquidColor);
    this.cubeMeshes = this.cubeSystem.cubes.map((c) => c.mesh);
    this.scene.add(this.cubeSystem.group);

    this.hud.setEndlessWave(waveNumber, spec.drinkNumber, spec.level);
    this.resetRoundInternal(keepGlassAndStack);

    const bestWave = Math.max(this.hud.getEndlessProgress().bestWave, this.endlessWavesCleared);
    this.hud.updateEndlessHud(
      this.endlessDrinksStacked,
      this.endlessMisses,
      ENDLESS_MAX_MISSES,
      this.endlessRunCoins,
      bestWave,
      false
    );
  }

  private readSavedLightingMode(): LightingMode {
    try {
      const saved = window.localStorage?.getItem(LIGHTING_MODE_STORAGE_KEY);
      if (saved === 'golden_hour' || saved === 'daylight' || saved === 'night') {
        return saved;
      }
    } catch {
      // Ignore storage access failures in restricted iframes
    }
    return 'daylight';
  }

  private persistLightingMode(mode: LightingMode): void {
    try {
      window.localStorage?.setItem(LIGHTING_MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage write failures
    }
  }

  public setLightingMode(mode: LightingMode, immediate = false): void {
    this.lightingMode = mode;
    this.goldenHourTarget = mode === 'golden_hour' ? 1 : 0;
    this.nightTarget = mode === 'night' ? 1 : 0;
    this.rainbowDusk = false; // the player's own choice wins
    if (this.currentLevel.fx?.glow && this.screen === 'playing') {
      this.goldenHourTarget = 0;
      this.nightTarget = 1;
    }
    this.persistLightingMode(mode);
    this.hud.setLightingModeUi(mode);
    if (immediate) {
      this.goldenHourBlend = this.goldenHourTarget;
      this.nightBlend = this.nightTarget;
      this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
    }
    this.syncPublicState();
  }

  public toggleLightingMode(): LightingMode {
    const next: LightingMode = this.lightingMode === 'golden_hour' ? 'daylight' : 'golden_hour';
    this.setLightingMode(next, false);
    if (this.screen === 'playing') {
      this.hud.showToast(
        next === 'golden_hour' ? 'Golden Hour Sunset' : 'Morning Daylight',
        1400
      );
    }
    return next;
  }

  public toggleNightMode(): LightingMode {
    const next: LightingMode = this.lightingMode === 'night' ? 'daylight' : 'night';
    this.setLightingMode(next, false);
    if (this.screen === 'playing') {
      this.hud.showToast(
        next === 'night' ? 'Night Mode (Exp): On' : 'Morning Daylight',
        1400
      );
    }
    return next;
  }

  private readSavedEcoMode(): boolean {
    try {
      const saved = window.localStorage?.getItem(ECO_MODE_STORAGE_KEY);
      if (saved === 'true') return true;
      if (saved === 'false') return false;
    } catch {
      // Ignore storage access failures in restricted iframes
    }
    return false;
  }

  private persistEcoMode(enabled: boolean): void {
    try {
      window.localStorage?.setItem(ECO_MODE_STORAGE_KEY, enabled ? 'true' : 'false');
    } catch {
      // Ignore storage write failures
    }
  }

  public setEcoMode(enabled: boolean): void {
    this.requestRedraw();
    this.ecoMode = enabled;
    this.persistEcoMode(enabled);
    this.hud.setEcoModeUi(enabled);
    this.applyRendererPixelRatio();
    this.renderer.transmissionResolutionScale =
      !this.hardwareAccelerated || this.isMobileDevice || this.ecoMode ? 0.5 : 0.75;

    if (this.keyLight) {
      const targetShadow = this.getTargetShadowSize();
      if (this.keyLight.shadow.mapSize.x !== targetShadow) {
        this.keyLight.shadow.mapSize.set(targetShadow, targetShadow);
        if (this.keyLight.shadow.map) {
          this.keyLight.shadow.map.dispose();
          this.keyLight.shadow.map = null;
        }
      }
    }

    const lite = this.isLiteMode();
    if (this.envRig) {
      this.envRig.setLiteMode(lite, this.ecoMode);
    }
    if (this.cubeSystem) {
      this.cubeSystem.setLiteMode(lite);
    }
    for (const stacked of this.stackedSystems) {
      stacked.setLiteMode(lite);
    }
    this.syncPublicState();
  }

  public toggleEcoMode(): boolean {
    const next = !this.ecoMode;
    this.setEcoMode(next);
    if (this.screen === 'playing') {
      this.hud.showToast(
        next ? 'Battery Saver: On (30 fps · Cooler)' : 'Battery Saver: Off',
        1600
      );
    }
    return next;
  }

  public setRainbowLiquidEnabled(_enabled: boolean): void {
    // Rainbow Liquid is now a permanent live feature
    this.rainbowLiquidEnabled = true;
    if (this.envRig) {
      this.envRig.setRainbowInfusion(this.rainbowMixed, false);
    }
    this.syncPublicState();
  }

  public toggleRainbowLiquid(): boolean {
    // Rainbow Liquid is permanently enabled
    this.setRainbowLiquidEnabled(true);
    return true;
  }

  private stepLightingTransition(dt: number): void {
    const gDiff = this.goldenHourTarget - this.goldenHourBlend;
    const nDiff = this.nightTarget - this.nightBlend;
    if (Math.abs(gDiff) <= 0.0005 && Math.abs(nDiff) <= 0.0005) {
      if (this.goldenHourBlend !== this.goldenHourTarget || this.nightBlend !== this.nightTarget) {
        this.goldenHourBlend = this.goldenHourTarget;
        this.nightBlend = this.nightTarget;
        this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
      }
      return;
    }
    // Smooth, cozy ~0.4s lighting transition
    // Lights going down for the rainbow take their time, so you see the drink come alive
    const step = Math.min(1, dt * (this.rainbowDusk ? 2.4 : 5.2));
    this.goldenHourBlend = THREE.MathUtils.lerp(this.goldenHourBlend, this.goldenHourTarget, step);
    this.nightBlend = THREE.MathUtils.lerp(this.nightBlend, this.nightTarget, step);
    if (Math.abs(this.goldenHourTarget - this.goldenHourBlend) <= 0.001) {
      this.goldenHourBlend = this.goldenHourTarget;
    }
    if (Math.abs(this.nightTarget - this.nightBlend) <= 0.001) {
      this.nightBlend = this.nightTarget;
    }
    this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
  }

  private applyLightingBlend(golden: number, night: number): void {
    const g = THREE.MathUtils.clamp(golden, 0, 1);
    const n = THREE.MathUtils.clamp(night, 0, 1);

    if (this.scene.background instanceof THREE.Color) {
      this.scene.background.lerpColors(DAY_BG_COLOR, SUNSET_BG_COLOR, g).lerp(NIGHT_BG_COLOR, n);
    }
    if (this.scene.fog instanceof THREE.Fog) {
      this.scene.fog.color.lerpColors(DAY_BG_COLOR, SUNSET_BG_COLOR, g).lerp(NIGHT_BG_COLOR, n);
      const daySunNear = THREE.MathUtils.lerp(12, 10.5, g);
      const daySunFar = THREE.MathUtils.lerp(26, 24.5, g);
      this.scene.fog.near = THREE.MathUtils.lerp(daySunNear, 11.5, n);
      this.scene.fog.far = THREE.MathUtils.lerp(daySunFar, 26.5, n);
    }

    if (this.hemiLight) {
      this.hemiLight.color.lerpColors(DAY_HEMI_SKY, SUNSET_HEMI_SKY, g).lerp(NIGHT_HEMI_SKY, n);
      this.hemiLight.groundColor
        .lerpColors(DAY_HEMI_GROUND, SUNSET_HEMI_GROUND, g)
        .lerp(NIGHT_HEMI_GROUND, n);
      const baseHemi = THREE.MathUtils.lerp(0.48, 0.62, g);
      this.hemiLight.intensity = THREE.MathUtils.lerp(baseHemi, 0.12, n);
    }

    if (this.keyLight) {
      this.keyLight.color.lerpColors(DAY_KEY_COLOR, SUNSET_KEY_COLOR, g).lerp(NIGHT_KEY_COLOR, n);
      const baseKeyInt = THREE.MathUtils.lerp(2.25, 3.1, g);
      this.keyLight.intensity = THREE.MathUtils.lerp(baseKeyInt, 0.18, n);
      this.keyLight.position.lerpVectors(DAY_KEY_POS, SUNSET_KEY_POS, g).lerp(NIGHT_KEY_POS, n);
      const baseRadius = THREE.MathUtils.lerp(2.4, 3.4, g);
      this.keyLight.shadow.radius = THREE.MathUtils.lerp(baseRadius, 3.4, n);
      const baseD = THREE.MathUtils.lerp(4.0, 4.5, g);
      const d = THREE.MathUtils.lerp(baseD, 3.2, n);
      this.keyLight.shadow.camera.left = -d;
      this.keyLight.shadow.camera.right = d;
      this.keyLight.shadow.camera.top = d;
      this.keyLight.shadow.camera.bottom = -d;
      this.keyLight.shadow.camera.near = 2.0;
      const baseFar = THREE.MathUtils.lerp(16.0, 17.0, g);
      this.keyLight.shadow.camera.far = THREE.MathUtils.lerp(baseFar, 15.0, n);
      this.keyLight.shadow.camera.updateProjectionMatrix();
    }

    if (this.rimLight) {
      this.rimLight.color.lerpColors(DAY_RIM_COLOR, SUNSET_RIM_COLOR, g).lerp(NIGHT_RIM_COLOR, n);
      const baseRimInt = THREE.MathUtils.lerp(0.42, 0.70, g);
      this.rimLight.intensity = THREE.MathUtils.lerp(baseRimInt, 0.36, n);
      this.rimLight.position.lerpVectors(DAY_RIM_POS, SUNSET_RIM_POS, g).lerp(NIGHT_RIM_POS, n);
    }

    const targetEnvMap = n >= 0.5 && this.nightEnvMapTex ? this.nightEnvMapTex : this.envMapTex;
    if (targetEnvMap && this.scene.environment !== targetEnvMap) {
      this.scene.environment = targetEnvMap;
    }

    const baseEnvInt = THREE.MathUtils.lerp(0.58, 0.72, g);
    this.scene.environmentIntensity = THREE.MathUtils.lerp(baseEnvInt, 0.28, n);
    // The night surroundings are far dimmer: come down to their level first, so the change-over at the halfway point is not a step
    if (targetEnvMap !== this.nightEnvMapTex) this.scene.environmentIntensity *= THREE.MathUtils.lerp(1, 0.185, Math.min(1, n * 2));
    const baseExp = THREE.MathUtils.lerp(1.02, 1.05, g);
    this.renderer.toneMappingExposure = THREE.MathUtils.lerp(baseExp, 1.0, n);

    this.backdrop.setMood(g, n);
    if (this.envRig) {
      this.envRig.setGoldenHourAmount(g);
      this.envRig.setNightModeAmount(n);
    }
    if (this.tray) {
      this.tray.setNightModeAmount(n);
    }
    if (this.cubeSystem) {
      this.cubeSystem.setNightModeAmount(n);
    }
    for (const stacked of this.stackedSystems) {
      stacked.setNightModeAmount(n);
    }
    if (this.iceShowcase) {
      this.iceShowcase.setNightModeAmount(n);
    }
  }

  public getHandle(): GameHandle {
    return {
      state: this.state,
      sim: (seconds: number) => this.sim(seconds),
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
        this.timer.reset();
      },
      start: () => this.startGame(),
      reset: () => this.resetRound(),
      selectLevel: (levelIndexOrId: number | string) => {
        if (typeof levelIndexOrId === 'string') {
          const found = getLevelById(levelIndexOrId);
          if (found) this.selectLevel(found.index - 1, true, true);
        } else {
          this.selectLevel(levelIndexOrId, true, true);
        }
      },
      startDailyChallenge: () => this.startDailyChallenge(),
      startEndlessMode: () => this.startEndlessMode(),
      startPerfectGlass: (stageIndex?: number) => this.startPerfectGlass(stageIndex),
      servePerfectGlass: () => this.servePerfectGlass(),
      playReplay: () => this.playReplay(),
      stopReplay: () => this.stopReplay(),
      openIceShowcase: () => this.openIceShowcase(),
      closeIceShowcase: () => this.closeIceShowcase(),
      exportIceShowcasePng: () => this.exportIceShowcasePng(),
      backToMenu: () => this.backToMenu(),
      nextLevel: () => this.nextLevel(),
      selectGlass: (glassId: GlassShapeId) => {
        this.hud.selectGlass(glassId);
        this.applyGlassAndDrink(glassId, this.selectedDrinkId);
      },
      selectDrink: (drinkId: DrinkThemeId) => {
        this.hud.selectDrink(drinkId);
        this.applyGlassAndDrink(this.selectedGlassId, drinkId);
      },
      setLightingMode: (mode: LightingMode) => {
        this.setLightingMode(mode, true);
      },
      toggleLightingMode: () => this.toggleLightingMode(),
      setNightMode: (enabled: boolean) => {
        this.setLightingMode(enabled ? 'night' : 'daylight', true);
      },
      toggleNightMode: () => this.toggleNightMode(),
      setEcoMode: (enabled: boolean) => {
        this.setEcoMode(enabled);
      },
      toggleEcoMode: () => this.toggleEcoMode(),
      setRainbowLiquidEnabled: (enabled: boolean) => {
        this.setRainbowLiquidEnabled(enabled);
      },
      toggleRainbowLiquid: () => this.toggleRainbowLiquid(),
      setSeed: (seed: number | null) => {
        this.customSeedOverride = seed === null ? null : ((Math.floor(seed) >>> 0) || 1);
      },
      addTestCoins: (amount: number) => {
        this.hud.addCoins(amount);
        this.syncPublicState();
      },
      applyTestTwist: (twist: number, bend = 0, duration = 0.45) => {
        this.testPulseTwist = THREE.MathUtils.clamp(twist, -0.95, 0.95);
        this.testPulseBend = THREE.MathUtils.clamp(bend, -0.68, 0.68);
        this.testPulseTimer = Math.max(0.05, duration);
        this.grabCountedTwist = false;
        this.grabPeakEffort = 0;
        this.grabPoppedCount = 0;
      },
      getIcePositions: () => {
        if (!this.envRig) {
          return { liquidSurfaceY: 0, bowlBaseY: 0, cubes: [] };
        }
        const g = this.envRig.getGlassBounds();
        const cosT = Math.cos(g.tiltZ);
        const sinT = Math.sin(g.tiltZ);
        return {
          liquidSurfaceY: Math.round(g.liquidSurfaceY * 1000) / 1000,
          bowlBaseY: Math.round((g.center.y + g.bowlBaseY) * 1000) / 1000,
          cubes: (this.cubeSystem?.cubes ?? []).map((c) => {
            const p = c.body.translation();
            const dx = p.x - g.center.x;
            const dy = p.y - g.center.y;
            const dz = p.z - g.center.z;
            const localX = dx * cosT + dy * sinT;
            const localY = -dx * sinT + dy * cosT;
            const radialDist = Math.hypot(localX, dz);
            const innerR = g.getInnerRadiusAtY(localY);
            return {
              status: c.status,
              x: Math.round(p.x * 1000) / 1000,
              y: Math.round(p.y * 1000) / 1000,
              z: Math.round(p.z * 1000) / 1000,
              radialDist: Math.round(radialDist * 1000) / 1000,
              innerR: Math.round(innerR * 1000) / 1000,
              submergedFrac: Math.round(c.submergedFrac * 1000) / 1000,
            };
          }),
        };
      },
    };
  }

  public startGame(): void {
    if (!this.ready) return;
    this.selectLevel(Math.min(this.hud.getHighestUnlockedLevel(), LEVELS.length) - 1);
  }

  public startTutorialFromMenu(): void {
    if (!this.ready) return;
    this.selectLevel(0, true, false);
    this.hud.startTutorial(true);
    this.syncPublicState();
  }

  public startDailyChallenge(): void {
    if (!this.ready) return;
    if (this.screen === 'playing') this.meta.abandon(this.twists);
    this.meta.endRound();
    this.meta.hideHome();
    if (this.replay.isPlaying()) this.stopReplay();
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.isEndless = false;
    this.endlessWaveSpec = null;
    this.isPerfectGlass = false;
    this.activePerfectGlassStage = null;
    this.envRig.setTargetFillLine(null);

    const daily = getDailyChallenge();
    this.activeDaily = daily;
    this.currentLevel = daily.level;

    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();
    this.buildLevelEntities(daily.level, daily);

    this.screen = 'playing';
    this.hud.setScreen('playing');
    this.hud.showToast(`Daily: ${daily.constraint.name} — ${daily.constraint.shortLabel}`, 2400);
    this.syncPublicState();
  }

  public startEndlessMode(): void {
    if (!this.ready) return;
    if (this.screen === 'playing') this.meta.abandon(this.twists);
    this.meta.endRound();
    this.meta.hideHome();
    if (this.replay.isPlaying()) this.stopReplay();
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.activeDaily = null;
    this.isPerfectGlass = false;
    this.activePerfectGlassStage = null;
    this.envRig.setTargetFillLine(null);
    this.isEndless = true;

    this.endlessRunSeed = this.customSeedOverride ?? createRandomSeed();
    const equippedIdx = DRINK_THEMES.findIndex((d) => d.id === this.selectedDrinkId);
    this.endlessStartDrinkIdx = equippedIdx >= 0 ? equippedIdx : 0;

    this.endlessWave = 1;
    this.endlessWavesCleared = 0;
    this.endlessDrinksStacked = 0;
    this.endlessMisses = 0;
    this.endlessPiecesCaught = 0;
    this.endlessGoldenCaught = 0;
    this.endlessRunCoins = 0;
    this.endlessRunCoinsBanked = 0;
    this.endlessMaxCombo = 0;
    this.endlessRunStartBestWave = this.hud.getEndlessProgress().bestWave;
    this.endlessWaveTransitionTimer = 0;
    this.endlessWaveTransitionPending = false;
    this.endlessPendingDrinkServe = false;
    this.endlessRunOverTriggered = false;
    this.endlessRunOverDelay = 0;

    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();

    this.loadEndlessWave(1, false);

    this.screen = 'playing';
    this.hud.setScreen('playing');
    this.hud.showToast('Endless Mode: Wave 1 — Stack drinks, 3 misses max!', 2400);
    this.syncPublicState();
  }

  public startPerfectGlass(stageIndex?: number): void {
    if (!this.ready) return;
    if (this.screen === 'playing') this.meta.abandon(this.twists);
    this.meta.endRound();
    this.meta.hideHome();
    if (this.replay.isPlaying()) this.stopReplay();
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.activeDaily = null;
    this.isEndless = false;
    this.endlessWaveSpec = null;
    this.isPerfectGlass = true;

    if (typeof stageIndex === 'number') {
      this.perfectGlassStageIndex =
        ((Math.floor(stageIndex) % PERFECT_GLASS_STAGES.length) + PERFECT_GLASS_STAGES.length) %
        PERFECT_GLASS_STAGES.length;
    }

    const stage = getPerfectGlassStage(this.perfectGlassStageIndex);
    this.activePerfectGlassStage = stage;
    this.currentLevel = stage.level;

    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();

    this.clearStackedSystems();
    if (this.tray) {
      this.scene.remove(this.tray.group);
      this.tray.dispose();
      this.tray = null;
    }
    if (this.cubeSystem) {
      this.scene.remove(this.cubeSystem.group);
      this.cubeSystem.dispose();
      this.cubeSystem = null;
    }

    this.envRig.rebuildGlass(
      stage.level.glass,
      getGlassShape(stage.glassId),
      getDrinkTheme(stage.drinkId)
    );
    this.envRig.setLiquidFillRatio(0);
    this.envRig.setTargetFillLine(stage.targetFillRatio, 'below');

    this.tray = new SiliconeTray(this.world, stage.level.tray, stage.level.ice);
    this.scene.add(this.tray.group);

    const stageSeed = this.resolveTraySeed(stage.level, null);
    this.currentSeed = stageSeed;
    this.cubeSystem = new IceCubeSystem(this.world, stage.level, stageSeed);
    this.syncCubeDrinkColor(getDrinkTheme(stage.drinkId).liquidColor);
    this.cubeMeshes = this.cubeSystem.cubes.map((c) => c.mesh);
    this.scene.add(this.cubeSystem.group);

    this.hud.setPerfectGlassStage(stage, PERFECT_GLASS_STAGES.length);
    this.resetRoundInternal();

    const targetPct = Math.round(stage.targetFillRatio * 100);
    this.hud.updatePerfectGlassHud(0, targetPct, 0, 'below', false);

    this.screen = 'playing';
    this.hud.setScreen('playing');
    this.hud.showToast(`Perfect Glass: Fill to ${targetPct}% then tap Serve Drink!`, 2600);
    this.syncPublicState();
  }

  public servePerfectGlass(): void {
    if (!this.ready || !this.isPerfectGlass || !this.activePerfectGlassStage) return;
    if (this.screen !== 'playing' || !this.cubeSystem) return;
    const counts = this.cubeSystem.getCounts();
    if (counts.inGlass <= 0) return;

    this.sound.unlockAndStartBgm();
    this.finishPerfectGlassRound(counts.inGlass, counts.missed, counts.goldenCaught, counts.goldenTotal);
  }

  public playReplay(): boolean {
    if (!this.ready || !this.tray || !this.cubeSystem) return false;
    if (!this.replay.hasClip()) {
      this.hud.showToast('Land a big pop or rim save to unlock Replay!', 1800);
      return false;
    }
    this.sound.unlockAndStartBgm();
    this.sound.playReplayWhoosh(true);
    if (!this.replay.isPlaying()) {
      this.replayReturnScreen = this.screen;
    }
    this.hud.closeAllModals();
    const ok = this.replay.startPlayback();
    if (!ok) return false;
    this.envRig.setGarnishHiddenForReplay(true);
    this.hud.setReplayOverlayVisible(true, this.replay.getClipLabel(), 0);
    // Hide summary or HUD bars cleanly while viewing cinema replay
    document.getElementById('overlay-summary')?.classList.add('hidden');
    document.getElementById('hud-top')?.classList.remove('visible');
    document.getElementById('hud-bottom')?.classList.remove('visible');
    this.syncPublicState();
    return true;
  }

  public stopReplay(): void {
    if (!this.replay.isPlaying() && !document.getElementById('replay-overlay')?.classList.contains('visible')) {
      return;
    }
    this.replay.stopPlayback();
    this.envRig.setGarnishHiddenForReplay(false);
    this.sound.playReplayWhoosh(false);
    this.hud.setReplayOverlayVisible(false, null, 0);
    this.hud.setReplayExporting(false);

    if (this.tray && this.cubeSystem) {
      this.tray.applyDeformation(this.deform, this.elapsedSec, false, 0, true);
      this.cubeSystem.restoreLivePoses();
    }
    this.hud.setScreen(this.replayReturnScreen);
    this.syncPublicState();
  }

  private shareReplayClip(): void {
    if (!this.replay.hasClip()) return;
    this.sound.unlockAndStartBgm();
    this.hud.setReplayExporting(true);
    this.hud.showToast('Recording slow-mo highlight clip…', 2000);
    const started = this.replay.startExportClip(this.canvas, (msg) => {
      this.hud.setReplayExporting(false);
      this.hud.showToast(msg, 2200);
    });
    if (started) {
      this.hud.setReplayOverlayVisible(true, this.replay.getClipLabel(), 0);
    }
  }

  public openIceShowcase(): void {
    if (!this.ready || this.showcaseOpen) return;
    if (this.replay.isPlaying()) this.stopReplay();
    this.clearActivePointers();
    this.keysDown.clear();

    if (!this.iceShowcase) {
      this.iceShowcase = new IceShowcase(this.hud.getShowcaseLabelContainer());
      this.scene.add(this.iceShowcase.group);
    }

    this.showcaseOpen = true;
    this.hud.closePauseMenu();
    this.hud.closeLevelSelect();
    this.hud.closeShop();

    // Temporarily hide gameplay entities while keeping level progress intact
    if (this.tray) this.tray.group.visible = false;
    if (this.cubeSystem) this.cubeSystem.group.visible = false;
    for (const sys of this.stackedSystems) sys.group.visible = false;
    this.envRig.setShowcaseHidden(true);

    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    this.iceShowcase.setNightModeAmount(this.nightBlend);
    this.iceShowcase.updateLayout(width / height);
    this.iceShowcase.group.visible = true;
    this.iceShowcase.applyCamera(this.camera);

    this.hud.setShowcaseVisible(true, this.lightingMode === 'night');
    this.iceShowcase.updateHtmlLabels(this.camera, width, height);
    this.syncPublicState();
  }

  public flipShowcasePage(): number {
    const show = this.iceShowcase;
    if (!show) return 0;
    show.page = 1 - show.page;
    show.updateLayout(Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight));
    show.applyCamera(this.camera);
    show.updateHtmlLabels(this.camera, window.innerWidth, window.innerHeight);
    return show.page;
  }

  public closeIceShowcase(): void {
    if (!this.showcaseOpen) return;
    this.showcaseOpen = false;

    if (this.iceShowcase) {
      this.iceShowcase.group.visible = false;
    }
    this.hud.setShowcaseVisible(false, this.lightingMode === 'night');

    // Restore gameplay entities & camera cleanly without losing level progress
    if (this.tray) this.tray.group.visible = true;
    if (this.cubeSystem) this.cubeSystem.group.visible = true;
    for (const sys of this.stackedSystems) sys.group.visible = true;
    this.envRig.setShowcaseHidden(false);

    this.handleResize();
    this.updateCamera(0);
    this.hud.setScreen(this.screen);
    this.timer.reset();
    this.accumulator = 0;
    this.syncPublicState();
    if (this.screen === 'title') this.meta.showHome();
  }

  public exportIceShowcasePng(): boolean {
    if (!this.showcaseOpen || !this.iceShowcase) return false;
    const ok = this.iceShowcase.exportPng(
      this.canvas,
      this.camera,
      () => this.renderScene(),
      this.lightingMode
    );
    if (ok) {
      this.hud.showToast('Saved ice-showcase.png!', 1800);
    } else {
      this.hud.showToast('Could not save screenshot.', 1800);
    }
    return ok;
  }

  public backToMenu(): void {
    if (!this.ready) return;
    if (this.replay.isPlaying()) this.stopReplay();
    if (this.screen === 'playing') this.meta.abandon(this.twists);
    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();

    this.isEndless = false;
    this.endlessWaveSpec = null;
    this.activeDaily = null;
    this.isPerfectGlass = false;
    this.activePerfectGlassStage = null;
    this.envRig.setTargetFillLine(null);
    this.currentLevel = getLevelByIndex(this.currentLevelIndex);
    this.buildLevelEntities(this.currentLevel, null);

    this.screen = 'title';
    this.hud.setScreen('title');
    this.meta.showHome();
    this.syncPublicState();
  }

  public resetRound(): void {
    if (!this.ready) return;
    if (this.replay.isPlaying()) this.stopReplay();
    if (this.meta.round) {
      this.meta.abandon(this.twists);
      this.hud.closeAllModals();
      const level = this.currentLevelIndex + 1;
      this.backToMenu();
      this.meta.openLevel(level);
      return;
    }
    this.hud.discardPendingSessionCoins();
    if (this.isEndless) {
      this.startEndlessMode();
      return;
    }
    if (this.isPerfectGlass) {
      this.startPerfectGlass(this.perfectGlassStageIndex);
      return;
    }
    this.sound.unlockAndStartBgm();
    this.sound.playUiClick();
    this.hud.closeAllModals();
    // Roll a fresh randomized seed on campaign retries (Daily Challenge keeps its deterministic date seed)
    if (!this.activeDaily) {
      const nextSeed = this.resolveTraySeed(this.currentLevel, null);
      if (nextSeed !== this.currentSeed || !this.cubeSystem) {
        if (this.cubeSystem) {
          this.scene.remove(this.cubeSystem.group);
          this.cubeSystem.dispose();
          this.cubeSystem = null;
        }
        this.currentSeed = nextSeed;
        this.cubeSystem = new IceCubeSystem(this.world, this.currentLevel, nextSeed);
        this.syncCubeDrinkColor(getDrinkTheme(this.selectedDrinkId).liquidColor);
        this.cubeMeshes = this.cubeSystem.cubes.map((c) => c.mesh);
        this.scene.add(this.cubeSystem.group);
      }
    }
    this.resetRoundInternal();
    this.screen = 'playing';
    this.hud.setScreen('playing');
    this.syncPublicState();
  }

  public selectLevel(zeroBasedIndex: number, startPlaying = true, bypassLock = false): void {
    if (!this.ready) return;
    if (this.replay.isPlaying()) this.stopReplay();
    const clamped = Math.max(0, Math.min(LEVELS.length - 1, Math.floor(zeroBasedIndex)));

    if (!bypassLock) {
      const playability = this.hud.getLevelPlayability(clamped + 1);
      if (!playability.playable) {
        if (playability.reason === 'star_gate') {
          this.hud.showToast(
            `Star Gate locked! Earn ${playability.starsNeeded} more ★ to open Chapter ${playability.chapter.index}.`,
            2500
          );
        } else {
          this.hud.showToast(
            `Complete Level ${clamped} with at least 1 ★ first.`,
            2200
          );
        }
        return;
      }
    }

    this.hud.commitPendingSessionCoins();
    this.bankUnbankedEndlessCoins();
    this.isEndless = false;
    this.endlessWaveSpec = null;
    this.activeDaily = null;
    this.isPerfectGlass = false;
    this.activePerfectGlassStage = null;
    this.envRig.setTargetFillLine(null);
    this.currentLevelIndex = clamped;
    this.currentLevel = getLevelByIndex(clamped);

    this.sound.unlockAndStartBgm();
    this.hud.closeAllModals();
    this.meta.hideHome();
    if (startPlaying) {
      for (const id of this.meta.boosts) this.currentLevel = this.boostGlass(this.currentLevel, id);
    }
    this.buildLevelEntities(this.currentLevel, null);
    if (startPlaying) this.meta.beginRound(this.currentLevel.index);

    if (startPlaying) {
      this.screen = 'playing';
      this.hud.setScreen('playing');
      this.hud.showToast(`Level ${this.currentLevel.index}: ${this.currentLevel.name}`, 1800);
      this.hud.maybeStartFirstTimeTutorial(this.currentLevel.index);
    }
    this.syncPublicState();
  }

  public nextLevel(): void {
    if (!this.ready) return;
    if (this.replay.isPlaying()) this.stopReplay();
    if (this.isEndless) {
      this.startEndlessMode();
      return;
    }
    if (this.isPerfectGlass) {
      this.startPerfectGlass((this.perfectGlassStageIndex + 1) % PERFECT_GLASS_STAGES.length);
      return;
    }
    if (this.activeDaily) {
      this.selectLevel(this.currentLevelIndex, true, false);
      return;
    }
    this.hud.commitPendingSessionCoins();
    if (this.currentLevelIndex + 1 < LEVELS.length) {
      const nextOneBased = this.currentLevelIndex + 2;
      const playability = this.hud.getLevelPlayability(nextOneBased);
      if (!playability.playable) {
        if (playability.reason === 'star_gate') {
          this.hud.showToast(
            `Star Gate: Earn ${playability.starsNeeded} more ★ in earlier levels to unlock Chapter ${playability.chapter.index}!`,
            2600
          );
          this.hud.openLevelSelect();
        } else {
          this.hud.showToast('Earn at least 1 ★ to unlock the next level!', 2200);
        }
        return;
      }
      this.selectLevel(this.currentLevelIndex + 1, true, false);
    } else {
      this.resetRound();
    }
  }

  private resetRoundInternal(preserveLiquidAndGarnish = false): void {
    // Glow ice is played in dark mode, already on when the level opens; other levels keep the light the player chose
    const glow = !!this.currentLevel.fx?.glow;
    this.nightTarget = glow || this.lightingMode === 'night' ? 1 : 0;
    this.goldenHourTarget = !glow && this.lightingMode === 'golden_hour' ? 1 : 0;
    this.rainbowDusk = false;
    // Endless keeps the same drink on the table, so there the light comes back gently
    if (!preserveLiquidAndGarnish && (this.nightBlend !== this.nightTarget || this.goldenHourBlend !== this.goldenHourTarget)) {
      this.nightBlend = this.nightTarget;
      this.goldenHourBlend = this.goldenHourTarget;
      this.applyLightingBlend(this.goldenHourBlend, this.nightBlend);
    }
    this.hud.setLightingModeUi(this.lightingMode);
    if (!preserveLiquidAndGarnish) this.envRig.beginGlow(glow);
    this.tuneEnded = false;
    this.sound.beginTune(this.currentLevel.voice ?? CHAPTERS.findIndex((c) => this.currentLevel.index <= c.endLevel));
    this.requestRedraw();
    this.lastBusySec = this.elapsedSec;
    this.pointers.clear();
    this.canvas.classList.remove('grabbing');
    this.primaryGrabSide = 0;
    this.grabPeakEffort = 0;
    this.grabPoppedCount = 0;
    this.grabCountedTwist = false;
    this.testPulseTimer = 0;

    this.twists = 0;
    this.currentTwistId = 0;
    this.twistLandings.clear();
    this.maxCombo = 0;
    this.garnishTriggered = false;
    this.score = 0;
    this.lastStars = 0;
    this.perfectOneTwist = false;
    this.settleFinishDelay = 0;
    this.dailyFailed = false;
    this.dailyFailReason = null;
    this.dailyFailDelay = 0;
    this.announcedOneLeft = false;
    this.cameraShake = 0;

    // Reset Golden Pop Streak, Frozen Surprise, Fizz Explosion, and Replay buffer
    this.goldenModeActive = false;
    this.goldenModeTimer = 0;
    this.goldenMultiplier = 1;
    this.goldenMaxMultiplier = 1;
    this.goldenStreakPops = 0;
    this.goldenStreakCompleted = false;
    this.goldenStreakBonusCoins = 0;
    this.goldenStreakBonusScore = 0;

    this.rainbowCaughtCount = 0;
    this.rainbowMixed = false;
    this.onTouch.length = 0;
    this.notesOwed = 0;
    this.rainbowBonusCoins = 0;
    this.rainbowBonusScore = 0;

    this.surpriseCaughtCount = 0;
    this.surpriseBonusCoins = 0;
    this.surpriseBonusScore = 0;
    this.surpriseLabels = [];

    this.fizzLevel = 0;
    this.fizzPeak = 0;
    this.fizzOverflows = 0;
    this.fizzOverflowCooldown = 0;
    this.lastSplashTimeSec = -10;

    if (!preserveLiquidAndGarnish) {
      this.replay.reset();
    }

    this.deform.twist = 0;
    this.deform.bend = 0;
    this.deform.tiltX = 0;
    this.deform.tiltZ = 0;
    this.deform.effort = 0;
    this.deform.snapSpeed = 0;
    this.twistVel = 0;
    this.bendVel = 0;
    this.tiltXVel = 0;
    this.tiltZVel = 0;
    this.targetTwist = 0;
    this.targetBend = 0;
    this.targetTiltX = 0;
    this.targetTiltZ = 0;

    if (this.envRig) {
      this.envRig.setGoldenGlow(0);
      this.envRig.setRainbowInfusion(false, !preserveLiquidAndGarnish);
      this.envRig.setFizzLevel(0);
      if (!preserveLiquidAndGarnish) {
        this.envRig.setLiquidFillRatio(0);
        this.envRig.hideGarnish();
        this.envRig.resetCondensation();
        this.envRig.clearTableWetPatches();
      }
    }
    if (this.tray && this.cubeSystem) {
      this.tray.setNightModeAmount(this.nightBlend);
      this.tray.applyDeformation(this.deform, this.elapsedSec, false, 0, true);
      this.cubeSystem.resetAll(this.tray, this.deform);
      this.cubeSystem.setNightModeAmount(this.nightBlend);
    }
    this.hud.updateStats(0, this.currentLevel.ice.count, 0);
    this.hud.updateTension(0);
    this.hud.updateGoldenMode(false, 0, GOLDEN_MODE_DURATION, 1);
    this.hud.updateFizzGauge(0);
    this.updateDailyHudStatus(0, 0, this.currentLevel.ice.count, this.currentLevel.ice.count);
  }

  public sim(seconds: number): void {
    if (!this.ready) return;
    const steps = Math.max(1, Math.round(seconds / FIXED_DT));
    for (let i = 0; i < steps; i++) {
      this.fixedUpdate(FIXED_DT);
    }
    this.syncPublicState();
  }

  /** Draws a paused scene for a little longer, e.g. after a shop preview or lighting change */
  private requestRedraw(ms = 350): void {
    this.redrawUntilMs = Math.max(this.redrawUntilMs, this.frameClockMs + ms);
  }

  /** True while something moves fast enough to need full frame rate */
  private isSceneBusy(): boolean {
    if (
      this.pointers.size > 0 ||
      this.testPulseTimer > 0 ||
      this.hasKeyFlex() ||
      this.cameraShake > 0 ||
      this.goldenModeActive ||
      this.fizzLevel > 0.3 ||
      this.endlessWaveTransitionPending ||
      this.elapsedSec - this.lastSplashTimeSec < 1.8 ||
      Math.abs(this.twistVel) + Math.abs(this.bendVel) + Math.abs(this.tiltXVel) > 0.02
    ) {
      return true;
    }
    return this.piecesMoving();
  }

  private renderScene(): void {
    // Shadows: every frame while things move, ~8x a second when only the tray's tiny bob is left
    const still =
      !this.currentLevel.glass.motion &&
      this.screen === 'playing' &&
      !this.showcaseOpen &&
      !this.replay.isPlaying() &&
      this.elapsedSec - this.lastBusySec > 0.5 &&
      this.goldenHourBlend === this.goldenHourTarget &&
      this.nightBlend === this.nightTarget;
    if (!still || ++this.shadowTick % 4 === 0) this.renderer.shadowMap.needsUpdate = true;

    const useNightBloom =
      this.composer !== null &&
      this.bloomPass !== null &&
      this.nightBlend > 0.5 &&
      !this.ecoMode;
    if (this.bloomPass) {
      this.bloomPass.enabled = useNightBloom;
    }
    if (useNightBloom && this.composer && this.bloomPass) {
      this.bloomPass.strength = 0.44 * this.nightBlend;
      // Day and night are drawn by two different paths that do not quite match, so one melts into the other instead of switching in a single frame
      const k = THREE.MathUtils.smoothstep(this.nightBlend, 0.5, 0.94);
      if (k < 1) {
        this.renderer.render(this.scene, this.camera);
        this.keepFrame();
      }
      this.composer.render();
      if (k < 1) this.melt(1 - k);
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private meltTex: THREE.FramebufferTexture | null = null;
  private meltQuad: FullScreenQuad | null = null;

  private keepFrame(): void {
    const { x, y } = this.renderer.getDrawingBufferSize(this._meltSize);
    if (this.meltTex && (this.meltTex.image.width !== x || this.meltTex.image.height !== y)) {
      this.meltTex.dispose();
      this.meltTex = null;
    }
    this.meltTex ??= new THREE.FramebufferTexture(x, y);
    this.renderer.setRenderTarget(null);
    this.renderer.copyFramebufferToTexture(this.meltTex);
  }

  private melt(amount: number): void {
    this.meltQuad ??= new FullScreenQuad(
      new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
        uniforms: { t: { value: null }, a: { value: 0 } },
        vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
        fragmentShader: 'varying vec2 v; uniform sampler2D t; uniform float a; void main() { gl_FragColor = vec4(texture2D(t, v).rgb, a); }',
      })
    );
    const u = (this.meltQuad.material as THREE.ShaderMaterial).uniforms;
    u.t.value = this.meltTex;
    u.a.value = amount;
    const clear = this.renderer.autoClear;
    this.renderer.autoClear = false;
    this.renderer.setRenderTarget(null);
    this.meltQuad.render(this.renderer);
    this.renderer.autoClear = clear;
  }
  private readonly _meltSize = new THREE.Vector2();

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    if (document.hidden) return;
    this.frameClockMs = now;

    const modalOpen = this.hud.isModalOpen();
    const isReplay = this.replay.isPlaying();

    // Adaptive frame pacing to prevent 90/120Hz mobile overheating & idle menu GPU churn
    let minFrameMs = 0;
    if (modalOpen !== this.wasModalOpen) {
      this.wasModalOpen = modalOpen;
      this.requestRedraw();
    }
    if (this.screen === 'playing' && !modalOpen && this.isSceneBusy()) {
      this.lastBusySec = this.elapsedSec;
    }
    const recentlyBusy = this.elapsedSec - this.lastBusySec < 0.5;
    if (modalOpen && !isReplay && !this.showcaseOpen) {
      // The 3D scene is paused behind menus, so leave the last picture up instead of redrawing it
      const blending =
        this.goldenHourBlend !== this.goldenHourTarget || this.nightBlend !== this.nightTarget;
      if (!blending && now > this.redrawUntilMs) return;
      minFrameMs = 31;
    } else if (this.ecoMode) {
      minFrameMs = 31; // ~30 fps in Battery Saver mode
    } else if (this.screen === 'playing' && !isReplay && !recentlyBusy) {
      minFrameMs = 31; // Only fizz, steam or a slow glass drift: 30 fps, back to full speed on touch
    } else if (this.isMobileDevice) {
      if (this.screen === 'title' || this.screen === 'gameover' || this.showcaseOpen) {
        minFrameMs = 31; // ~30 fps on title / summary / showcase screens on phones
      } else {
        minFrameMs = 15.5; // Cap 90Hz/120Hz phone displays to 60 fps during gameplay
      }
    }

    if (minFrameMs > 0 && this.lastRenderMs > 0 && now - this.lastRenderMs < minFrameMs) {
      return;
    }
    this.lastRenderMs = now;

    this.timer.update(now);
    const rawDt = Math.min(this.timer.getDelta(), 0.05);

    if (this.showcaseOpen && this.iceShowcase) {
      this.elapsedSec += rawDt;
      this.stepLightingTransition(rawDt);
      this.iceShowcase.step(rawDt, this.elapsedSec);
      this.iceShowcase.applyCamera(this.camera);
      this.renderScene();
      this.iceShowcase.updateHtmlLabels(
        this.camera,
        Math.max(1, window.innerWidth),
        Math.max(1, window.innerHeight)
      );
      return;
    }

    if (isReplay && this.tray && this.cubeSystem) {
      const sample = this.replay.stepPlayback(rawDt, this.camera.aspect);
      if (sample) {
        this.replayDeformScratch.twist = sample.frame.twist;
        this.replayDeformScratch.bend = sample.frame.bend;
        this.replayDeformScratch.tiltX = sample.frame.tiltX;
        this.replayDeformScratch.tiltZ = sample.frame.tiltZ;
        this.tray.applyDeformation(this.replayDeformScratch, sample.frame.time, false, 0, true);
        this.envRig.setReplayPose(sample.frame.glassX, sample.frame.glassZ, sample.frame.liquidFill);
        this.cubeSystem.applyReplayPoses(sample.frame.cubes);
        this.replayCamPos.copy(sample.camPos);
        this.replayCamLook.copy(sample.camLookAt);
        this.camera.position.copy(this.replayCamPos);
        this.camera.lookAt(this.replayCamLook);
        this.hud.updateReplayProgress(sample.progress);
      }
      this.renderScene();
      return;
    }

    // Pause physics & particle simulation while Pause / Levels / Shop modals are open
    if (!this.paused && this.ready && !modalOpen) {
      this.accumulator += rawDt;
      while (this.accumulator >= FIXED_DT) {
        this.fixedUpdate(FIXED_DT);
        this.accumulator -= FIXED_DT;
      }
    }

    this.stepLightingTransition(rawDt);
    this.updateCamera(rawDt);
    this.renderScene();
  };

  /** Being caught happens at the rim; the show belongs to the moment the piece meets the drink */
  private whenTouching(cube: IceCubeEntity, run: (at: THREE.Vector3) => void): void {
    if (cube.hasSplashed) run(this.pieceAt(cube));
    else this.onTouch.push({ cube, wait: 1.2, run });
  }

  private pieceAt(cube: IceCubeEntity): THREE.Vector3 {
    const p = cube.body.translation();
    return new THREE.Vector3(p.x, p.y, p.z);
  }

  private pieceTouched(cube: IceCubeEntity, at: THREE.Vector3): void {
    const due = this.onTouch.filter((d) => d.cube === cube);
    if (!due.length) return;
    this.onTouch = this.onTouch.filter((d) => d.cube !== cube);
    for (const d of due) d.run(at);
  }

  private stepTouches(dt: number): void {
    if (!this.onTouch.length) return;
    for (const d of this.onTouch) d.wait -= dt;
    const late = this.onTouch.find((d) => d.wait <= 0);
    if (late) this.pieceTouched(late.cube, this.pieceAt(late.cube));
  }

  private playPieceNote(cube: IceCubeEntity, force: number): void {
    this.sound.playLandingNote(force, cube.body.translation().x * 0.5);
    this.notesOwed -= 1;
    const pieces = this.cubeSystem?.cubes ?? [];
    if (!this.tuneEnded && this.twists <= 1 && pieces.length > 0 && this.notesOwed <= 0 && pieces.every((c) => c.countedLanding)) {
      this.tuneEnded = true;
      this.sound.playTuneEnd();
    }
  }

  /** Colour, ripples, sound and the lights going down all start at the touch */
  private mixRainbow(at: THREE.Vector3, combo: number): void {
    this.rainbowMixed = true;
    if (this.rainbowLiquidEnabled) this.envRig.setRainbowInfusion(true, false);
    this.cubeSystem?.spawnRainbowBurst(at, 28);
    this.sound.playRainbowSplash();
    if (!this.rainbowDusk && this.nightTarget < 1) {
      this.rainbowDusk = true;
      this.goldenHourTarget = 0;
      this.nightTarget = 1;
    }
    this.hud.showComboCallout(combo >= 3 ? `🌈 RAINBOW ${combo}x POP! +15 Coins` : '🌈 RAINBOW ICE! +15 Coins', 'rainbow', 2200);
    this.replay.markHighlight('Rainbow Splash!', 2.7, at.clone(), 0.55, this.elapsedSec);
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate([12, 24, 18]);
  }

  private fixedUpdate(dt: number): void {
    this.elapsedSec += dt;
    this.stepLightingTransition(dt);
    if (!this.tray || !this.cubeSystem) return;
    this.stepTouches(dt);

    const modalOpen = this.hud.isModalOpen();

    // 1. Update targets from input
    if (this.screen === 'title') {
      this.targetTwist = Math.sin(this.elapsedSec * 1.15) * 0.16;
      this.targetBend = Math.sin(this.elapsedSec * 0.8) * 0.08;
      this.targetTiltX = 0;
      this.targetTiltZ = Math.sin(this.elapsedSec * 0.6) * 0.03;
    } else if (this.screen === 'playing' && !modalOpen) {
      this.updateActiveInputTargets(dt);
    } else {
      this.targetTwist = 0;
      this.targetBend = 0;
      this.targetTiltX = 0;
      this.targetTiltZ = 0;
    }

    // 2. Integrate damped harmonic spring scaled by level silicone stiffness
    const isActivelyFlexing =
      !modalOpen && (this.pointers.size > 0 || this.testPulseTimer > 0 || this.hasKeyFlex());
    const stiffMul = this.currentLevel.tray.stiffness;
    const stiffness = (isActivelyFlexing ? 115 : 185) * stiffMul;
    const damping = (isActivelyFlexing ? 16.5 : 11.2) * Math.sqrt(stiffMul);

    const prevTwist = this.deform.twist;
    const prevBend = this.deform.bend;

    this.twistVel += ((this.targetTwist - this.deform.twist) * stiffness - this.twistVel * damping) * dt;
    this.bendVel += ((this.targetBend - this.deform.bend) * stiffness - this.bendVel * damping) * dt;
    this.tiltXVel += ((this.targetTiltX - this.deform.tiltX) * 90 - this.tiltXVel * 14) * dt;
    this.tiltZVel += ((this.targetTiltZ - this.deform.tiltZ) * 90 - this.tiltZVel * 14) * dt;

    this.deform.twist = THREE.MathUtils.clamp(this.deform.twist + this.twistVel * dt, -1.05, 1.05);
    this.deform.bend = THREE.MathUtils.clamp(this.deform.bend + this.bendVel * dt, -0.78, 0.78);
    this.deform.tiltX = THREE.MathUtils.clamp(this.deform.tiltX + this.tiltXVel * dt, -0.32, 0.32);
    this.deform.tiltZ = THREE.MathUtils.clamp(this.deform.tiltZ + this.tiltZVel * dt, -0.25, 0.25);

    const twistRate = Math.abs(this.deform.twist - prevTwist) / dt;
    const bendRate = Math.abs(this.deform.bend - prevBend) / dt;
    this.deform.snapSpeed = Math.hypot(twistRate, bendRate);
    this.deform.effort = Math.min(
      1.5,
      Math.hypot(this.deform.twist / 0.72, this.deform.bend / 0.56)
    );

    if (this.meta.boosts.has('steady') && this.screen === 'playing') {
      const cap = this.currentLevel.tray.sweetMax - 0.05;
      if (this.deform.effort > cap) {
        const k = cap / this.deform.effort;
        this.deform.twist *= k;
        this.deform.bend *= k;
        this.twistVel *= 0.6;
        this.bendVel *= 0.6;
        this.deform.effort = cap;
      }
      this.deform.snapSpeed = Math.min(this.deform.snapSpeed, 1.8);
    }

    if (this.screen === 'playing' && isActivelyFlexing) {
      this.grabPeakEffort = Math.max(this.grabPeakEffort, this.deform.effort);
      this.hud.notifyTutorialTwist(this.deform.effort);
      if (this.deform.effort > 0.12 && this.deform.snapSpeed > 0.35) {
        this.sound.playRubberCreak(this.deform.effort, this.deform.snapSpeed);
      }
    }

    this.tray.applyDeformation(this.deform, this.elapsedSec, isActivelyFlexing, this.primaryGrabSide);

    // 3. Step glass motion, liquid ripples, rising fizz bubbles, splash droplets, and garnish
    this.envRig.step(dt, this.elapsedSec);

    // 4. Step frozen pieces & evaluate pop + liquid splash + golden/combo + miss events
    const canPop =
      this.screen === 'playing' &&
      !modalOpen &&
      !this.dailyFailed &&
      !this.endlessRunOverTriggered &&
      !this.endlessWaveTransitionPending;
    const glassBounds = this.envRig.getGlassBounds();

    // Gently bob stacked ice/treats from earlier waves in the current Endless drink
    for (const stacked of this.stackedSystems) {
      stacked.stepStackedVisuals(this.elapsedSec, glassBounds);
    }

    this.cubeSystem.step(
      dt,
      this.elapsedSec,
      this.tray,
      glassBounds,
      this.deform,
      canPop,
      (cube, aggressive) => {
        if (cube.wobble) this.sound.playJellyPop();
        else this.sound.playIcePop(aggressive);
        this.hud.notifyTutorialPop();
        this.replay.recordPopEvent(this.elapsedSec);
        this.cameraShake = Math.min(0.08, this.cameraShake + (aggressive ? 0.045 : 0.022));
        this.grabPoppedCount += 1;

        if (!this.grabCountedTwist) {
          this.grabCountedTwist = true;
          this.twists += 1;
          this.currentTwistId += 1;
        }
        cube.poppedTwistId = this.currentTwistId;

        if (aggressive && this.elapsedSec - this.lastAggressiveToastAt > 2.8) {
          this.lastAggressiveToastAt = this.elapsedSec;
          this.hud.showToast('Whoa, steady twist!', 1500);
        }

        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate(aggressive ? 24 : 12);
        }
      },
      () => {
        if (this.currentLevel.fx?.jelly) this.sound.playJellyStretch();
        else this.sound.playMicroStrain();
      },
      (splashPos, impactSpeed, cube) => {
        if (cube) {
          this.pieceTouched(cube, splashPos);
        }
        if (cube && this.currentLevel.fx?.dye) {
          this.envRig.addDye(splashPos, cube.baseColorHex);
          this.cubeSystem?.bleed(cube);
          this.sound.playColourBloom(this.bombStep++);
        }
        if (cube && this.currentLevel.fx?.glow) {
          this.envRig.addDye(splashPos, cube.baseColorHex);
          this.sound.playGlowSwell();
        }
        this.envRig.triggerLiquidSplash(splashPos, Math.min(1.2, impactSpeed / 3.8));
        this.sound.playLiquidSplash(impactSpeed);
        this.sound.playCarbonationFizz(impactSpeed);
        this.replay.recordSplashEvent(this.elapsedSec);

        // Feature 4: Fizz Explosion — rapid splashes build up fizzy foam
        if (this.screen === 'playing') {
          const rapid = this.elapsedSec - this.lastSplashTimeSec < 1.35;
          this.lastSplashTimeSec = this.elapsedSec;
          const activeDrinkId =
            this.isPerfectGlass && this.activePerfectGlassStage
              ? this.activePerfectGlassStage.drinkId
              : this.isEndless && this.endlessWaveSpec
                ? this.endlessWaveSpec.drinkId
                : this.activeDaily
                  ? this.activeDaily.drinkId
                  : this.selectedDrinkId;
          const drinkFizz = getDrinkTheme(activeDrinkId).fizziness;
          const fizzGain = (0.115 + drinkFizz * 0.065) * (rapid ? 1.22 : 1.0);
          this.fizzLevel = Math.min(1.08, this.fizzLevel + fizzGain);
          this.fizzPeak = Math.max(this.fizzPeak, this.fizzLevel);
        }
      },
      (cube) => {
        if (this.screen !== 'playing') return;

        this._glassCenterTop.set(
          glassBounds.center.x,
          glassBounds.center.y + glassBounds.height * 0.88,
          glassBounds.center.z
        );
        const glassCenterTop = this._glassCenterTop;

        if (this.meta.round) this.popAtGlass(glassCenterTop, cube.isGolden ? '+1 Gold' : '+1');

        // Cold ice entering the drink builds subtle exterior condensation on the glass
        this.envRig.addCondensation(0.16);

        // Delicate glass landing chime when a cube enters the drink (throttled in SoundEngine)
        const landVel = cube.body.linvel();
        const landSpeed = Math.max(0.85, Math.hypot(landVel.x, landVel.y, landVel.z));
        this.notesOwed += 1;
        this.whenTouching(cube, () => this.playPieceNote(cube, landSpeed / 5));

        // Ensure every clean glass landing can be replayed even without a 3x/golden bonus
        this.replay.markHighlight('Crisp Pop!', 1.0, glassCenterTop, 0.55, this.elapsedSec);

        // Track Multi-Pop Combo for pieces popped during the same twist
        const tid = cube.poppedTwistId;
        let comboCount = 0;
        let prevCombo = 0;
        if (tid > 0) {
          prevCombo = this.twistLandings.get(tid) ?? 0;
          comboCount = prevCombo + 1;
          this.twistLandings.set(tid, comboCount);
          if (comboCount > this.maxCombo) {
            this.maxCombo = comboCount;
          }
          if (this.isEndless && comboCount > this.endlessMaxCombo) {
            this.endlessMaxCombo = comboCount;
          }
        }

        if (this.isEndless) {
          this.endlessPiecesCaught += 1;
          if (cube.isGolden) {
            this.endlessGoldenCaught += 1;
            this.endlessRunCoins += 10;
          }
          const comboCoinsDelta = Math.max(
            0,
            computeComboBonusCoins(comboCount) - computeComboBonusCoins(prevCombo)
          );
          if (comboCoinsDelta > 0) {
            this.endlessRunCoins += comboCoinsDelta;
          }
          this.refreshEndlessHud(false);
        }

        // Feature: Rainbow Ice prism splash & bonus coins/score
        if (cube.isRainbow) {
          this.rainbowCaughtCount += 1;
          this.rainbowBonusCoins += 15;
          this.rainbowBonusScore += 250;
          if (this.isEndless) {
            this.endlessRunCoins += 15;
            this.refreshEndlessHud(false);
          }
          // Caught, but the show starts only when it touches the drink
          this.whenTouching(cube, (at) => this.mixRainbow(at, comboCount));
        }

        // Feature 1: Golden Pop Streak
        if (cube.isGolden) {
          this.whenTouching(cube, (at) => this.cubeSystem?.spawnGoldenBurst(at, 22));
          if (!this.goldenModeActive) {
            this.goldenModeActive = true;
            this.goldenModeTimer = GOLDEN_MODE_DURATION;
            this.goldenMultiplier = 2;
            this.goldenMaxMultiplier = Math.max(this.goldenMaxMultiplier, 2);
            this.goldenStreakPops = 1;
            this.whenTouching(cube, () => this.sound.playGoldenModeStart());
            this.hud.showComboCallout(
              comboCount >= 3
                ? `★ GOLDEN MODE! ${comboCount}x Pop · x2`
                : '★ GOLDEN MODE! 10s · x2',
              'golden',
              2200
            );
          } else {
            this.goldenModeTimer = GOLDEN_MODE_DURATION;
            this.goldenMultiplier = Math.min(10, this.goldenMultiplier + 1);
            this.goldenMaxMultiplier = Math.max(this.goldenMaxMultiplier, this.goldenMultiplier);
            this.goldenStreakPops += 1;
            this.whenTouching(cube, () => this.sound.playGoldenStreakPop(this.goldenMultiplier));
            this.hud.showComboCallout(
              `★ GOLDEN STREAK x${this.goldenMultiplier}! Timer Refreshed`,
              'golden',
              2000
            );
          }
          this.replay.markHighlight('Golden Pop!', 2.5, glassCenterTop, 0.55, this.elapsedSec);
          if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate([15, 30, 20]);
          }
        } else if (this.goldenModeActive) {
          this.goldenMultiplier = Math.min(10, this.goldenMultiplier + 1);
          this.goldenMaxMultiplier = Math.max(this.goldenMaxMultiplier, this.goldenMultiplier);
          this.goldenStreakPops += 1;
          const popBonusCoins = 2 * Math.min(5, this.goldenMultiplier - 1);
          this.goldenStreakBonusCoins += popBonusCoins;
          this.goldenStreakBonusScore += 50 * this.goldenMultiplier;
          if (this.isEndless) {
            this.endlessRunCoins += popBonusCoins;
            this.refreshEndlessHud(false);
          }
          this.whenTouching(cube, (at) => this.cubeSystem?.spawnGoldenBurst(at, 12));
          this.whenTouching(cube, () => this.sound.playGoldenStreakPop(this.goldenMultiplier));
          if (!cube.isRainbow) {
            if (comboCount >= 3) {
              this.hud.showComboCallout(
                `★ ${comboCount}x Golden Pop! x${this.goldenMultiplier}`,
                'golden',
                1900
              );
            } else {
              this.hud.showComboCallout(
                `★ Golden x${this.goldenMultiplier}! +${popBonusCoins}c`,
                'golden',
                1500
              );
            }
          }
        } else if (comboCount >= 3 && !cube.isRainbow) {
          this.sound.playComboChime(comboCount);
          const baseLabel =
            comboCount === 3
              ? '3x Multi-Pop!'
              : comboCount === 4
                ? '4x Super Pop!'
                : comboCount === 5
                  ? '5x Mega Pop!'
                  : `${comboCount}x Ultra Pop!`;
          const extra =
            this.isEndless && computeComboBonusCoins(comboCount) > 0
              ? ` +${computeComboBonusCoins(comboCount)} Coins`
              : '';
          this.hud.showComboCallout(`${baseLabel}${extra}`, 'combo', 1750);
          this.replay.markHighlight(baseLabel, 3 + comboCount * 0.1, glassCenterTop, 0.55, this.elapsedSec);
        }

        // Feature 2: Rim Save replay capture
        if (cube.hitRim) {
          this.replay.markHighlight('Rim Save!', 2.2, glassCenterTop, 0.55, this.elapsedSec);
          if (comboCount < 3 && !cube.isGolden && !cube.isRainbow && !this.goldenModeActive) {
            this.hud.showToast('Nice Rim Save!', 1500);
          }
        }

        // Feature 3: Frozen Surprise reveal on glass entry
        if (cube.surpriseKind && !cube.surpriseRevealed && this.cubeSystem?.revealSurprise(cube)) {
          this.surpriseCaughtCount += 1;
          const reward =
            cube.surpriseKind === 'bonus_coin'
              ? { coins: 15, score: 200, label: 'Bonus Coin', msg: '🪙 Frozen Coin Surprise! +15 Coins' }
              : cube.surpriseKind === 'star'
                ? { coins: 12, score: 180, label: 'Crystal Star', msg: '✦ Frozen Star Surprise! +12 Coins' }
                : { coins: 8, score: 120, label: 'Hidden Fruit', msg: '🍓 Frozen Fruit Surprise! +8 Coins' };
          this.surpriseBonusCoins += reward.coins;
          this.surpriseBonusScore += reward.score;
          this.surpriseLabels.push(reward.label);
          if (this.isEndless) {
            this.endlessRunCoins += reward.coins;
            this.refreshEndlessHud(false);
          }
          this.sound.playSurpriseReveal();
          this.hud.showComboCallout(reward.msg, 'golden', 2100);
          this.replay.markHighlight('Frozen Surprise!', 2.4, glassCenterTop, 0.55, this.elapsedSec);
        }
      },
      () => {
        if (this.screen !== 'playing') return;

        // Feature 1: Missing a piece breaks an active Golden Pop Streak
        if (this.goldenModeActive) {
          this.breakGoldenStreak('Missed piece — Golden Streak ended!');
        }

        if (!this.isEndless || this.endlessRunOverTriggered) return;
        this.endlessMisses += 1;
        this.cameraShake = Math.min(0.11, this.cameraShake + 0.055);
        this.sound.playMissWarning(this.endlessMisses, ENDLESS_MAX_MISSES);
        this.refreshEndlessHud(true);

        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate([24, 24, 24]);
        }

        if (this.endlessMisses >= ENDLESS_MAX_MISSES) {
          this.endlessRunOverTriggered = true;
          this.endlessRunOverDelay = 0;
          this.endlessWaveTransitionPending = false;
          this.pointers.clear();
          this.canvas.classList.remove('grabbing');
          this.targetTwist = 0;
          this.targetBend = 0;
          this.hud.showToast('3 Misses — Endless Run Over!', 2200);
        } else {
          const remaining = ENDLESS_MAX_MISSES - this.endlessMisses;
          this.hud.showToast(
            remaining === 1
              ? 'Missed! Careful — 1 miss left!'
              : `Missed! ${remaining} misses left`,
            1900
          );
        }
      },
      (wx, wz, radius) => {
        this.envRig.addTableWetPatch(wx, wz, radius, 0.46, 16.0);
      }
    );

    // 5. Step Rapier 3D physics world and drain collision events for audio
    if (this.meta.boosts.has('magnet') && this.screen === 'playing') this.steerIce();
    this.world.step(this.eventQueue);
    this.drainCollisions();

    // 5b. Step Golden Mode countdown & Fizz Explosion buildup/settling
    if (this.screen === 'playing' && !modalOpen) {
      if (this.goldenModeActive) {
        this.goldenModeTimer = Math.max(0, this.goldenModeTimer - dt);
        this.envRig.setGoldenGlow(1.0);
        this.hud.updateGoldenMode(
          true,
          this.goldenModeTimer,
          GOLDEN_MODE_DURATION,
          this.goldenMultiplier
        );
        if (this.goldenModeTimer <= 0) {
          this.completeGoldenStreak(glassBounds);
        }
      } else {
        this.envRig.setGoldenGlow(0);
        this.hud.updateGoldenMode(false, 0, GOLDEN_MODE_DURATION, 1);
      }

      if (this.fizzOverflowCooldown > 0) {
        this.fizzOverflowCooldown = Math.max(0, this.fizzOverflowCooldown - dt);
      }
      const settleRate = this.elapsedSec - this.lastSplashTimeSec > 0.65 ? 0.24 : 0.10;
      this.fizzLevel = Math.max(0, this.fizzLevel - settleRate * dt);
      this.envRig.setFizzLevel(this.fizzLevel);
      this.hud.updateFizzGauge(this.fizzLevel);
      if (this.fizzLevel > 0.15) {
        this.sound.playFizzHiss(this.fizzLevel);
      }
      if (this.fizzLevel >= 1.0 && this.fizzOverflowCooldown <= 0) {
        this.fizzOverflows += 1;
        this.fizzOverflowCooldown = 1.6;
        this.fizzLevel = 0.46;
        this.envRig.triggerFizzOverflow();
        this.sound.playFizzOverflow();
        this.cameraShake = Math.min(0.12, this.cameraShake + 0.06);
        this.hud.showComboCallout('Fizz Overflow! Let it settle!', 'combo', 2000);
        if (this.goldenModeActive) {
          this.breakGoldenStreak('Fizz Overflow — Golden Streak ended!');
        }
      }

      // Record lightweight ring-buffer snapshot for Satisfying Replay (zero-alloc mesh array)
      this.replay.recordStep(
        dt,
        this.elapsedSec,
        this.deform,
        glassBounds.center.x,
        glassBounds.center.z,
        this.envRig.getLiquidFillRatio(),
        this.cubeMeshes
      );
    }

    // 6. Update liquid displacement, HUD, celebratory garnish, and check round/wave completion
    const counts = this.cubeSystem.getCounts();
    const total = this.currentLevel.ice.count;
    if (this.isPerfectGlass && this.activePerfectGlassStage) {
      const stage = this.activePerfectGlassStage;
      const fillRatio = counts.inGlass * stage.fillPerPiece;
      this.envRig.setLiquidFillRatio(fillRatio);
      const actualPct = Math.round(fillRatio * 100);
      const targetPct = Math.round(stage.targetFillRatio * 100);
      const errPct = Math.abs(actualPct - targetPct);
      const ringState: 'below' | 'perfect' | 'over' =
        actualPct > targetPct + 6 ? 'over' : errPct <= 6 ? 'perfect' : 'below';
      this.envRig.setTargetFillLine(stage.targetFillRatio, ringState);
      if (this.screen === 'playing') {
        this.hud.updatePerfectGlassHud(
          actualPct,
          targetPct,
          counts.missed,
          ringState,
          counts.inGlass > 0
        );
      }
    } else if (this.isEndless && this.endlessWaveSpec) {
      const waveFrac = counts.inGlass / Math.max(1, total);
      const drinkFill = (this.endlessWaveSpec.waveInDrink - 1 + waveFrac) / WAVES_PER_DRINK;
      this.envRig.setLiquidFillRatio(drinkFill);
    } else {
      this.envRig.setLiquidFillRatio(counts.inGlass / Math.max(1, total));
    }

    if (this.screen === 'playing') {
      this.hud.updateStats(counts.inGlass, total, this.twists);
      this.hud.updateTension(this.deform.effort);
      if (this.meta.round) this.meta.update(this.roundFacts(), this.twists);

      if (this.isPerfectGlass && this.activePerfectGlassStage) {
        if (counts.allSettled && counts.seated === 0) {
          this.settleFinishDelay += dt;
          if (this.settleFinishDelay >= 0.85) {
            this.finishPerfectGlassRound(
              counts.inGlass,
              counts.missed,
              counts.goldenCaught,
              counts.goldenTotal
            );
          }
        } else {
          this.settleFinishDelay = 0;
        }
        this.syncPublicState();
        return;
      }

      if (this.isEndless) {
        if (this.endlessRunOverTriggered) {
          this.endlessRunOverDelay += dt;
          if (this.endlessRunOverDelay >= 0.65) {
            this.finishEndlessRun();
          }
          this.syncPublicState();
          return;
        }

        if (this.endlessWaveTransitionPending) {
          this.endlessWaveTransitionTimer -= dt;
          if (this.endlessWaveTransitionTimer <= 0) {
            this.endlessWaveTransitionPending = false;
            const keepGlass = !this.endlessPendingDrinkServe;
            this.endlessPendingDrinkServe = false;
            this.loadEndlessWave(this.endlessWave + 1, keepGlass);
            const drinkName = getDrinkTheme(this.endlessWaveSpec?.drinkId).name;
            this.hud.showToast(
              keepGlass
                ? `Wave ${this.endlessWave}: ${this.currentLevel.name} — Keep stacking!`
                : `Wave ${this.endlessWave}: Fresh ${drinkName}!`,
              2100
            );
          }
          this.syncPublicState();
          return;
        }

        if (counts.seated === 1 && !this.announcedOneLeft && counts.airborne === 0) {
          this.announcedOneLeft = true;
          this.hud.showToast('Just one left — steady twist!', 2000);
        }

        if (counts.allSettled && counts.seated === 0) {
          if (this.goldenModeActive) {
            this.completeGoldenStreak(glassBounds);
          }
          this.settleFinishDelay += dt;
          if (this.settleFinishDelay >= 0.55) {
            this.settleFinishDelay = 0;
            this.endlessWavesCleared += 1;
            const waveCoins = computeWaveClearCoins(this.endlessWave);
            this.endlessRunCoins += waveCoins;

            const waveInDrink = this.endlessWaveSpec?.waveInDrink ?? 1;
            if (waveInDrink >= WAVES_PER_DRINK) {
              this.endlessDrinksStacked += 1;
              const serveCoins = computeDrinkServedCoins(this.endlessDrinksStacked);
              this.endlessRunCoins += serveCoins;
              const garnishType: GarnishType =
                this.currentLevel.garnish ??
                GARNISH_CYCLE[this.endlessDrinksStacked % GARNISH_CYCLE.length];
              this.envRig.showGarnish(garnishType);
              this.sound.playDrinkServed();
              this.hud.showComboCallout(
                `Drink #${this.endlessDrinksStacked} Served! +${waveCoins + serveCoins} Coins`,
                'golden',
                2200
              );
              this.endlessPendingDrinkServe = true;
              this.endlessWaveTransitionPending = true;
              this.endlessWaveTransitionTimer = 1.25;
            } else {
              this.sound.playComboChime(3);
              this.hud.showComboCallout(
                `Wave ${this.endlessWave} Clear! +${waveCoins} Coins`,
                'combo',
                1650
              );
              this.endlessPendingDrinkServe = false;
              this.endlessWaveTransitionPending = true;
              this.endlessWaveTransitionTimer = 0.78;
            }

            this.hud.recordEndlessBestMidRun(
              this.endlessWavesCleared,
              this.endlessDrinksStacked,
              this.endlessRunCoins
            );
            this.refreshEndlessHud(false);
          }
        } else {
          this.settleFinishDelay = 0;
        }

        this.syncPublicState();
        return;
      }

      if (this.activeDaily) {
        if (!this.dailyFailed) {
          this.evaluateDailyConstraintLive(
            counts.inGlass,
            counts.missed,
            counts.seated,
            total,
            isActivelyFlexing
          );
        }
        if (this.dailyFailed) {
          this.dailyFailDelay += dt;
          if (this.dailyFailDelay >= 0.55) {
            this.finishRound(counts.inGlass, counts.missed, counts.goldenCaught, counts.goldenTotal);
          }
          this.syncPublicState();
          return;
        }
      }

      if (counts.seated === 1 && !this.announcedOneLeft && counts.airborne === 0) {
        this.announcedOneLeft = true;
        this.hud.showToast('Just one left — one final twist!', 2200);
      }

      const outOfTwists =
        this.meta.round &&
        !this.hud.isModalOpen() &&
        counts.seated > 0 &&
        this.twists >= this.meta.twistLimit &&
        this.pointers.size === 0 &&
        this.testPulseTimer <= 0 &&
        !this.hasKeyFlex() &&
        this.deform.effort < 0.2 &&
        !this.piecesMoving();
      if (outOfTwists && !goalMet(this.meta.goal!, this.roundFacts()) && this.settleFinishDelay > 0.35) {
        const offered = this.meta.offerTwists(
          () => {
            this.settleFinishDelay = 0;
          },
          () => undefined
        );
        if (offered) {
          this.settleFinishDelay = 0;
          this.syncPublicState();
          return;
        }
      }
      if ((counts.allSettled && counts.seated === 0) || outOfTwists) {
        if (this.settleFinishDelay === 0) {
          // Freeze the captured popping clip immediately when all pieces settle
          // so the post-round settle delay never overwrites the replay with idle frames.
          this.replay.lockBuffer();
        }
        if (this.goldenModeActive) {
          this.completeGoldenStreak(glassBounds);
        }
        if (this.activeDaily && !this.dailyFailed) {
          const endFail = this.evaluateDailyEndCondition(counts.inGlass, counts.missed, total);
          if (endFail) {
            this.triggerDailyFailure(endFail);
            this.syncPublicState();
            return;
          }
        }
        if (!this.garnishTriggered && counts.inGlass > 0 && (!this.meta.round || goalMet(this.meta.goal!, this.roundFacts()))) {
          this.garnishTriggered = true;
          const garnishType: GarnishType =
            this.currentLevel.garnish ?? GARNISH_CYCLE[this.currentLevelIndex % GARNISH_CYCLE.length];
          this.envRig.showGarnish(garnishType);
          this.sound.playGarnishPop();
        }
        this.settleFinishDelay += dt;
        if (this.settleFinishDelay >= 1.05) {
          this.finishRound(counts.inGlass, counts.missed, counts.goldenCaught, counts.goldenTotal);
        }
      } else {
        this.settleFinishDelay = 0;
      }
    }

    this.syncPublicState();
  }

  private completeGoldenStreak(glassBounds: import('./glassAndTable').GlassBounds): void {
    if (!this.goldenModeActive) return;
    this.goldenModeActive = false;
    this.goldenModeTimer = 0;
    this.goldenStreakCompleted = true;

    const completionCoins = 15 + this.goldenStreakPops * 3;
    const completionScore = 150 * this.goldenMaxMultiplier;
    this.goldenStreakBonusCoins += completionCoins;
    this.goldenStreakBonusScore += completionScore;
    if (this.isEndless) {
      this.endlessRunCoins += completionCoins;
      this.refreshEndlessHud(false);
    }

    const burstOrigin = new THREE.Vector3(
      glassBounds.center.x,
      glassBounds.center.y + glassBounds.height + 0.1,
      glassBounds.center.z
    );
    this.cubeSystem?.spawnGoldenBurst(burstOrigin, 32);
    this.sound.playGoldenStreakComplete();
    this.envRig.setGoldenGlow(0);
    this.hud.updateGoldenMode(false, 0, GOLDEN_MODE_DURATION, 1);
    this.hud.showComboCallout(
      `★ Golden Streak Complete! x${this.goldenMaxMultiplier} · +${completionCoins} Coins`,
      'golden',
      2400
    );
    this.replay.upgradeHighlightLabel(`Golden Streak x${this.goldenMaxMultiplier}!`, 3.5);
  }

  private breakGoldenStreak(message: string): void {
    if (!this.goldenModeActive) return;
    this.goldenModeActive = false;
    this.goldenModeTimer = 0;
    this.goldenMultiplier = 1;
    this.envRig.setGoldenGlow(0);
    this.hud.updateGoldenMode(false, 0, GOLDEN_MODE_DURATION, 1);
    this.sound.playGoldenStreakBreak();
    this.hud.showToast(message, 1900);
  }

  private finishPerfectGlassRound(
    caught: number,
    missed: number,
    goldenCaught = 0,
    goldenTotal = 0
  ): void {
    if (this.screen === 'gameover' || !this.activePerfectGlassStage) return;
    const stage = this.activePerfectGlassStage;
    const glassBounds = this.envRig.getGlassBounds();
    if (this.goldenModeActive) {
      this.completeGoldenStreak(glassBounds);
    }

    this.screen = 'gameover';
    this.replay.lockBuffer();

    const evalRes = evaluatePerfectGlass(stage, caught, missed, this.fizzOverflows);
    if (evalRes.isPerfect) {
      const garnishType: GarnishType = stage.level.garnish ?? 'citrus_wedge';
      this.envRig.showGarnish(garnishType);
      this.sound.playGarnishPop();
      this.cubeSystem?.spawnGoldenBurst(
        new THREE.Vector3(glassBounds.center.x, glassBounds.center.y + glassBounds.height + 0.1, glassBounds.center.z),
        34
      );
      this.replay.upgradeHighlightLabel('Perfect Glass Pour!', 4.2);
    }

    const goldenBonusCoins = goldenCaught * 10;
    const fizzPrecisionBonusCoins = this.fizzPeak >= 0.42 && this.fizzOverflows === 0 ? 10 : 0;
    const totalCoins =
      evalRes.coinsEarned +
      goldenBonusCoins +
      this.goldenStreakBonusCoins +
      this.rainbowBonusCoins +
      this.surpriseBonusCoins +
      fizzPrecisionBonusCoins;
    const totalScore =
      evalRes.score +
      this.goldenStreakBonusScore +
      this.rainbowBonusScore +
      this.surpriseBonusScore +
      (fizzPrecisionBonusCoins > 0 ? 150 : 0);

    this.score = totalScore;
    this.lastStars = evalRes.stars;
    this.perfectOneTwist = false;

    const countsSnap = this.cubeSystem?.getCounts();
    const summary: RoundSummary = {
      levelId: stage.id,
      levelIndex: stage.index,
      levelName: stage.name,
      pieceName: stage.level.ice.pieceName,
      parTwists: stage.level.parTwists,
      caught,
      missed,
      total: stage.level.ice.count,
      twists: Math.max(1, this.twists),
      stars: evalRes.stars,
      perfectOneTwist: false,
      score: totalScore,
      coinsEarned: totalCoins,
      goldenCaught,
      goldenTotal,
      goldenBonusCoins,
      goldenStreakCompleted: this.goldenStreakCompleted,
      goldenStreakBonusCoins: this.goldenStreakBonusCoins,
      goldenMaxMultiplier: this.goldenMaxMultiplier,
      rainbowCaught: this.rainbowCaughtCount,
      rainbowTotal: countsSnap?.rainbowTotal ?? 0,
      rainbowBonusCoins: this.rainbowBonusCoins,
      surpriseCaught: this.surpriseCaughtCount,
      surpriseBonusCoins: this.surpriseBonusCoins,
      surpriseLabels: [...this.surpriseLabels],
      fizzOverflows: this.fizzOverflows,
      fizzPrecisionBonusCoins,
      hasReplay: this.replay.hasClip(),
      replayLabel: this.replay.getClipLabel(),
      maxCombo: this.maxCombo,
      isNewBest: false,
      hasNextLevel: true,
      isPerfectGlass: true,
      perfectGlassStageName: stage.name,
      perfectGlassTargetPct: evalRes.targetPct,
      perfectGlassActualPct: evalRes.actualPct,
      perfectGlassErrorPct: evalRes.errorPct,
      perfectGlassAccuracyPct: evalRes.accuracyPct,
      perfectGlassHasNextStage: this.perfectGlassStageIndex + 1 < PERFECT_GLASS_STAGES.length,
    };

    this.sound.playRoundComplete(evalRes.isPerfect, evalRes.isPerfect, evalRes.stars);
    this.hud.recordAndShowSummary(summary).catch(() => undefined);
    this.syncPublicState();
  }

  private refreshEndlessHud(missedJustNow: boolean): void {
    const bestWave = Math.max(this.hud.getEndlessProgress().bestWave, this.endlessWavesCleared);
    this.hud.updateEndlessHud(
      this.endlessDrinksStacked,
      this.endlessMisses,
      ENDLESS_MAX_MISSES,
      this.endlessRunCoins,
      bestWave,
      missedJustNow
    );
  }

  private finishEndlessRun(): void {
    if (this.screen === 'gameover') return;
    this.screen = 'gameover';
    this.replay.lockBuffer();

    const prevBest = this.endlessRunStartBestWave;
    const unbanked = Math.max(0, this.endlessRunCoins - this.endlessRunCoinsBanked);
    this.endlessRunCoinsBanked += unbanked;

    const summary: EndlessRunSummary = {
      wavesCleared: this.endlessWavesCleared,
      stoppedOnWave: this.endlessWave,
      drinksStacked: this.endlessDrinksStacked,
      piecesCaught: this.endlessPiecesCaught,
      misses: this.endlessMisses,
      maxMisses: ENDLESS_MAX_MISSES,
      coinsEarned: this.endlessRunCoins,
      goldenCaught: this.endlessGoldenCaught,
      maxCombo: this.endlessMaxCombo,
      bestWave: Math.max(prevBest, this.endlessWavesCleared),
      isNewBestWave: this.endlessWavesCleared > prevBest,
      hasReplay: this.replay.hasClip(),
      replayLabel: this.replay.getClipLabel(),
    };

    this.hud.recordAndShowEndlessSummary(summary, unbanked).catch(() => undefined);
    this.syncPublicState();
  }

  private triggerDailyFailure(reason: string): void {
    if (this.dailyFailed) return;
    this.dailyFailed = true;
    this.dailyFailReason = reason;
    this.dailyFailDelay = 0;
    this.pointers.clear();
    this.canvas.classList.remove('grabbing');
    this.targetTwist = 0;
    this.targetBend = 0;
    this.sound.playConstraintFailed();
    this.hud.updateDailyStatus('Constraint Broken!', 'broken');
    this.hud.showToast(reason, 2200);
  }

  private evaluateDailyConstraintLive(
    inGlass: number,
    missed: number,
    seated: number,
    total: number,
    isActivelyFlexing: boolean
  ): void {
    const daily = this.activeDaily;
    if (!daily) return;
    const c = daily.constraint;

    if (c.id === 'one_twist') {
      if (this.twists > 1) {
        this.triggerDailyFailure('Used more than 1 twist — One-Twist Wonder allows a single twist!');
        return;
      }
    } else if (c.id === 'zero_waste') {
      if (missed > 0) {
        this.triggerDailyFailure('A piece missed the glass — Zero Waste allows 0 misses!');
        return;
      }
    } else if (c.id === 'gentle_hands') {
      const limit = c.maxEffort ?? this.currentLevel.tray.sweetMax + 0.04;
      if (isActivelyFlexing && this.deform.effort > limit) {
        this.triggerDailyFailure('Flex crossed the red limit — keep gentle hands!');
        return;
      }
    }

    this.updateDailyHudStatus(inGlass, missed, seated, total);
  }

  private evaluateDailyEndCondition(
    inGlass: number,
    missed: number,
    total: number
  ): string | null {
    const daily = this.activeDaily;
    if (!daily) return null;
    const c = daily.constraint;

    if (c.id === 'one_twist') {
      const minNeeded = Math.ceil(total * 0.75);
      if (this.twists > 1) {
        return 'Used more than 1 twist — One-Twist Wonder allows a single twist!';
      }
      if (inGlass < minNeeded) {
        return `Caught ${inGlass}/${total} — needed at least ${minNeeded} in the glass in 1 twist!`;
      }
    } else if (c.id === 'zero_waste') {
      if (missed > 0 || inGlass < total) {
        return 'Every single piece must land in the glass for Zero Waste!';
      }
    } else if (c.id === 'gentle_hands') {
      const minNeeded = Math.ceil(total * 0.65);
      if (inGlass < minNeeded) {
        return `Caught ${inGlass}/${total} — land at least ${minNeeded} pieces gently in the glass!`;
      }
    } else if (c.id === 'combo_master') {
      const target = c.minCombo ?? 4;
      const minNeeded = Math.ceil(total * 0.6);
      if (this.maxCombo < target) {
        return `Best combo was ${this.maxCombo}x — needed ${target}x+ pieces in one twist!`;
      }
      if (inGlass < minNeeded) {
        return `Caught ${inGlass}/${total} — land at least ${minNeeded} pieces in the glass!`;
      }
    }
    return null;
  }

  private updateDailyHudStatus(
    inGlass: number,
    missed: number,
    seated: number,
    total: number
  ): void {
    const daily = this.activeDaily;
    if (!daily || this.dailyFailed) return;
    const c = daily.constraint;

    if (c.id === 'one_twist') {
      const satisfied = seated === 0 && this.twists <= 1 && inGlass >= Math.ceil(total * 0.75);
      this.hud.updateDailyStatus(
        satisfied ? '✓ 1 Twist Clear!' : `${this.twists} / 1 twist`,
        satisfied ? 'satisfied' : 'active'
      );
    } else if (c.id === 'zero_waste') {
      const satisfied = seated === 0 && missed === 0 && inGlass === total;
      this.hud.updateDailyStatus(
        satisfied ? '✓ Zero Waste!' : '0 misses allowed',
        satisfied ? 'satisfied' : 'active'
      );
    } else if (c.id === 'gentle_hands') {
      const limit = c.maxEffort ?? this.currentLevel.tray.sweetMax + 0.04;
      const pctNow = Math.round((this.deform.effort / 1.35) * 100);
      const pctMax = Math.round((limit / 1.35) * 100);
      const satisfied = seated === 0 && inGlass >= Math.ceil(total * 0.65);
      this.hud.updateDailyStatus(
        satisfied ? '✓ Gentle Clear!' : `Flex ${pctNow}% / ${pctMax}% max`,
        satisfied ? 'satisfied' : 'active'
      );
    } else if (c.id === 'combo_master') {
      const target = c.minCombo ?? 4;
      const satisfied = this.maxCombo >= target;
      this.hud.updateDailyStatus(
        satisfied ? `✓ ${this.maxCombo}x Combo!` : `Best ${this.maxCombo} / ${target} combo`,
        satisfied ? 'satisfied' : 'active'
      );
    }
  }

  private drainCollisions(): void {
    if (!this.cubeSystem || !this.tray) return;
    const glassBounds = this.envRig.getGlassBounds();
    const rimBandY = glassBounds.center.y + glassBounds.height - 0.28;
    const fillRatio = this.envRig.getLiquidFillRatio();

    this.eventQueue.drainCollisionEvents((handle1, handle2, started) => {
      if (!started) return;

      const cube1 = this.cubeSystem!.colliderToCube.get(handle1);
      const cube2 = this.cubeSystem!.colliderToCube.get(handle2);
      if (!cube1 && !cube2) return;

      if (cube1 && cube2) {
        const v1 = cube1.body.linvel();
        const v2 = cube2.body.linvel();
        const relSpeed = Math.hypot(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z);
        if (relSpeed < 0.28) return;
        const p1 = cube1.body.translation();
        const inGlass =
          cube1.status === 'in_glass' ||
          cube2.status === 'in_glass' ||
          this.cubeSystem!.isInsideGlass(p1.x, p1.y, p1.z, glassBounds);
        if (cube1.wobble) {
          cube1.wobble.bump(relSpeed);
          cube2.wobble?.bump(relSpeed);
          this.sound.playSquish(relSpeed);
        } else this.sound.playIceClink(relSpeed, inGlass);
        return;
      }

      const primaryCube = cube1 ?? cube2!;
      const lv = primaryCube.body.linvel();
      const speed = Math.hypot(lv.x, lv.y, lv.z);
      if (speed < 0.30) return;

      const otherHandle = cube1 ? handle2 : handle1;
      if (this.envRig.glassColliderHandles.has(otherHandle)) {
        const pos = primaryCube.body.translation();
        const isRim = pos.y >= rimBandY;
        if (primaryCube.wobble) this.sound.playSquish(speed);
        else this.sound.playGlassClink(speed, isRim, fillRatio);
        if (primaryCube.status === 'airborne' && isRim) {
          primaryCube.hitRim = true;
          const impact = this.cubeSystem!.handleHardImpact(primaryCube, speed, 'rim');
          if (impact === 'crack') {
            this.sound.playIceCrack(speed, false);
          }
        }
      } else if (otherHandle === this.envRig.tableColliderHandle) {
        const pos = primaryCube.body.translation();
        const impact = this.cubeSystem!.handleHardImpact(primaryCube, speed, 'table');
        if (impact === 'shatter') {
          this.sound.playIceCrack(speed, true);
          this.envRig.addTableWetPatch(pos.x, pos.z, 0.34, 0.54, 17.0);
          this.cameraShake = Math.min(0.08, this.cameraShake + 0.032);
        } else {
          if (primaryCube.wobble) this.sound.playSquish(speed);
          else this.sound.playWoodThud(speed);
          if (speed > 1.35) {
            this.envRig.addTableWetPatch(pos.x, pos.z, 0.17, 0.30, 11.0);
          }
        }
      } else if (this.tray!.colliderHandles.has(otherHandle)) {
        this.sound.playSiliconeBounce(speed);
      }
    });
  }

  private updateActiveInputTargets(dt: number): void {
    if (this.testPulseTimer > 0) {
      this.testPulseTimer -= dt;
      this.targetTwist = this.testPulseTwist;
      this.targetBend = this.testPulseBend;
      this.targetTiltX = 0.06;
      this.targetTiltZ = 0;
      if (this.testPulseTimer <= 0) {
        this.commitGrabRelease();
      }
      return;
    }

    if (this.pointers.size > 0) {
      return;
    }

    let kbTwist = 0;
    let kbBend = 0;
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) kbTwist -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) kbTwist += 1;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) kbBend += 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) kbBend -= 1;

    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const pad of pads) {
      if (!pad) continue;
      const lx = Math.abs(pad.axes[0] ?? 0) > 0.14 ? pad.axes[0] : 0;
      const ly = Math.abs(pad.axes[1] ?? 0) > 0.14 ? pad.axes[1] : 0;
      const ry = Math.abs(pad.axes[3] ?? 0) > 0.14 ? pad.axes[3] : 0;
      if (lx !== 0 || ly !== 0 || ry !== 0) {
        kbTwist += (ly - ry) * 0.9 + lx * 0.6;
        kbBend += (ly + ry) * 0.5;
        break;
      }
    }

    if (kbTwist !== 0 || kbBend !== 0) {
      this.targetTwist = THREE.MathUtils.clamp(this.targetTwist + kbTwist * 2.1 * dt, -0.95, 0.95);
      this.targetBend = THREE.MathUtils.clamp(this.targetBend + kbBend * 1.6 * dt, -0.68, 0.68);
      this.targetTiltX = this.targetBend * 0.14;
      this.targetTiltZ = -this.targetTwist * 0.08;
    } else {
      this.targetTwist = 0;
      this.targetBend = 0;
      this.targetTiltX = 0;
      this.targetTiltZ = 0;
    }
  }

  private hasKeyFlex(): boolean {
    return (
      this.keysDown.has('KeyA') ||
      this.keysDown.has('KeyD') ||
      this.keysDown.has('KeyW') ||
      this.keysDown.has('KeyS') ||
      this.keysDown.has('ArrowLeft') ||
      this.keysDown.has('ArrowRight') ||
      this.keysDown.has('ArrowUp') ||
      this.keysDown.has('ArrowDown')
    );
  }

  private commitGrabRelease(): void {
    const seatedRemaining = this.cubeSystem ? this.cubeSystem.getCounts().seated : 0;
    if (!this.grabCountedTwist && this.grabPeakEffort >= 0.24 && seatedRemaining > 0) {
      this.twists += 1;
      if (this.grabPoppedCount === 0) {
        if (this.goldenModeActive) {
          this.breakGoldenStreak('Missed pop — Golden Streak ended!');
        } else if (this.grabPeakEffort < this.currentLevel.tray.sweetMin) {
          this.hud.showToast('Too gentle — twist a little firmer!', 1700);
        }
      }
    }
    this.grabPeakEffort = 0;
    this.grabPoppedCount = 0;
    this.grabCountedTwist = false;
    this.primaryGrabSide = 0;
    this.targetTwist = 0;
    this.targetBend = 0;
    this.targetTiltX = 0;
    this.targetTiltZ = 0;
  }

  private finishRound(
    caught: number,
    missed: number,
    goldenCaught = 0,
    goldenTotal = 0
  ): void {
    if (this.screen === 'gameover') return;
    this.screen = 'gameover';

    const lvl = this.currentLevel;
    const total = lvl.ice.count;
    const effectiveTwists = Math.max(1, this.twists);
    const allCaught = caught === total;
    const perfectOneTwist = allCaught && effectiveTwists === 1;
    const isDaily = this.activeDaily !== null;
    const dailyPassed = isDaily ? !this.dailyFailed : false;
    const campaign = this.meta.round && !isDaily;
    const facts = this.roundFacts();
    const won = campaign && goalMet(this.meta.goal!, facts);
    const rawStars = computeStars(caught, total, effectiveTwists, lvl.parTwists);
    const stars =
      (isDaily && !dailyPassed) || (campaign && !won) ? 0 : campaign ? Math.max(1, rawStars) : rawStars;

    if (perfectOneTwist) {
      this.replay.upgradeHighlightLabel('Perfect One-Twist!', 5.0);
    }
    this.replay.lockBuffer();

    const efficiencyBonus = allCaught
      ? Math.max(0, (lvl.parTwists + 2 - effectiveTwists) * 75)
      : 0;
    const oneTwistBonus = perfectOneTwist ? 500 : 0;
    const goldenBonusCoins = goldenCaught * 10;
    const fizzPrecisionBonusCoins =
      caught >= Math.ceil(total * 0.75) && this.fizzPeak >= 0.42 && this.fizzOverflows === 0
        ? 10
        : 0;
    const fizzScoreDelta = (fizzPrecisionBonusCoins > 0 ? 150 : 0) - this.fizzOverflows * 100;

    const score =
      isDaily && !dailyPassed
        ? 0
        : Math.max(
            0,
            caught * 100 +
              efficiencyBonus +
              oneTwistBonus +
              goldenCaught * 150 +
              this.goldenStreakBonusScore +
              this.rainbowBonusScore +
              this.surpriseBonusScore +
              fizzScoreDelta -
              missed * 20
          );

    // Coins reward scaled by stars + One-Twist + Golden + Streak + Rainbow + Frozen Surprise + Fizz Control
    const baseCoins = stars > 0 ? stars * 15 : Math.max(5, Math.floor(caught * 2));
    const coinsEarned =
      (isDaily && !dailyPassed) || (campaign && !won)
        ? 0
        : baseCoins +
          (perfectOneTwist ? 25 : 0) +
          goldenBonusCoins +
          this.goldenStreakBonusCoins +
          this.rainbowBonusCoins +
          this.surpriseBonusCoins +
          fizzPrecisionBonusCoins;

    this.score = score;
    this.lastStars = stars;
    this.perfectOneTwist = perfectOneTwist;

    const prevRecord = this.hud.getLevelRecord(lvl.id);
    const countsSnap = this.cubeSystem?.getCounts();
    const summary: RoundSummary = {
      levelId: lvl.id,
      levelIndex: lvl.index,
      levelName: lvl.name,
      pieceName: lvl.ice.pieceName,
      parTwists: lvl.parTwists,
      caught,
      missed,
      total,
      twists: effectiveTwists,
      stars,
      perfectOneTwist,
      score,
      coinsEarned,
      goldenCaught,
      goldenTotal,
      goldenBonusCoins,
      goldenStreakCompleted: this.goldenStreakCompleted,
      goldenStreakBonusCoins: this.goldenStreakBonusCoins,
      goldenMaxMultiplier: this.goldenMaxMultiplier,
      rainbowCaught: this.rainbowCaughtCount,
      rainbowTotal: countsSnap?.rainbowTotal ?? 0,
      rainbowBonusCoins: this.rainbowBonusCoins,
      surpriseCaught: this.surpriseCaughtCount,
      surpriseBonusCoins: this.surpriseBonusCoins,
      surpriseLabels: [...this.surpriseLabels],
      fizzOverflows: this.fizzOverflows,
      fizzPrecisionBonusCoins,
      hasReplay: this.replay.hasClip(),
      replayLabel: this.replay.getClipLabel(),
      maxCombo: this.maxCombo,
      isNewBest: !isDaily && score > prevRecord.bestScore,
      hasNextLevel: !isDaily && this.currentLevelIndex + 1 < LEVELS.length,
      isDaily,
      dailyDateKey: this.activeDaily?.dateKey,
      dailyDisplayDate: this.activeDaily?.displayDate,
      dailyConstraintName: this.activeDaily?.constraint.name,
      dailyPassed,
      dailyFailReason: this.dailyFailReason ?? undefined,
      dailyBonusCoins: this.activeDaily?.bonusCoins,
    };

    if (campaign ? won : !isDaily || dailyPassed) {
      this.sound.playRoundComplete(perfectOneTwist, allCaught, stars);
    }
    this.hud.recordAndShowSummary(summary).catch(() => undefined);
    if (campaign) {
      let coins = this.hud.commitPendingSessionCoins();
      if (won && coins < TUNING.replayWinCoins) {
        this.hud.addCoins(TUNING.replayWinCoins - coins); // replays always pay a little
        coins = TUNING.replayWinCoins;
      }
      this.meta.showResult({ ...facts, won, stars, coins, twists: effectiveTwists });
    }
    this.syncPublicState();
  }

  private updateCamera(dt: number): void {
    if (this.cameraShake > 0) {
      this.cameraShake = Math.max(0, this.cameraShake - dt * 0.28);
    }
    const sx = (Math.random() - 0.5) * this.cameraShake;
    const sy = (Math.random() - 0.5) * this.cameraShake;

    const swayX = -this.deform.twist * 0.14;
    const swayY = -Math.abs(this.deform.bend) * 0.08;

    // On wide desktop/landscape viewports, gently shift the 3D glass & tray into the open right stage during the Title Menu
    const isWide = this.camera.aspect >= 1.12;
    const targetShift = this.screen === 'title' && isWide ? 1 : 0;
    this.titleCameraShift = THREE.MathUtils.lerp(
      this.titleCameraShift,
      targetShift,
      Math.min(1, dt * 6.5)
    );
    const shiftX = -1.08 * this.titleCameraShift;
    const shiftZ = 0.28 * this.titleCameraShift;

    this.camera.position.set(
      this.cameraBasePos.x + swayX + sx + shiftX,
      this.cameraBasePos.y + swayY + sy,
      this.cameraBasePos.z + shiftZ
    );
    this._camTarget.set(
      this.cameraLookAt.x + shiftX,
      this.cameraLookAt.y,
      this.cameraLookAt.z
    );
    this.camera.lookAt(this._camTarget);
  }

  private syncPublicState(): void {
    const total = this.currentLevel.ice.count;
    const counts = this.cubeSystem
      ? this.cubeSystem.getCounts()
      : {
          inGlass: 0,
          seated: total,
          airborne: 0,
          missed: 0,
          goldenCaught: 0,
          goldenTotal: 0,
          rainbowCaught: 0,
          rainbowTotal: 0,
          shatteredCount: 0,
          surpriseTotal: 0,
          surpriseRevealed: 0,
        };
    const dailyProg = this.hud.getDailyProgress();
    const endlessProg = this.hud.getEndlessProgress();

    this.state.screen = this.screen;
    this.state.levelId = this.currentLevel.id;
    this.state.levelIndex = this.currentLevel.index;
    this.state.levelName = this.currentLevel.name;
    this.state.levelCount = LEVELS.length;
    this.state.highestUnlockedLevel = this.hud.getHighestUnlockedLevel();
    this.state.totalStars = this.hud.getTotalStars().earned;
    this.state.pendingSessionCoins = this.hud.getPendingSessionCoins();
    this.state.tutorialActive = this.hud.isTutorialActive();
    this.state.tutorialStep = this.hud.getTutorialStep();
    this.state.trayShape = this.currentLevel.tray.shape ?? 'rectangle';
    this.state.isDaily = this.activeDaily !== null;
    this.state.dailyDateKey = this.activeDaily?.dateKey ?? null;
    this.state.dailyConstraintId = this.activeDaily?.constraint.id ?? null;
    this.state.dailyConstraintName = this.activeDaily?.constraint.name ?? null;
    this.state.dailyFailed = this.dailyFailed;
    this.state.dailyFailReason = this.dailyFailReason;
    this.state.dailyStreak = dailyProg.streak;
    this.state.dailyCompletedToday = this.hud.isDailyCompletedToday();
    this.state.isEndless = this.isEndless;
    this.state.endlessWave = this.endlessWave;
    this.state.endlessWavesCleared = this.endlessWavesCleared;
    this.state.endlessDrinksStacked = this.endlessDrinksStacked;
    this.state.endlessMisses = this.endlessMisses;
    this.state.endlessMaxMisses = ENDLESS_MAX_MISSES;
    this.state.endlessRunCoins = this.endlessRunCoins;
    this.state.endlessBestWave = Math.max(endlessProg.bestWave, this.endlessWavesCleared);
    this.state.isPerfectGlass = this.isPerfectGlass;
    this.state.perfectGlassStageIndex = this.perfectGlassStageIndex;
    this.state.perfectGlassTargetPct = this.activePerfectGlassStage
      ? Math.round(this.activePerfectGlassStage.targetFillRatio * 100)
      : 65;
    this.state.perfectGlassFillPct = this.activePerfectGlassStage
      ? Math.round(counts.inGlass * this.activePerfectGlassStage.fillPerPiece * 100)
      : 0;
    this.state.score = this.isEndless ? this.endlessWavesCleared : this.score;
    this.state.stars = this.lastStars;
    this.state.coins = this.hud.getCoins();
    this.state.selectedGlassId =
      this.isPerfectGlass && this.activePerfectGlassStage
        ? this.activePerfectGlassStage.glassId
        : this.activeDaily
          ? this.activeDaily.glassId
          : this.selectedGlassId;
    this.state.selectedDrinkId =
      this.isPerfectGlass && this.activePerfectGlassStage
        ? this.activePerfectGlassStage.drinkId
        : this.isEndless && this.endlessWaveSpec
          ? this.endlessWaveSpec.drinkId
          : this.activeDaily
            ? this.activeDaily.drinkId
            : this.selectedDrinkId;
    this.state.lives = this.isEndless
      ? Math.max(0, ENDLESS_MAX_MISSES - this.endlessMisses)
      : 1;
    this.state.cubesInGlass = counts.inGlass;
    this.state.cubesSeated = counts.seated;
    this.state.cubesMissed = counts.missed;
    this.state.totalCubes = total;
    this.state.goldenCaught = counts.goldenCaught;
    this.state.goldenTotal = counts.goldenTotal;
    this.state.rainbowCaught = counts.rainbowCaught;
    this.state.rainbowTotal = counts.rainbowTotal;
    this.state.currentSeed = this.currentSeed;
    this.state.shatteredCount = counts.shatteredCount;
    this.state.condensationLevel = this.envRig
      ? Math.round(this.envRig.getCondensationLevel() * 100) / 100
      : 0;
    this.state.hardwareAccelerated = this.hardwareAccelerated;
    this.state.webgpuSupported = this.webgpuSupported;
    this.state.rendererBackend = this.rendererBackend;
    this.state.lightingMode = this.lightingMode;
    this.state.ecoMode = this.ecoMode;
    this.state.rainbowLiquidEnabled = this.rainbowLiquidEnabled;
    this.state.rainbowLiquidMix = this.envRig
      ? Math.round(this.envRig.getRainbowInfusion() * 100) / 100
      : 0;
    this.state.goldenModeActive = this.goldenModeActive;
    this.state.goldenModeTimeLeft = Math.round(this.goldenModeTimer * 10) / 10;
    this.state.goldenMultiplier = this.goldenMultiplier;
    this.state.goldenStreakPops = this.goldenStreakPops;
    this.state.goldenStreakCompleted = this.goldenStreakCompleted;
    this.state.surpriseTotal = counts.surpriseTotal;
    this.state.surpriseRevealed = counts.surpriseRevealed;
    this.state.fizzLevel = Math.round(this.fizzLevel * 100) / 100;
    this.state.fizzOverflows = this.fizzOverflows;
    this.state.hasReplay = this.replay.hasClip();
    this.state.replayActive = this.replay.isPlaying();
    this.state.replayLabel = this.replay.getClipLabel();
    this.state.showcaseOpen = this.showcaseOpen;
    this.state.maxCombo = this.isEndless ? this.endlessMaxCombo : this.maxCombo;
    this.state.garnishVisible = this.envRig ? this.envRig.isGarnishVisible() : false;
    this.state.twists = this.twists;
    this.state.parTwists = this.currentLevel.parTwists;
    this.state.effort = Math.round(this.deform.effort * 100) / 100;
    this.state.perfectOneTwist = this.perfectOneTwist;
    this.state.player.twist = Math.round(this.deform.twist * 1000) / 1000;
    this.state.player.bend = Math.round(this.deform.bend * 1000) / 1000;
    this.state.player.grabbing = this.pointers.size > 0;
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('blur', this.handleWindowBlur);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas.addEventListener('webglcontextlost', this.handleContextLost);
    this.canvas.addEventListener('touchstart', this.handleTouchPrevent, { passive: false });
    this.canvas.addEventListener('touchmove', this.handleTouchPrevent, { passive: false });
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerup', this.handlePointerUp);
    window.addEventListener('pointercancel', this.handlePointerUp);
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  private handleTouchPrevent = (e: TouchEvent): void => {
    if (this.screen === 'playing' && !this.hud.isModalOpen()) {
      e.preventDefault();
    }
  };

  private handleWindowBlur = (): void => {
    this.clearActivePointers();
  };

  private handleVisibilityChange = (): void => {
    if (document.hidden) {
      this.clearActivePointers();
      this.sound.setPageHidden(true);
    } else {
      this.timer.reset();
      this.accumulator = 0;
      this.lastRenderMs = 0;
      this.requestRedraw();
      this.sound.setPageHidden(false);
    }
  };

  private clearActivePointers(): void {
    if (this.pointers.size === 0) return;
    this.pointers.clear();
    this.canvas.classList.remove('grabbing');
    if (this.screen === 'playing') {
      this.commitGrabRelease();
    }
  }

  /** Portrait: move in until the tray (or a moving glass) fills the width, leaving room to grab the edges */
  private fitCameraToTray(aspect: number): void {
    const { tray, glass } = this.currentLevel;
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * aspect;
    const dist = (y: number, z: number): number =>
      Math.hypot(this.cameraBasePos.y - y, this.cameraBasePos.z - z);
    const needTray = (tray.halfW + 0.2) / (tan * dist(2.74, -0.78));
    const needGlass =
      (glass.topOuterR + 0.3 + Math.abs(glass.offsetX) + (glass.motion?.amplitude ?? 0)) /
      (tan * dist(1.4, glass.offsetZ));
    const k = THREE.MathUtils.clamp(Math.max(needTray, needGlass), 0.8, 1);
    this.cameraBasePos.sub(this.cameraLookAt).multiplyScalar(k).add(this.cameraLookAt);
  }

  private handleResize = (): void => {
    this.requestRedraw();
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const aspect = width / height;

    this.renderer.setSize(width, height, false);
    if (this.composer) {
      this.composer.setSize(width, height);
    }
    if (this.bloomPass) {
      const bloomScale = this.isMobileDevice || !this.hardwareAccelerated ? 0.5 : 1.0;
      this.bloomPass.setSize(
        Math.max(1, Math.floor(width * bloomScale)),
        Math.max(1, Math.floor(height * bloomScale))
      );
    }
    this.camera.aspect = aspect;

    if (aspect < 0.85) {
      // Dynamically pull back and widen FOV on narrow portrait phones so wide 4-col trays
      // and the glass/coaster fit comfortably with generous side grab margins & HUD room.
      // Pitch the lookAt target higher so the glass and tray sit lower in the tall viewport,
      // reducing excess empty table space below the coaster while keeping top HUD space open.
      const narrowFactor = THREE.MathUtils.clamp((0.64 - aspect) / 0.22, 0, 1);
      this.camera.fov = 50 + narrowFactor * 5;
      this.cameraBasePos.set(0, 6.65 + narrowFactor * 0.45, 7.80 + narrowFactor * 0.72);
      this.cameraLookAt.set(0, 2.05 + narrowFactor * 0.75, 0.04);
      this.fitCameraToTray(aspect);
    } else if (aspect < 1.25) {
      this.camera.fov = 44;
      this.cameraBasePos.set(0, 6.20, 7.05);
      this.cameraLookAt.set(0, 1.72, 0.04);
    } else {
      this.camera.fov = 40;
      this.cameraBasePos.set(0, 5.90, 6.72);
      this.cameraLookAt.set(0, 1.58, 0.04);
    }
    this.camera.updateProjectionMatrix();

    if (this.iceShowcase) {
      this.iceShowcase.updateLayout(aspect);
      if (this.showcaseOpen) {
        this.iceShowcase.applyCamera(this.camera);
        this.iceShowcase.updateHtmlLabels(this.camera, width, height);
      }
    }
  };

  private handleContextLost = (e: Event): void => {
    e.preventDefault();
    this.paused = true;
  };

  private handlePointerDown = (e: PointerEvent): void => {
    if (this.screen !== 'playing' || this.hud.isModalOpen()) return;
    if (this.meta.round && this.pointers.size === 0 && this.twists >= this.meta.twistLimit) return;
    if (e.pointerType === 'touch') {
      this.hud.setTouchInputActive();
    }
    this.sound.unlockAndStartBgm();

    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointer capture support
    }

    const rect = this.canvas.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / Math.max(1, rect.width);
    const side: -1 | 1 = normX < 0.5 ? -1 : 1;

    if (this.pointers.size === 0) {
      this.grabPeakEffort = 0;
      this.grabPoppedCount = 0;
      this.grabCountedTwist = false;
      this.primaryGrabSide = side;
    }

    this.pointers.set(e.pointerId, {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      side,
    });

    if (this.pointers.size === 2) {
      const [p1, p2] = Array.from(this.pointers.values());
      this.initialPinchDist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      this.primaryGrabSide = 0;
    }

    this.canvas.classList.add('grabbing');
  };

  private handlePointerMove = (e: PointerEvent): void => {
    if (this.screen !== 'playing' || this.hud.isModalOpen()) return;
    const track = this.pointers.get(e.pointerId);
    if (!track) return;

    track.x = e.clientX;
    track.y = e.clientY;

    const minDim = Math.min(window.innerWidth, window.innerHeight);
    const stiffFeel = 1 / (0.78 + 0.22 * this.currentLevel.tray.stiffness);
    const isTouch = e.pointerType === 'touch';
    const dragDenom = isTouch
      ? Math.max(105, minDim * 0.28)
      : Math.max(150, minDim * 0.34);
    const scale = stiffFeel / dragDenom;

    if (this.pointers.size === 1) {
      const dx = (track.x - track.startX) * scale;
      const dy = (track.y - track.startY) * scale;

      this.targetTwist = THREE.MathUtils.clamp(track.side * -dy * 0.96, -0.98, 0.98);
      this.targetBend = THREE.MathUtils.clamp(-track.side * dx * 0.76, -0.70, 0.70);
      this.targetTiltX = THREE.MathUtils.clamp(dy * 0.14, -0.22, 0.22);
      this.targetTiltZ = THREE.MathUtils.clamp(-dx * 0.10, -0.18, 0.18);
    } else if (this.pointers.size >= 2) {
      const sorted = Array.from(this.pointers.values()).sort((a, b) => a.x - b.x);
      const left = sorted[0];
      const right = sorted[sorted.length - 1];

      const leftDy = (left.y - left.startY) * scale;
      const rightDy = (right.y - right.startY) * scale;
      const pinchDist = Math.hypot(right.x - left.x, right.y - left.y);
      const pinchDelta = (this.initialPinchDist - pinchDist) * scale;

      this.targetTwist = THREE.MathUtils.clamp((leftDy - rightDy) * 0.76, -0.98, 0.98);
      this.targetBend = THREE.MathUtils.clamp(
        pinchDelta * 0.88 + (leftDy + rightDy) * 0.35,
        -0.70,
        0.70
      );
      this.targetTiltX = THREE.MathUtils.clamp((leftDy + rightDy) * 0.12, -0.22, 0.22);
      this.targetTiltZ = THREE.MathUtils.clamp((rightDy - leftDy) * 0.08, -0.18, 0.18);
    }
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (!this.pointers.has(e.pointerId)) return;
    try {
      if (this.canvas.hasPointerCapture(e.pointerId)) {
        this.canvas.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic events without active pointer capture
    }
    this.pointers.delete(e.pointerId);

    if (this.pointers.size === 0) {
      this.canvas.classList.remove('grabbing');
      if (this.screen === 'playing') {
        this.commitGrabRelease();
      }
    }
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (e.code === 'Escape') {
      if (this.showcaseOpen) {
        this.closeIceShowcase();
        return;
      }
      if (this.hud.isShopOpen()) {
        this.hud.closeShop();
        return;
      }
      if (this.meta.back()) return;
      if (this.hud.isModalOpen()) {
        this.hud.closeAllModals();
        return;
      }
      if (this.screen === 'playing') {
        this.hud.openPauseMenu();
        return;
      }
    }
    if (this.hud.isModalOpen()) return;

    if (e.code === 'KeyR' && this.screen !== 'title') {
      this.resetRound();
      return;
    }
    if ((e.code === 'Space' || e.code === 'Enter') && this.screen === 'title' && this.ready) {
      this.startGame();
      return;
    }
    if ((e.code === 'Space' || e.code === 'Enter') && this.screen === 'gameover' && !this.meta.round) {
      if (this.isEndless) {
        this.startEndlessMode();
      } else if (
        this.currentLevelIndex + 1 < LEVELS.length &&
        this.hud.getLevelPlayability(this.currentLevelIndex + 2).playable
      ) {
        this.nextLevel();
      } else {
        this.resetRound();
      }
      return;
    }
    if (this.screen === 'playing') {
      this.sound.unlockAndStartBgm();
      this.keysDown.add(e.code);
    }
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    const wasFlexing = this.hasKeyFlex();
    this.keysDown.delete(e.code);
    if (wasFlexing && !this.hasKeyFlex() && this.screen === 'playing' && this.pointers.size === 0) {
      this.commitGrabRelease();
    }
  };

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('blur', this.handleWindowBlur);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost);
    this.canvas.removeEventListener('touchstart', this.handleTouchPrevent);
    this.canvas.removeEventListener('touchmove', this.handleTouchPrevent);
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerup', this.handlePointerUp);
    window.removeEventListener('pointercancel', this.handlePointerUp);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);

    this.sound.dispose();
    this.clearStackedSystems();
    this.backdrop.dispose();
    this.tray?.dispose();
    this.cubeSystem?.dispose();
    this.iceShowcase?.dispose();
    this.envRig?.dispose();
    this.envMapTex?.dispose();
    this.nightEnvMapTex?.dispose();
    this.bloomPass?.dispose();
    this.composer?.dispose();
    this.meltTex?.dispose();
    this.meltQuad?.material.dispose();
    this.meltQuad?.dispose();
    this.renderer.dispose();
  }
}
