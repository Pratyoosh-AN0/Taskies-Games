import type { ProgressStore } from '../data/progress';
import { SKINS, isSkinUnlocked, type SkinId } from '../data/skins';
import type { StageDef } from '../sim/BlockSim';

export type GameMode = 'campaign' | 'endless' | 'daily';

export interface HudCallbacks {
  onUndo: () => void;
  onRestart: () => void;
  onHint: () => void;
  onToggleMute: () => void;
  onToggleHaptics: () => void;
  onOpenMenu: () => void;
  onCloseMenu: () => void;
  onReplay: () => void;
  onNextStage: () => void;
  onSelectStage: (stageIndex: number) => void;
  onStartEndless: () => void;
  onRandomize: () => void;
  onStartDaily: () => void;
  onSelectSkin: (skinId: SkinId) => void;
  onReplayTutorial: () => void;
}

export class Hud {
  private readonly hudEl = document.getElementById('hud')!;
  private readonly modeLabelEl = document.getElementById('hud-mode-label')!;
  private readonly stageEl = document.getElementById('hud-stage')!;
  private readonly layerEl = document.getElementById('hud-layer')!;
  private readonly movesEl = document.getElementById('hud-moves')!;
  private readonly menuBtn = document.getElementById('btn-menu') as HTMLButtonElement;
  private readonly hintBtn = document.getElementById('btn-hint') as HTMLButtonElement;
  private readonly muteBtn = document.getElementById('btn-mute') as HTMLButtonElement;
  private readonly undoBtn = document.getElementById('btn-undo') as HTMLButtonElement;
  private readonly restartBtn = document.getElementById('btn-restart') as HTMLButtonElement;
  private readonly randomizeBtn = document.getElementById('btn-randomize') as HTMLButtonElement;
  private readonly toastEl = document.getElementById('hud-toast')!;
  private toastTimer: number | null = null;

  private readonly overlayEl = document.getElementById('clear-overlay')!;
  private readonly clearStageNameEl = document.getElementById('clear-stage-name')!;
  private readonly clearTitleEl = document.getElementById('clear-title')!;
  private readonly clearStarsEl = document.getElementById('clear-stars')!;
  private readonly clearSummaryEl = document.getElementById('clear-summary')!;
  private readonly replayBtn = document.getElementById('btn-replay') as HTMLButtonElement;
  private readonly nextBtn = document.getElementById('btn-next') as HTMLButtonElement;
  private readonly switcherEl = document.getElementById('stage-switcher')!;
  private readonly stageButtons: HTMLButtonElement[] = [];

  private readonly menuEl = document.getElementById('menu-overlay')!;
  private readonly menuCloseBtn = document.getElementById('btn-menu-close') as HTMLButtonElement;
  private readonly dailyBestEl = document.getElementById('menu-daily-best')!;
  private readonly startDailyBtn = document.getElementById(
    'btn-start-daily',
  ) as HTMLButtonElement;
  private readonly endlessBestEl = document.getElementById('menu-endless-best')!;
  private readonly startEndlessBtn = document.getElementById(
    'btn-start-endless',
  ) as HTMLButtonElement;
  private readonly menuRandomizeBtn = document.getElementById(
    'btn-menu-randomize',
  ) as HTMLButtonElement;
  private readonly totalStarsEl = document.getElementById('menu-total-stars')!;
  private readonly menuStageGrid = document.getElementById('menu-stage-grid')!;
  private readonly menuSkinGrid = document.getElementById('menu-skin-grid')!;
  private readonly menuMuteBtn = document.getElementById('btn-menu-mute') as HTMLButtonElement;
  private readonly menuHapticsBtn = document.getElementById(
    'btn-menu-haptics',
  ) as HTMLButtonElement;
  private readonly menuTutorialBtn = document.getElementById(
    'btn-menu-tutorial',
  ) as HTMLButtonElement;

  private readonly menuStageButtons: HTMLButtonElement[] = [];
  private readonly menuSkinButtons: { id: SkinId; btn: HTMLButtonElement; lockEl: HTMLElement }[] =
    [];

  constructor(
    private readonly stages: StageDef[],
    private readonly callbacks: HudCallbacks,
  ) {
    const stopPointer = (e: Event) => e.stopPropagation();
    for (const evName of ['pointerdown', 'pointermove', 'pointerup'] as const) {
      this.hudEl.addEventListener(evName, stopPointer);
      this.overlayEl.addEventListener(evName, stopPointer);
      this.menuEl.addEventListener(evName, stopPointer);
    }

    this.menuBtn.addEventListener('click', () => {
      this.menuBtn.blur();
      this.callbacks.onOpenMenu();
    });
    this.menuCloseBtn.addEventListener('click', () => this.callbacks.onCloseMenu());
    this.hintBtn.addEventListener('click', () => {
      this.hintBtn.blur();
      this.callbacks.onHint();
    });
    this.muteBtn.addEventListener('click', () => {
      this.muteBtn.blur();
      this.callbacks.onToggleMute();
    });
    this.undoBtn.addEventListener('click', () => {
      this.undoBtn.blur();
      this.callbacks.onUndo();
    });
    this.restartBtn.addEventListener('click', () => {
      this.restartBtn.blur();
      this.callbacks.onRestart();
    });
    this.randomizeBtn.addEventListener('click', () => {
      this.randomizeBtn.blur();
      this.callbacks.onRandomize();
    });
    this.replayBtn.addEventListener('click', () => this.callbacks.onReplay());
    this.nextBtn.addEventListener('click', () => this.callbacks.onNextStage());
    this.startDailyBtn.addEventListener('click', () => this.callbacks.onStartDaily());
    this.startEndlessBtn.addEventListener('click', () => this.callbacks.onStartEndless());
    this.menuRandomizeBtn.addEventListener('click', () => this.callbacks.onRandomize());
    this.menuMuteBtn.addEventListener('click', () => this.callbacks.onToggleMute());
    this.menuHapticsBtn.addEventListener('click', () => this.callbacks.onToggleHaptics());
    this.menuTutorialBtn.addEventListener('click', () => this.callbacks.onReplayTutorial());

    for (let i = 0; i < stages.length; i++) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'stage-chip';
      chip.textContent = `${i + 1}`;
      chip.setAttribute('data-ui-control', 'true');
      chip.setAttribute('aria-label', `Stage ${i + 1}`);
      chip.addEventListener('click', () => this.callbacks.onSelectStage(i));
      this.switcherEl.appendChild(chip);
      this.stageButtons.push(chip);

      const mBtn = document.createElement('button');
      mBtn.type = 'button';
      mBtn.className = 'menu-stage-btn';
      mBtn.setAttribute('data-ui-control', 'true');
      mBtn.setAttribute('aria-label', `Play Stage ${i + 1}`);
      mBtn.innerHTML = `<span class="menu-stage-num">Stage ${i + 1}</span><span class="menu-stage-stars">☆☆☆</span>`;
      mBtn.addEventListener('click', () => this.callbacks.onSelectStage(i));
      this.menuStageGrid.appendChild(mBtn);
      this.menuStageButtons.push(mBtn);
    }

    for (const skin of SKINS) {
      const sBtn = document.createElement('button');
      sBtn.type = 'button';
      sBtn.className = 'menu-skin-btn';
      sBtn.setAttribute('data-ui-control', 'true');
      sBtn.setAttribute('data-skin-id', skin.id);

      const swatch = document.createElement('span');
      swatch.className = 'skin-swatch';
      swatch.style.background = skin.swatchHex;

      const meta = document.createElement('span');
      meta.className = 'skin-meta';
      const title = document.createElement('strong');
      title.textContent = skin.name;
      const lockEl = document.createElement('span');
      lockEl.className = 'skin-lock';
      lockEl.textContent = skin.requiredStars === 0 ? 'Unlocked' : `${skin.requiredStars}★`;
      meta.appendChild(title);
      meta.appendChild(lockEl);

      sBtn.appendChild(swatch);
      sBtn.appendChild(meta);
      sBtn.addEventListener('click', () => this.callbacks.onSelectSkin(skin.id));
      this.menuSkinGrid.appendChild(sBtn);
      this.menuSkinButtons.push({ id: skin.id, btn: sBtn, lockEl });
    }
  }

  setMuted(muted: boolean): void {
    this.muteBtn.textContent = muted ? '🔇' : '🔊';
    this.muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    this.muteBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
    this.menuMuteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
  }

  setHapticsEnabled(enabled: boolean): void {
    this.menuHapticsBtn.textContent = enabled ? 'Haptics: On' : 'Haptics: Off';
  }

  setSoftlockHighlight(active: boolean): void {
    this.undoBtn.classList.toggle('hint-pulse', active && !this.undoBtn.disabled);
    this.restartBtn.classList.toggle('hint-pulse', active);
  }

  updateStats(
    mode: GameMode,
    stageIndex: number,
    endlessFloor: number,
    dailyFloorIndex: number,
    layerIndex: number,
    totalLayers: number,
    moves: number,
    par: number,
    canUndo: boolean,
    seedTag: string | null = null,
  ): void {
    this.randomizeBtn.classList.toggle('hidden', mode !== 'endless');
    if (mode === 'endless') {
      this.modeLabelEl.textContent = seedTag ? 'Random' : 'Endless';
      this.stageEl.textContent = seedTag ? `${seedTag}` : `Floor ${endlessFloor}`;
    } else if (mode === 'daily') {
      this.modeLabelEl.textContent = 'Daily';
      this.stageEl.textContent = `${dailyFloorIndex + 1} / 3`;
    } else {
      this.modeLabelEl.textContent = 'Stage';
      this.stageEl.textContent = `${stageIndex + 1} / ${this.stages.length}`;
    }
    this.layerEl.textContent = `${layerIndex + 1} / ${totalLayers}`;
    this.movesEl.textContent = `${moves} / ${par}`;
    this.undoBtn.disabled = !canUndo;
  }

  refreshMenu(
    store: ProgressStore,
    activeMode: GameMode,
    activeStageIndex: number,
    dailyDateKey: string,
  ): void {
    const totalStars = store.getTotalStars();
    const maxStars = this.stages.length * 3;
    const selectedSkin = store.getSelectedSkin();
    const dailyBest = store.getDailyBest(dailyDateKey);

    this.totalStarsEl.textContent = `${totalStars} / ${maxStars} ★`;
    this.endlessBestEl.textContent = `Best: Floor ${store.getEndlessBest()}`;
    this.dailyBestEl.textContent =
      dailyBest === null ? 'Unplayed' : `Best: ${dailyBest} moves`;

    for (let i = 0; i < this.stages.length; i++) {
      const entry = store.getStageProgress(this.stages[i].id);
      const btn = this.menuStageButtons[i];
      btn.classList.toggle('active', activeMode === 'campaign' && i === activeStageIndex);
      const starsEl = btn.querySelector('.menu-stage-stars')!;
      starsEl.textContent = '★'.repeat(entry.stars) + '☆'.repeat(3 - entry.stars);
    }

    for (const item of this.menuSkinButtons) {
      const skinDef = SKINS.find((s) => s.id === item.id)!;
      const unlocked = isSkinUnlocked(item.id, totalStars);
      item.btn.disabled = !unlocked;
      item.btn.classList.toggle('active', item.id === selectedSkin);
      item.lockEl.textContent = unlocked
        ? item.id === selectedSkin
          ? 'Equipped'
          : 'Unlocked'
        : `Unlock at ${skinDef.requiredStars}★`;
    }
  }

  showMenu(): void {
    this.menuEl.classList.remove('hidden');
  }

  hideMenu(): void {
    this.menuEl.classList.add('hidden');
  }

  isMenuOpen(): boolean {
    return !this.menuEl.classList.contains('hidden');
  }

  showToast(message: string): void {
    this.toastEl.textContent = message;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.add('hidden');
      this.toastTimer = null;
    }, 1800);
  }

  showClearOverlay(
    mode: GameMode,
    stageIndex: number,
    endlessFloor: number,
    dailyFloorIndex: number,
    dailyTotalMoves: number,
    dailyTotalPar: number,
    stageName: string,
    moves: number,
    par: number,
    stars: 1 | 2 | 3,
    hasNext: boolean,
  ): void {
    if (mode === 'endless') {
      this.clearStageNameEl.textContent = `Endless Mode · Floor ${endlessFloor}`;
      this.clearTitleEl.textContent = 'Floor Cleared';
      this.nextBtn.textContent = 'Next Floor';
      this.nextBtn.style.display = '';
      this.switcherEl.style.display = 'none';
      this.clearSummaryEl.textContent = `Moves: ${moves} / Par: ${par}`;
    } else if (mode === 'daily') {
      this.clearStageNameEl.textContent = `Daily Challenge · Floor ${dailyFloorIndex + 1} / 3`;
      if (dailyFloorIndex < 2) {
        this.clearTitleEl.textContent = 'Daily Floor Cleared';
        this.nextBtn.textContent = 'Next Daily Floor';
        this.nextBtn.style.display = '';
        this.clearSummaryEl.textContent = `Floor Moves: ${moves} / Total: ${dailyTotalMoves}`;
      } else {
        this.clearTitleEl.textContent = 'Daily Complete';
        this.nextBtn.style.display = 'none';
        this.clearSummaryEl.textContent = `Total Moves: ${dailyTotalMoves} / Par: ${dailyTotalPar}`;
      }
      this.switcherEl.style.display = 'none';
    } else {
      this.clearStageNameEl.textContent = `Stage ${stageIndex + 1} · ${stageName}`;
      this.clearTitleEl.textContent = 'Monolith Cleared';
      this.nextBtn.textContent = 'Next Stage';
      this.nextBtn.style.display = hasNext ? '' : 'none';
      this.switcherEl.style.display = '';
      this.clearSummaryEl.textContent = `Moves: ${moves} / Par: ${par}`;
      for (let i = 0; i < this.stageButtons.length; i++) {
        this.stageButtons[i].classList.toggle('active', i === stageIndex);
      }
    }

    this.clearStarsEl.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    this.overlayEl.classList.remove('hidden');
  }

  hideClearOverlay(): void {
    this.overlayEl.classList.add('hidden');
  }
}
