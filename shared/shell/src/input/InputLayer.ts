export interface ActionBinding {
  keys?: string[];
  /** Primary pointer contact on the listening surface latches this action. */
  pointer?: boolean;
  /** Pointer drag downward of at least this many CSS pixels latches the action. */
  swipeDownPx?: number;
}

export interface ActionState {
  down: boolean;
  up: boolean;
  held: boolean;
}

interface ActionRuntime {
  binding: ActionBinding;
  keysDown: Set<string>;
  pointerIds: Int32Array;
  pointerStartY: Float32Array;
  pointerHeld: Uint8Array;
  pointerFired: Uint8Array;
  pointerCount: number;
  heldPointerCount: number;
  down: boolean;
  up: boolean;
  held: boolean;
  out: ActionState;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || typeof HTMLElement === 'undefined' || !(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Unified pointer + keyboard input with latched edges.
 *
 * Pointer IDs are tracked in preallocated arrays so holding with two thumbs
 * keeps an action held until the final source releases. Every new pointer ID
 * or non-repeat bound keydown latches `down`, even while the action is
 * already held, which allows two-thumb double jumps and multi-key presses.
 */
export class InputLayer<K extends string> {
  private readonly actions: Record<K, ActionRuntime>;
  private readonly names: K[];
  private readonly runtimeList: ActionRuntime[];
  private readonly keyActions = new Map<string, ActionRuntime[]>();
  private readonly frame: Record<K, ActionState>;
  private readonly surface: HTMLElement;
  private readonly maxPointers: number;
  private readonly pointerBindings: ActionRuntime[] = [];
  private readonly swipeBindings: ActionRuntime[] = [];
  private enabled = true;
  private disposed = false;

  constructor(
    surface: HTMLElement,
    bindings: Record<K, ActionBinding>,
    maxPointersPerAction = 4,
  ) {
    this.surface = surface;
    this.maxPointers = Math.max(1, Math.floor(maxPointersPerAction));
    this.names = Object.keys(bindings) as K[];
    this.actions = {} as Record<K, ActionRuntime>;
    this.runtimeList = [];
    this.frame = {} as Record<K, ActionState>;

    for (const name of this.names) {
      const binding = bindings[name];
      const runtime: ActionRuntime = {
        binding,
        keysDown: new Set<string>(),
        pointerIds: new Int32Array(this.maxPointers),
        pointerStartY: new Float32Array(this.maxPointers),
        pointerHeld: new Uint8Array(this.maxPointers),
        pointerFired: new Uint8Array(this.maxPointers),
        pointerCount: 0,
        heldPointerCount: 0,
        down: false,
        up: false,
        held: false,
        out: { down: false, up: false, held: false },
      };
      this.actions[name] = runtime;
      this.runtimeList.push(runtime);
      this.frame[name] = runtime.out;

      for (const code of binding.keys ?? []) {
        const existing = this.keyActions.get(code);
        if (existing) existing.push(runtime);
        else this.keyActions.set(code, [runtime]);
      }
      if (binding.pointer) this.pointerBindings.push(runtime);
      if (binding.swipeDownPx !== undefined && binding.swipeDownPx > 0) {
        this.swipeBindings.push(runtime);
      }
    }

    this.surface.addEventListener('pointerdown', this.onPointerDown);
    this.surface.addEventListener('pointermove', this.onPointerMove);
    this.surface.addEventListener('pointerup', this.onPointerUp);
    this.surface.addEventListener('pointercancel', this.onPointerUp);
    this.surface.addEventListener('lostpointercapture', this.onPointerUp);
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerUp);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onWindowBlur);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  /**
   * Returns the preallocated frame for this fixed step and clears down/up
   * latches. `held` reflects the current aggregate source state.
   */
  sample(): Readonly<Record<K, ActionState>> {
    for (const runtime of this.runtimeList) {
      runtime.out.down = runtime.down;
      runtime.out.up = runtime.up;
      runtime.out.held = runtime.held;
      runtime.down = false;
      runtime.up = false;
    }
    return this.frame;
  }

  /** Enables or disables new input capture (e.g., while paused, loading, or portrait). */
  setEnabled(enabled: boolean): void {
    if (this.enabled === enabled) return;
    this.enabled = enabled;
    if (!enabled) this.clear();
  }

  /** Releases all sources and discards latches (reset/pause). */
  clear(): void {
    for (const runtime of this.runtimeList) {
      runtime.keysDown.clear();
      runtime.pointerCount = 0;
      runtime.heldPointerCount = 0;
      runtime.down = false;
      runtime.up = false;
      runtime.held = false;
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.surface.removeEventListener('pointerdown', this.onPointerDown);
    this.surface.removeEventListener('pointermove', this.onPointerMove);
    this.surface.removeEventListener('pointerup', this.onPointerUp);
    this.surface.removeEventListener('pointercancel', this.onPointerUp);
    this.surface.removeEventListener('lostpointercapture', this.onPointerUp);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerUp);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onWindowBlur);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.clear();
  }

  private readonly onPointerDown = (event: PointerEvent) => {
    if (this.disposed || !this.enabled) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (
      typeof HTMLElement !== 'undefined' &&
      event.target instanceof HTMLElement &&
      event.target.closest('[data-ui-control]')
    ) {
      return;
    }
    if (this.pointerBindings.length === 0 && this.swipeBindings.length === 0) return;

    let tracked = false;
    for (const runtime of this.runtimeList) {
      const tracksPointer =
        runtime.binding.pointer === true || runtime.binding.swipeDownPx !== undefined;
      if (!tracksPointer) continue;
      if (this.indexOfPointer(runtime, event.pointerId) >= 0) continue;
      if (runtime.pointerCount >= this.maxPointers) continue;

      const index = runtime.pointerCount;
      runtime.pointerIds[index] = event.pointerId;
      runtime.pointerStartY[index] = event.clientY;
      runtime.pointerFired[index] = 0;

      if (runtime.binding.pointer === true) {
        runtime.pointerHeld[index] = 1;
        runtime.heldPointerCount += 1;
        runtime.down = true;
        this.refreshHeld(runtime);
      } else {
        runtime.pointerHeld[index] = 0;
      }
      runtime.pointerCount += 1;
      tracked = true;
    }

    if (tracked) {
      try {
        this.surface.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic events and some browsers do not allow capture here.
      }
    }
  };

  private readonly onPointerMove = (event: PointerEvent) => {
    if (this.disposed || this.swipeBindings.length === 0) return;
    for (const runtime of this.swipeBindings) {
      const threshold = runtime.binding.swipeDownPx ?? 0;
      const index = this.indexOfPointer(runtime, event.pointerId);
      if (index < 0) continue;
      if (runtime.pointerFired[index] === 1) continue;
      if (event.clientY - runtime.pointerStartY[index] < threshold) continue;

      runtime.pointerFired[index] = 1;
      if (runtime.pointerHeld[index] === 0) {
        runtime.pointerHeld[index] = 1;
        runtime.heldPointerCount += 1;
      }
      runtime.down = true;
      this.refreshHeld(runtime);
    }
  };

  private readonly onPointerUp = (event: PointerEvent) => {
    this.releasePointer(event.pointerId, true);
  };

  private readonly onWindowPointerUp = (event: PointerEvent) => {
    this.releasePointer(event.pointerId, true);
  };

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (this.disposed || !this.enabled || event.repeat) return;
    if (isEditableTarget(event.target)) return;
    const runtimes = this.keyActions.get(event.code);
    if (!runtimes) return;
    event.preventDefault();
    for (const runtime of runtimes) {
      if (!runtime.keysDown.has(event.code)) {
        runtime.keysDown.add(event.code);
      }
      // Every non-repeat keydown latches down, even if another source holds it.
      runtime.down = true;
      this.refreshHeld(runtime);
    }
  };

  private readonly onKeyUp = (event: KeyboardEvent) => {
    if (this.disposed) return;
    const runtimes = this.keyActions.get(event.code);
    if (!runtimes) return;
    for (const runtime of runtimes) {
      runtime.keysDown.delete(event.code);
      this.refreshHeld(runtime);
    }
  };

  private readonly onWindowBlur = () => {
    this.releaseAll(true);
  };

  private readonly onVisibilityChange = () => {
    if (document.hidden) this.releaseAll(true);
  };

  private releaseAll(latchUp: boolean): void {
    for (const runtime of this.runtimeList) {
      const wasHeld = runtime.held;
      runtime.keysDown.clear();
      runtime.pointerCount = 0;
      runtime.heldPointerCount = 0;
      runtime.held = false;
      if (latchUp && wasHeld) runtime.up = true;
    }
  }

  private releasePointer(pointerId: number, latchUp: boolean): void {
    if (this.disposed) return;
    for (const runtime of this.runtimeList) {
      if (!runtime.binding.pointer && runtime.binding.swipeDownPx === undefined) continue;
      const index = this.indexOfPointer(runtime, pointerId);
      if (index < 0) continue;

      if (runtime.pointerHeld[index] === 1) {
        runtime.pointerHeld[index] = 0;
        runtime.heldPointerCount = Math.max(0, runtime.heldPointerCount - 1);
      }
      const last = runtime.pointerCount - 1;
      if (index !== last) {
        runtime.pointerIds[index] = runtime.pointerIds[last];
        runtime.pointerStartY[index] = runtime.pointerStartY[last];
        runtime.pointerHeld[index] = runtime.pointerHeld[last];
        runtime.pointerFired[index] = runtime.pointerFired[last];
      }
      runtime.pointerIds[last] = 0;
      runtime.pointerStartY[last] = 0;
      runtime.pointerHeld[last] = 0;
      runtime.pointerFired[last] = 0;
      runtime.pointerCount = last;

      this.refreshHeld(runtime, latchUp);
    }
  }

  private refreshHeld(runtime: ActionRuntime, latchUp = true): void {
    const nowHeld = runtime.keysDown.size > 0 || runtime.heldPointerCount > 0;
    const wasHeld = runtime.held;
    runtime.held = nowHeld;
    if (latchUp && wasHeld && !nowHeld) {
      runtime.up = true;
    }
  }

  private indexOfPointer(runtime: ActionRuntime, pointerId: number): number {
    for (let i = 0; i < runtime.pointerCount; i += 1) {
      if (runtime.pointerIds[i] === pointerId) return i;
    }
    return -1;
  }
}
