export interface TouchControlCallbacks {
  onFireDown: () => void;
  onFireUp: () => void;
}

/**
 * Multi-touch pointer-ID tracked virtual thumbstick (left half), look-drag (right half),
 * and dedicated Fire (60x60) + Jump (48x48) buttons.
 */
export class TouchControls {
  private stickPointerId: number | null = null;
  private stickOriginX = 0;
  private stickOriginY = 0;
  private lookPointerId: number | null = null;
  private lookLastX = 0;
  private lookLastY = 0;
  private firePointerId: number | null = null;
  private jumpPointerId: number | null = null;

  moveForward = 0;
  moveRight = 0;
  jumpPressed = false;
  private lookDx = 0;
  private lookDy = 0;

  private readonly stickBaseEl: HTMLElement | null;
  private readonly stickKnobEl: HTMLElement | null;
  private readonly fireBtn: HTMLElement | null;
  private readonly jumpBtn: HTMLElement | null;

  constructor(
    private readonly surface: HTMLElement,
    private readonly cb: TouchControlCallbacks,
  ) {
    this.stickBaseEl = document.getElementById('touch-stick-base');
    this.stickKnobEl = document.getElementById('touch-stick-knob');
    this.fireBtn = document.getElementById('touch-fire-btn');
    this.jumpBtn = document.getElementById('touch-jump-btn');

    this.surface.addEventListener('pointerdown', this.onSurfaceDown);
    window.addEventListener('pointermove', this.onWindowMove, { passive: true });
    window.addEventListener('pointerup', this.onWindowUp);
    window.addEventListener('pointercancel', this.onWindowCancel);

    this.fireBtn?.addEventListener('pointerdown', this.onFireDown);
    this.jumpBtn?.addEventListener('pointerdown', this.onJumpDown);
  }

  consumeLookDelta(): { dx: number; dy: number } {
    const dx = this.lookDx;
    const dy = this.lookDy;
    this.lookDx = 0;
    this.lookDy = 0;
    return { dx, dy };
  }

  releaseAll(): void {
    this.stickPointerId = null;
    this.lookPointerId = null;
    if (this.firePointerId !== null) {
      this.firePointerId = null;
      this.cb.onFireUp();
    }
    this.jumpPointerId = null;
    this.moveForward = 0;
    this.moveRight = 0;
    this.jumpPressed = false;
    this.lookDx = 0;
    this.lookDy = 0;
    if (this.stickBaseEl) this.stickBaseEl.classList.add('hidden');
    if (this.stickKnobEl) this.stickKnobEl.style.transform = 'translate(-50%, -50%)';
    this.fireBtn?.classList.remove('active');
    this.jumpBtn?.classList.remove('active');
  }

  dispose(): void {
    this.releaseAll();
    this.surface.removeEventListener('pointerdown', this.onSurfaceDown);
    window.removeEventListener('pointermove', this.onWindowMove);
    window.removeEventListener('pointerup', this.onWindowUp);
    window.removeEventListener('pointercancel', this.onWindowCancel);
    this.fireBtn?.removeEventListener('pointerdown', this.onFireDown);
    this.jumpBtn?.removeEventListener('pointerdown', this.onJumpDown);
  }

  private readonly onFireDown = (e: PointerEvent): void => {
    if (e.pointerType === 'mouse') return;
    e.stopPropagation();
    this.firePointerId = e.pointerId;
    this.fireBtn?.classList.add('active');
    this.cb.onFireDown();
  };

  private readonly onJumpDown = (e: PointerEvent): void => {
    if (e.pointerType === 'mouse') return;
    e.stopPropagation();
    this.jumpPointerId = e.pointerId;
    this.jumpPressed = true;
    this.jumpBtn?.classList.add('active');
  };

  private readonly onSurfaceDown = (e: PointerEvent): void => {
    if (e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-ui-control="true"], .overlay')) return;

    const halfW = window.innerWidth * 0.5;
    if (e.clientX < halfW && this.stickPointerId === null) {
      this.stickPointerId = e.pointerId;
      this.stickOriginX = e.clientX;
      this.stickOriginY = e.clientY;
      if (this.stickBaseEl) {
        this.stickBaseEl.style.left = `${e.clientX}px`;
        this.stickBaseEl.style.top = `${e.clientY}px`;
        this.stickBaseEl.classList.remove('hidden');
      }
      if (this.stickKnobEl) {
        this.stickKnobEl.style.transform = 'translate(-50%, -50%)';
      }
    } else if (e.clientX >= halfW && this.lookPointerId === null) {
      this.lookPointerId = e.pointerId;
      this.lookLastX = e.clientX;
      this.lookLastY = e.clientY;
    }
  };

  private readonly onWindowMove = (e: PointerEvent): void => {
    if (e.pointerId === this.stickPointerId) {
      const maxR = 44;
      const dx = e.clientX - this.stickOriginX;
      const dy = e.clientY - this.stickOriginY;
      const dist = Math.hypot(dx, dy);
      const clamped = dist > maxR ? maxR / dist : 1;
      const cx = dx * clamped;
      const cy = dy * clamped;
      this.moveRight = cx / maxR;
      this.moveForward = -cy / maxR;
      if (this.stickKnobEl) {
        this.stickKnobEl.style.transform = `translate(calc(-50% + ${cx.toFixed(1)}px), calc(-50% + ${cy.toFixed(1)}px))`;
      }
    } else if (e.pointerId === this.lookPointerId) {
      this.lookDx += e.clientX - this.lookLastX;
      this.lookDy += e.clientY - this.lookLastY;
      this.lookLastX = e.clientX;
      this.lookLastY = e.clientY;
    }
  };

  private readonly onWindowUp = (e: PointerEvent): void => {
    if (e.pointerId === this.stickPointerId) {
      this.stickPointerId = null;
      this.moveForward = 0;
      this.moveRight = 0;
      if (this.stickBaseEl) this.stickBaseEl.classList.add('hidden');
      if (this.stickKnobEl) this.stickKnobEl.style.transform = 'translate(-50%, -50%)';
    }
    if (e.pointerId === this.lookPointerId) {
      this.lookPointerId = null;
    }
    if (e.pointerId === this.firePointerId) {
      this.firePointerId = null;
      this.fireBtn?.classList.remove('active');
      this.cb.onFireUp();
    }
    if (e.pointerId === this.jumpPointerId) {
      this.jumpPointerId = null;
      this.jumpPressed = false;
      this.jumpBtn?.classList.remove('active');
    }
  };

  private readonly onWindowCancel = (): void => {
    this.releaseAll();
  };
}
