# Make the Perfect Drink

![Make the Perfect Drink](branding/Cover%20Landscape%201920x1080.png)

A cozy 3D ice puzzle game for phones and desktop browsers. **Twist** the silicone tray, **pop** the ice, and let it **plop** into the glass.

- 120 levels in 9 chapters, plus Endless, Daily and Perfect Glass modes
- Real physics, live fizz and drinks that ripple
- Rainbow ice that recolours the drink, lights up the table and turns the room dark
- Colour bombs, glow ice and stretchy jelly
- Musical ice: every piece plays a note, with a new instrument in each chapter
- A battery saver to keep phones cool

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:8000. The page loads Three.js and Rapier from a CDN, so you need to be online.

| Command | What it does |
|---|---|
| `npm run dev` | Builds, serves the game and rebuilds when a file changes |
| `npm run build` | Writes the game code to `dist/bundle.js` |
| `npm run typecheck` | Checks the TypeScript |

`dist/bundle.js` is committed, so the game also runs from any static host without a build step.

## Where things are

| Path | What it holds |
|---|---|
| `index.html` | Page, styles, and the loading and title screen |
| `src/game.ts` | Main loop, rules, camera and lighting |
| `src/levels.ts` | Levels and special ice |
| `src/meta/` | Level map, coins, quests and settings |
| `src/music.ts`, `src/audio.ts` | Instruments and sound effects |
| `assets/` | Fonts, textures, music and title art |
| `branding/` | Logo, icons, store covers and app icon |
| `branding/videos/` | Trailer (16:9) and reel (9:16) |
| `branding/art-source/` | 3D art scripts (Blender for Python), see-through layers, and covers without the title |
| `docs/PROGRESSION.md` | How progression and prices are tuned |

## Built with

[Three.js](https://threejs.org), [Rapier](https://rapier.rs), the Web Audio API and TypeScript. Third-party licences are in `LICENSES.txt` and `assets/fonts/OFL.txt`.

## Credits

Designed and developed by **[Jenish Dhanani](https://github.com/Jenish-Dhanani)**.
