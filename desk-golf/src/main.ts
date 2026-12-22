import './styles.css';
import { Game } from './game/Game';

const loadingOverlay = document.getElementById('loading-overlay');
const loadingFill = document.getElementById('loading-bar-fill');
if (loadingFill) loadingFill.style.width = '72%';

const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');
if (!canvas) {
  throw new Error('Missing #game-canvas element.');
}

const game = new Game(canvas);
game.start();

if (loadingFill) loadingFill.style.width = '100%';
if (loadingOverlay) loadingOverlay.classList.add('hidden');

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  try {
    void import('virtual:pwa-register').then(({ registerSW }) => {
      registerSW({
        immediate: true,
        onRegisterError: () => {
          // Ignore SW registration errors inside restricted iframes.
        },
      });
    });
  } catch {
    // Ignore inside restricted iframes.
  }
}

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    game.dispose();
  });
}
