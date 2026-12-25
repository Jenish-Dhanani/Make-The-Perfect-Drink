import { loadState, saveState } from '@pillowfort/web-kit/platform';

/** Every number that shapes the economy lives here, so balancing never means hunting through code. */
export const TUNING = {
  maxLives: 5,
  lifeMinutes: 15,
  refillLivesCost: 100,
  extraTwists: 2,
  extraTwistsCost: 60,
  starsPerChest: 15,
  streakLength: 3,
  /** Coins for every third win in a row */
  streakCoins: 25,
  replayWinCoins: 8,
  wideGlassScale: 1.13,
  /** Paid instead when a reward contains a power the player hasn't met yet */
  lockedBoosterCoins: 40,
};

export type BoosterId = 'wide' | 'steady' | 'still' | 'magnet';
export interface BoosterDef {
  id: BoosterId;
  name: string;
  blurb: string;
  cost: number;
  /** Level where the game introduces it with a guided free try */
  unlock: number;
  /** Intro card */
  when: string;
  /** Shown after the first use */
  after: string;
}
export const BOOSTERS: readonly BoosterDef[] = [
  {
    id: 'wide', name: 'Wide Glass', cost: 80, unlock: 10,
    blurb: 'Makes the rim wider for this level',
    when: 'Use it when pieces keep bouncing off the rim.',
    after: 'See the bigger rim? It stays for the whole level.',
  },
  {
    id: 'steady', name: 'Steady Hand', cost: 60, unlock: 18,
    blurb: 'Stops you twisting past the green zone',
    when: 'Use it when your ice flies everywhere.',
    after: 'Twist as far as you like. The tray now stops in the green zone.',
  },
  {
    id: 'still', name: 'Still Glass', cost: 60, unlock: 27,
    blurb: 'Stops a moving glass for this level',
    when: 'Use it when the glass drifts away from your ice.',
    after: 'The glass has stopped. Take your time and aim.',
  },
  {
    id: 'magnet', name: 'Ice Magnet', cost: 110, unlock: 40,
    blurb: 'Pulls flying ice towards the glass',
    when: 'Save it for the levels marked Hard.',
    after: 'Now twist, and watch the ice curve towards the glass.',
  },
];

export interface Reward {
  coins?: number;
  wide?: number;
  steady?: number;
  still?: number;
  magnet?: number;
  lives?: boolean;
}
export const DAILY_GIFTS: readonly Reward[] = [
  { coins: 30 },
  { wide: 1 },
  { coins: 50 },
  { steady: 1 },
  { coins: 80 },
  { magnet: 1 },
  { coins: 120, wide: 1, still: 1, magnet: 1 },
];

export type QuestStat = 'catch' | 'win' | 'golden' | 'combo' | 'threeStar';
export interface QuestDef {
  stat: QuestStat;
  goal: number;
  text: string;
  reward: Reward;
}
const QUEST_POOL: readonly (readonly QuestDef[])[] = [
  [
    { stat: 'catch', goal: 25, text: 'Land 25 pieces in the glass', reward: { coins: 30 } },
    { stat: 'catch', goal: 40, text: 'Land 40 pieces in the glass', reward: { coins: 45 } },
  ],
  [
    { stat: 'win', goal: 3, text: 'Win 3 levels', reward: { wide: 1 } },
    { stat: 'threeStar', goal: 2, text: 'Get 3 stars on 2 levels', reward: { steady: 1 } },
  ],
  [
    { stat: 'golden', goal: 3, text: 'Catch 3 golden pieces', reward: { coins: 50 } },
    { stat: 'combo', goal: 3, text: 'Land 4 or more from one twist, 3 times', reward: { magnet: 1 } },
  ],
];

interface MetaSave {
  v: number;
  lives: number;
  /** Clock time when the last missing life started refilling */
  lifeFrom: number;
  boosters: Record<BoosterId, number>;
  gifted: BoosterId[];
  streak: number;
  chests: number;
  chestsOut: number[];
  giftDate: string;
  giftDay: number;
  questDate: string;
  quests: Record<QuestStat, number>;
  questsClaimed: boolean[];
}
const KEY = 'mpd_meta_v1';
const freshQuests = (): Record<QuestStat, number> => ({ catch: 0, win: 0, golden: 0, combo: 0, threeStar: 0 });
const DEFAULT: MetaSave = {
  v: 2,
  lives: TUNING.maxLives,
  lifeFrom: 0,
  boosters: { wide: 0, steady: 0, still: 0, magnet: 0 },
  gifted: [],
  streak: 0,
  chests: 0,
  chestsOut: [],
  giftDate: '',
  giftDay: 0,
  questDate: '',
  quests: freshQuests(),
  questsClaimed: [false, false, false],
};
const int = (v: unknown, lo: number, hi: number, d: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.floor(v))) : d;
const dayKey = (d = new Date()): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Lives, boosters, streaks, chests, quests and daily gifts. Coins and stars stay in the main save. */
export class Economy {
  private s: MetaSave = structuredClone(DEFAULT);

  constructor(private readonly addCoins: (n: number) => void) {}

  async load(): Promise<void> {
    const raw = (await loadState<Partial<MetaSave> | null>(KEY, null).catch(() => null)) ?? {};
    const b = (raw.boosters ?? {}) as Partial<Record<BoosterId, number>>;
    const q = (raw.quests ?? {}) as Partial<Record<QuestStat, number>>;
    this.s = {
      ...structuredClone(DEFAULT),
      lives: int(raw.lives, 0, TUNING.maxLives, TUNING.maxLives),
      lifeFrom: int(raw.lifeFrom, 0, Number.MAX_SAFE_INTEGER, 0),
      boosters: { wide: int(b.wide, 0, 999, 0), steady: int(b.steady, 0, 999, 0), still: int(b.still, 0, 999, 0), magnet: int(b.magnet, 0, 999, 0) },
      // Saves from before the guided intros meet each power again, one level at a time
      gifted: raw.v === 2 ? BOOSTERS.map((x) => x.id).filter((id) => raw.gifted?.includes(id)) : [],
      streak: int(raw.streak, 0, 9999, 0),
      chests: int(raw.chests, 0, 999, 0),
      chestsOut: Array.isArray(raw.chestsOut) ? raw.chestsOut.filter((n) => Number.isInteger(n) && n > int(raw.chests, 0, 999, 0) && n < 999) : [],
      giftDate: typeof raw.giftDate === 'string' ? raw.giftDate : '',
      giftDay: int(raw.giftDay, 0, 6, 0),
      questDate: typeof raw.questDate === 'string' ? raw.questDate : '',
      quests: { ...freshQuests(), ...Object.fromEntries(Object.entries(q).map(([k, v]) => [k, int(v, 0, 9999, 0)])) },
      questsClaimed: [0, 1, 2].map((i) => raw.questsClaimed?.[i] === true),
    };
    this.lives();
    this.rollQuests();
  }
  private save(): void {
    saveState(KEY, this.s).catch(() => undefined);
  }

  // ----- lives -----
  /** Current lives after adding any that refilled while away */
  lives(): number {
    const s = this.s;
    if (s.lives >= TUNING.maxLives) return s.lives;
    const step = TUNING.lifeMinutes * 60_000;
    const now = Date.now();
    if (s.lifeFrom > now) s.lifeFrom = now; // clock moved backwards
    const gained = Math.floor((now - s.lifeFrom) / step);
    if (gained > 0) {
      s.lives = Math.min(TUNING.maxLives, s.lives + gained);
      s.lifeFrom += gained * step;
      this.save();
    }
    return s.lives;
  }
  /** "12:34" until the next life, or "" when full */
  lifeTimer(): string {
    if (this.lives() >= TUNING.maxLives) return '';
    const left = Math.max(0, this.s.lifeFrom + TUNING.lifeMinutes * 60_000 - Date.now());
    const sec = Math.ceil(left / 1000);
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  }
  loseLife(): void {
    if (this.lives() >= TUNING.maxLives) this.s.lifeFrom = Date.now();
    this.s.lives = Math.max(0, this.s.lives - 1);
    this.s.streak = 0;
    this.save();
  }
  refillLives(): void {
    this.s.lives = TUNING.maxLives;
    this.save();
  }

  // ----- boosters -----
  count(id: BoosterId): number {
    return this.s.boosters[id];
  }
  add(id: BoosterId, n: number): void {
    this.s.boosters[id] = Math.max(0, this.s.boosters[id] + n);
    this.save();
  }
  /** Powers stay hidden until their guided intro has been played */
  unlocked(id: BoosterId): boolean {
    return this.s.gifted.includes(id);
  }
  /** The power to introduce on this level, if any. Only ever one at a time. */
  nextIntro(level: number, glassMoves: boolean): BoosterDef | null {
    const b = BOOSTERS.find((x) => !this.unlocked(x.id));
    return b && level >= b.unlock && (b.id !== 'still' || glassMoves) ? b : null;
  }
  /** Called when the free try is used: unlocks the power and leaves one to keep */
  finishIntro(id: BoosterId): void {
    if (this.unlocked(id)) return;
    this.s.gifted.push(id);
    this.add(id, 1);
  }
  reset(): void {
    const { giftDate, giftDay } = this.s;
    this.s = { ...structuredClone(DEFAULT), giftDate, giftDay };
    this.rollQuests();
    this.save();
  }
  /** Swaps powers the player hasn't met yet for coins */
  fit(r: Reward): Reward {
    const out: Reward = { ...r };
    for (const b of BOOSTERS) {
      if (!out[b.id] || this.unlocked(b.id)) continue;
      out.coins = (out.coins ?? 0) + out[b.id]! * TUNING.lockedBoosterCoins;
      delete out[b.id];
    }
    return out;
  }

  grant(r: Reward): void {
    if (r.coins) this.addCoins(r.coins);
    for (const b of BOOSTERS) if (r[b.id]) this.s.boosters[b.id] += r[b.id]!;
    if (r.lives) this.s.lives = TUNING.maxLives;
    this.save();
  }

  // ----- streak -----
  get streak(): number {
    return this.s.streak;
  }

  // ----- star chests -----
  chest(totalStars: number): { have: number; need: number; ready: boolean } {
    const from = this.s.chests * TUNING.starsPerChest;
    return {
      have: Math.max(0, Math.min(TUNING.starsPerChest, totalStars - from)),
      need: TUNING.starsPerChest,
      ready: totalStars - from >= TUNING.starsPerChest,
    };
  }
  chestReward(n: number): Reward {
    const id = BOOSTERS[n % BOOSTERS.length].id;
    return this.fit({ coins: 60 + Math.min(90, n * 10), [id]: n % 5 === 4 ? 2 : 1 });
  }
  /** Earned chests not claimed yet. s.chests is always the lowest of them; s.chestsOut holds any claimed ahead of it. */
  waitingChests(totalStars: number): number[] {
    const out: number[] = [];
    for (let n = this.s.chests; n < Math.floor(totalStars / TUNING.starsPerChest); n++) if (!this.s.chestsOut.includes(n)) out.push(n);
    return out;
  }
  openChest(totalStars: number, n: number): Reward | null {
    if (!this.waitingChests(totalStars).includes(n)) return null;
    const s = this.s;
    s.chestsOut.push(n);
    while (s.chestsOut.includes(s.chests)) s.chests++;
    s.chestsOut = s.chestsOut.filter((k) => k > s.chests);
    const r = this.chestReward(n);
    this.grant(r);
    return r;
  }

  // ----- daily gift -----
  giftReady(): boolean {
    return this.s.giftDate !== dayKey();
  }
  /** Position in the 7-day row. Missing a day never resets it. */
  get giftDay(): number {
    return this.s.giftDay;
  }
  claimGift(): Reward | null {
    if (!this.giftReady()) return null;
    const r = this.fit(DAILY_GIFTS[this.s.giftDay]);
    this.s.giftDate = dayKey();
    this.s.giftDay = (this.s.giftDay + 1) % DAILY_GIFTS.length;
    this.grant(r);
    return r;
  }

  // ----- quests -----
  private rollQuests(): void {
    const today = dayKey();
    if (this.s.questDate === today) return;
    this.s.questDate = today;
    this.s.quests = freshQuests();
    this.s.questsClaimed = [false, false, false];
    this.save();
  }
  quests(): Array<QuestDef & { have: number; done: boolean; claimed: boolean }> {
    this.rollQuests();
    const day = Number(this.s.questDate.replace(/-/g, ''));
    return QUEST_POOL.map((pool, i) => {
      const q = pool[(day + i) % pool.length];
      const have = Math.min(q.goal, this.s.quests[q.stat]);
      return { ...q, reward: this.fit(q.reward), have, done: have >= q.goal, claimed: this.s.questsClaimed[i] };
    });
  }
  claimQuest(i: number): Reward | null {
    const q = this.quests()[i];
    if (!q?.done || q.claimed) return null;
    this.s.questsClaimed[i] = true;
    this.grant(q.reward);
    return q.reward;
  }

  /** Returns bonus coins when the win completes a streak of three */
  recordRound(r: { won: boolean; stars: number; caught: number; golden: number; combo: number }): number {
    this.rollQuests();
    const q = this.s.quests;
    q.catch += r.caught;
    q.golden += r.golden;
    if (r.combo >= 4) q.combo++;
    if (r.won) {
      q.win++;
      if (r.stars === 3) q.threeStar++;
      this.s.streak++;
    }
    this.save();
    const bonus = r.won && this.s.streak % TUNING.streakLength === 0 ? TUNING.streakCoins : 0;
    if (bonus) this.addCoins(bonus);
    return bonus;
  }
}
