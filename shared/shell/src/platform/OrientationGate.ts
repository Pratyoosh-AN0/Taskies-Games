export interface OrientationGateOptions {
  onPortraitChange: (isPortrait: boolean) => void;
}

/**
 * Detects portrait vs landscape across load, resize, orientationchange, and
 * screen.orientation changes.
 */
export class OrientationGate {
  private portrait = false;
  private disposed = false;

  constructor(private readonly options: OrientationGateOptions) {
    this.update();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this.update);
      window.addEventListener('orientationchange', this.update);
    }
    if (typeof screen !== 'undefined' && screen.orientation?.addEventListener) {
      screen.orientation.addEventListener('change', this.update);
    }
  }

  isPortrait(): boolean {
    return this.portrait;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.update);
      window.removeEventListener('orientationchange', this.update);
    }
    if (typeof screen !== 'undefined' && screen.orientation?.removeEventListener) {
      screen.orientation.removeEventListener('change', this.update);
    }
  }

  private readonly update = () => {
    if (this.disposed || typeof window === 'undefined') return;
    const next = window.innerHeight > window.innerWidth;
    if (next !== this.portrait) {
      this.portrait = next;
      this.options.onPortraitChange(next);
    }
  };
}
