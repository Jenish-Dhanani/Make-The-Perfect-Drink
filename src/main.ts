import { PerfectDrinkGame } from './game';

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  if (!canvas) {
    throw new Error('Missing #game-canvas element');
  }

  const game = new PerfectDrinkGame(canvas);
  window.game = game.getHandle();
  await game.init();
}

bootstrap().catch((err) => {
  console.error('Failed to initialise Make the Perfect Drink:', err);
  window.__splash?.fail();
});
