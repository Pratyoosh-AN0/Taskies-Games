import { MOUSE, TUNING as T, type Character } from '../data/tuning.ts';

/**
 * Turns a mouse, a finger and the keyboard into the climber's inputs.
 *
 * noodle:  mouse = the fork goes where the cursor is; finger = a trackpad (so your thumb never hides the cup).
 * hamster: drag back and let go to jump, anywhere on screen. A/D, arrow keys or the on-screen arrows roll.
 * mouse:   point at a ledge and hold to fire the cable (finger: touch the ledge and hold). While holding,
 *          the cable reels towards the distance you point at. A/D or the on-screen arrows swing and drive.
 */
export class Controls {
  aimX = 1.2;
  aimY = 0.4;
  act = false;
  touch = false;
  private id = -1;
  private sx = 0;
  private sy = 0;
  private lx = 0;
  private ly = 0;
  private keyL = false;
  private keyR = false;
  private padL = false;
  private padR = false;
  private readonly off: (() => void)[] = [];

  constructor(
    el: HTMLElement,
    private readonly toWorld: (px: number, py: number) => { x: number; y: number },
    private readonly active: () => boolean,
    private readonly character: () => Character,
  ) {
    const on = <K extends keyof HTMLElementEventMap>(target: EventTarget, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      target.addEventListener(type, fn as EventListener, { passive: false });
      this.off.push(() => target.removeEventListener(type, fn as EventListener));
    };
    on(el, 'pointerdown', (e) => this.down(e, el));
    on(el, 'pointermove', (e) => this.move(e));
    on(el, 'pointerup', (e) => this.up(e));
    on(el, 'pointercancel', (e) => this.up(e));
    on(el, 'contextmenu', (e) => e.preventDefault());
    on(window, 'keydown', (e) => this.key(e as unknown as KeyboardEvent, true));
    on(window, 'keyup', (e) => this.key(e as unknown as KeyboardEvent, false));
    on(window, 'blur', () => { this.keyL = this.keyR = this.padL = this.padR = false; this.act = false; this.id = -1; });
  }

  /** Wires an on-screen arrow button. */
  pad(btn: HTMLElement, dir: -1 | 1): void {
    const set = (v: boolean) => { if (dir < 0) this.padL = v; else this.padR = v; };
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); set(true); try { btn.setPointerCapture(e.pointerId); } catch { /* synthetic */ } });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) btn.addEventListener(t, () => set(false));
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  get mx(): number {
    return (this.keyR || this.padR ? 1 : 0) - (this.keyL || this.padL ? 1 : 0);
  }

  private down(e: PointerEvent, el: HTMLElement): void {
    if (!this.active()) return;
    if (e.pointerType !== 'mouse') this.touch = true;
    else if (e.button !== 0) return;
    const c = this.character();
    if (c === 'noodle' && e.pointerType === 'mouse') return;
    this.id = e.pointerId;
    this.sx = this.lx = e.clientX;
    this.sy = this.ly = e.clientY;
    try { el.setPointerCapture(e.pointerId); } catch { /* synthetic events have no active pointer */ }
    if (c === 'hamster') {
      // A press with no drag must not reuse the last jump: start from a pull of almost nothing
      this.aimX = 0;
      this.aimY = 1e-4;
      this.act = true;
    } else if (c === 'mouse') {
      this.pointAt(e.clientX, e.clientY);
      this.act = true;
    }
  }

  private move(e: PointerEvent): void {
    if (!this.active()) return;
    const c = this.character();
    if (e.pointerType === 'mouse') this.touch = false;
    if (c === 'noodle') {
      if (e.pointerType === 'mouse') {
        const p = this.toWorld(e.clientX, e.clientY);
        this.clamp(p.x, p.y, T.armMax);
      } else if (e.pointerId === this.id) {
        const k = (T.armMax * 2) / Math.min(230, Math.min(innerWidth, innerHeight) * 0.6);
        this.clamp(this.aimX + (e.clientX - this.lx) * k, this.aimY - (e.clientY - this.ly) * k, T.armMax);
        this.lx = e.clientX;
        this.ly = e.clientY;
      }
    } else if (c === 'hamster') {
      if (e.pointerId !== this.id) return;
      // Pull back: the jump goes the other way. A pull of about a quarter of the screen is full power.
      const k = T.armMax / (0.28 * Math.min(innerWidth, innerHeight));
      const x = -(e.clientX - this.sx) * k, y = (e.clientY - this.sy) * k;
      if (Math.hypot(x, y) > 1e-4) this.clamp(x, y, T.armMax);
    } else if (e.pointerType === 'mouse' || e.pointerId === this.id) {
      this.pointAt(e.clientX, e.clientY);
    }
  }

  private up(e: PointerEvent): void {
    if (e.pointerId !== this.id) return;
    this.id = -1;
    this.act = false;
  }

  private key(e: KeyboardEvent, down: boolean): void {
    const k = e.key.toLowerCase();
    if (k === 'a' || k === 'arrowleft') this.keyL = down;
    else if (k === 'd' || k === 'arrowright') this.keyR = down;
  }

  private pointAt(px: number, py: number): void {
    const p = this.toWorld(px, py);
    this.clamp(p.x, p.y, MOUSE.cableMax);
  }

  private clamp(x: number, y: number, max: number): void {
    const L = Math.hypot(x, y) || 1e-6, k = Math.min(max, L) / L;
    this.aimX = x * k;
    this.aimY = y * k;
  }

  sync(x: number, y: number): void {
    this.aimX = x;
    this.aimY = y;
    this.act = false;
    this.id = -1;
  }

  dispose(): void { for (const f of this.off) f(); }
}
