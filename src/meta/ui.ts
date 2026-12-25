import { BOOSTERS, DAILY_GIFTS, Economy, TUNING, type BoosterDef, type BoosterId, type Reward } from './economy';
import { getGoal, goalBroken, goalMet, goalProgress, type LevelGoal, type RoundFacts } from './goals';
import { ICON, star } from './icons';
import { META_CSS } from './style';
import { CHAPTERS, LEVELS, debutShape, isHardLevel } from '../levels';
import { themeFor } from '../backdrop';

export interface MetaHost {
  coins(): number;
  addCoins(n: number): void;
  starsOf(level: number): number;
  totalStars(): number;
  highestLevel(): number;
  play(level: number): void;
  exitToHome(): void;
  openSkins(): void;
  mode(id: 'daily' | 'endless' | 'perfect'): void;
  legacyClick(id: string): void;
  setModal(open: boolean): void;
  resetProgress(): void;
  applyBooster(id: BoosterId): void;
  sound(id: 'tap' | 'buy' | 'chest' | 'fail' | 'star'): void;
}
export interface RoundResult extends RoundFacts {
  won: boolean;
  stars: number;
  coins: number;
  twists: number;
}

const GOAL_ICON = { catch: ICON.glass, golden: ICON.golden, combo: ICON.combo, tidy: ICON.tidy };
const GAP = 92;
const nodeX = (i: number): number => 50 + Math.sin(i * 0.95) * 29;

function lootHtml(r: Reward): string {
  const parts: string[] = [];
  if (r.coins) parts.push(`<div>${ICON.coins}+${r.coins}</div>`);
  for (const b of BOOSTERS) if (r[b.id]) parts.push(`<div>${ICON[b.id]}x${r[b.id]}</div>`);
  return `<div class="mg-loot">${parts.join('')}</div>`;
}
const lootLine = (r: Reward): string =>
  [r.coins ? `${r.coins} coins` : '', ...BOOSTERS.map((b) => (r[b.id] ? `${b.name}${r[b.id]! > 1 ? ` x${r[b.id]}` : ''}` : ''))].filter(Boolean).join(' + ');

/** Home map, sheets, in-level goal bar and booster dock. Owns DOM only; numbers live in Economy. */
export class MetaUi {
  readonly eco: Economy;
  readonly boosts = new Set<BoosterId>();
  round = false;
  goal: LevelGoal | null = null;
  twistLimit = Infinity;
  private level = 1;
  private offered = false;
  /** Power being taught this round, until its free try is used */
  private coach: BoosterDef | null = null;
  private freeUsed: BoosterId | null = null;
  private homeOpen = false;
  private giftShown = false;
  private lastFacts = '';
  private dismiss: (() => void) | null = null;
  private readonly root = document.createElement('div');

  constructor(private readonly host: MetaHost) {
    this.eco = new Economy((n) => host.addCoins(n));
    const css = document.createElement('style');
    css.textContent = META_CSS;
    document.head.append(css);
    this.root.id = 'mg';
    this.root.innerHTML = `
      <div id="mg-home" hidden>
        <div id="mg-map"></div>
        <div id="mg-bar">
          <button class="mg-pill" id="mg-lives" aria-label="Lives">${ICON.heart}<b></b><small></small></button>
          <button class="mg-pill" id="mg-coins" aria-label="Coins, open store">${ICON.coin}<b></b></button>
          <button class="mg-pill" id="mg-set" aria-label="Settings" style="margin-left:auto;padding:0 6px!important">${ICON.gear}</button>
        </div>
        <div id="mg-side">
          <button class="mg-side" id="mg-gift">${ICON.gift}Gift</button>
          <button class="mg-side" id="mg-chest">${ICON.chest}<span></span></button>
        </div>
        <nav id="mg-nav">
          <button class="mg-tab" id="mg-shop">${ICON.shop}Store</button>
          <button class="mg-tab" id="mg-quest">${ICON.quest}Quests</button>
          <button class="mg-btn" id="mg-play">Play<small></small></button>
          <button class="mg-tab" id="mg-modes">${ICON.modes}Modes</button>
          <button class="mg-tab" id="mg-skins">${ICON.glass}Glasses</button>
        </nav>
      </div>
      <div id="mg-top" hidden><div id="mg-g" role="status"><span></span><div><b></b><small></small></div></div><div id="mg-t"><b></b><small>twists</small></div></div>
      <div id="mg-dock" hidden></div>
      <div id="mg-coach" role="dialog" aria-modal="true" hidden></div>
      <div id="mg-sheet" role="dialog" aria-modal="true" hidden></div>`;
    document.body.append(this.root);
    const on = (id: string, fn: () => void): void =>
      this.$(id).addEventListener('click', () => {
        host.sound('tap');
        fn();
      });
    on('mg-play', () => this.openLevel(Math.min(host.highestLevel(), LEVELS.length)));
    on('mg-lives', () => this.openLives());
    on('mg-coins', () => this.openStore());
    on('mg-shop', () => this.openStore());
    on('mg-quest', () => this.openQuests());
    on('mg-gift', () => this.openGift());
    on('mg-chest', () => this.openChest());
    on('mg-modes', () => this.openModes());
    on('mg-skins', () => host.openSkins());
    on('mg-set', () => this.openSettings());
    window.setInterval(() => {
      if (!document.hidden && this.homeOpen) this.syncBar();
    }, 1000);
  }
  private $(id: string): HTMLElement {
    return this.root.querySelector<HTMLElement>(`#${id}`)!;
  }
  get sheetOpen(): boolean {
    return !this.$('mg-sheet').hidden;
  }
  private syncModal(): void {
    this.host.setModal(this.homeOpen || this.sheetOpen || !this.$('mg-coach').hidden);
  }

  // ---------- home ----------
  showHome(): void {
    this.closeSheet();
    this.endRound();
    this.homeOpen = true;
    document.body.classList.add('mg-on');
    this.$('mg-home').hidden = false;
    this.renderMap();
    this.syncBar();
    this.syncModal();
    if (!this.giftShown && this.host.highestLevel() > 3 && this.eco.giftReady()) {
      this.giftShown = true;
      this.openGift();
    }
  }
  hideHome(): void {
    this.homeOpen = false;
    document.body.classList.remove('mg-on');
    this.$('mg-home').hidden = true;
    this.closeSheet();
    this.syncModal();
  }
  private syncBar(): void {
    const set = (el: Element, t: string): void => {
      if (el.textContent !== t) el.textContent = t;
    };
    const lives = this.eco.lives();
    set(this.$('mg-lives').querySelector('b')!, String(lives));
    set(this.$('mg-lives').querySelector('small')!, this.eco.lifeTimer() || 'Full');
    set(this.$('mg-coins').querySelector('b')!, String(this.host.coins()));
    set(this.$('mg-play').querySelector('small')!, `Level ${Math.min(this.host.highestLevel(), LEVELS.length)}`);
    const chest = this.eco.chest(this.host.totalStars());
    set(this.$('mg-chest').querySelector('span')!, chest.ready ? 'Open!' : `${chest.have}/${chest.need}`);
    this.$('mg-chest').classList.toggle('hot', chest.ready);
    this.$('mg-gift').classList.toggle('hot', this.eco.giftReady());
    this.$('mg-quest').classList.toggle('hot', this.eco.quests().some((q) => q.done && !q.claimed));
  }
  private renderMap(): void {
    const top = Math.min(this.host.highestLevel(), LEVELS.length);
    const map = this.$('mg-map');
    map.innerHTML = [...CHAPTERS]
      .reverse()
      .map((ch) => {
        const n = ch.endLevel - ch.startLevel + 1;
        const h = n * GAP + 110;
        const t = themeFor(ch.index);
        const y = (l: number): number => h - 118 - (l - ch.startLevel) * GAP;
        const pts = Array.from({ length: n + 2 }, (_, i) => {
          const l = ch.startLevel - 1 + i;
          return [nodeX(l), y(l)];
        });
        const path = pts.reduce((d, [px, py], i) => {
          if (!i) return `M${px} ${py}`;
          const [qx, qy] = pts[i - 1];
          return `${d}C${qx} ${qy - GAP / 2} ${px} ${py + GAP / 2} ${px} ${py}`;
        }, '');
        const hills = Array.from({ length: Math.ceil(h / 190) }, (_, i) => {
          const hy = i * 190 + 60;
          const c = t.accents[i % t.accents.length];
          return `<path d="M0 ${hy + 60}Q25 ${hy - 20} 50 ${hy + 50}T100 ${hy + 40}V${hy + 190}Q50 ${hy + 130} 0 ${hy + 200}Z" fill="${c}" opacity=".2"/><ellipse cx="${i % 2 ? 9 : 91}" cy="${hy + 90}" rx="13" ry="44" fill="${c}" opacity=".5"/><ellipse cx="${i % 2 ? 97 : 4}" cy="${hy + 150}" rx="10" ry="32" fill="#fff" opacity=".3"/>`;
        }).join('');
        const nodes = Array.from({ length: n }, (_, i) => {
          const l = ch.startLevel + i;
          const cls = `${l > top ? 'lock' : l === top ? 'now' : ''} ${isHardLevel(l) ? 'hard' : ''}`;
          const st = this.host.starsOf(l);
          const stars = l < top || st ? `<i>${[1, 2, 3].map((k) => star(k <= st)).join('')}</i>` : '';
          return `<button class="mg-node ${cls}" data-l="${l}" style="left:${nodeX(l)}%;top:${y(l)}px" aria-label="Level ${l}${l > top ? ', locked' : `, ${st} stars`}">${l}${stars}</button>`;
        }).join('');
        return `<section class="mg-ch" style="height:${h}px;background:linear-gradient(${t.map[1]},${t.map[0]})"><svg viewBox="0 0 100 ${h}" preserveAspectRatio="none">${hills}<path d="${path}" fill="none" stroke="#00000022" stroke-width="24" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="#fff6e4" stroke-width="16" vector-effect="non-scaling-stroke"/><path d="${path}" fill="none" stroke="#f2c79a" stroke-width="4" stroke-dasharray="2 13" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg><header><b>${ch.name}</b><span>Levels ${ch.startLevel} to ${ch.endLevel}</span></header>${nodes}</section>`;
      })
      .join('') + '<div style="height:104px;background:#ffd27a"></div>';
    map.onclick = (e) => {
      const b = (e.target as Element).closest<HTMLElement>('.mg-node');
      if (!b) return;
      const l = Number(b.dataset.l);
      if (l > top) return;
      this.host.sound('tap');
      this.openLevel(l);
    };
    const now = map.querySelector<HTMLElement>('.mg-node.now') ?? map.querySelector<HTMLElement>('.mg-node');
    if (now) map.scrollTop = (now.parentElement as HTMLElement).offsetTop + now.offsetTop - map.clientHeight * 0.52;
  }

  // ---------- sheets ----------
  private sheet(html: string, onClose: (() => void) | null = () => undefined): HTMLElement {
    const el = this.$('mg-sheet');
    el.innerHTML = `<div class="mg-card">${onClose ? '<button class="mg-x" aria-label="Close">×</button>' : ''}${html}</div>`;
    el.hidden = false;
    this.dismiss = onClose;
    const close = (): void => {
      this.host.sound('tap');
      this.closeSheet();
      onClose?.();
    };
    el.querySelector('.mg-x')?.addEventListener('click', close);
    el.onclick = (e) => {
      if (e.target === el && onClose) close();
    };
    this.syncModal();
    el.querySelector<HTMLElement>('.mg-btn')?.focus({ preventScroll: true });
    return el;
  }
  closeSheet(): void {
    this.$('mg-sheet').hidden = true;
    this.$('mg-sheet').innerHTML = '';
    this.dismiss = null;
    if (this.homeOpen) this.syncBar();
    this.syncModal();
  }
  /** Escape key: closes the sheet if it may be closed */
  back(): boolean {
    if (!this.sheetOpen) return this.homeOpen;
    const d = this.dismiss;
    if (d) {
      this.closeSheet();
      d();
    }
    return true;
  }
  private bind(el: HTMLElement, id: string, fn: () => void): void {
    el.querySelector(`#${id}`)?.addEventListener('click', () => {
      this.host.sound('tap');
      fn();
    });
  }

  openLevel(l: number, afterFail = false): void {
    if (this.eco.lives() <= 0) {
      this.openLives(true);
      return;
    }
    const lvl = LEVELS[l - 1];
    const g = getGoal(lvl);
    const intro = this.eco.nextIntro(l, !!lvl.glass.motion);
    const picked = new Set<BoosterId>();
    const tiles = BOOSTERS.filter((b) => this.eco.unlocked(b.id) && (b.id !== 'still' || lvl.glass.motion));
    const go = (): void => {
      this.boosts.clear();
      for (const id of picked) {
        this.eco.add(id, -1);
        this.boosts.add(id);
      }
      this.coach = intro;
      this.hideHome();
      this.host.play(l);
    };
    const draw = (): void => {
      const el = this.sheet(
        `${isHardLevel(l) ? '<div class="mg-hard">Hard level</div>' : ''}<h2>Level ${l}</h2><div class="mg-stars sm">${[1, 2, 3].map((k) => star(k <= this.host.starsOf(l))).join('')}</div>
        <div class="mg-goal">${GOAL_ICON[g.kind]}<div><b>${g.title}</b><span>${g.twists} twists. ${g.hint}</span></div></div>
        ${debutShape(l) ? `<p>New ice shape: <b>${debutShape(l)}</b></p>` : ''}
        ${tiles.length ? `<div class="mg-boosts n${tiles.length}">${tiles.map((b) => this.boosterTile(b, picked.has(b.id))).join('')}</div>` : ''}
        <button class="mg-btn" id="s-play">Play</button>`,
        () => (this.homeOpen ? undefined : this.host.exitToHome())
      );
      el.querySelectorAll<HTMLButtonElement>('.mg-b').forEach((b) =>
        b.addEventListener('click', () => {
          const id = b.dataset.b as BoosterId;
          if (!picked.has(id) && this.eco.count(id) === 0 && !this.buyBooster(id)) return;
          this.host.sound('tap');
          if (picked.has(id)) picked.delete(id);
          else picked.add(id);
          const sel = picked.has(id);
          const n = this.eco.count(id);
          const em = b.querySelector('em')!;
          b.classList.toggle('sel', sel);
          b.setAttribute('aria-pressed', String(sel));
          em.classList.toggle('buy', !sel && !n);
          em.textContent = sel ? '✓' : String(n || BOOSTERS.find((x) => x.id === id)!.cost);
          if (sel) this.bump(b);
          else b.classList.remove('mg-bump');
        })
      );
      this.bind(el, 's-play', () => (intro ? this.showIntro(intro, go) : go()));
    };
    draw();
  }
  private boosterTile(b: BoosterDef, sel: boolean): string {
    const n = this.eco.count(b.id);
    return `<button class="mg-b ${sel ? 'sel' : ''}" data-b="${b.id}" aria-pressed="${sel}">${ICON[b.id]}${b.name}<em class="${n || sel ? '' : 'buy'}">${sel ? '✓' : n || b.cost}</em></button>`;
  }
  private buyBooster(id: BoosterId): boolean {
    const b = BOOSTERS.find((x) => x.id === id)!;
    if (this.host.coins() < b.cost) {
      this.toast(`You need ${b.cost - this.host.coins()} more coins`);
      return false;
    }
    this.host.addCoins(-b.cost);
    this.eco.add(id, 1);
    this.host.sound('buy');
    return true;
  }
  private showIntro(b: BoosterDef, start: () => void): void {
    const el = this.sheet(
      `<h2>New power!</h2><div class="mg-loot"><div>${ICON[b.id]}${b.name}</div></div>
      <div class="mg-row"><div><b>What it does</b><span>${b.blurb}.</span></div></div><div class="mg-row"><div><b>When to use it</b><span>${b.when}</span></div></div>
      <p>Your first one is free.</p><button class="mg-btn" id="s-ok">Try it now</button>`,
      null
    );
    this.host.sound('chest');
    this.burst();
    this.bind(el, 's-ok', start);
  }
  /** Pauses the round and points at the new power until it is tapped */
  private showCoach(): void {
    const b = this.coach!;
    const el = this.$('mg-coach');
    document.body.classList.add('mg-coaching');
    el.innerHTML = `<div class="mg-tip"><b>${b.name}</b>${b.blurb}. Tap it now, this one is free.</div><div class="mg-hand">${ICON.hand}</div>`;
    el.hidden = false;
    this.renderDock();
    const btn = this.$('mg-dock').querySelector<HTMLElement>(`[data-b="${b.id}"]`)!;
    const box = btn.getBoundingClientRect();
    const hand = el.querySelector<HTMLElement>('.mg-hand')!;
    hand.style.left = `${box.left + box.width / 2 - 26}px`;
    hand.style.top = `${box.top - 62}px`;
    btn.focus({ preventScroll: true });
    this.syncModal();
  }
  private useCoached(): void {
    const b = this.coach!;
    this.coach = null;
    this.freeUsed = b.id;
    this.eco.finishIntro(b.id);
    this.boosts.add(b.id);
    this.host.applyBooster(b.id);
    this.host.sound('chest');
    this.renderDock();
    const el = this.$('mg-coach');
    el.innerHTML = `<div class="mg-tip"><b>${b.name} is on!</b>${b.after}<p>You also get one more to keep.</p><button class="mg-btn" id="s-got">Got it</button></div>`;
    el.classList.add('clear');
    document.body.classList.remove('mg-coaching');
    this.bind(el, 's-got', () => this.closeCoach());
  }
  private closeCoach(): void {
    const el = this.$('mg-coach');
    el.hidden = true;
    el.classList.remove('clear');
    el.innerHTML = '';
    document.body.classList.remove('mg-coaching');
    this.syncModal();
  }

  private openLives(blocked = false): void {
    const n = this.eco.lives();
    const full = n >= TUNING.maxLives;
    const el = this.sheet(
      `<h2>${full ? 'Lives are full' : n ? `${n} of ${TUNING.maxLives} lives` : 'Out of lives'}</h2><div class="mg-loot"><div>${n ? ICON.heart : ICON.broken}</div></div>
      <p>${full ? 'You only lose a life when you miss a goal or quit a level.' : `Next life in <b id="s-timer">${this.eco.lifeTimer()}</b>. Endless, Daily and Perfect Glass never use lives.`}</p>
      ${full ? '' : `<button class="mg-btn gold" id="s-refill" ${this.host.coins() < TUNING.refillLivesCost ? 'disabled' : ''}>Refill for ${TUNING.refillLivesCost} coins</button>`}
      ${blocked ? '<button class="mg-link" id="s-modes">Play a mode without lives</button>' : ''}`,
      () => (this.homeOpen ? undefined : this.host.exitToHome())
    );
    const tick = window.setInterval(() => {
      const t = el.querySelector('#s-timer');
      if (!t) {
        window.clearInterval(tick);
        return;
      }
      const v = this.eco.lifeTimer();
      if (v) t.textContent = v;
      else this.openLives();
    }, 1000);
    this.bind(el, 's-refill', () => {
      this.host.addCoins(-TUNING.refillLivesCost);
      this.eco.refillLives();
      this.host.sound('buy');
      this.closeSheet();
      if (!this.homeOpen) this.host.exitToHome();
    });
    this.bind(el, 's-modes', () => this.openModes());
  }

  private openStore(): void {
    const top = this.host.highestLevel();
    const c = this.host.coins();
    const own = BOOSTERS.filter((b) => this.eco.unlocked(b.id));
    const next = BOOSTERS.find((b) => !this.eco.unlocked(b.id));
    const el = this.sheet(
      `<h2>Store</h2><div class="mg-facts" style="margin-top:10px"><span>${ICON.coin}${c}</span></div>
      ${own.map((b) => `<div class="mg-row">${ICON[b.id]}<div><b>${b.name} <span style="display:inline">(${this.eco.count(b.id)})</span></b><span>${b.blurb}</span></div><button class="mg-btn gold small" data-buy="${b.id}" ${c < b.cost ? 'disabled' : ''}>${b.cost}</button></div>`).join('')}
      ${next ? `<div class="mg-row">${ICON.lock}<div><b>New power</b><span>${top >= next.unlock ? 'Coming up in your next levels' : `Arrives at level ${next.unlock}`}</span></div></div>` : ''}
      <div class="mg-row">${ICON.heart}<div><b>Full lives</b><span>${this.eco.lives()} of ${TUNING.maxLives} now</span></div><button class="mg-btn gold small" id="s-life" ${this.eco.lives() >= TUNING.maxLives || c < TUNING.refillLivesCost ? 'disabled' : ''}>${TUNING.refillLivesCost}</button></div>
      <div class="mg-row">${ICON.glass}<div><b>Glasses and drinks</b><span>New looks for every level</span></div><button class="mg-btn small" id="s-skins">View</button></div>
      <p style="margin:12px 0 0;font-size:14px">Earn coins from levels, quests, gifts and star chests.</p>`
    );
    el.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach((b) =>
      b.addEventListener('click', () => {
        if (this.buyBooster(b.dataset.buy as BoosterId)) this.openStore();
      })
    );
    this.bind(el, 's-life', () => {
      this.host.addCoins(-TUNING.refillLivesCost);
      this.eco.refillLives();
      this.host.sound('buy');
      this.openStore();
    });
    this.bind(el, 's-skins', () => {
      this.closeSheet();
      this.host.openSkins();
    });
  }

  private openQuests(): void {
    const list = this.eco.quests();
    const el = this.sheet(
      `<h2>Today's quests</h2><p>New quests every day.</p>${list
        .map(
          (q, i) =>
            `<div class="mg-row ${q.claimed ? 'done' : ''}"><div><b>${q.text}</b><span>Reward: ${lootLine(q.reward)}</span><div class="mg-prog"><i style="width:${(q.have / q.goal) * 100}%"></i><u>${q.have}/${q.goal}</u></div></div>${q.claimed ? '<b class="mg-got">✓ Claimed</b>' : `<button class="mg-btn teal small" data-q="${i}" ${q.done ? '' : 'disabled'}>Claim</button>`}</div>`
        )
        .join('')}${list.every((q) => q.claimed) ? '' : '<button class="mg-btn" id="s-all">Claim all</button>'}`
    );
    this.claimList(el, (i) => this.eco.claimQuest(i), () => this.openQuests());
  }
  /** Claim and Claim all buttons shared by quests and star chests */
  private claimList(el: HTMLElement, take: (n: number) => Reward | null, reopen: () => void): void {
    const all = el.querySelector<HTMLButtonElement>('#s-all');
    const syncAll = (): void => {
      if (!all) return;
      all.disabled = !el.querySelector('[data-q]:not(:disabled)');
      all.hidden = !el.querySelector('[data-q]');
    };
    // Rewards are paid at once; only the small effect is staggered
    const claim = (b: HTMLButtonElement, delay: number): boolean => {
      const r = take(Number(b.dataset.q));
      if (!r) return false;
      const tag = document.createElement('b');
      tag.className = 'mg-got';
      tag.setAttribute('role', 'status');
      tag.textContent = '✓ Claimed';
      b.closest('.mg-row')!.classList.add('done');
      b.replaceWith(tag);
      window.setTimeout(() => {
        if (!tag.isConnected) return;
        this.bump(tag);
        this.host.sound('star');
        const n = r.coins || BOOSTERS.reduce((sum, x) => sum + (r[x.id] || 0), 0);
        const box = tag.getBoundingClientRect();
        const view = tag.closest('.mg-list')?.getBoundingClientRect();
        if (view && (box.bottom < view.top || box.top > view.bottom)) return;
        this.popText(`+${n}`, box.left + box.width / 2, box.top).style.zIndex = '38';
      }, delay);
      return true;
    };
    const after = (): void => {
      syncAll();
      if (this.homeOpen) this.syncBar();
      (el.querySelector<HTMLElement>('[data-q]:not(:disabled)') ?? el.querySelector<HTMLElement>('.mg-x'))?.focus({ preventScroll: true });
    };
    syncAll();
    all?.addEventListener('click', () => {
      const ready = [...el.querySelectorAll<HTMLButtonElement>('[data-q]:not(:disabled)')];
      const got = ready.filter((b, i) => claim(b, i * Math.min(160, 1200 / ready.length))).length;
      if (got) after();
      else reopen();
    });
    el.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) =>
      b.addEventListener('click', () => {
        if (claim(b, 0)) after();
        else reopen();
      })
    );
  }
  private openGift(): void {
    const ready = this.eco.giftReady();
    const day = this.eco.giftDay;
    const el = this.sheet(
      `<h2>Daily gift</h2><p>${ready ? 'Your gift is ready. Miss a day? You keep your place.' : 'Come back tomorrow for the next one.'}</p><div class="mg-days">${DAILY_GIFTS.map((raw, i) => {
        const g = this.eco.fit(raw);
        const id = BOOSTERS.find((b) => g[b.id])?.id;
        const got = i < day;
        return `<div class="mg-day ${got ? 'got' : ''} ${i === day && ready ? 'on' : ''}">Day ${i + 1}${i === 6 ? ICON.chest : g.coins ? ICON.coins : ICON[id!]}${i === 6 ? 'Big box' : g.coins ? `${g.coins}` : 'x1'}</div>`;
      }).join('')}</div>${ready ? '<button class="mg-btn" id="s-claim">Claim</button>' : ''}`
    );
    this.bind(el, 's-claim', () => {
      const r = this.eco.claimGift();
      if (r) this.showLoot(`Day ${day + 1} gift`, r);
    });
  }

  private openChest(): void {
    const stars = this.host.totalStars();
    const c = this.eco.chest(stars);
    if (c.ready) {
      const list = this.eco.waitingChests(stars);
      const next = stars % c.need;
      const el = this.sheet(
        `<h2>Star chests</h2><p>${list.length} chest${list.length === 1 ? ' is' : 's are'} ready to claim.</p><div class="mg-list">${list
          .map(
            (n) =>
              `<div class="mg-row">${ICON.chest}<div><b>Chest ${n + 1}</b><span>${lootLine(this.eco.chestReward(n))}</span></div><button class="mg-btn teal small" data-q="${n}" aria-label="Claim chest ${n + 1}">Claim</button></div>`
          )
          .join('')}</div><div class="mg-prog" style="margin:12px 0 0"><i style="width:${(next / c.need) * 100}%"></i><u>Next chest: ${next}/${c.need} stars</u></div><button class="mg-btn" id="s-all">Claim all</button>`
      );
      this.claimList(el, (n) => this.eco.openChest(stars, n), () => this.openChest());
      return;
    }
    this.sheet(
      `<h2>Star chest</h2><div class="mg-loot"><div>${ICON.chest}</div></div><div class="mg-prog" style="margin:0 0 12px"><i style="width:${(c.have / c.need) * 100}%"></i><u>${c.have}/${c.need} stars</u></div><p>Win ${c.need - c.have} more star${c.need - c.have === 1 ? '' : 's'} for coins and a booster. Replaying old levels for 3 stars counts.</p>`
    );
  }
  private showLoot(title: string, r: Reward, next?: () => void): void {
    this.host.sound('chest');
    const el = this.sheet(`<h2>${title}</h2>${lootHtml(r)}<button class="mg-btn" id="s-ok">Collect</button>`, null);
    this.burst();
    this.bind(el, 's-ok', () => (next ? next() : this.closeSheet()));
  }

  private openModes(): void {
    const row = (id: string, icon: string, name: string, text: string): string =>
      `<div class="mg-row">${icon}<div><b>${name}</b><span>${text}</span></div><button class="mg-btn teal small" id="s-${id}">Play</button></div>`;
    const el = this.sheet(
      `<h2>Game modes</h2><p>These never use lives.</p>${row('daily', ICON.gift, 'Daily challenge', 'One special rule, bonus coins')}${row('endless', ICON.combo, 'Endless', 'Three misses and it ends')}${row('perfect', ICON.tidy, 'Perfect Glass', 'Fill exactly to the line')}`
    );
    for (const id of ['daily', 'endless', 'perfect'] as const)
      this.bind(el, `s-${id}`, () => {
        this.endRound();
        this.hideHome();
        this.host.mode(id);
      });
  }

  private openSettings(): void {
    const flip = (id: string, icon: string, name: string, text: string): string => `<button class="mg-row mg-flip" role="switch" aria-checked="false" data-s="${id}">${icon}<span><b>${name}</b><span>${text}</span></span><span class="mg-sw"></span></button>`;
    const light = (mode: string, icon: string, name: string): string => `<button class="mg-b" aria-pressed="false" data-light="${mode}">${icon}${name}</button>`;
    const el = this.sheet(`<h2>Settings</h2><div class="mg-set" style="margin-top:16px">${flip("btn-title-mute", ICON.sound, "Sound", "Music, pops and splashes")}${flip("btn-pause-eco", ICON.battery, "Battery saver", "Keeps your phone cooler")}
      <div class="mg-light" role="group" aria-label="Room light"><b>Room light</b><div class="mg-boosts">${light("day", ICON.sun, "Daylight")}${light("golden", ICON.sunset, "Golden hour")}${light("night", ICON.moon, "Night")}</div><p>Glow levels and rainbow ice always turn the room dark.</p></div>
      <div class="mg-two"><button class="mg-b" data-s="btn-pause-showcase">${ICON.combo}Ice showcase</button><button class="mg-b" data-s="btn-title-tutorial">${ICON.hand}How to play</button></div>
      <a class="mg-row mg-by" href="https://github.com/Jenish-Dhanani" target="_blank" rel="noopener">${ICON.code}<span><span>Designed and developed by</span><b>Jenish Dhanani</b><span>github.com/Jenish-Dhanani</span></span></a>
      <button class="mg-link" id="s-reset">Start over from level 1</button></div>`);
    const pressed = (id: string): boolean => document.getElementById(id)?.getAttribute("aria-pressed") === "true";
    const lightNow = (): string => pressed("btn-title-night") ? "night" : pressed("btn-title-lighting") ? "golden" : "day";
    const sync = (): void => {
      const soundOn = document.getElementById("title-icon-sound-off")?.style.display === "none";
      el.querySelector('[data-s="btn-title-mute"]')?.setAttribute("aria-checked", String(soundOn));
      el.querySelector('[data-s="btn-pause-eco"]')?.setAttribute("aria-checked", String(pressed("btn-pause-eco")));
      const now = lightNow();
      el.querySelectorAll<HTMLButtonElement>("[data-light]").forEach((b) => {
        b.classList.toggle("sel", b.dataset.light === now);
        b.setAttribute("aria-pressed", String(b.dataset.light === now));
      });
    };
    sync();
    el.querySelector<HTMLElement>(".mg-x")?.focus({ preventScroll: true });
    el.querySelectorAll<HTMLButtonElement>("[data-light]").forEach(
      (b) => b.addEventListener("click", () => {
        const now = lightNow();
        const want = b.dataset.light;
        if (want === now) return;
        // Daylight has no button of its own: switching the current light off returns to it
        this.host.legacyClick((want === "day" ? now : want) === "night" ? "btn-title-night" : "btn-title-lighting");
        sync();
      })
    );
    this.bind(el, "s-reset", () => {
      const ask = this.sheet('<h2>Start over?</h2><p>This clears your levels, stars, coins, powers and unlocked glasses on this device. It cannot be undone.</p><button class="mg-btn" id="s-no">Keep my progress</button><button class="mg-link" id="s-yes">Yes, start over</button>');
      this.bind(ask, "s-no", () => this.closeSheet());
      this.bind(ask, "s-yes", () => {
        this.host.resetProgress();
        this.eco.reset();
        this.showHome();
      });
    });
    el.querySelectorAll<HTMLButtonElement>("[data-s]").forEach(
      (b) => b.addEventListener("click", () => {
        const id = b.dataset.s!;
        if (id === "btn-title-tutorial" || id === "btn-pause-showcase") this.hideHome();
        this.host.legacyClick(id);
        sync();
      })
    );
  }

  // ---------- in a level ----------
  beginRound(level: number): void {
    this.round = true;
    this.freeUsed = null;
    this.level = level;
    this.offered = false;
    this.goal = getGoal(LEVELS[level - 1]);
    this.twistLimit = this.goal.twists;
    this.lastFacts = '';
    document.body.classList.add('mg-round');
    document.body.classList.remove('mg-result');
    this.$('mg-top').hidden = false;
    this.$('mg-g').firstElementChild!.innerHTML = GOAL_ICON[this.goal.kind];
    this.update({ caught: 0, missed: 0, golden: 0, combo: 0 }, 0);
    this.renderDock();
    if (this.coach) this.showCoach();
  }
  endRound(): void {
    this.coach = null;
    this.closeCoach();
    this.round = false;
    this.goal = null;
    this.twistLimit = Infinity;
    this.boosts.clear();
    document.body.classList.remove('mg-round', 'mg-result');
    this.$('mg-top').hidden = true;
    this.$('mg-dock').hidden = true;
  }
  private renderDock(): void {
    const list = BOOSTERS.filter(
      (b) =>
        (this.eco.unlocked(b.id) || this.coach?.id === b.id) &&
        (b.id !== 'still' || LEVELS[this.level - 1].glass.motion)
    );
    const dock = this.$('mg-dock');
    dock.hidden = list.length === 0;
    dock.innerHTML = list
      .map((b) => {
        const used = this.boosts.has(b.id);
        const n = this.eco.count(b.id);
        const coached = this.coach?.id === b.id;
        return `<button data-b="${b.id}" class="${used ? 'used' : ''} ${coached ? 'coached' : ''}" aria-label="${b.name}: ${b.blurb}" ${used ? 'disabled' : ''}>${ICON[b.id]}${used ? '' : `<em class="${n || coached ? '' : 'buy'}">${coached ? 'Free' : n || b.cost}</em>`}</button>`;
      })
      .join('');
    dock.querySelectorAll<HTMLButtonElement>('button').forEach((el) =>
      el.addEventListener('click', () => {
        const id = el.dataset.b as BoosterId;
        if (this.coach) {
          if (this.coach.id === id) this.useCoached();
          return;
        }
        if (this.eco.count(id) === 0 && !this.buyBooster(id)) return;
        this.eco.add(id, -1);
        this.boosts.add(id);
        this.host.applyBooster(id);
        this.host.sound('buy');
        this.toast(`${BOOSTERS.find((b) => b.id === id)!.name} on!`);
        this.renderDock();
      })
    );
  }
  update(f: RoundFacts, twists: number): void {
    const g = this.goal;
    if (!g) return;
    const key = `${f.caught},${f.missed},${f.golden},${f.combo},${twists},${this.twistLimit}`;
    if (key === this.lastFacts) return;
    this.lastFacts = key;
    const have = goalProgress(g, f);
    const el = this.$('mg-g');
    const b = el.querySelector('b')!;
    const text = `${have}/${g.target}`;
    if (b.textContent !== text) {
      b.textContent = text;
      if (have) this.bump(el);
    }
    el.querySelector('small')!.textContent = goalBroken(g, f)
      ? 'Too many misses'
      : g.kind === 'tidy' ? `${g.maxMiss - f.missed} misses left`
        : { catch: 'in the glass', golden: 'golden pieces', combo: 'from one twist', tidy: '' }[g.kind];
    el.classList.toggle('ok', goalMet(g, f));
    el.classList.toggle('bad', goalBroken(g, f));
    const left = Math.max(0, this.twistLimit - twists);
    const t = this.$('mg-t');
    t.querySelector('b')!.textContent = String(left);
    t.classList.toggle('low', left <= 1 && !goalMet(g, f));
  }
  private bump(el: HTMLElement): void {
    el.classList.remove('mg-bump');
    void el.offsetWidth;
    el.classList.add('mg-bump');
  }
  popText(text: string, x: number, y: number): HTMLElement {
    const p = document.createElement('div');
    p.className = 'mg-pop';
    p.textContent = text;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    this.root.append(p);
    window.setTimeout(() => p.remove(), 900);
    return p;
  }

  /** Twists ran out with ice still in the tray. Offered once per try. */
  offerTwists(accept: () => void, decline: () => void): boolean {
    if (this.offered) return false;
    this.offered = true;
    const can = this.host.coins() >= TUNING.extraTwistsCost;
    const el = this.sheet(
      `<h2>Out of twists!</h2><div class="mg-loot"><div>${ICON.twist}+${TUNING.extraTwists}</div></div><p>There is still ice in the tray. You have ${this.host.coins()} coins.</p><button class="mg-btn gold" id="s-more" ${can ? '' : 'disabled'}>Keep going for ${TUNING.extraTwistsCost}</button><button class="mg-link" id="s-end">End level</button>`,
      null
    );
    this.bind(el, 's-more', () => {
      this.host.addCoins(-TUNING.extraTwistsCost);
      this.twistLimit += TUNING.extraTwists;
      this.host.sound('buy');
      this.closeSheet();
      accept();
    });
    this.bind(el, 's-end', () => {
      this.closeSheet();
      decline();
    });
    return true;
  }

  showResult(r: RoundResult): void {
    const l = this.level;
    const g = this.goal!;
    document.body.classList.add('mg-result');
    this.$('mg-top').hidden = true;
    this.$('mg-dock').hidden = true;
    if (!r.won) this.eco.loseLife();
    const bonus = this.eco.recordRound(r);
    if (!r.won) {
      this.host.sound('fail');
      const lives = this.eco.lives();
      const el = this.sheet(
        `<h2>So close!</h2><div class="mg-goal">${GOAL_ICON[g.kind]}<div><b>${goalProgress(g, r)} of ${g.target}</b><span>${goalBroken(g, r) ? 'Too many pieces hit the table.' : g.title}</span></div></div>
        <div class="mg-facts"><span>${ICON.broken}1 life lost, ${lives} left</span></div><p>${g.hint}</p><button class="mg-btn" id="s-again">Try again</button><button class="mg-link" id="s-map">Back to map</button>`,
        null
      );
      this.bind(el, 's-again', () => this.openLevel(l, true));
      this.bind(el, 's-map', () => this.host.exitToHome());
      return;
    }
    const last = l >= LEVELS.length;
    const chest = this.eco.chest(this.host.totalStars());
    const newBoost = last ? null : this.eco.nextIntro(l + 1, !!LEVELS[l].glass.motion);
    const el = this.sheet(
      `<div class="mg-stars pop">${[1, 2, 3].map((k) => star(k <= r.stars)).join('')}</div><h2>${r.stars === 3 ? 'Perfect!' : r.stars === 2 ? 'Delicious!' : 'Nice pour!'}</h2>
      <p>${r.caught} pieces landed in ${r.twists} twist${r.twists === 1 ? '' : 's'}.</p>
      <div class="mg-facts"><span>${ICON.coin}+${r.coins}</span>${bonus ? `<span>${ICON.gift}${this.eco.streak} wins in a row +${bonus}</span>` : ''}</div>
      <div class="mg-row">${ICON.chest}<div><b>${chest.ready ? 'Star chest ready!' : 'Star chest'}</b><div class="mg-prog"><i style="width:${(chest.have / chest.need) * 100}%"></i><u>${chest.have}/${chest.need}</u></div></div></div>
      ${newBoost ? `<p><b>A new power</b> is waiting in the next level.</p>` : ''}
      <button class="mg-btn" id="s-next">${last ? 'Back to map' : `Level ${l + 1}`}</button>
      <button class="mg-link" id="s-replay">${r.stars < 3 ? 'Replay for 3 stars' : 'Play again'}</button><button class="mg-link" id="s-map">Map</button>`,
      null
    );
    this.burst();
    for (let i = 0; i < r.stars; i++) window.setTimeout(() => this.host.sound('star'), 250 + i * 250);
    this.bind(el, 's-next', () => (last ? this.host.exitToHome() : this.openLevel(l + 1)));
    this.bind(el, 's-replay', () => this.openLevel(l));
    this.bind(el, 's-map', () => this.host.exitToHome());
  }

  /** Leaving a level after twisting costs a life, like missing the goal. */
  abandon(twists: number): void {
    if (!this.round || document.body.classList.contains('mg-result')) return;
    if (twists > 0) {
      this.eco.loseLife();
      this.toast('Level left, 1 life lost');
    } else {
      for (const id of this.boosts) if (id !== this.freeUsed) this.eco.add(id, 1);
    }
  }

  private toastEl: HTMLElement | null = null;
  toast(text: string): void {
    this.toastEl?.remove();
    const t = document.createElement('div');
    t.textContent = text;
    t.setAttribute('role', 'status');
    t.style.cssText = 'position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:41;background:#4a2340;color:#fff;border-radius:20px;padding:12px 20px;font-weight:700;white-space:nowrap;pointer-events:none';
    this.root.append(t);
    this.toastEl = t;
    window.setTimeout(() => t.remove(), 1700);
  }

  /** Short confetti burst on its own small canvas; removed when done */
  private burst(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.root.querySelector('#mg-fx')?.remove();
    const c = document.createElement('canvas');
    c.id = 'mg-fx';
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    this.root.append(c);
    const x = c.getContext('2d')!;
    const cols = ['#f0447c', '#ffc93c', '#17b3a3', '#8a5be0', '#ff8c42', '#ffffff'];
    const p = Array.from({ length: 90 }, (_, i) => ({
      x: c.width * (i % 2 ? 0.05 : 0.95), y: c.height * 0.62,
      vx: (i % 2 ? 1 : -1) * (80 + Math.random() * 330), vy: -380 - Math.random() * 480,
      r: Math.random() * 6, s: 5 + Math.random() * 7, c: cols[i % 6],
    }));
    let last = performance.now();
    const t0 = last;
    const step = (now: number): void => {
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      x.clearRect(0, 0, c.width, c.height);
      for (const q of p) {
        q.vy += 900 * dt;
        q.vx *= 1 - dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.r += dt * 7;
        x.save();
        x.translate(q.x, q.y);
        x.rotate(q.r);
        x.fillStyle = q.c;
        x.fillRect(-q.s / 2, -q.s / 4, q.s, (q.s / 2) * Math.abs(Math.cos(q.r * 1.7)) + 1);
        x.restore();
      }
      if (now - t0 < 2200) requestAnimationFrame(step);
      else c.remove();
    };
    requestAnimationFrame(step);
  }
}
