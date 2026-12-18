export type LifecyclePauseReason = 'hidden' | 'blur';

export interface LifecyclePauseOptions {
  onPause: (reason: LifecyclePauseReason) => void;
  onResume?: (reason: LifecyclePauseReason) => void;
}

/**
 * Pauses on tab hide / pagehide / guarded window blur (iframe-safe).
 */
export class LifecyclePause {
  private disposed = false;

  constructor(private readonly options: LifecyclePauseOptions) {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibilityChange);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', this.onPageHide);
      window.addEventListener('blur', this.onBlur);
      window.addEventListener('focus', this.onFocus);
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('pagehide', this.onPageHide);
      window.removeEventListener('blur', this.onBlur);
      window.removeEventListener('focus', this.onFocus);
    }
  }

  private readonly onVisibilityChange = () => {
    if (document.hidden) {
      this.options.onPause('hidden');
    }
  };

  private readonly onPageHide = () => {
    this.options.onPause('hidden');
  };

  private readonly onBlur = () => {
    // Inside iframes, blur fires when focus moves to parent; only pause if document lost focus.
    if (typeof document !== 'undefined' && !document.hasFocus()) {
      this.options.onPause('blur');
    }
  };

  private readonly onFocus = () => {
    this.options.onResume?.('blur');
  };
}
