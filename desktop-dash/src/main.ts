import '@fontsource/fredoka/latin-500.css';
import '@fontsource/fredoka/latin-700.css';
import './styles.css';
import { Game } from './game/Game';

const loadingOverlay = document.querySelector<HTMLElement>('#loading-overlay');
const loadingFill = document.querySelector<HTMLElement>('#loading-bar-fill');
if (loadingFill) loadingFill.style.width = '70%';

const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');
if (!canvas) {
  throw new Error('Missing #game-canvas element.');
}

const game = new Game(canvas, () => {
  if (loadingFill) loadingFill.style.width = '100%';
  if (loadingOverlay) loadingOverlay.classList.add('hidden');
});
game.start();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  try {
    void import('virtual:pwa-register').then(({ registerSW }) => {
      registerSW({
        immediate: true,
        onRegisterError: () => {
          // Ignore SW registration errors inside restricted/cross-origin iframes.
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
