import { goalKind, type GoalKind } from '../levels';
import type { LevelConfig } from '../types';
import calibration from './calibration.json';

export interface LevelGoal {
  kind: GoalKind;
  target: number;
  twists: number;
  /** Misses allowed on "tidy" levels */
  maxMiss: number;
  title: string;
  hint: string;
}
export interface RoundFacts {
  caught: number;
  missed: number;
  golden: number;
  combo: number;
}

/** Targets come from calibration.json: what a skilled bot (good timing, small aiming errors) achieved over repeated plays. */
export function getGoal(level: LevelConfig): LevelGoal {
  const n = level.index;
  const count = level.ice.count;
  const c = (calibration as Record<string, { t: number; m?: number }>)[String(n)];
  const kind = goalKind(n);
  const target = c?.t ?? Math.ceil(count * 0.6);
  const twists = level.parTwists + 1;
  const maxMiss = c?.m ?? 0;
  const s = target === 1 ? '' : 's';
  const text: Record<GoalKind, [string, string]> = {
    catch: [`Land ${target} piece${s}`, 'Hold the flex in the green zone, then let the ice go.'],
    golden: [`Catch ${target} golden piece${s}`, 'Only golden pieces count here.'],
    combo: [`Land ${target} from one twist`, 'One clean twist, everything at once.'],
    tidy: [`Land ${target}, miss ${maxMiss} at most`, 'Slow, small twists keep the table dry.'],
  };
  return { kind, target, twists, maxMiss, title: text[kind][0], hint: text[kind][1] };
}

export function goalProgress(g: LevelGoal, f: RoundFacts): number {
  return Math.min(g.target, g.kind === 'golden' ? f.golden : g.kind === 'combo' ? f.combo : f.caught);
}
export function goalBroken(g: LevelGoal, f: RoundFacts): boolean {
  return g.kind === 'tidy' && f.missed > g.maxMiss;
}
export function goalMet(g: LevelGoal, f: RoundFacts): boolean {
  return goalProgress(g, f) >= g.target && !goalBroken(g, f);
}
