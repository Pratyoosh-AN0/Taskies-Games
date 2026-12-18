export interface PauseOverlayCallbacks {
  onResume: () => void;
  onRestart: () => void;
  onOpenMenu: () => void;
  onToggleMute: () => boolean;
  onToggleHaptics: () => boolean;
  onToggleGhost: () => boolean;
  onTouchSensitivityChange: (value: number) => void;
  onMouseSensitivityChange: (value: number) => void;
}

export class PauseOverlay {
  private readonly root = document.getElementById('pause-overlay')!;
  private readonly resumeBtn = document.getElementById('pause-resume-btn') as HTMLButtonElement;
  private readonly restartBtn = document.getElementById('pause-restart-btn') as HTMLButtonElement;
  private readonly menuBtn = document.getElementById('pause-menu-btn') as HTMLButtonElement;
  private readonly muteBtn = document.getElementById('pause-mute-btn') as HTMLButtonElement;
  private readonly hapticsBtn = document.getElementById('pause-haptics-btn') as HTMLButtonElement;
  private readonly ghostBtn = document.getElementById('pause-ghost-btn') as HTMLButtonElement;
  private readonly touchSlider = document.getElementById('pause-touch-sens') as HTMLInputElement;
  private readonly touchValEl = document.getElementById('pause-touch-val')!;
  private readonly mouseSlider = document.getElementById('pause-mouse-sens') as HTMLInputElement;
  private readonly mouseValEl = document.getElementById('pause-mouse-val')!;

  private visible = false;

  constructor(private readonly callbacks: PauseOverlayCallbacks) {
    this.resumeBtn.addEventListener('click', this.onResumeClick);
    this.restartBtn.addEventListener('click', this.onRestartClick);
    this.menuBtn.addEventListener('click', this.onMenuClick);
    this.muteBtn.addEventListener('click', this.onMuteClick);
    this.hapticsBtn.addEventListener('click', this.onHapticsClick);
    this.ghostBtn.addEventListener('click', this.onGhostClick);

    this.touchSlider.addEventListener('pointerdown', this.stopProp);
    this.mouseSlider.addEventListener('pointerdown', this.stopProp);
    this.touchSlider.addEventListener('input', this.onTouchInput);
    this.mouseSlider.addEventListener('input', this.onMouseInput);
  }

  isVisible(): boolean {
    return this.visible;
  }

  syncSettings(opts: {
    muted: boolean;
    haptics: boolean;
    ghostVisible: boolean;
    touchSens: number;
    mouseSens: number;
  }): void {
    this.muteBtn.textContent = opts.muted ? 'Sound: Off' : 'Sound: On';
    this.hapticsBtn.textContent = opts.haptics ? 'Haptics: On' : 'Haptics: Off';
    this.ghostBtn.textContent = opts.ghostVisible ? 'Ghost: On' : 'Ghost: Off';
    this.touchSlider.value = opts.touchSens.toFixed(1);
    this.touchValEl.textContent = `${opts.touchSens.toFixed(1)}×`;
    this.mouseSlider.value = opts.mouseSens.toFixed(1);
    this.mouseValEl.textContent = `${opts.mouseSens.toFixed(1)}×`;
  }

  show(): void {
    this.visible = true;
    this.root.classList.remove('hidden');
  }

  hide(): void {
    if (!this.visible) return;
    this.visible = false;
    this.root.classList.add('hidden');
  }

  dispose(): void {
    this.resumeBtn.removeEventListener('click', this.onResumeClick);
    this.restartBtn.removeEventListener('click', this.onRestartClick);
    this.menuBtn.removeEventListener('click', this.onMenuClick);
    this.muteBtn.removeEventListener('click', this.onMuteClick);
    this.hapticsBtn.removeEventListener('click', this.onHapticsClick);
    this.ghostBtn.removeEventListener('click', this.onGhostClick);
    this.touchSlider.removeEventListener('pointerdown', this.stopProp);
    this.mouseSlider.removeEventListener('pointerdown', this.stopProp);
    this.touchSlider.removeEventListener('input', this.onTouchInput);
    this.mouseSlider.removeEventListener('input', this.onMouseInput);
  }

  private readonly stopProp = (e: Event) => {
    e.stopPropagation();
  };

  private readonly onResumeClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onResume();
  };

  private readonly onRestartClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onRestart();
  };

  private readonly onMenuClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onOpenMenu();
  };

  private readonly onMuteClick = (e: MouseEvent) => {
    e.stopPropagation();
    const muted = this.callbacks.onToggleMute();
    this.muteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
  };

  private readonly onHapticsClick = (e: MouseEvent) => {
    e.stopPropagation();
    const on = this.callbacks.onToggleHaptics();
    this.hapticsBtn.textContent = on ? 'Haptics: On' : 'Haptics: Off';
  };

  private readonly onGhostClick = (e: MouseEvent) => {
    e.stopPropagation();
    const on = this.callbacks.onToggleGhost();
    this.ghostBtn.textContent = on ? 'Ghost: On' : 'Ghost: Off';
  };

  private readonly onTouchInput = () => {
    const val = Number.parseFloat(this.touchSlider.value);
    if (Number.isFinite(val)) {
      this.touchValEl.textContent = `${val.toFixed(1)}×`;
      this.callbacks.onTouchSensitivityChange(val);
    }
  };

  private readonly onMouseInput = () => {
    const val = Number.parseFloat(this.mouseSlider.value);
    if (Number.isFinite(val)) {
      this.mouseValEl.textContent = `${val.toFixed(1)}×`;
      this.callbacks.onMouseSensitivityChange(val);
    }
  };
}
