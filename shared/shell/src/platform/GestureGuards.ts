/**
 * Blocks double-tap zoom, pinch zoom, text selection, and long-press menus on
 * the game surface without calling stopPropagation() so multi-touch InputLayer
 * jumping and swipe-down Slam keep working cleanly.
 */
export class GestureGuards {
  private disposed = false;

  constructor(private readonly surface: HTMLElement) {
    this.surface.addEventListener('contextmenu', this.prevent);
    this.surface.addEventListener('dblclick', this.prevent);
    this.surface.addEventListener('touchmove', this.onTouchMove, { passive: false });
    if (typeof document !== 'undefined') {
      document.addEventListener('gesturestart', this.prevent, { passive: false });
      document.addEventListener('gesturechange', this.prevent, { passive: false });
      document.addEventListener('gestureend', this.prevent, { passive: false });
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.surface.removeEventListener('contextmenu', this.prevent);
    this.surface.removeEventListener('dblclick', this.prevent);
    this.surface.removeEventListener('touchmove', this.onTouchMove);
    if (typeof document !== 'undefined') {
      document.removeEventListener('gesturestart', this.prevent);
      document.removeEventListener('gesturechange', this.prevent);
      document.removeEventListener('gestureend', this.prevent);
    }
  }

  private readonly prevent = (event: Event) => {
    event.preventDefault();
  };

  private readonly onTouchMove = (event: TouchEvent) => {
    if (event.touches.length > 1) {
      event.preventDefault();
    }
  };
}
