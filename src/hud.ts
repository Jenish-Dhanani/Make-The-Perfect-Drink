import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  CHAPTERS,
  checkLevelPlayability,
  getChapterForLevelIndex,
  isChapterUnlocked,
  LEVELS,
  type LevelPlayability,
} from './levels';
import {
  getDailyChallenge,
  getLocalDateKey,
  getYesterdayDateKey,
} from './dailyChallenge';
import {
  DRINK_THEMES,
  GLASS_SHAPES,
  getDrinkTheme,
  getGlassShape,
  type DrinkThemeId,
  type GlassShapeId,
} from './shopCatalog';
import type {
  DailyChallengeConfig,
  DailyProgress,
  EndlessProgress,
  EndlessRunSummary,
  GameScreen,
  LevelConfig,
  LevelRecord,
  LightingMode,
  PerfectGlassProgress,
  ProgressSave,
  RoundSummary,
} from './types';
import type { PerfectGlassStage } from './perfectGlassMode';

const STORAGE_KEY = 'pop_the_tray_progress_v1';
const DAILY_LOCAL_STORAGE_KEY = 'pop_the_tray_daily_v1';
const ENDLESS_LOCAL_STORAGE_KEY = 'pop_the_tray_endless_v1';

const DEFAULT_LEVEL_RECORD: LevelRecord = {
  bestScore: 0,
  bestStars: 0,
  bestCaught: 0,
  fewestTwistsAllCaught: null,
  perfectOneTwist: false,
};

const DEFAULT_DAILY_PROGRESS: DailyProgress = {
  lastCompletedDate: null,
  streak: 0,
  bestStreak: 0,
  totalCompleted: 0,
};

const DEFAULT_ENDLESS_PROGRESS: EndlessProgress = {
  bestWave: 0,
  bestDrinksStacked: 0,
  bestCoinsRun: 0,
  totalRuns: 0,
};

const DEFAULT_PERFECT_GLASS_PROGRESS: PerfectGlassProgress = {
  bestStars: 0,
  bestAccuracyPct: 0,
  perfectCount: 0,
  totalPlayed: 0,
};

const DEFAULT_SAVE: ProgressSave = {
  schemaVersion: 6,
  lastLevelId: LEVELS[0].id,
  levels: {},
  levelStars: {},
  highestUnlockedLevel: 1,
  maxCoinsEarned: {},
  tutorialCompleted: false,
  coins: 0,
  unlockedGlasses: ['tumbler'],
  unlockedDrinks: ['fizzy_cola'],
  selectedGlassId: 'tumbler',
  selectedDrinkId: 'fizzy_cola',
  daily: { ...DEFAULT_DAILY_PROGRESS },
  endless: { ...DEFAULT_ENDLESS_PROGRESS },
  perfectGlass: { ...DEFAULT_PERFECT_GLASS_PROGRESS },
};

interface PendingSessionCoins {
  levelId: string;
  sessionCoins: number;
  deltaCoins: number;
}

export interface HudCallbacks {
  onStart(): void;
  onStartTutorial(): void;
  onStartDaily(): void;
  onStartEndless(): void;
  onStartPerfectGlass(): void;
  onServePerfectGlass(): void;
  onPlayReplay(): void;
  onStopReplay(): void;
  onShareReplay(): void;
  onBackToMenu(): void;
  onReset(): void;
  onNextLevel(): void;
  onSelectLevel(levelIndex: number): void;
  onSelectGlass(glassId: GlassShapeId): void;
  onSelectDrink(drinkId: DrinkThemeId): void;
  onShopPurchase(): void;
  onToggleMute(): boolean;
  onToggleLightingMode(): LightingMode;
  onToggleNightMode(): LightingMode;
  onToggleEcoMode(): boolean;
  onOpenShowcase(): void;
  onCloseShowcase(): void;
  onExportShowcase(): void;
  onShowcasePage(): number;
  onUiClick(): void;
}

/** Only touch the DOM when the value changes: a same-text write still forces a repaint. */
function setText(el: HTMLElement, text: string): void {
  if (el.textContent !== text) el.textContent = text;
}
function setWidth(el: HTMLElement, width: string): void {
  if (el.dataset.w !== width) {
    el.dataset.w = width;
    el.style.width = width;
  }
}

export class HudController {
  private readonly uiLayer = document.getElementById('ui-layer')!;
  private readonly hudTop = document.getElementById('hud-top')!;
  private readonly hudBottom = document.getElementById('hud-bottom')!;
  private readonly hudLevelBtn = document.getElementById('hud-level-btn') as HTMLButtonElement;
  private readonly hudLevelNum = document.getElementById('hud-level-num')!;
  private readonly hudLevelName = document.getElementById('hud-level-name')!;
  private readonly hudCubes = document.getElementById('hud-cubes')!;
  private readonly hudTwists = document.getElementById('hud-twists')!;
  private readonly hudPar = document.getElementById('hud-par')!;
  private readonly hudCoins = document.getElementById('hud-coins')!;
  private readonly tensionWrap = document.querySelector('.tension-wrap') as HTMLElement | null;
  private readonly tensionFill = document.getElementById('tension-fill')!;
  private readonly tensionSweetZone = document.getElementById('tension-sweet-zone')!;
  private readonly tensionLimitMarker = document.getElementById('tension-limit-marker')!;
  private readonly fizzWrap = document.getElementById('fizz-wrap')!;
  private readonly fizzFill = document.getElementById('fizz-fill')!;
  private readonly goldenModeBar = document.getElementById('golden-mode-bar')!;
  private readonly goldenMultText = document.getElementById('golden-mult-text')!;
  private readonly goldenTimerFill = document.getElementById('golden-timer-fill')!;
  private readonly goldenTimerText = document.getElementById('golden-timer-text')!;
  private readonly perfectGlassBar = document.getElementById('perfect-glass-bar')!;
  private readonly pgFillPct = document.getElementById('pg-fill-pct')!;
  private readonly pgTargetPct = document.getElementById('pg-target-pct')!;
  private readonly pgSpills = document.getElementById('pg-spills')!;
  private readonly btnServeDrink = document.getElementById('btn-serve-drink') as HTMLButtonElement;
  private readonly dailyConstraintBar = document.getElementById('daily-constraint-bar')!;
  private readonly dailyBarTag = document.getElementById('daily-bar-tag')!;
  private readonly dailyBarName = document.getElementById('daily-bar-name')!;
  private readonly dailyBarStatus = document.getElementById('daily-bar-status')!;
  private readonly endlessStatusBar = document.getElementById('endless-status-bar')!;
  private readonly endlessHudDrinks = document.getElementById('endless-hud-drinks')!;
  private readonly endlessMissDots = document.getElementById('endless-miss-dots')!;
  private readonly endlessHudMisses = document.getElementById('endless-hud-misses')!;
  private readonly endlessHudRunCoins = document.getElementById('endless-hud-run-coins')!;
  private readonly endlessHudBest = document.getElementById('endless-hud-best')!;
  private readonly toastBanner = document.getElementById('toast-banner')!;
  private readonly comboCallout = document.getElementById('combo-callout')!;
  private readonly controlHint = document.getElementById('control-hint')!;
  private readonly howtoStep1 = document.getElementById('howto-step-1')!;

  // Interactive Tutorial DOM elements
  private readonly tutorialOverlay = document.getElementById('tutorial-overlay')!;
  private readonly tutorialDragCue = document.getElementById('tutorial-drag-cue')!;
  private readonly tutorialStepPill = document.getElementById('tutorial-step-pill')!;
  private readonly tutorialTitle = document.getElementById('tutorial-title')!;
  private readonly tutorialBody = document.getElementById('tutorial-body')!;
  private readonly tutorialDots = document.getElementById('tutorial-dots')!;
  private readonly btnTutorialNext = document.getElementById('btn-tutorial-next') as HTMLButtonElement;
  private readonly btnTutorialSkip = document.getElementById('btn-tutorial-skip') as HTMLButtonElement;
  private readonly btnTitleTutorial = document.getElementById('btn-title-tutorial') as HTMLButtonElement;
  private readonly btnPauseTutorial = document.getElementById('btn-pause-tutorial') as HTMLButtonElement;

  private readonly overlayTitle = document.getElementById('overlay-title')!;
  private readonly btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private readonly titlePlaySub = document.getElementById('title-play-sub')!;
  private readonly btnTitleEndless = document.getElementById('btn-title-endless') as HTMLButtonElement;
  private readonly titleEndlessBest = document.getElementById('title-endless-best')!;
  private readonly btnTitleDaily = document.getElementById('btn-title-daily') as HTMLButtonElement;
  private readonly titleDailyLabel = document.getElementById('title-daily-label')!;
  private readonly titleDailyReward = document.getElementById('title-daily-reward')!;
  private readonly btnTitleLevels = document.getElementById('btn-title-levels') as HTMLButtonElement;
  private readonly titleLevelsMeta = document.getElementById('title-levels-meta')!;
  private readonly btnTitleShop = document.getElementById('btn-title-shop') as HTMLButtonElement;
  private readonly titleShopCoins = document.getElementById('title-shop-coins')!;
  private readonly btnTitlePerfectGlass = document.getElementById('btn-title-perfect-glass') as HTMLButtonElement;
  private readonly titlePerfectMeta = document.getElementById('title-perfect-meta')!;
  private readonly btnTitleMute = document.getElementById('btn-title-mute') as HTMLButtonElement;
  private readonly titleIconSoundOn = document.getElementById('title-icon-sound-on')!;
  private readonly titleIconSoundOff = document.getElementById('title-icon-sound-off')!;
  private readonly titleBest = document.getElementById('title-best')!;

  private readonly overlaySummary = document.getElementById('overlay-summary')!;
  private readonly summaryLevelEyebrow = document.getElementById('summary-level-eyebrow')!;
  private readonly summaryStarsEl = document.getElementById('summary-stars')!;
  private readonly summaryHeading = document.getElementById('summary-heading')!;
  private readonly summarySub = document.getElementById('summary-sub')!;
  private readonly summaryDailyBonus = document.getElementById('summary-daily-bonus')!;
  private readonly summaryBonus = document.getElementById('summary-bonus')!;
  private readonly summaryGoldenBonus = document.getElementById('summary-golden-bonus')!;
  private readonly summaryGateBanner = document.getElementById('summary-gate-banner')!;
  private readonly summaryGateText = document.getElementById('summary-gate-text')!;
  private readonly summaryCoinsStrip = document.getElementById('summary-coins-strip')!;
  private readonly statCaught = document.getElementById('stat-caught')!;
  private readonly statCaughtLabel = document.getElementById('stat-caught-label')!;
  private readonly statTwists = document.getElementById('stat-twists')!;
  private readonly statTwistsLabel = document.getElementById('stat-twists-label')!;
  private readonly statMissed = document.getElementById('stat-missed')!;
  private readonly statMissedLabel = document.getElementById('stat-missed-label')!;
  private readonly statScoreLabel = document.getElementById('stat-score-label')!;
  private readonly statScore = document.getElementById('stat-score')!;
  private readonly statCoinsLabel = document.getElementById('stat-coins-label')!;
  private readonly statCoinsEarned = document.getElementById('stat-coins-earned')!;
  private readonly summaryNewBest = document.getElementById('summary-new-best')!;
  private readonly summaryBest = document.getElementById('summary-best')!;
  private readonly btnNextLevel = document.getElementById('btn-next-level') as HTMLButtonElement;
  private readonly btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;
  private readonly btnSummaryReplay = document.getElementById('btn-summary-replay') as HTMLButtonElement;
  private readonly btnSummaryShop = document.getElementById('btn-summary-shop') as HTMLButtonElement;
  private readonly btnSummaryLevels = document.getElementById('btn-summary-levels') as HTMLButtonElement;

  private readonly replayOverlay = document.getElementById('replay-overlay')!;
  private readonly replayLabelText = document.getElementById('replay-label-text')!;
  private readonly replayProgressFill = document.getElementById('replay-progress-fill')!;
  private readonly btnReplayAgain = document.getElementById('btn-replay-again') as HTMLButtonElement;
  private readonly btnReplayShare = document.getElementById('btn-replay-share') as HTMLButtonElement;
  private readonly btnReplayDone = document.getElementById('btn-replay-done') as HTMLButtonElement;
  private readonly btnReplayDoneTop = document.getElementById('btn-replay-done-top') as HTMLButtonElement;

  private readonly overlayPause = document.getElementById('overlay-pause')!;
  private readonly pauseLevelTitle = document.getElementById('pause-level-title')!;
  private readonly btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private readonly btnPauseClose = document.getElementById('btn-pause-close') as HTMLButtonElement;
  private readonly btnPauseResume = document.getElementById('btn-pause-resume') as HTMLButtonElement;
  private readonly pauseSoundLabel = document.getElementById('pause-sound-label')!;

  private readonly overlayLevels = document.getElementById('overlay-levels')!;
  private readonly levelsList = document.getElementById('levels-list')!;
  private readonly levelsTotalStars = document.getElementById('levels-total-stars')!;
  private readonly btnLevelsShop = document.getElementById('btn-levels-shop') as HTMLButtonElement;
  private readonly btnLevelsClose = document.getElementById('btn-levels-close') as HTMLButtonElement;

  private readonly overlayShop = document.getElementById('overlay-shop')!;
  private readonly shopCoinsBalance = document.getElementById('shop-coins-balance')!;
  private readonly btnShopClose = document.getElementById('btn-shop-close') as HTMLButtonElement;
  private readonly shopTabGlasses = document.getElementById('shop-tab-glasses') as HTMLButtonElement;
  private readonly shopTabDrinks = document.getElementById('shop-tab-drinks') as HTMLButtonElement;
  private readonly shopGrid = document.getElementById('shop-grid')!;

  private readonly btnMenu = document.getElementById('btn-menu') as HTMLButtonElement;
  private readonly btnEndless = document.getElementById('btn-endless') as HTMLButtonElement;
  private readonly btnDaily = document.getElementById('btn-daily') as HTMLButtonElement;
  private readonly btnShop = document.getElementById('btn-shop') as HTMLButtonElement;
  private readonly btnLevels = document.getElementById('btn-levels') as HTMLButtonElement;
  private readonly btnReset = document.getElementById('btn-reset') as HTMLButtonElement;
  private readonly btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private readonly iconSoundOn = document.getElementById('icon-sound-on')!;
  private readonly iconSoundOff = document.getElementById('icon-sound-off')!;
  private readonly btnPauseLighting = document.getElementById('btn-pause-lighting') as HTMLButtonElement;
  private readonly pauseLightingPill = document.getElementById('pause-lighting-pill')!;
  private readonly pauseIconDaylight = document.getElementById('pause-icon-daylight')!;
  private readonly pauseIconSunset = document.getElementById('pause-icon-sunset')!;
  private readonly btnPauseNight = document.getElementById('btn-pause-night') as HTMLButtonElement;
  private readonly pauseNightPill = document.getElementById('pause-night-pill')!;
  private readonly btnPauseEco = document.getElementById('btn-pause-eco') as HTMLButtonElement;
  private readonly pauseEcoPill = document.getElementById('pause-eco-pill')!;
  private readonly btnPauseShowcase = document.getElementById('btn-pause-showcase') as HTMLButtonElement;
  private readonly showcaseOverlay = document.getElementById('showcase-overlay')!;
  private readonly showcaseLabels = document.getElementById('showcase-labels')!;
  private readonly btnShowcaseClose = document.getElementById('btn-showcase-close') as HTMLButtonElement;
  private readonly btnShowcaseCloseBottom = document.getElementById('btn-showcase-close-bottom') as HTMLButtonElement;
  private readonly btnShowcaseExport = document.getElementById('btn-showcase-export') as HTMLButtonElement;
  private readonly btnTitleLighting = document.getElementById('btn-title-lighting') as HTMLButtonElement;
  private readonly titleIconDaylight = document.getElementById('title-icon-daylight')!;
  private readonly titleIconSunset = document.getElementById('title-icon-sunset')!;
  private readonly btnTitleNight = document.getElementById('btn-title-night') as HTMLButtonElement;

  private readonly callbacks: HudCallbacks;
  private toastTimer: number | null = null;
  private comboTimer: number | null = null;
  private progress: ProgressSave = structuredClone(DEFAULT_SAVE);
  private currentLevel: LevelConfig = LEVELS[0];
  private activeDaily: DailyChallengeConfig | null = null;
  private endlessActive = false;
  private perfectGlassActive = false;
  private summaryMode: 'level' | 'daily' | 'endless' | 'perfect_glass' = 'level';
  private summaryNextBlockedByGate = false;
  private pauseMenuOpen = false;
  private levelSelectOpen = false;
  private shopOpen = false;
  private showcaseOpen = false;
  private shopTab: 'glasses' | 'drinks' = 'glasses';
  private isTouchDevice = false;

  // Deferred High-Score Delta coin session state
  private pendingSession: PendingSessionCoins | null = null;

  // Interactive tutorial state
  private tutorialActive = false;
  private tutorialStep = 0;
  private tutorialTwistAdvanced = false;
  private tutorialPopAdvanced = false;

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;
    this.applyDeviceCopy();

    this.btnStart.addEventListener('click', () => callbacks.onStart());
    this.btnTitleTutorial.addEventListener('click', () => {
      callbacks.onUiClick();
      callbacks.onStartTutorial();
    });
    this.btnPauseTutorial.addEventListener('click', () => {
      callbacks.onUiClick();
      this.closePauseMenu();
      this.startTutorial(true);
    });
    this.btnTutorialNext.addEventListener('click', () => {
      callbacks.onUiClick();
      this.advanceTutorial();
    });
    this.btnTutorialSkip.addEventListener('click', () => {
      callbacks.onUiClick();
      this.skipTutorial();
    });

    this.btnTitleEndless.addEventListener('click', () => callbacks.onStartEndless());
    this.btnEndless.addEventListener('click', () => {
      this.closePauseMenu();
      callbacks.onStartEndless();
    });
    this.btnTitleDaily.addEventListener('click', () => callbacks.onStartDaily());
    this.btnDaily.addEventListener('click', () => {
      this.closePauseMenu();
      callbacks.onStartDaily();
    });
    this.btnTitlePerfectGlass.addEventListener('click', () => callbacks.onStartPerfectGlass());
    this.btnServeDrink.addEventListener('click', () => callbacks.onServePerfectGlass());
    this.btnSummaryReplay.addEventListener('click', () => callbacks.onPlayReplay());
    this.btnReplayAgain.addEventListener('click', () => callbacks.onPlayReplay());
    this.btnReplayShare.addEventListener('click', () => callbacks.onShareReplay());
    this.btnReplayDone.addEventListener('click', () => callbacks.onStopReplay());
    this.btnReplayDoneTop.addEventListener('click', () => callbacks.onStopReplay());
    this.btnPlayAgain.addEventListener('click', () => {
      if (this.summaryMode === 'endless') {
        callbacks.onBackToMenu();
      } else {
        // Discarding sessionCoins on Retry/Replay prevents coin farming
        this.discardPendingSessionCoins();
        callbacks.onReset();
      }
    });
    this.btnNextLevel.addEventListener('click', () => {
      if (this.summaryMode === 'endless') {
        callbacks.onStartEndless();
      } else if (this.summaryMode === 'level' && this.summaryNextBlockedByGate) {
        this.commitPendingSessionCoins();
        callbacks.onUiClick();
        this.openLevelSelect();
      } else {
        this.commitPendingSessionCoins();
        callbacks.onNextLevel();
      }
    });
    this.btnMenu.addEventListener('click', () => {
      this.closePauseMenu();
      this.commitPendingSessionCoins();
      callbacks.onBackToMenu();
    });
    this.btnReset.addEventListener('click', () => {
      this.closePauseMenu();
      this.discardPendingSessionCoins();
      callbacks.onReset();
    });

    this.btnPause.addEventListener('click', () => {
      callbacks.onUiClick();
      this.openPauseMenu();
    });
    this.btnPauseClose.addEventListener('click', () => {
      callbacks.onUiClick();
      this.closePauseMenu();
    });
    this.btnPauseResume.addEventListener('click', () => {
      callbacks.onUiClick();
      this.closePauseMenu();
    });
    this.overlayPause.addEventListener('click', (e) => {
      if (e.target === this.overlayPause) {
        callbacks.onUiClick();
        this.closePauseMenu();
      }
    });

    const openLevels = () => {
      callbacks.onUiClick();
      this.commitPendingSessionCoins();
      this.closePauseMenu();
      this.closeShop();
      this.openLevelSelect();
    };
    this.btnLevels.addEventListener('click', openLevels);
    this.hudLevelBtn.addEventListener('click', openLevels);
    this.btnTitleLevels.addEventListener('click', openLevels);
    this.btnSummaryLevels.addEventListener('click', openLevels);

    this.btnLevelsClose.addEventListener('click', () => {
      callbacks.onUiClick();
      this.closeLevelSelect();
    });
    this.overlayLevels.addEventListener('click', (e) => {
      if (e.target === this.overlayLevels) {
        callbacks.onUiClick();
        this.closeLevelSelect();
      }
    });

    const openShop = () => {
      callbacks.onUiClick();
      this.commitPendingSessionCoins();
      this.closePauseMenu();
      this.closeLevelSelect();
      this.openShop();
    };
    this.btnShop.addEventListener('click', openShop);
    this.btnTitleShop.addEventListener('click', openShop);
    this.btnSummaryShop.addEventListener('click', openShop);
    this.btnLevelsShop.addEventListener('click', openShop);

    this.btnShopClose.addEventListener('click', () => {
      callbacks.onUiClick();
      this.closeShop();
    });
    this.overlayShop.addEventListener('click', (e) => {
      if (e.target === this.overlayShop) {
        callbacks.onUiClick();
        this.closeShop();
      }
    });

    this.shopTabGlasses.addEventListener('click', () => {
      callbacks.onUiClick();
      this.shopTab = 'glasses';
      this.renderShop();
    });
    this.shopTabDrinks.addEventListener('click', () => {
      callbacks.onUiClick();
      this.shopTab = 'drinks';
      this.renderShop();
    });

    const toggleMute = () => {
      const muted = callbacks.onToggleMute();
      this.setMutedIcon(muted);
    };
    this.btnMute.addEventListener('click', toggleMute);
    this.btnTitleMute.addEventListener('click', toggleMute);

    const toggleLighting = () => {
      callbacks.onUiClick();
      const mode = callbacks.onToggleLightingMode();
      this.setLightingModeUi(mode);
    };
    this.btnPauseLighting.addEventListener('click', toggleLighting);
    this.btnTitleLighting.addEventListener('click', toggleLighting);

    const toggleNight = () => {
      callbacks.onUiClick();
      const mode = callbacks.onToggleNightMode();
      this.setLightingModeUi(mode);
    };
    this.btnPauseNight.addEventListener('click', toggleNight);
    this.btnTitleNight.addEventListener('click', toggleNight);

    this.btnPauseEco.addEventListener('click', () => {
      callbacks.onUiClick();
      const enabled = callbacks.onToggleEcoMode();
      this.setEcoModeUi(enabled);
    });

    this.btnPauseShowcase.addEventListener('click', () => {
      callbacks.onUiClick();
      this.closePauseMenu();
      callbacks.onOpenShowcase();
    });
    this.btnShowcaseClose.addEventListener('click', () => {
      callbacks.onUiClick();
      callbacks.onCloseShowcase();
    });
    this.btnShowcaseCloseBottom.addEventListener('click', () => {
      callbacks.onUiClick();
      callbacks.onCloseShowcase();
    });
    const pageBtn = document.getElementById('btn-showcase-page')!;
    pageBtn.addEventListener('click', () => {
      pageBtn.textContent = callbacks.onShowcasePage() ? 'First shapes' : 'More shapes';
    });
    this.btnShowcaseExport.addEventListener('click', () => {
      callbacks.onUiClick();
      callbacks.onExportShowcase();
    });

    // Ensure players closing the tab from a victory screen still bank their High-Score Delta
    window.addEventListener('pagehide', () => {
      this.commitPendingSessionCoins();
    });

    this.renderTitleDailyButton();
    this.renderTitleEndlessButton();
  }

  private applyDeviceCopy(forceTouch = false): void {
    const isCoarse =
      forceTouch ||
      (window.matchMedia?.('(pointer: coarse)').matches ?? false) ||
      (typeof navigator !== 'undefined' && (navigator.maxTouchPoints ?? 0) > 0);
    this.isTouchDevice = isCoarse;
    if (isCoarse) {
      this.controlHint.textContent = 'Drag tray edge to twist';
      this.howtoStep1.textContent =
        'Touch and drag the left or right edge — or use two thumbs — to twist the tray.';
    } else {
      this.controlHint.textContent = 'Drag a tray edge to twist';
      this.howtoStep1.textContent =
        'Click and drag the left or right edge to twist and bend the silicone tray.';
    }
    if (this.tutorialActive) {
      this.renderTutorialStep();
    }
  }

  public setTouchInputActive(): void {
    this.applyDeviceCopy(true);
  }

  public isModalOpen(): boolean {
    return this.externalModal || this.pauseMenuOpen || this.levelSelectOpen || this.shopOpen || this.showcaseOpen;
  }

  /** Start over: clears levels, stars, coins and unlocks. Daily, endless and other bests stay. */
  public resetProgress(): void {
    this.pendingSession = null;
    const { daily, endless, perfectGlass } = this.progress;
    this.progress = { ...structuredClone(DEFAULT_SAVE), tutorialCompleted: true, daily, endless, perfectGlass };
    saveState(STORAGE_KEY, this.progress).catch(() => undefined);
  }

  private externalModal = false;
  /** Set by the map and its sheets, which sit above the 3D scene */
  public setExternalModal(open: boolean): void {
    this.externalModal = open;
  }

  public isLevelSelectOpen(): boolean {
    return this.levelSelectOpen;
  }

  public isShopOpen(): boolean {
    return this.shopOpen;
  }

  public isShowcaseOpen(): boolean {
    return this.showcaseOpen;
  }

  public getShowcaseLabelContainer(): HTMLElement {
    return this.showcaseLabels;
  }

  public setShowcaseVisible(visible: boolean, isNight = false): void {
    this.showcaseOpen = visible;
    this.showcaseOverlay.classList.toggle('visible', visible);
    this.showcaseOverlay.classList.toggle('night-theme', isNight);
    if (visible) {
      this.hudTop.classList.remove('visible');
      this.hudBottom.classList.remove('visible');
      this.tutorialOverlay.classList.remove('visible');
      this.tutorialDragCue.classList.remove('visible');
    }
  }

  public openPauseMenu(): void {
    this.pauseMenuOpen = true;
    this.overlayPause.classList.remove('hidden');
  }

  public closePauseMenu(): void {
    this.pauseMenuOpen = false;
    this.overlayPause.classList.add('hidden');
  }

  public openLevelSelect(): void {
    this.levelSelectOpen = true;
    this.renderLevelSelectList();
    this.overlayLevels.classList.remove('hidden');
  }

  public closeLevelSelect(): void {
    this.levelSelectOpen = false;
    this.overlayLevels.classList.add('hidden');
  }

  public openShop(): void {
    this.shopOpen = true;
    this.renderShop();
    this.overlayShop.classList.remove('hidden');
  }

  public closeShop(): void {
    this.shopOpen = false;
    this.overlayShop.classList.add('hidden');
  }

  public closeAllModals(): void {
    this.closePauseMenu();
    this.closeLevelSelect();
    this.closeShop();
  }

  private readLocalDailyFallback(): Partial<DailyProgress> | null {
    try {
      const raw = window.localStorage?.getItem(DAILY_LOCAL_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as Partial<DailyProgress>) : null;
    } catch {
      return null;
    }
  }

  private writeLocalDailyMirror(daily: DailyProgress): void {
    try {
      window.localStorage?.setItem(DAILY_LOCAL_STORAGE_KEY, JSON.stringify(daily));
    } catch {
      // Sandboxed iframes may block localStorage; primary persistence is @pillowfort/web-kit/platform
    }
  }

  private readLocalEndlessFallback(): Partial<EndlessProgress> | null {
    try {
      const raw = window.localStorage?.getItem(ENDLESS_LOCAL_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? (parsed as Partial<EndlessProgress>) : null;
    } catch {
      return null;
    }
  }

  private writeLocalEndlessMirror(endless: EndlessProgress): void {
    try {
      window.localStorage?.setItem(ENDLESS_LOCAL_STORAGE_KEY, JSON.stringify(endless));
    } catch {
      // Sandboxed iframes may block localStorage; primary persistence is @pillowfort/web-kit/platform
    }
  }

  public async loadProgress(): Promise<ProgressSave> {
    const raw = await loadState<Partial<ProgressSave>>(STORAGE_KEY, DEFAULT_SAVE);
    const hydratedLevels: Record<string, LevelRecord> = {};
    const hydratedLevelStars: Record<string, number> = {};
    const hydratedMaxCoins: Record<string, number> = {};

    const rawLevelStars =
      raw?.levelStars && typeof raw.levelStars === 'object' ? raw.levelStars : {};
    const rawMaxCoins =
      raw?.maxCoinsEarned && typeof raw.maxCoinsEarned === 'object' ? raw.maxCoinsEarned : {};

    let totalHydratedStars = 0;
    let derivedHighestUnlocked = 1;

    for (const lvl of LEVELS) {
      const entry =
        raw?.levels && typeof raw.levels === 'object' ? raw.levels[lvl.id] : undefined;
      const recordStars =
        entry && typeof entry === 'object' && Number.isFinite(entry.bestStars)
          ? Math.max(0, Math.min(3, Math.floor(Number(entry.bestStars))))
          : 0;
      const mapStars = Number.isFinite(rawLevelStars[lvl.id])
        ? Math.max(0, Math.min(3, Math.floor(Number(rawLevelStars[lvl.id]))))
        : 0;
      const bestStars = Math.max(recordStars, mapStars);

      if (bestStars > 0) {
        hydratedLevelStars[lvl.id] = bestStars;
        totalHydratedStars += bestStars;
        derivedHighestUnlocked = Math.max(
          derivedHighestUnlocked,
          Math.min(LEVELS.length, lvl.index + 1)
        );
      }

      if (entry && typeof entry === 'object') {
        hydratedLevels[lvl.id] = {
          bestScore: Number.isFinite(entry.bestScore) ? Number(entry.bestScore) : 0,
          bestStars,
          bestCaught: Number.isFinite(entry.bestCaught) ? Number(entry.bestCaught) : 0,
          fewestTwistsAllCaught:
            entry.fewestTwistsAllCaught !== null &&
            Number.isFinite(entry.fewestTwistsAllCaught)
              ? Number(entry.fewestTwistsAllCaught)
              : null,
          perfectOneTwist: Boolean(entry.perfectOneTwist),
        };
      } else if (bestStars > 0) {
        hydratedLevels[lvl.id] = {
          ...DEFAULT_LEVEL_RECORD,
          bestStars,
        };
      }

      const savedMaxCoin = rawMaxCoins[lvl.id];
      if (Number.isFinite(savedMaxCoin) && Number(savedMaxCoin) > 0) {
        hydratedMaxCoins[lvl.id] = Math.floor(Number(savedMaxCoin));
      } else if (bestStars > 0) {
        // Legacy save migration: approximate prior payout so returning players don't re-farm old levels
        hydratedMaxCoins[lvl.id] = bestStars * 15;
      }
    }

    const rawHighest =
      Number.isFinite(raw?.highestUnlockedLevel) && Number(raw?.highestUnlockedLevel) >= 1
        ? Math.floor(Number(raw?.highestUnlockedLevel))
        : 1;
    const highestUnlockedLevel = Math.max(
      1,
      Math.min(LEVELS.length, Math.max(rawHighest, derivedHighestUnlocked))
    );

    const tutorialCompleted =
      typeof raw?.tutorialCompleted === 'boolean'
        ? raw.tutorialCompleted
        : totalHydratedStars > 0;

    // Ensure lastLevelId points to a playable level
    let validLastId = LEVELS.some((l) => l.id === raw?.lastLevelId)
      ? String(raw?.lastLevelId)
      : LEVELS[0].id;
    const lastLevelObj = LEVELS.find((l) => l.id === validLastId);
    if (
      !lastLevelObj ||
      !checkLevelPlayability(lastLevelObj.index, highestUnlockedLevel, totalHydratedStars).playable
    ) {
      let fallbackLvl = LEVELS[0];
      for (const lvl of LEVELS) {
        if (checkLevelPlayability(lvl.index, highestUnlockedLevel, totalHydratedStars).playable) {
          fallbackLvl = lvl;
        }
      }
      validLastId = fallbackLvl.id;
    }

    const validGlassIds = new Set<string>(GLASS_SHAPES.map((g) => g.id));
    const validDrinkIds = new Set<string>(DRINK_THEMES.map((d) => d.id));

    const unlockedGlasses: GlassShapeId[] = Array.isArray(raw?.unlockedGlasses)
      ? (raw.unlockedGlasses.filter((id) => validGlassIds.has(id)) as GlassShapeId[])
      : ['tumbler'];
    if (!unlockedGlasses.includes('tumbler')) unlockedGlasses.unshift('tumbler');

    const unlockedDrinks: DrinkThemeId[] = Array.isArray(raw?.unlockedDrinks)
      ? (raw.unlockedDrinks.filter((id) => validDrinkIds.has(id)) as DrinkThemeId[])
      : ['fizzy_cola'];
    if (!unlockedDrinks.includes('fizzy_cola')) unlockedDrinks.unshift('fizzy_cola');

    const selectedGlassId: GlassShapeId =
      raw?.selectedGlassId && unlockedGlasses.includes(raw.selectedGlassId)
        ? raw.selectedGlassId
        : 'tumbler';
    const selectedDrinkId: DrinkThemeId =
      raw?.selectedDrinkId && unlockedDrinks.includes(raw.selectedDrinkId)
        ? raw.selectedDrinkId
        : 'fizzy_cola';

    const localDaily = this.readLocalDailyFallback();
    const rawDaily = raw?.daily && typeof raw.daily === 'object' ? raw.daily : localDaily;
    const hydratedDaily: DailyProgress = {
      lastCompletedDate:
        typeof rawDaily?.lastCompletedDate === 'string' && rawDaily.lastCompletedDate.length === 10
          ? rawDaily.lastCompletedDate
          : null,
      streak:
        Number.isFinite(rawDaily?.streak) && Number(rawDaily?.streak) >= 0
          ? Math.floor(Number(rawDaily?.streak))
          : 0,
      bestStreak:
        Number.isFinite(rawDaily?.bestStreak) && Number(rawDaily?.bestStreak) >= 0
          ? Math.floor(Number(rawDaily?.bestStreak))
          : 0,
      totalCompleted:
        Number.isFinite(rawDaily?.totalCompleted) && Number(rawDaily?.totalCompleted) >= 0
          ? Math.floor(Number(rawDaily?.totalCompleted))
          : 0,
    };

    // Reset displayed active streak if the last completion was older than yesterday
    const todayKey = getLocalDateKey();
    const yesterdayKey = getYesterdayDateKey();
    if (
      hydratedDaily.lastCompletedDate &&
      hydratedDaily.lastCompletedDate !== todayKey &&
      hydratedDaily.lastCompletedDate !== yesterdayKey
    ) {
      hydratedDaily.streak = 0;
    }

    const localEndless = this.readLocalEndlessFallback();
    const rawEndless = raw?.endless && typeof raw.endless === 'object' ? raw.endless : localEndless;
    const hydratedEndless: EndlessProgress = {
      bestWave: Math.max(
        Number.isFinite(rawEndless?.bestWave) && Number(rawEndless?.bestWave) >= 0
          ? Math.floor(Number(rawEndless?.bestWave))
          : 0,
        Number.isFinite(localEndless?.bestWave) && Number(localEndless?.bestWave) >= 0
          ? Math.floor(Number(localEndless?.bestWave))
          : 0
      ),
      bestDrinksStacked: Math.max(
        Number.isFinite(rawEndless?.bestDrinksStacked) && Number(rawEndless?.bestDrinksStacked) >= 0
          ? Math.floor(Number(rawEndless?.bestDrinksStacked))
          : 0,
        Number.isFinite(localEndless?.bestDrinksStacked) && Number(localEndless?.bestDrinksStacked) >= 0
          ? Math.floor(Number(localEndless?.bestDrinksStacked))
          : 0
      ),
      bestCoinsRun: Math.max(
        Number.isFinite(rawEndless?.bestCoinsRun) && Number(rawEndless?.bestCoinsRun) >= 0
          ? Math.floor(Number(rawEndless?.bestCoinsRun))
          : 0,
        Number.isFinite(localEndless?.bestCoinsRun) && Number(localEndless?.bestCoinsRun) >= 0
          ? Math.floor(Number(localEndless?.bestCoinsRun))
          : 0
      ),
      totalRuns: Math.max(
        Number.isFinite(rawEndless?.totalRuns) && Number(rawEndless?.totalRuns) >= 0
          ? Math.floor(Number(rawEndless?.totalRuns))
          : 0,
        Number.isFinite(localEndless?.totalRuns) && Number(localEndless?.totalRuns) >= 0
          ? Math.floor(Number(localEndless?.totalRuns))
          : 0
      ),
    };

    const rawPg = raw?.perfectGlass && typeof raw.perfectGlass === 'object' ? raw.perfectGlass : null;
    const hydratedPerfectGlass: PerfectGlassProgress = {
      bestStars:
        Number.isFinite(rawPg?.bestStars) && Number(rawPg?.bestStars) >= 0
          ? Math.min(3, Math.floor(Number(rawPg?.bestStars)))
          : 0,
      bestAccuracyPct:
        Number.isFinite(rawPg?.bestAccuracyPct) && Number(rawPg?.bestAccuracyPct) >= 0
          ? Math.min(100, Math.floor(Number(rawPg?.bestAccuracyPct)))
          : 0,
      perfectCount:
        Number.isFinite(rawPg?.perfectCount) && Number(rawPg?.perfectCount) >= 0
          ? Math.floor(Number(rawPg?.perfectCount))
          : 0,
      totalPlayed:
        Number.isFinite(rawPg?.totalPlayed) && Number(rawPg?.totalPlayed) >= 0
          ? Math.floor(Number(rawPg?.totalPlayed))
          : 0,
    };

    this.progress = {
      schemaVersion: 6,
      lastLevelId: validLastId,
      levels: hydratedLevels,
      levelStars: hydratedLevelStars,
      highestUnlockedLevel,
      maxCoinsEarned: hydratedMaxCoins,
      tutorialCompleted,
      coins: Number.isFinite(raw?.coins) && Number(raw?.coins) >= 0 ? Math.floor(Number(raw?.coins)) : 0,
      unlockedGlasses,
      unlockedDrinks,
      selectedGlassId,
      selectedDrinkId,
      daily: hydratedDaily,
      endless: hydratedEndless,
      perfectGlass: hydratedPerfectGlass,
    };

    this.syncCoinsUI();
    this.renderTitleBest();
    this.renderTitleDailyButton();
    this.renderTitleEndlessButton();
    this.renderTitlePerfectGlassButton();
    return this.progress;
  }

  public getCoins(): number {
    return this.progress.coins;
  }

  public getHighestUnlockedLevel(): number {
    return this.progress.highestUnlockedLevel;
  }

  public getPendingSessionCoins(): number {
    return this.pendingSession ? this.pendingSession.sessionCoins : 0;
  }

  public commitPendingSessionCoins(): number {
    if (!this.pendingSession) return 0;
    const { levelId, sessionCoins } = this.pendingSession;
    this.pendingSession = null;

    const prevMax = this.progress.maxCoinsEarned[levelId] ?? 0;
    const delta = Math.max(0, sessionCoins - prevMax);
    if (delta > 0) {
      this.progress.coins += delta;
      this.progress.maxCoinsEarned[levelId] = Math.max(prevMax, sessionCoins);
      this.syncCoinsUI();
      this.renderTitleBest();
      if (this.shopOpen) this.renderShop();
      saveState(STORAGE_KEY, this.progress).catch(() => undefined);
    }
    return delta;
  }

  public discardPendingSessionCoins(): void {
    this.pendingSession = null;
  }

  public getLevelPlayability(oneBasedLevelIndex: number): LevelPlayability {
    const { earned } = this.getTotalStars();
    return checkLevelPlayability(oneBasedLevelIndex, this.progress.highestUnlockedLevel, earned);
  }

  public getDailyProgress(): DailyProgress {
    return { ...this.progress.daily };
  }

  public getEndlessProgress(): EndlessProgress {
    return { ...this.progress.endless };
  }

  public isDailyCompletedToday(dateKey = getLocalDateKey()): boolean {
    return this.progress.daily.lastCompletedDate === dateKey;
  }

  public getSelectedGlassId(): GlassShapeId {
    return this.progress.selectedGlassId;
  }

  public getSelectedDrinkId(): DrinkThemeId {
    return this.progress.selectedDrinkId;
  }

  public addCoins(amount: number): void {
    this.progress.coins = Math.max(0, this.progress.coins + Math.floor(amount));
    this.syncCoinsUI();
    if (this.shopOpen) this.renderShop();
    saveState(STORAGE_KEY, this.progress).catch(() => undefined);
  }

  public selectGlass(glassId: GlassShapeId): void {
    if (!this.progress.unlockedGlasses.includes(glassId)) {
      this.progress.unlockedGlasses.push(glassId);
    }
    this.progress.selectedGlassId = glassId;
    saveState(STORAGE_KEY, this.progress).catch(() => undefined);
    this.renderTitleBest();
    if (this.shopOpen) this.renderShop();
  }

  public selectDrink(drinkId: DrinkThemeId): void {
    if (!this.progress.unlockedDrinks.includes(drinkId)) {
      this.progress.unlockedDrinks.push(drinkId);
    }
    this.progress.selectedDrinkId = drinkId;
    saveState(STORAGE_KEY, this.progress).catch(() => undefined);
    this.renderTitleBest();
    if (this.shopOpen) this.renderShop();
  }

  private syncCoinsUI(): void {
    this.hudCoins.textContent = `${this.progress.coins}`;
    this.shopCoinsBalance.textContent = `${this.progress.coins}`;
    this.titleShopCoins.textContent = `${this.progress.coins} Coins`;
  }

  public getLevelRecord(levelId: string): LevelRecord {
    return this.progress.levels[levelId] ?? { ...DEFAULT_LEVEL_RECORD };
  }

  public getTotalStars(): { earned: number; max: number } {
    let earned = 0;
    for (const lvl of LEVELS) {
      const fromMap = this.progress.levelStars[lvl.id] ?? 0;
      const fromRec = this.progress.levels[lvl.id]?.bestStars ?? 0;
      earned += Math.max(fromMap, fromRec);
    }
    return { earned, max: LEVELS.length * 3 };
  }

  // === Interactive New-Player Tutorial ===

  public isTutorialCompleted(): boolean {
    return this.progress.tutorialCompleted;
  }

  public isTutorialActive(): boolean {
    return this.tutorialActive;
  }

  public getTutorialStep(): number {
    return this.tutorialStep;
  }

  public maybeStartFirstTimeTutorial(levelIndex: number): void {
    if (
      levelIndex === 1 &&
      !this.progress.tutorialCompleted &&
      !this.activeDaily &&
      !this.endlessActive &&
      !this.perfectGlassActive
    ) {
      this.startTutorial(false);
    }
  }

  public startTutorial(force = true): void {
    if (!force && this.progress.tutorialCompleted) return;
    this.tutorialActive = true;
    this.tutorialStep = 0;
    this.tutorialTwistAdvanced = false;
    this.tutorialPopAdvanced = false;
    this.renderTutorialStep();
    this.tutorialOverlay.classList.add('visible');
  }

  public hideTutorialVisuals(): void {
    this.tutorialOverlay.classList.remove('visible');
    this.tutorialDragCue.classList.remove('visible');
    this.tensionWrap?.classList.remove('tutorial-highlight');
  }

  public advanceTutorial(): void {
    if (!this.tutorialActive) return;
    if (this.tutorialStep < 3) {
      this.tutorialStep += 1;
      this.renderTutorialStep();
    } else {
      this.completeTutorial();
    }
  }

  public skipTutorial(): void {
    this.completeTutorial();
  }

  private completeTutorial(): void {
    this.tutorialActive = false;
    this.hideTutorialVisuals();
    if (!this.progress.tutorialCompleted) {
      this.progress.tutorialCompleted = true;
      saveState(STORAGE_KEY, this.progress).catch(() => undefined);
    }
  }

  public notifyTutorialTwist(effort: number): void {
    if (!this.tutorialActive || this.tutorialStep !== 0) return;
    if (!this.tutorialTwistAdvanced && effort >= 0.28) {
      this.tutorialTwistAdvanced = true;
      this.tutorialStep = 1;
      this.renderTutorialStep();
    }
  }

  public notifyTutorialPop(): void {
    if (!this.tutorialActive || this.tutorialStep !== 1) return;
    if (!this.tutorialPopAdvanced) {
      this.tutorialPopAdvanced = true;
      this.tutorialStep = 2;
      this.renderTutorialStep();
    }
  }

  private renderTutorialStep(): void {
    const steps: Array<{ title: string; body: string; nextLabel: string }> = [
      {
        title: '1. Grab & Twist the Tray',
        body: this.isTouchDevice
          ? 'Touch and drag either edge of the silicone tray up or down — or use two thumbs — to twist it.'
          : 'Click and drag either edge of the silicone tray up or down to twist and bend it.',
        nextLabel: 'Next →',
      },
      {
        title: '2. Hit the Green Sweet Spot',
        body: 'Watch the Flex gauge at the bottom-left! Gentle flex wiggles cubes, the green sweet spot pops them cleanly into the glass, and red over-twisting flings them onto the table.',
        nextLabel: 'Next →',
      },
      {
        title: '3. Avoid Misses & Fizz Overflow',
        body: 'Steady, rhythmic twists land clean combos without flinging ice onto the table or making the fizzy drink overflow.',
        nextLabel: 'Next →',
      },
      {
        title: '4. Earn Stars & Unlock Chapters',
        body: 'Finish within Par twists for 3 ★! Earn at least 1 ★ to unlock the next level, and collect total stars to open Chapter Star Gates.',
        nextLabel: 'Got It!',
      },
    ];

    const step = steps[Math.max(0, Math.min(steps.length - 1, this.tutorialStep))];
    this.tutorialStepPill.textContent = `Tour ${this.tutorialStep + 1} of ${steps.length}`;
    this.tutorialTitle.textContent = step.title;
    this.tutorialBody.textContent = step.body;
    this.btnTutorialNext.textContent = step.nextLabel;

    const dots = this.tutorialDots.querySelectorAll<HTMLElement>('.tutorial-dot');
    dots.forEach((dot) => {
      const idx = Number(dot.dataset.dot || '0');
      dot.classList.toggle('active', idx === this.tutorialStep);
    });

    this.tutorialDragCue.classList.toggle('visible', this.tutorialActive && this.tutorialStep === 0);
    this.tensionWrap?.classList.toggle('tutorial-highlight', this.tutorialActive && this.tutorialStep === 1);
  }

  private applySweetZoneGauge(level: LevelConfig, maxEffortLimit?: number): void {
    const maxGauge = 1.35;
    const leftPct = Math.max(0, Math.min(95, (level.tray.sweetMin / maxGauge) * 100));
    const widthPct = Math.max(
      8,
      Math.min(100 - leftPct, ((level.tray.sweetMax - level.tray.sweetMin) / maxGauge) * 100)
    );
    this.tensionSweetZone.style.left = `${leftPct.toFixed(1)}%`;
    this.tensionSweetZone.style.width = `${widthPct.toFixed(1)}%`;

    if (maxEffortLimit !== undefined) {
      const limitPct = Math.max(10, Math.min(98, (maxEffortLimit / maxGauge) * 100));
      this.tensionLimitMarker.style.left = `${limitPct.toFixed(1)}%`;
      this.tensionLimitMarker.classList.add('visible');
    } else {
      this.tensionLimitMarker.classList.remove('visible');
    }
  }

  public setCurrentLevel(level: LevelConfig, daily: DailyChallengeConfig | null = null): void {
    this.currentLevel = level;
    this.activeDaily = daily;
    this.endlessActive = false;
    this.perfectGlassActive = false;
    this.uiLayer.classList.remove('endless-active');
    this.endlessStatusBar.classList.remove('visible', 'danger', 'miss-shake');
    this.perfectGlassBar.classList.remove('visible', 'in-target', 'over-target');
    this.hudLevelNum.classList.remove('endless-mode');

    if (daily) {
      this.hudLevelNum.textContent = 'Daily';
      this.hudLevelNum.classList.add('daily-mode');
      this.hudLevelName.textContent = daily.level.name;
      this.pauseLevelTitle.textContent = `Daily · ${daily.constraint.name}`;
      this.hudPar.textContent =
        daily.constraint.maxTwists === 1 ? 'Max 1' : `Par ${level.parTwists}`;
      this.dailyBarTag.textContent = `DAILY · ${daily.displayDate}`;
      this.dailyBarName.textContent = daily.constraint.name;
      this.dailyConstraintBar.classList.remove('satisfied', 'broken');
      this.uiLayer.classList.add('daily-active');
    } else {
      this.progress.lastLevelId = level.id;
      this.hudLevelNum.textContent = `Lv ${level.index}`;
      this.hudLevelNum.classList.remove('daily-mode');
      this.hudLevelName.textContent = level.name;
      this.pauseLevelTitle.textContent = `Lv ${level.index} · ${level.name}`;
      this.hudPar.textContent = `Par ${level.parTwists}`;
      this.uiLayer.classList.remove('daily-active');
      this.dailyConstraintBar.classList.remove('visible', 'satisfied', 'broken');
    }

    const limit =
      daily?.constraint.id === 'gentle_hands' ? daily.constraint.maxEffort : undefined;
    this.applySweetZoneGauge(level, limit);
    this.renderTitleBest();
  }

  public setEndlessWave(wave: number, drinkNumber: number, level: LevelConfig): void {
    this.currentLevel = level;
    this.activeDaily = null;
    this.endlessActive = true;
    this.perfectGlassActive = false;

    this.hudLevelNum.textContent = `W${wave}`;
    this.hudLevelNum.classList.remove('daily-mode');
    this.hudLevelNum.classList.add('endless-mode');
    this.hudLevelName.textContent = level.name;
    this.pauseLevelTitle.textContent = `Endless · Wave ${wave}`;
    this.hudPar.textContent = `#${drinkNumber}`;

    this.uiLayer.classList.remove('daily-active');
    this.uiLayer.classList.add('endless-active');
    this.dailyConstraintBar.classList.remove('visible', 'satisfied', 'broken');
    this.perfectGlassBar.classList.remove('visible', 'in-target', 'over-target');
    this.endlessStatusBar.classList.add('visible');

    this.applySweetZoneGauge(level, undefined);
  }

  public setPerfectGlassStage(stage: PerfectGlassStage, totalStages: number): void {
    this.currentLevel = stage.level;
    this.activeDaily = null;
    this.endlessActive = false;
    this.perfectGlassActive = true;

    this.hudLevelNum.textContent = `PG ${stage.index}`;
    this.hudLevelNum.classList.remove('daily-mode');
    this.hudLevelNum.classList.add('endless-mode');
    this.hudLevelName.textContent = stage.name;
    this.pauseLevelTitle.textContent = `Perfect Glass · ${stage.name}`;
    this.hudPar.textContent = `${Math.round(stage.targetFillRatio * 100)}%`;

    this.uiLayer.classList.remove('daily-active');
    this.uiLayer.classList.add('endless-active');
    this.dailyConstraintBar.classList.remove('visible', 'satisfied', 'broken');
    this.endlessStatusBar.classList.remove('visible', 'danger', 'miss-shake');
    this.perfectGlassBar.classList.add('visible');

    this.applySweetZoneGauge(stage.level, undefined);
  }

  public updatePerfectGlassHud(
    fillPct: number,
    targetPct: number,
    spills: number,
    state: 'below' | 'perfect' | 'over',
    canServe: boolean
  ): void {
    setText(this.pgFillPct, `${fillPct}%`);
    setText(this.pgTargetPct, `${targetPct}%`);
    setText(this.pgSpills, `${spills}`);
    this.btnServeDrink.disabled = !canServe;
    this.perfectGlassBar.classList.toggle('in-target', state === 'perfect');
    this.perfectGlassBar.classList.toggle('over-target', state === 'over');
  }

  public updateGoldenMode(
    active: boolean,
    timeLeft: number,
    maxTime: number,
    multiplier: number
  ): void {
    this.goldenModeBar.classList.toggle('visible', active);
    if (!active) return;
    setText(this.goldenMultText, `x${multiplier}`);
    setText(this.goldenTimerText, `${Math.max(0, timeLeft).toFixed(1)}s`);
    const pct = Math.max(0, Math.min(100, (timeLeft / Math.max(0.1, maxTime)) * 100));
    setWidth(this.goldenTimerFill, `${pct.toFixed(1)}%`);
  }

  public updateFizzGauge(level: number): void {
    const visible = level > 0.08;
    this.fizzWrap.classList.toggle('visible', visible);
    if (!visible) {
      this.fizzWrap.classList.remove('fizz-warn', 'fizz-danger');
      return;
    }
    const pct = Math.max(0, Math.min(100, level * 100));
    setWidth(this.fizzFill, `${pct.toFixed(1)}%`);
    this.fizzWrap.classList.toggle('fizz-warn', level >= 0.52 && level < 0.78);
    this.fizzWrap.classList.toggle('fizz-danger', level >= 0.78);
  }

  public setReplayOverlayVisible(visible: boolean, label: string | null, progress = 0): void {
    this.replayOverlay.classList.toggle('visible', visible);
    this.uiLayer.style.visibility = visible ? 'hidden' : '';
    if (visible) {
      this.replayLabelText.textContent = label ? `· ${label}` : '· Highlight';
      this.replayProgressFill.style.width = `${Math.max(0, Math.min(100, progress * 100)).toFixed(1)}%`;
    }
  }

  public updateReplayProgress(progress: number): void {
    this.replayProgressFill.style.width = `${Math.max(0, Math.min(100, progress * 100)).toFixed(1)}%`;
  }

  public setReplayExporting(exporting: boolean): void {
    this.btnReplayShare.disabled = exporting;
    this.btnReplayShare.textContent = exporting ? 'Recording…' : 'Save / Share Clip';
  }

  public updateEndlessHud(
    drinksStacked: number,
    misses: number,
    maxMisses: number,
    runCoins: number,
    bestWave: number,
    missedJustNow = false
  ): void {
    this.endlessHudDrinks.textContent = `${drinksStacked}`;
    this.endlessHudMisses.textContent = `${misses}/${maxMisses}`;
    this.endlessHudRunCoins.textContent = `+${runCoins}`;
    this.endlessHudBest.textContent = `Best W${bestWave}`;

    const slots = this.endlessMissDots.querySelectorAll<HTMLElement>('.miss-slot');
    slots.forEach((slot) => {
      const idx = Number(slot.dataset.missSlot || '0');
      slot.classList.toggle('lost', idx <= misses);
    });

    this.endlessStatusBar.classList.toggle('danger', misses >= maxMisses - 1);
    if (missedJustNow) {
      this.endlessStatusBar.classList.remove('miss-shake');
      void this.endlessStatusBar.offsetWidth;
      this.endlessStatusBar.classList.add('miss-shake');
    }
  }

  public updateDailyStatus(statusText: string, state: 'active' | 'satisfied' | 'broken'): void {
    this.dailyBarStatus.textContent = statusText;
    this.dailyConstraintBar.classList.toggle('satisfied', state === 'satisfied');
    this.dailyConstraintBar.classList.toggle('broken', state === 'broken');
  }

  public setReady(): void {
    this.btnStart.disabled = false;
    this.btnStart.dataset.gate = 'ready';
    const playMain = document.getElementById('title-play-main');
    if (playMain) {
      playMain.textContent = 'Play';
    } else {
      this.btnStart.textContent = 'Play';
    }
  }

  public setMutedIcon(muted: boolean): void {
    this.iconSoundOn.style.display = muted ? 'none' : 'block';
    this.iconSoundOff.style.display = muted ? 'block' : 'none';
    this.titleIconSoundOn.style.display = muted ? 'none' : 'block';
    this.titleIconSoundOff.style.display = muted ? 'block' : 'none';
    this.pauseSoundLabel.textContent = muted ? 'Sound Off' : 'Sound On';
  }

  public setLightingModeUi(mode: LightingMode): void {
    const isGolden = mode === 'golden_hour';
    const isNight = mode === 'night';

    this.btnPauseLighting.classList.toggle('active', isGolden);
    this.btnPauseLighting.setAttribute('aria-pressed', isGolden ? 'true' : 'false');
    this.pauseLightingPill.textContent = isGolden ? 'On' : 'Off';
    this.pauseIconDaylight.style.display = isGolden ? 'none' : 'block';
    this.pauseIconSunset.style.display = isGolden ? 'block' : 'none';

    this.btnTitleLighting.classList.toggle('active', isGolden);
    this.btnTitleLighting.setAttribute('aria-pressed', isGolden ? 'true' : 'false');
    this.titleIconDaylight.style.display = isGolden ? 'none' : 'block';
    this.titleIconSunset.style.display = isGolden ? 'block' : 'none';

    this.btnPauseNight.classList.toggle('active', isNight);
    this.btnPauseNight.setAttribute('aria-pressed', isNight ? 'true' : 'false');
    this.pauseNightPill.textContent = isNight ? 'On' : 'Off';

    this.btnTitleNight.classList.toggle('active', isNight);
    this.btnTitleNight.setAttribute('aria-pressed', isNight ? 'true' : 'false');

    document.body.classList.toggle('golden-hour', isGolden);
    document.body.classList.toggle('night-mode', isNight);
  }

  public setEcoModeUi(enabled: boolean): void {
    this.btnPauseEco.classList.toggle('active', enabled);
    this.btnPauseEco.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    this.pauseEcoPill.textContent = enabled ? 'On' : 'Off';
    document.body.classList.toggle('eco-mode', enabled);
  }

  public setScreen(screen: GameScreen): void {
    const replayOpen = this.replayOverlay.classList.contains('visible');
    const playing = screen === 'playing' && !replayOpen;
    this.hudTop.classList.toggle('visible', playing);
    this.hudBottom.classList.toggle('visible', playing);
    this.dailyConstraintBar.classList.toggle('visible', playing && this.activeDaily !== null);
    this.endlessStatusBar.classList.toggle('visible', playing && this.endlessActive);
    this.perfectGlassBar.classList.toggle('visible', playing && this.perfectGlassActive);
    if (!playing) {
      this.goldenModeBar.classList.remove('visible');
      this.comboCallout.classList.remove('show');
      this.fizzWrap.classList.remove('visible');
      this.hideTutorialVisuals();
    } else if (this.tutorialActive) {
      this.renderTutorialStep();
      this.tutorialOverlay.classList.add('visible');
    }
    this.overlayTitle.classList.toggle('hidden', screen !== 'title' || replayOpen);
    this.overlaySummary.classList.toggle('hidden', screen !== 'gameover' || replayOpen);

    if (playing) {
      this.controlHint.classList.remove('faded');
    }
  }

  public updateStats(inGlass: number, total: number, twists: number): void {
    setText(this.hudCubes, `${inGlass}/${total}`);
    setText(this.hudTwists, `${twists}`);
    if (twists > 0) {
      this.controlHint.classList.add('faded');
    }
  }

  public updateTension(effort: number): void {
    const pct = Math.max(0, Math.min(100, (effort / 1.35) * 100));
    setWidth(this.tensionFill, `${pct.toFixed(1)}%`);
    const wrap = this.tensionFill.closest('.tension-wrap');
    if (wrap) {
      const { sweetMin, sweetMax } = this.currentLevel.tray;
      wrap.classList.toggle('active', effort > 0.02);
      wrap.classList.toggle('in-sweet', effort >= sweetMin && effort <= sweetMax);
      wrap.classList.toggle('over-stress', effort > sweetMax);
    }
  }

  public showToast(message: string, durationMs = 1900): void {
    this.toastBanner.textContent = message;
    this.toastBanner.classList.add('show');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.remove('show');
      this.toastTimer = null;
    }, durationMs);
  }

  public showComboCallout(
    message: string,
    variant: 'combo' | 'golden' | 'rainbow' = 'combo',
    durationMs = 1800
  ): void {
    this.comboCallout.textContent = message;
    this.comboCallout.classList.remove('combo', 'golden', 'rainbow', 'show');
    // Force reflow so rapid combo increments replay the pop-in bounce
    void this.comboCallout.offsetWidth;
    this.comboCallout.classList.add(variant, 'show');
    if (this.comboTimer !== null) window.clearTimeout(this.comboTimer);
    this.comboTimer = window.setTimeout(() => {
      this.comboCallout.classList.remove('show');
      this.comboTimer = null;
    }, durationMs);
  }

  private applySummaryReplayButton(hasReplay?: boolean, label?: string | null): void {
    if (hasReplay) {
      this.btnSummaryReplay.style.display = '';
      this.btnSummaryReplay.textContent = label ? `▶ Replay: ${label}` : '▶ Replay Highlight';
    } else {
      this.btnSummaryReplay.style.display = 'none';
    }
  }

  private formatExtraBonusesHtml(summary: RoundSummary): string | null {
    const chips: string[] = [];
    if (summary.goldenCaught > 0) {
      const streakTxt = summary.goldenStreakCompleted
        ? ` · Streak x${summary.goldenMaxMultiplier ?? 2}`
        : '';
      chips.push(`Golden${streakTxt} +${summary.goldenBonusCoins + (summary.goldenStreakBonusCoins ?? 0)}c`);
    }
    if ((summary.rainbowCaught ?? 0) > 0 && (summary.rainbowBonusCoins ?? 0) > 0) {
      chips.push(`Rainbow +${summary.rainbowBonusCoins}c`);
    }
    if ((summary.surpriseBonusCoins ?? 0) > 0) {
      chips.push(`Surprise +${summary.surpriseBonusCoins}c`);
    }
    if ((summary.fizzPrecisionBonusCoins ?? 0) > 0) {
      chips.push(`Fizz Control +${summary.fizzPrecisionBonusCoins}c`);
    }
    if (chips.length === 0) return null;
    return `<span>★</span><span>${chips.join(' · ')}</span>`;
  }

  private resetNextLevelBtnClasses(): void {
    this.btnNextLevel.disabled = false;
    this.btnNextLevel.classList.remove('next-level-ready', 'star-gate-locked', 'next-level-locked');
    this.summaryGateBanner.classList.remove('visible');
    this.summaryCoinsStrip.classList.remove('maxed');
    this.summaryNextBlockedByGate = false;
  }

  public async recordAndShowSummary(summary: RoundSummary): Promise<void> {
    if (summary.isPerfectGlass) {
      await this.recordAndShowPerfectGlassSummary(summary);
      return;
    }
    if (summary.isDaily) {
      await this.recordAndShowDailySummary(summary);
      return;
    }

    this.summaryMode = 'level';
    this.resetNextLevelBtnClasses();
    this.summaryStarsEl.style.display = '';
    this.statCaughtLabel.textContent = 'In Drink';
    this.statMissedLabel.textContent = 'Missed';
    this.statScoreLabel.textContent = 'Score';
    this.statCoinsLabel.textContent = 'New Coins';

    const prev = this.getLevelRecord(summary.levelId);
    const prevSavedStars = Math.max(prev.bestStars, this.progress.levelStars[summary.levelId] ?? 0);
    const newBestStars = summary.stars > prevSavedStars ? summary.stars : prevSavedStars;
    const isNewBest = summary.score > prev.bestScore;

    // Only overwrite levelStars if newStars > savedStars
    if (summary.stars > prevSavedStars) {
      this.progress.levelStars[summary.levelId] = summary.stars;
    } else if (prevSavedStars > 0) {
      this.progress.levelStars[summary.levelId] = prevSavedStars;
    }

    // Sequential level unlocking: only unlock N+1 when currentLevel === highestUnlockedLevel with stars >= 1
    if (summary.levelIndex === this.progress.highestUnlockedLevel && summary.stars >= 1) {
      this.progress.highestUnlockedLevel = Math.min(
        LEVELS.length,
        this.progress.highestUnlockedLevel + 1
      );
    }

    const updatedRecord: LevelRecord = {
      bestScore: Math.max(prev.bestScore, summary.score),
      bestStars: newBestStars,
      bestCaught: Math.max(prev.bestCaught, summary.caught),
      fewestTwistsAllCaught:
        summary.caught === summary.total && summary.twists > 0
          ? prev.fewestTwistsAllCaught === null
            ? summary.twists
            : Math.min(prev.fewestTwistsAllCaught, summary.twists)
          : prev.fewestTwistsAllCaught,
      perfectOneTwist: prev.perfectOneTwist || summary.perfectOneTwist,
    };

    this.progress.levels[summary.levelId] = updatedRecord;
    this.progress.lastLevelId = summary.levelId;

    // Hold coins in temporary sessionCoins (deferred commit on exit / Next Level, discarded on Retry)
    const sessionCoins = Math.max(0, Math.floor(summary.coinsEarned));
    const prevMaxCoins = this.progress.maxCoinsEarned[summary.levelId] ?? 0;
    const deltaCoins = Math.max(0, sessionCoins - prevMaxCoins);
    this.pendingSession = {
      levelId: summary.levelId,
      sessionCoins,
      deltaCoins,
    };

    // Persist star & unlock progress asynchronously after UI updates (wallet coins stay uncommitted until exit/Next Level)
    this.syncCoinsUI();

    this.summaryDailyBonus.classList.remove('visible', 'fail-badge', 'endless-badge');
    this.summaryDailyBonus.classList.add('daily-badge');
    const chapter = getChapterForLevelIndex(summary.levelIndex);
    this.summaryLevelEyebrow.textContent = `Ch.${chapter.index} · Level ${summary.levelIndex} · ${summary.levelName}`;

    const starNodes = this.summaryStarsEl.querySelectorAll<HTMLElement>('.summary-star');
    starNodes.forEach((node) => {
      const starIdx = Number(node.dataset.star || '0');
      node.classList.toggle('earned', starIdx <= summary.stars);
    });

    const drinkName = getDrinkTheme(this.progress.selectedDrinkId).name;
    if (summary.perfectOneTwist) {
      this.summaryHeading.textContent = 'Perfect Drink!';
      this.summarySub.textContent = `Flawless one-twist ${drinkName} — every piece splashed cleanly!`;
    } else if (summary.stars === 3) {
      this.summaryHeading.textContent = 'Crisp & Refreshing!';
      this.summarySub.textContent = `All ${summary.total} ${summary.pieceName} landed in your ${drinkName}.`;
    } else if (summary.stars === 2) {
      this.summaryHeading.textContent = 'Tasty Pour!';
      this.summarySub.textContent = `${summary.caught} of ${summary.total} ${summary.pieceName} chilled the drink.`;
    } else if (summary.stars === 1) {
      this.summaryHeading.textContent = 'Nearly There!';
      this.summarySub.textContent = 'Try holding the flex right inside the green sweet spot.';
    } else {
      this.summaryHeading.textContent = 'Splash & Scatter!';
      this.summarySub.textContent = 'Ease off the twist — steady pressure lands cleaner arcs.';
    }

    this.summaryBonus.classList.toggle('visible', summary.perfectOneTwist);
    const extraHtml = this.formatExtraBonusesHtml(summary);
    if (extraHtml) {
      this.summaryGoldenBonus.innerHTML = extraHtml;
      this.summaryGoldenBonus.classList.add('visible');
    } else {
      this.summaryGoldenBonus.classList.remove('visible');
    }

    this.statCaught.textContent = `${summary.caught} / ${summary.total}`;
    this.statTwists.textContent = `${summary.twists}`;
    this.statTwistsLabel.textContent = `Twists (Par ${summary.parTwists})`;
    this.statMissed.textContent = `${summary.missed}`;
    this.statScore.textContent = `${summary.score}`;

    if (deltaCoins > 0) {
      this.statCoinsEarned.textContent = `+${deltaCoins}`;
      this.summaryCoinsStrip.classList.remove('maxed');
    } else {
      this.statCoinsEarned.textContent = prevMaxCoins > 0 ? 'Maxed' : '+0';
      this.summaryCoinsStrip.classList.add('maxed');
    }

    this.summaryNewBest.classList.toggle('visible', isNewBest && summary.score > 0);
    this.applySummaryReplayButton(summary.hasReplay, summary.replayLabel);

    const { earned: totalStars } = this.getTotalStars();
    if (summary.hasNextLevel) {
      const nextPlayability = checkLevelPlayability(
        summary.levelIndex + 1,
        this.progress.highestUnlockedLevel,
        totalStars
      );
      this.btnNextLevel.style.display = '';
      this.btnPlayAgain.textContent = 'Retry';

      if (nextPlayability.playable) {
        this.btnNextLevel.classList.add('next-level-ready');
        this.btnNextLevel.disabled = false;
        this.btnNextLevel.textContent = 'Next Level →';
      } else if (nextPlayability.reason === 'star_gate') {
        this.summaryNextBlockedByGate = true;
        this.btnNextLevel.classList.add('star-gate-locked');
        this.btnNextLevel.disabled = false;
        this.btnNextLevel.textContent = `🔒 Ch.${nextPlayability.chapter.index}: ${totalStars}/${nextPlayability.chapter.requiredStars} ★`;
        this.summaryGateText.textContent = `Star Gate! Earn ${nextPlayability.starsNeeded} more ★ in earlier levels to unlock Chapter ${nextPlayability.chapter.index}: ${nextPlayability.chapter.name}.`;
        this.summaryGateBanner.classList.add('visible');
      } else {
        this.btnNextLevel.classList.add('next-level-locked');
        this.btnNextLevel.disabled = true;
        this.btnNextLevel.textContent = '🔒 Earn 1★ to Unlock';
      }
    } else {
      this.btnNextLevel.style.display = 'none';
      this.btnPlayAgain.textContent = 'Play Again';
    }

    const walletPreview = this.progress.coins + deltaCoins;
    const parts: string[] = [
      deltaCoins > 0
        ? `Wallet: ${this.progress.coins} (+${deltaCoins} on exit → ${walletPreview})`
        : `Wallet: ${this.progress.coins} Coins`,
    ];
    if (updatedRecord.bestScore > 0) {
      parts.push(`Level best: ${updatedRecord.bestScore}`);
    }
    if (updatedRecord.fewestTwistsAllCaught !== null) {
      parts.push(`Fewest twists: ${updatedRecord.fewestTwistsAllCaught}`);
    }
    this.summaryBest.textContent = parts.join('  •  ');

    this.renderTitleBest();
    this.setScreen('gameover');
    await saveState(STORAGE_KEY, this.progress);
  }

  private async recordAndShowDailySummary(summary: RoundSummary): Promise<void> {
    this.summaryMode = 'daily';
    this.resetNextLevelBtnClasses();
    this.summaryStarsEl.style.display = '';
    this.statCaughtLabel.textContent = 'In Drink';
    this.statMissedLabel.textContent = 'Missed';
    this.statScoreLabel.textContent = 'Score';
    this.statCoinsLabel.textContent = 'Coins';

    const todayKey = summary.dailyDateKey ?? getLocalDateKey();
    const yesterdayKey = getYesterdayDateKey();
    const passed = Boolean(summary.dailyPassed);
    const alreadyClaimed = this.progress.daily.lastCompletedDate === todayKey;

    let dailyBonusCoins = 0;
    if (passed && !alreadyClaimed) {
      dailyBonusCoins = summary.dailyBonusCoins ?? 75;
      const continuedStreak = this.progress.daily.lastCompletedDate === yesterdayKey;
      this.progress.daily.streak = continuedStreak ? this.progress.daily.streak + 1 : 1;
      this.progress.daily.bestStreak = Math.max(
        this.progress.daily.bestStreak,
        this.progress.daily.streak
      );
      this.progress.daily.totalCompleted += 1;
      this.progress.daily.lastCompletedDate = todayKey;
      this.writeLocalDailyMirror(this.progress.daily);
    }

    const totalCoinsEarned = passed && !alreadyClaimed ? summary.coinsEarned + dailyBonusCoins : 0;
    if (totalCoinsEarned > 0) {
      this.progress.coins += totalCoinsEarned;
    }
    this.syncCoinsUI();
    await saveState(STORAGE_KEY, this.progress);

    this.summaryLevelEyebrow.textContent = `Daily Challenge · ${summary.dailyDisplayDate ?? todayKey}`;

    const starNodes = this.summaryStarsEl.querySelectorAll<HTMLElement>('.summary-star');
    starNodes.forEach((node) => {
      const starIdx = Number(node.dataset.star || '0');
      node.classList.toggle('earned', passed && starIdx <= summary.stars);
    });

    if (passed) {
      this.summaryHeading.textContent = 'Daily Complete!';
      this.summarySub.textContent = `Cleared "${summary.dailyConstraintName ?? 'Daily Challenge'}" — ${summary.caught} of ${summary.total} ${summary.pieceName} landed!`;
      this.summaryDailyBonus.classList.remove('fail-badge', 'endless-badge');
      this.summaryDailyBonus.classList.add('daily-badge', 'visible');
      if (dailyBonusCoins > 0) {
        const streakLabel =
          this.progress.daily.streak > 1
            ? ` · ${this.progress.daily.streak}-Day Streak!`
            : ' · Streak Started!';
        this.summaryDailyBonus.innerHTML = `<span>★</span><span>Daily Bonus! +${dailyBonusCoins} Coins${streakLabel}</span>`;
      } else {
        this.summaryDailyBonus.innerHTML = `<span>✓</span><span>Daily Claimed Today · ${this.progress.daily.streak}-Day Streak</span>`;
      }
    } else {
      this.summaryHeading.textContent = 'Constraint Broken!';
      this.summarySub.textContent =
        summary.dailyFailReason ?? 'The Daily Challenge twist constraint was broken — give it another go!';
      this.summaryDailyBonus.classList.remove('daily-badge', 'endless-badge');
      this.summaryDailyBonus.classList.add('fail-badge', 'visible');
      this.summaryDailyBonus.innerHTML = `<span>!</span><span>${summary.dailyConstraintName ?? 'Daily Constraint'} Failed</span>`;
    }

    this.summaryBonus.classList.toggle('visible', passed && summary.perfectOneTwist);
    if (passed && summary.goldenCaught > 0) {
      const plural = summary.goldenCaught === 1 ? 'Golden Bonus' : `${summary.goldenCaught} Golden Bonuses`;
      this.summaryGoldenBonus.innerHTML = `<span>★</span><span>${plural}! +${summary.goldenBonusCoins} Coins</span>`;
      this.summaryGoldenBonus.classList.add('visible');
    } else {
      this.summaryGoldenBonus.classList.remove('visible');
    }

    this.statCaught.textContent = `${summary.caught} / ${summary.total}`;
    this.statTwists.textContent = `${summary.twists}`;
    this.statTwistsLabel.textContent = `Twists (Par ${summary.parTwists})`;
    this.statMissed.textContent = `${summary.missed}`;
    this.statScore.textContent = `${passed ? summary.score : 0}`;
    if (passed && alreadyClaimed) {
      this.statCoinsEarned.textContent = 'Claimed';
      this.summaryCoinsStrip.classList.add('maxed');
    } else {
      this.statCoinsEarned.textContent = `+${totalCoinsEarned}`;
    }
    this.summaryNewBest.classList.remove('visible');
    this.applySummaryReplayButton(summary.hasReplay, summary.replayLabel);

    if (passed) {
      this.btnNextLevel.style.display = '';
      this.btnNextLevel.classList.add('next-level-ready');
      this.btnNextLevel.textContent = 'Play Levels';
      this.btnPlayAgain.textContent = 'Replay Daily';
    } else {
      this.btnNextLevel.style.display = 'none';
      this.btnPlayAgain.textContent = 'Retry Daily';
    }

    const parts: string[] = [
      `Coins: ${this.progress.coins}`,
      `Streak: ${this.progress.daily.streak} day${this.progress.daily.streak === 1 ? '' : 's'}`,
    ];
    if (this.progress.daily.bestStreak > 1) {
      parts.push(`Best streak: ${this.progress.daily.bestStreak}`);
    }
    this.summaryBest.textContent = parts.join('  •  ');

    this.renderTitleBest();
    this.renderTitleDailyButton();
    this.setScreen('gameover');
  }

  private async recordAndShowPerfectGlassSummary(summary: RoundSummary): Promise<void> {
    this.summaryMode = 'perfect_glass';
    this.resetNextLevelBtnClasses();
    this.summaryStarsEl.style.display = '';

    const pg = this.progress.perfectGlass ?? { ...DEFAULT_PERFECT_GLASS_PROGRESS };
    const acc = summary.perfectGlassAccuracyPct ?? 0;
    const isNewBest = acc > pg.bestAccuracyPct && acc > 0;
    pg.bestStars = Math.max(pg.bestStars, summary.stars);
    pg.bestAccuracyPct = Math.max(pg.bestAccuracyPct, acc);
    if (summary.stars === 3) pg.perfectCount += 1;
    pg.totalPlayed += 1;
    this.progress.perfectGlass = pg;

    this.progress.coins += summary.coinsEarned;
    this.syncCoinsUI();
    await saveState(STORAGE_KEY, this.progress);

    this.summaryLevelEyebrow.textContent = `Perfect Glass · ${summary.perfectGlassStageName ?? summary.levelName}`;

    const starNodes = this.summaryStarsEl.querySelectorAll<HTMLElement>('.summary-star');
    starNodes.forEach((node) => {
      const starIdx = Number(node.dataset.star || '0');
      node.classList.toggle('earned', starIdx <= summary.stars);
    });

    const targetPct = summary.perfectGlassTargetPct ?? 65;
    const actualPct = summary.perfectGlassActualPct ?? 0;
    if (summary.stars === 3) {
      this.summaryHeading.textContent = 'Perfectly Prepared!';
      this.summarySub.textContent = `Spot-on ${actualPct}% fill (Target ${targetPct}%) with zero spills and zero overflow!`;
    } else if (summary.stars === 2) {
      this.summaryHeading.textContent = 'Smooth Precision!';
      this.summarySub.textContent = `Filled to ${actualPct}% vs ${targetPct}% target — almost flawless!`;
    } else if (summary.stars === 1) {
      this.summaryHeading.textContent = 'Close Measure!';
      this.summarySub.textContent = `Filled to ${actualPct}% (Target ${targetPct}%). Watch the target ring and fizz!`;
    } else {
      this.summaryHeading.textContent = 'Off the Mark!';
      this.summarySub.textContent = `Filled to ${actualPct}% (Target ${targetPct}%). Stop right when the ring glows green!`;
    }

    this.summaryDailyBonus.classList.remove('daily-badge', 'fail-badge');
    this.summaryDailyBonus.classList.add('endless-badge', 'visible');
    this.summaryDailyBonus.innerHTML =
      summary.stars === 3
        ? `<span>✦</span><span>3-Star Perfect Pour! ${acc}% Accuracy</span>`
        : `<span>🎯</span><span>Accuracy: ${acc}% · Target ${targetPct}%</span>`;

    this.summaryBonus.classList.remove('visible');
    const extraHtml = this.formatExtraBonusesHtml(summary);
    if (extraHtml) {
      this.summaryGoldenBonus.innerHTML = extraHtml;
      this.summaryGoldenBonus.classList.add('visible');
    } else {
      this.summaryGoldenBonus.classList.remove('visible');
    }

    this.statCaughtLabel.textContent = 'Fill / Target';
    this.statCaught.textContent = `${actualPct}% / ${targetPct}%`;
    this.statTwistsLabel.textContent = 'Overflows';
    this.statTwists.textContent = `${summary.fizzOverflows ?? 0}`;
    this.statMissedLabel.textContent = 'Spills';
    this.statMissed.textContent = `${summary.missed}`;
    this.statScoreLabel.textContent = 'Score';
    this.statScore.textContent = `${summary.score}`;
    this.statCoinsLabel.textContent = 'Coins';
    this.statCoinsEarned.textContent = `+${summary.coinsEarned}`;
    this.summaryNewBest.classList.toggle('visible', isNewBest);
    this.applySummaryReplayButton(summary.hasReplay, summary.replayLabel);

    this.btnNextLevel.style.display = '';
    this.btnNextLevel.classList.add('next-level-ready');
    this.btnNextLevel.textContent = summary.perfectGlassHasNextStage ? 'Next Glass →' : 'Play Again';
    this.btnPlayAgain.textContent = 'Retry Glass';

    this.summaryBest.textContent = `Coins: ${this.progress.coins}  •  Perfect Pours: ${pg.perfectCount}  •  Best Accuracy: ${pg.bestAccuracyPct}%`;
    this.renderTitleBest();
    this.renderTitlePerfectGlassButton();
    this.setScreen('gameover');
  }

  public async recordAndShowEndlessSummary(
    summary: EndlessRunSummary,
    coinsToBank: number
  ): Promise<void> {
    this.summaryMode = 'endless';
    this.resetNextLevelBtnClasses();
    this.summaryStarsEl.style.display = 'none';

    const prevBestWave = this.progress.endless.bestWave;
    const achievedWave = summary.wavesCleared;
    const isNewBestWave = summary.isNewBestWave || achievedWave > prevBestWave;

    this.progress.endless.bestWave = Math.max(prevBestWave, achievedWave);
    this.progress.endless.bestDrinksStacked = Math.max(
      this.progress.endless.bestDrinksStacked,
      summary.drinksStacked
    );
    this.progress.endless.bestCoinsRun = Math.max(
      this.progress.endless.bestCoinsRun,
      summary.coinsEarned
    );
    this.progress.endless.totalRuns += 1;

    if (coinsToBank > 0) {
      this.progress.coins += Math.floor(coinsToBank);
    }
    this.writeLocalEndlessMirror(this.progress.endless);
    this.syncCoinsUI();
    await saveState(STORAGE_KEY, this.progress);

    this.summaryLevelEyebrow.textContent = `Endless Mode · Stopped on Wave ${summary.stoppedOnWave}`;

    if (achievedWave >= 8) {
      this.summaryHeading.textContent = 'Endless Legend!';
      this.summarySub.textContent = `Cleared ${achievedWave} waves and stacked ${summary.drinksStacked} drinks before 3 misses!`;
    } else if (summary.drinksStacked >= 2) {
      this.summaryHeading.textContent = 'Super Drink Stack!';
      this.summarySub.textContent = `${summary.drinksStacked} drinks served across ${achievedWave} cleared waves — coins banked!`;
    } else if (achievedWave >= 1) {
      this.summaryHeading.textContent = 'Sweet Endless Run!';
      this.summarySub.textContent = `Cleared ${achievedWave} wave${achievedWave === 1 ? '' : 's'} with ${summary.piecesCaught} pieces splashed in!`;
    } else {
      this.summaryHeading.textContent = '3 Misses Reached!';
      this.summarySub.textContent = 'Ease into the green sweet spot to keep your streak alive!';
    }

    this.summaryDailyBonus.classList.remove('daily-badge', 'fail-badge');
    this.summaryDailyBonus.classList.add('endless-badge', 'visible');
    if (isNewBestWave && achievedWave > 0) {
      this.summaryDailyBonus.innerHTML = `<span>★</span><span>New Best Wave! Wave ${this.progress.endless.bestWave}</span>`;
    } else {
      this.summaryDailyBonus.innerHTML = `<span>∞</span><span>Best Wave: ${this.progress.endless.bestWave} · 3 Misses Limit</span>`;
    }

    this.summaryBonus.classList.remove('visible');
    if (summary.goldenCaught > 0) {
      const plural =
        summary.goldenCaught === 1 ? 'Golden Piece' : `${summary.goldenCaught} Golden Pieces`;
      this.summaryGoldenBonus.innerHTML = `<span>★</span><span>${plural} Caught! +${summary.goldenCaught * 10} Bonus Coins</span>`;
      this.summaryGoldenBonus.classList.add('visible');
    } else {
      this.summaryGoldenBonus.classList.remove('visible');
    }

    this.statCaught.textContent = `${achievedWave}`;
    this.statCaughtLabel.textContent = 'Waves Cleared';
    this.statTwists.textContent = `${summary.drinksStacked}`;
    this.statTwistsLabel.textContent = 'Drinks Stacked';
    this.statMissed.textContent = `${this.progress.endless.bestWave}`;
    this.statMissedLabel.textContent = 'Best Wave';

    this.statScoreLabel.textContent = 'Caught';
    this.statScore.textContent = `${summary.piecesCaught}`;
    this.summaryNewBest.classList.toggle('visible', isNewBestWave && achievedWave > 0);
    this.statCoinsLabel.textContent = 'Coins Earned';
    this.statCoinsEarned.textContent = `+${summary.coinsEarned}`;
    this.applySummaryReplayButton(summary.hasReplay, summary.replayLabel);

    this.btnNextLevel.style.display = '';
    this.btnNextLevel.classList.add('next-level-ready');
    this.btnNextLevel.textContent = 'Play Again';
    this.btnPlayAgain.textContent = 'Back to Menu';

    const parts: string[] = [
      `Balance: ${this.progress.coins} Coins`,
      `Best Drinks: ${this.progress.endless.bestDrinksStacked}`,
      `Runs: ${this.progress.endless.totalRuns}`,
    ];
    this.summaryBest.textContent = parts.join('  •  ');

    this.renderTitleBest();
    this.renderTitleEndlessButton();
    this.setScreen('gameover');
  }

  public recordEndlessBestMidRun(wavesCleared: number, drinksStacked: number, coinsEarned: number): void {
    let changed = false;
    if (wavesCleared > this.progress.endless.bestWave) {
      this.progress.endless.bestWave = wavesCleared;
      changed = true;
    }
    if (drinksStacked > this.progress.endless.bestDrinksStacked) {
      this.progress.endless.bestDrinksStacked = drinksStacked;
      changed = true;
    }
    if (coinsEarned > this.progress.endless.bestCoinsRun) {
      this.progress.endless.bestCoinsRun = coinsEarned;
      changed = true;
    }
    if (changed) {
      this.writeLocalEndlessMirror(this.progress.endless);
      this.renderTitleEndlessButton();
      saveState(STORAGE_KEY, this.progress).catch(() => undefined);
    }
  }

  private renderTitlePerfectGlassButton(): void {
    const pg = this.progress.perfectGlass ?? DEFAULT_PERFECT_GLASS_PROGRESS;
    if (pg.perfectCount > 0) {
      this.titlePerfectMeta.textContent = `★ ${pg.perfectCount} Perfect`;
    } else if (pg.bestAccuracyPct > 0) {
      this.titlePerfectMeta.textContent = `Best ${pg.bestAccuracyPct}%`;
    } else {
      this.titlePerfectMeta.textContent = 'Precision';
    }
  }

  private renderTitleEndlessButton(): void {
    if (this.progress.endless.bestWave > 0) {
      this.titleEndlessBest.textContent = `Best: W${this.progress.endless.bestWave}`;
    } else {
      this.titleEndlessBest.textContent = '3 Misses';
    }
  }

  private renderTitleDailyButton(): void {
    const daily = getDailyChallenge();
    const completedToday = this.isDailyCompletedToday(daily.dateKey);
    this.titleDailyLabel.textContent = `${daily.constraint.name} (${daily.displayDate})`;
    if (completedToday) {
      const streakTxt =
        this.progress.daily.streak > 1 ? ` · ${this.progress.daily.streak}d Streak` : '';
      this.titleDailyReward.textContent = `✓ Done${streakTxt}`;
      this.titleDailyReward.classList.add('claimed');
    } else {
      this.titleDailyReward.textContent = `+${daily.bonusCoins} Coins`;
      this.titleDailyReward.classList.remove('claimed');
    }
  }

  private renderTitleBest(): void {
    const { earned, max } = this.getTotalStars();
    const glassName = getGlassShape(this.progress.selectedGlassId).name;
    const drinkName = getDrinkTheme(this.progress.selectedDrinkId).name;
    this.titleLevelsMeta.textContent = `★ ${earned}/${max}`;
    this.titlePlaySub.textContent = `Lv ${this.currentLevel.index} · ${this.currentLevel.name}`;
    if (earned > 0 || this.progress.coins > 0) {
      this.titleBest.textContent = `★ ${earned}/${max}  •  ${this.progress.coins} Coins  •  ${drinkName} in ${glassName}`;
    } else {
      this.titleBest.textContent = `Serving ${drinkName} in ${glassName}`;
    }
  }

  private renderLevelSelectList(): void {
    const { earned, max } = this.getTotalStars();
    const streakNote =
      this.progress.daily.streak > 0
        ? `  •  ${this.progress.daily.streak}-Day Streak`
        : '';
    this.levelsTotalStars.innerHTML = `<span class="star-icon">★</span> ${earned} / ${max} Stars  •  ${this.progress.coins} Coins${streakNote}`;

    this.levelsList.innerHTML = '';

    // Featured Endless Mode Card at the top of Level Select
    const endlessCard = document.createElement('button');
    endlessCard.type = 'button';
    endlessCard.className = `endless-featured-card${this.endlessActive ? ' active' : ''}`;
    endlessCard.dataset.endlessCard = 'true';
    const bestWaveBadge =
      this.progress.endless.bestWave > 0
        ? `<span class="endless-mode-chip">Best: Wave ${this.progress.endless.bestWave}</span>`
        : `<span class="endless-mode-chip">3 Misses Max</span>`;
    const bestDrinksChip =
      this.progress.endless.bestDrinksStacked > 0
        ? `<span class="daily-streak-chip">${this.progress.endless.bestDrinksStacked} Drinks Best</span>`
        : '';

    endlessCard.innerHTML = `
      <div class="level-card-left">
        <span class="endless-swatch">∞</span>
        <div class="level-meta">
          <div class="level-title-row">
            <span class="level-name">Endless Mode</span>
            ${bestWaveBadge}
            ${bestDrinksChip}
          </div>
          <div class="level-desc">Trays get trickier every wave while drinks stack with coin rewards until 3 misses.</div>
        </div>
      </div>
      <div class="level-card-right">
        <span class="endless-title-best">Play ∞</span>
        <div class="level-best-mini">Scaling Coins</div>
      </div>
    `;
    endlessCard.addEventListener('click', () => {
      this.closeLevelSelect();
      this.callbacks.onStartEndless();
    });
    this.levelsList.appendChild(endlessCard);

    // Featured Perfect Glass Challenge Card
    const pgProg = this.progress.perfectGlass ?? DEFAULT_PERFECT_GLASS_PROGRESS;
    const pgCard = document.createElement('button');
    pgCard.type = 'button';
    pgCard.className = `endless-featured-card${this.perfectGlassActive ? ' active' : ''}`;
    pgCard.dataset.perfectGlassCard = 'true';
    const pgBestBadge =
      pgProg.perfectCount > 0
        ? `<span class="endless-mode-chip">★ ${pgProg.perfectCount} Perfect</span>`
        : `<span class="endless-mode-chip">3-Star Precision</span>`;
    pgCard.innerHTML = `
      <div class="level-card-left">
        <span class="endless-swatch">🎯</span>
        <div class="level-meta">
          <div class="level-title-row">
            <span class="level-name">Perfect Glass Challenge</span>
            ${pgBestBadge}
          </div>
          <div class="level-desc">Fill the glass right to the glowing target line with zero spills and zero fizz overflow!</div>
        </div>
      </div>
      <div class="level-card-right">
        <span class="endless-title-best">Play 🎯</span>
        <div class="level-best-mini">Best: ${pgProg.bestAccuracyPct}%</div>
      </div>
    `;
    pgCard.addEventListener('click', () => {
      this.closeLevelSelect();
      this.callbacks.onStartPerfectGlass();
    });
    this.levelsList.appendChild(pgCard);

    // Featured Daily Challenge Card at the top of Level Select
    const daily = getDailyChallenge();
    const completedToday = this.isDailyCompletedToday(daily.dateKey);
    const isDailyActive = this.activeDaily !== null;
    const dailyDrinkName = getDrinkTheme(daily.drinkId).name;
    const dailyGlassName = getGlassShape(daily.glassId).name;

    const dailyCard = document.createElement('button');
    dailyCard.type = 'button';
    dailyCard.className = `daily-featured-card${isDailyActive ? ' active' : ''}`;
    dailyCard.dataset.dailyCard = 'true';

    const streakChip =
      this.progress.daily.streak > 0
        ? `<span class="daily-streak-chip">${this.progress.daily.streak}-Day Streak</span>`
        : '';
    const rewardChip = completedToday
      ? `<span class="daily-title-reward claimed">✓ Claimed Today</span>`
      : `<span class="daily-title-reward">+${daily.bonusCoins} Coins</span>`;

    dailyCard.innerHTML = `
      <div class="level-card-left">
        <span class="daily-swatch">★</span>
        <div class="level-meta">
          <div class="level-title-row">
            <span class="level-name">Daily Challenge · ${daily.displayDate}</span>
            <span class="daily-constraint-chip">${daily.constraint.name}</span>
            ${streakChip}
          </div>
          <div class="level-desc">${daily.constraint.description} (${dailyDrinkName} in ${dailyGlassName})</div>
        </div>
      </div>
      <div class="level-card-right">
        ${rewardChip}
        <div class="level-best-mini">${daily.level.subtitle}</div>
      </div>
    `;
    dailyCard.addEventListener('click', () => {
      this.closeLevelSelect();
      this.callbacks.onStartDaily();
    });
    this.levelsList.appendChild(dailyCard);

    const shapeChipMap: Record<string, string> = {
      round: 'Round Tray',
      hexagon: 'Hex Tray',
      heart: 'Heart Tray',
      flower: 'Blossom Tray',
    };

    for (const chapter of CHAPTERS) {
      const chapterUnlocked = isChapterUnlocked(chapter, earned);
      const chapterLevels = LEVELS.filter(
        (lvl) => lvl.index >= chapter.startLevel && lvl.index <= chapter.endLevel
      );
      let chapterStarsEarned = 0;
      for (const lvl of chapterLevels) {
        chapterStarsEarned += Math.max(
          this.progress.levelStars[lvl.id] ?? 0,
          this.progress.levels[lvl.id]?.bestStars ?? 0
        );
      }
      const chapterStarsMax = chapterLevels.length * 3;

      // Render Star Gate banner before chapters with a star requirement
      if (chapter.requiredStars > 0) {
        const gateEl = document.createElement('div');
        gateEl.className = `star-gate-banner${chapterUnlocked ? ' unlocked' : ''}`;
        gateEl.dataset.starGateChapter = String(chapter.index);
        if (chapterUnlocked) {
          gateEl.innerHTML = `
            <div class="star-gate-top">
              <span class="star-gate-title">✓ Chapter ${chapter.index} Star Gate Open</span>
              <span class="star-gate-count">★ ${earned} / ${chapter.requiredStars}</span>
            </div>
          `;
        } else {
          const pct = Math.max(0, Math.min(100, (earned / chapter.requiredStars) * 100));
          const needed = chapter.requiredStars - earned;
          gateEl.innerHTML = `
            <div class="star-gate-top">
              <span class="star-gate-title">🔒 Star Gate — Chapter ${chapter.index}: ${chapter.name}</span>
              <span class="star-gate-count">★ ${earned} / ${chapter.requiredStars}</span>
            </div>
            <div class="star-gate-bar-track">
              <div class="star-gate-bar-fill" style="width:${pct.toFixed(1)}%;"></div>
            </div>
            <div class="star-gate-hint">Earn ${needed} more ★ in earlier levels to unlock Levels ${chapter.startLevel}–${chapter.endLevel}.</div>
          `;
        }
        this.levelsList.appendChild(gateEl);
      }

      // Render Chapter Header
      const headerEl = document.createElement('div');
      headerEl.className = `chapter-header-card${chapterUnlocked ? '' : ' locked'}`;
      headerEl.innerHTML = `
        <div class="chapter-header-left">
          <span class="chapter-title">${chapterUnlocked ? '' : '🔒 '}Chapter ${chapter.index}: ${chapter.name}</span>
          <span class="chapter-sub">Levels ${chapter.startLevel}–${chapter.endLevel} · ${chapter.subtitle}</span>
        </div>
        <span class="chapter-stars-pill">★ ${chapterStarsEarned} / ${chapterStarsMax}</span>
      `;
      this.levelsList.appendChild(headerEl);

      // Render levels belonging to this chapter
      for (const lvl of chapterLevels) {
        const idx = lvl.index - 1;
        const rec = this.getLevelRecord(lvl.id);
        const savedStars = Math.max(rec.bestStars, this.progress.levelStars[lvl.id] ?? 0);
        const playability = checkLevelPlayability(
          lvl.index,
          this.progress.highestUnlockedLevel,
          earned
        );
        const isLocked = !playability.playable;
        const isCurrent =
          !isLocked && !isDailyActive && !this.endlessActive && !this.perfectGlassActive && lvl.id === this.currentLevel.id;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `level-card${isCurrent ? ' active' : ''}${isLocked ? ' locked' : ''}`;
        btn.dataset.levelIndex = String(idx);
        btn.dataset.locked = String(isLocked);
        if (isLocked) {
          btn.setAttribute('aria-disabled', 'true');
        }

        let starsHtml = '';
        for (let s = 1; s <= 3; s++) {
          starsHtml += `<span class="${s <= savedStars ? 'on' : 'off'}">★</span>`;
        }

        const bestText = isLocked
          ? playability.reason === 'star_gate'
            ? `Need ${playability.chapter.requiredStars} ★`
            : `Clear Lv ${lvl.index - 1}`
          : rec.bestScore > 0
            ? `Best ${rec.bestScore}`
            : `Par ${lvl.parTwists} · ${lvl.subtitle}`;

        const oneTwistHtml =
          !isLocked && rec.perfectOneTwist ? `<span class="one-twist-chip">1-Twist!</span>` : '';

        const goldenCount = lvl.ice.goldenIndices?.length ?? 0;
        const goldenChipHtml =
          !isLocked && goldenCount > 0
            ? `<span class="one-twist-chip">★ ${goldenCount > 1 ? `${goldenCount} Gold` : 'Gold'}</span>`
            : '';

        const shapeChipLabel = lvl.tray.shape ? shapeChipMap[lvl.tray.shape] : undefined;
        const shapeChipHtml =
          !isLocked && shapeChipLabel
            ? `<span class="tray-shape-chip">${shapeChipLabel}</span>`
            : '';

        const lockChipHtml = isLocked
          ? playability.reason === 'star_gate'
            ? `<span class="level-lock-chip">🔒 ${earned}/${playability.chapter.requiredStars} ★</span>`
            : `<span class="level-lock-chip seq">🔒 Complete Lv ${lvl.index - 1}</span>`
          : '';

        btn.innerHTML = `
          <div class="level-card-left">
            <span class="level-swatch" style="background:${lvl.tray.color};">${isLocked ? '🔒' : lvl.index}</span>
            <div class="level-meta">
              <div class="level-title-row">
                <span class="level-name">${lvl.name}</span>
                <span class="diff-badge ${lvl.difficulty}">${lvl.difficulty}</span>
                ${lockChipHtml}
                ${shapeChipHtml}
                ${goldenChipHtml}
                ${oneTwistHtml}
              </div>
              <div class="level-desc">${lvl.description}</div>
            </div>
          </div>
          <div class="level-card-right">
            <div class="level-stars" aria-label="${savedStars} of 3 stars">${starsHtml}</div>
            <div class="level-best-mini">${bestText}</div>
          </div>
        `;

        btn.addEventListener('click', () => {
          if (isLocked) {
            this.callbacks.onUiClick();
            if (playability.reason === 'star_gate') {
              this.showToast(
                `Star Gate locked! Earn ${playability.starsNeeded} more ★ in earlier levels to open Chapter ${playability.chapter.index}.`,
                2600
              );
            } else {
              this.showToast(
                `Complete Level ${lvl.index - 1} with at least 1 ★ to unlock Level ${lvl.index}.`,
                2300
              );
            }
            return;
          }
          this.closeLevelSelect();
          this.callbacks.onSelectLevel(idx);
        });

        this.levelsList.appendChild(btn);
      }
    }
  }

  private renderShop(): void {
    this.syncCoinsUI();
    this.shopTabGlasses.classList.toggle('active', this.shopTab === 'glasses');
    this.shopTabDrinks.classList.toggle('active', this.shopTab === 'drinks');
    this.shopTabGlasses.setAttribute('aria-selected', String(this.shopTab === 'glasses'));
    this.shopTabDrinks.setAttribute('aria-selected', String(this.shopTab === 'drinks'));

    this.shopGrid.innerHTML = '';

    if (this.shopTab === 'glasses') {
      for (const item of GLASS_SHAPES) {
        const unlocked = this.progress.unlockedGlasses.includes(item.id);
        const equipped = this.progress.selectedGlassId === item.id;
        const canAfford = this.progress.coins >= item.cost;

        const card = document.createElement('div');
        card.className = `shop-item-card${equipped ? ' equipped' : ''}`;
        card.innerHTML = `
          <div>
            <div class="shop-item-top">
              <div class="shop-swatch">
                <svg viewBox="0 0 24 24" aria-hidden="true">${item.iconSvg}</svg>
              </div>
              <div class="shop-item-info">
                <div class="shop-item-name">${item.name}</div>
                <span class="shop-item-perk">${item.perk}</span>
              </div>
            </div>
            <div class="shop-item-desc" style="margin-top:8px;">${item.description}</div>
          </div>
        `;

        const btn = document.createElement('button');
        btn.type = 'button';
        if (equipped) {
          btn.className = 'shop-action-btn equipped';
          btn.textContent = '✓ Equipped';
          btn.disabled = true;
        } else if (unlocked) {
          btn.className = 'shop-action-btn equip';
          btn.textContent = 'Equip Glass';
          btn.addEventListener('click', () => {
            this.progress.selectedGlassId = item.id;
            saveState(STORAGE_KEY, this.progress).catch(() => undefined);
            this.callbacks.onUiClick();
            this.callbacks.onSelectGlass(item.id);
            this.renderTitleBest();
            this.renderShop();
          });
        } else {
          btn.className = 'shop-action-btn buy';
          btn.disabled = !canAfford;
          btn.innerHTML = `<span class="coin-dot" style="width:17px;height:17px;font-size:10px;">C</span> Unlock · ${item.cost}`;
          btn.addEventListener('click', () => {
            if (this.progress.coins < item.cost) return;
            this.progress.coins -= item.cost;
            this.progress.unlockedGlasses.push(item.id);
            this.progress.selectedGlassId = item.id;
            saveState(STORAGE_KEY, this.progress).catch(() => undefined);
            this.callbacks.onShopPurchase();
            this.callbacks.onSelectGlass(item.id);
            this.renderTitleBest();
            this.renderShop();
          });
        }

        card.appendChild(btn);
        this.shopGrid.appendChild(card);
      }
    } else {
      for (const drink of DRINK_THEMES) {
        const unlocked = this.progress.unlockedDrinks.includes(drink.id);
        const equipped = this.progress.selectedDrinkId === drink.id;
        const canAfford = this.progress.coins >= drink.cost;

        const card = document.createElement('div');
        card.className = `shop-item-card${equipped ? ' equipped' : ''}`;
        card.innerHTML = `
          <div>
            <div class="shop-item-top">
              <div class="shop-swatch" style="background:${drink.swatchGradient};border-color:rgba(60,47,40,0.18);"></div>
              <div class="shop-item-info">
                <div class="shop-item-name">${drink.name}</div>
                <span class="shop-item-perk">${drink.fizziness >= 0.7 ? 'Fizzy Soda' : 'Creamy Chill'}</span>
              </div>
            </div>
            <div class="shop-item-desc" style="margin-top:8px;">${drink.tagline}</div>
          </div>
        `;

        const btn = document.createElement('button');
        btn.type = 'button';
        if (equipped) {
          btn.className = 'shop-action-btn equipped';
          btn.textContent = '✓ Equipped';
          btn.disabled = true;
        } else if (unlocked) {
          btn.className = 'shop-action-btn equip';
          btn.textContent = 'Pour Drink';
          btn.addEventListener('click', () => {
            this.progress.selectedDrinkId = drink.id;
            saveState(STORAGE_KEY, this.progress).catch(() => undefined);
            this.callbacks.onUiClick();
            this.callbacks.onSelectDrink(drink.id);
            this.renderTitleBest();
            this.renderShop();
          });
        } else {
          btn.className = 'shop-action-btn buy';
          btn.disabled = !canAfford;
          btn.innerHTML = `<span class="coin-dot" style="width:17px;height:17px;font-size:10px;">C</span> Unlock · ${drink.cost}`;
          btn.addEventListener('click', () => {
            if (this.progress.coins < drink.cost) return;
            this.progress.coins -= drink.cost;
            this.progress.unlockedDrinks.push(drink.id);
            this.progress.selectedDrinkId = drink.id;
            saveState(STORAGE_KEY, this.progress).catch(() => undefined);
            this.callbacks.onShopPurchase();
            this.callbacks.onSelectDrink(drink.id);
            this.renderTitleBest();
            this.renderShop();
          });
        }

        card.appendChild(btn);
        this.shopGrid.appendChild(card);
      }
    }
  }
}
