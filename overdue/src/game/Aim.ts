import { TUNING as T } from '../data/tuning.ts';

/**
 * Turns a mouse or a finger into "where the pencil points", relative to the duck.
 * Mouse: the pencil goes where the cursor is. Finger: a trackpad, so your thumb never hides the duck.
 */
export class Aim {
  x = 1.2;
  y = 0.4;
  touch = false;
  /** Fires on the first real movement. */
  used = false;
  private id = -1;
  private lx = 0;
  private ly = 0;
  private readonly off: (() => void)[] = [];

  constructor(
    el: HTMLElement,
    private readonly toWorld: (px: number, py: number) => { x: number; y: number },
    private readonly active: () => boolean,
  ) {
    const on = <K extends keyof HTMLElementEventMap>(type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn as EventListener, { passive: false });
      this.off.push(() => el.removeEventListener(type, fn as EventListener));
    };
    on('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      this.touch = true;
      this.id = e.pointerId; this.lx = e.clientX; this.ly = e.clientY;
      try { el.setPointerCapture(e.pointerId); } catch { /* synthetic events have no active pointer */ }
    });
    on('pointermove', (e) => {
      if (!this.active()) return;
      if (e.pointerType === 'mouse') {
        this.touch = false;
        const p = this.toWorld(e.clientX, e.clientY);
        this.set(p.x, p.y);
        this.used = true;
      } else if (e.pointerId === this.id) {
        // Coalesced events keep fast flicks accurate at 60 Hz
        const k = (T.armMax * 2) / Math.min(230, Math.min(innerWidth, innerHeight) * 0.6);
        this.set(this.x + (e.clientX - this.lx) * k, this.y - (e.clientY - this.ly) * k);
        this.lx = e.clientX; this.ly = e.clientY;
        this.used = true;
      }
    });
    const end = (e: PointerEvent) => { if (e.pointerId === this.id) this.id = -1; };
    on('pointerup', end);
    on('pointercancel', end);
    on('contextmenu', (e) => e.preventDefault());
  }

  private set(x: number, y: number): void {
    const L = Math.hypot(x, y) || 1e-6, k = Math.min(T.armMax, L) / L;
    this.x = x * k; this.y = y * k;
  }

  sync(x: number, y: number): void { this.x = x; this.y = y; }
  dispose(): void { for (const f of this.off) f(); }
}
