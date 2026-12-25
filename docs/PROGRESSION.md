# Progression update

## Player journey
- Home is now a level map: 120 levels, 9 themed chapters.
- Each level has a goal and a twist limit: land pieces, catch golden pieces, land several from one twist, or miss only a few.
- 5 lives, one back every 15 minutes. Lost by missing a goal or quitting after a twist. Endless, Daily and Perfect Glass never use lives.
- Powers arrive one at a time with a guided free try: Wide Glass (level 10), Steady Hand (18), Still Glass (27), Ice Magnet (40).
- Coins buy boosters, extra twists, lives, glasses and drinks. Earned from wins, quests, daily gifts and star chests.
- Every third win in a row pays 25 bonus coins.
- Levels ending in 4 or 9 (from 14) are marked Hard.
- Each level's tray is fixed: replays give the same golden, rainbow and surprise pieces.

## Where to change things
- `src/meta/economy.ts`: all prices, life timer, gifts, quests, chests (`TUNING` at the top).
- `src/meta/calibration.json`: goal target per level (`t`) and misses allowed (`m`). Set from 14 plays per level by a skilled bot.
- `src/levels.ts`: chapters, goal rotation, and how levels 46 to 120 are made.
- `src/backdrop.ts`: colours and painted background per chapter.
- `src/meta/ui.ts`, `style.ts`, `icons.ts`: map, sheets, goal bar.
- `src/game.ts`: search for `this.meta`.

## Saves
Old progress carries over (`pop_the_tray_progress_v1`). Lives, boosters and quests are stored in `mpd_meta_v1`.
Star gates are gone: levels unlock in order and stars open chests.

## Keep the phone cool
Everything from the previous heat update is still in. Do not add `transmission` to any material.
The 3D scene does not draw at all behind the map or any sheet.


## 12 new ice shapes

Snowflake, bear, moon, blossom, fish, butterfly, paw, donut, pineapple, crown, seashell, emerald.
All live in `src/moreIce.ts`; add one there and in `ExtraShape` (types.ts). First appearances: `DEBUTS` in `src/levels.ts`. Themed mixed trays: `CHAPTER_MIX`.
Levels using them were re-tuned with the play bot. Ice showcase has a second page, and no longer opens under the old title screen.


## Realistic water

Splashes use a pre-computed fluid simulation (`assets/splash.bin`, played by `src/water.ts`), plus round falling droplets and overlapping ripples. They replace the square splash dots. Colours still come from the chosen drink. Ice physics, levels and difficulty are unchanged.
