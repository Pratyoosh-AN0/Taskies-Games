import { FixedLoop, SafeStorage } from '@shell/headless';
import { AdaptiveDpr, Haptics, LifecyclePause } from '@shell/platform';
import { SoundFx } from '../audio/SoundFx';
import { ProgressStore } from '../data/progress';
import { getSkinById, type SkinId } from '../data/skins';
import { STAGES } from '../data/stages';
import { TumbleInput } from '../input/TumbleInput';
import { getHintResult, solveStage, type HintResult } from '../sim/BfsSolver';
import { BlockSim, type RollDir, type SimEvent, type StageDef, type TileKind } from '../sim/BlockSim';
import { generateDailyGauntlet, getUtcDateKey } from '../sim/DailySeed';
import { generateEndlessStage, generateRandomDropStage, formatSeedTag } from '../sim/EndlessGenerator';
import { Hud, type GameMode } from '../ui/Hud';
import { TutorialOverlay } from '../ui/TutorialOverlay';
import { TowerView } from '../view/TowerView';

type PauseReason = 'user' | 'hidden' | 'blur' | 'contextlost';

const DIR_TO_ARROW: Record<RollDir, string> = {
  '-Z': '↑',
  '+Z': '↓',
  '+X': '→',
  '-X': '←',
};

export interface MonolithDebugApi {
  getState: () => {
    mode: GameMode;
    stageIndex: number;
    stageId: number;
    endlessFloor: number;
    endlessBest: number;
    seedTag: string | null;
    dailyFloor: number;
    dailyBest: number | null;
    dailyDateKey: string;
    totalStars: number;
    selectedSkin: SkinId;
    layerIndex: number;
    totalLayers: number;
    phase: string;
    pose: { x: number; z: number; orientation: string };
    bridgeMask: number;
    moves: number;
    par: number;
    stars: number;
    muted: boolean;
    hapticsEnabled: boolean;
    menuOpen: boolean;
    tutorialActive: boolean;
    tutorialDone: boolean;
    entryAnimating: boolean;
    paused: boolean;
    lastHintStatus: HintResult['status'] | null;
    blockWorldPos: { x: number; y: number; z: number };
  };
  getMetrics: () => {
    drawCalls: number;
    geometries: number;
    textures: number;
    dpr: number;
  };
  loadStage: (index: number) => void;
  restartStage: () => void;
  startEndless: (seed?: number) => void;
  randomizeMap: (seed?: number) => boolean;
  startDaily: (dateKey?: string) => void;
  selectSkin: (id: SkinId) => boolean;
  triggerHint: () => HintResult['status'] | null;
  getCurrentSolution: () => RollDir[];
  queueMove: (dir: RollDir) => boolean;
}

declare global {
  interface Window {
    __monolithDebug?: MonolithDebugApi;
  }
}

export class Game {
  private mode: GameMode = 'campaign';
  private stageIndex = 0;
  private endlessSeed = 20261219;
  private endlessFloor = 1;
  private seedTag: string | null = null;
  private isRandomDrop = false;

  private dailyDateKey = getUtcDateKey();
  private dailyStages: StageDef[] = [];
  private dailyTotalPar = 0;
  private dailyFloorIndex = 0;
  private dailyTotalMoves = 0;
  private lastHintStatus: HintResult['status'] | null = null;

  private readonly storage: SafeStorage;
  private readonly progress: ProgressStore;
  private readonly soundFx: SoundFx;
  private readonly haptics: Haptics;
  private readonly sim: BlockSim;
  private readonly view: TowerView;
  private readonly hud: Hud;
  private readonly tutorial: TutorialOverlay;
  private readonly input: TumbleInput;
  private readonly loop: FixedLoop;
  private readonly lifecycle: LifecyclePause;
  private readonly adaptiveDpr: AdaptiveDpr;
  private readonly pauseReasons = new Set<PauseReason>();
  private disposed = false;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.storage = new SafeStorage();
    this.progress = new ProgressStore(this.storage);
    this.soundFx = new SoundFx(this.storage);
    this.soundFx.setSkin(this.progress.getSelectedSkin());
    this.haptics = new Haptics({
      storage: this.storage,
      storageKey: 'monolith-drop:v1:haptics',
    });

    const initialMaxDpr =
      typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
    this.adaptiveDpr = new AdaptiveDpr({
      maxDpr: initialMaxDpr,
      minDpr: 1,
    });

    this.sim = new BlockSim(STAGES[this.stageIndex]);
    this.view = new TowerView(canvas);
    this.view.setMaxDpr(this.adaptiveDpr.getMaxDpr());
    this.view.applySkin(getSkinById(this.progress.getSelectedSkin()));
    this.view.syncStage(STAGES[this.stageIndex], 0, this.sim.bridgeMask);

    this.tutorial = new TutorialOverlay(() => {
      this.soundFx.playUiClick();
      this.progress.setTutorialDone(true);
    });

    this.hud = new Hud(STAGES, {
      onUndo: () => this.handleUndo(),
      onRestart: () => this.handleRestart(),
      onHint: () => this.handleHint(),
      onToggleMute: () => this.handleToggleMute(),
      onToggleHaptics: () => this.handleToggleHaptics(),
      onOpenMenu: () => this.openUserMenu(),
      onCloseMenu: () => this.closeUserMenu(),
      onReplay: () => this.handleRestart(),
      onNextStage: () => {
        this.soundFx.playUiClick();
        if (this.mode === 'endless') {
          this.advanceEndlessFloor();
        } else if (this.mode === 'daily') {
          this.advanceDailyFloor();
        } else {
          this.loadStage((this.stageIndex + 1) % STAGES.length);
        }
      },
      onSelectStage: (idx) => {
        this.soundFx.playUiClick();
        this.closeUserMenu();
        this.loadStage(idx);
      },
      onStartEndless: () => {
        this.soundFx.playUiClick();
        this.closeUserMenu();
        this.startEndless();
      },
      onRandomize: () => {
        if (this.hud.isMenuOpen()) {
          this.closeUserMenu();
        }
        if (this.randomizeMap()) {
          this.soundFx.playUiClick();
        }
      },
      onStartDaily: () => {
        this.soundFx.playUiClick();
        this.closeUserMenu();
        this.startDaily();
      },
      onSelectSkin: (skinId) => {
        if (this.selectSkin(skinId)) {
          this.soundFx.playUiClick();
        }
      },
      onReplayTutorial: () => {
        this.soundFx.playUiClick();
        this.closeUserMenu();
        this.progress.setTutorialDone(false);
        this.tutorial.resetContextualFlags();
        this.loadStage(0);
      },
    });
    this.hud.setMuted(this.soundFx.isMuted());
    this.hud.setHapticsEnabled(this.haptics.isEnabled());
    this.hud.refreshMenu(this.progress, this.mode, this.stageIndex, this.dailyDateKey);

    this.input = new TumbleInput(canvas, {
      onMove: (dir) => {
        if (this.view.isEntryAnimating()) return;
        this.clearHintFeedback();
        this.sim.queueMove(dir);
      },
      onUndo: () => this.handleUndo(),
      onRestart: () => this.handleRestart(),
      onHint: () => this.handleHint(),
      onToggleMute: () => this.handleToggleMute(),
      onTogglePause: () => this.toggleUserMenu(),
      onUserInteract: () => {
        if (typeof document !== 'undefined' && !document.hidden) {
          this.removePauseReason('blur');
        }
      },
      isGameplayBlocked: () => this.pauseReasons.size > 0 || this.hud.isMenuOpen(),
    });

    this.loop = new FixedLoop(
      (dt) => this.onFixedUpdate(dt),
      (_alpha, rawDt) => this.onRender(rawDt),
      { fixedHz: 60 },
    );

    this.lifecycle = new LifecyclePause({
      onPause: (reason) => this.addPauseReason(reason),
      onResume: (reason) => {
        if (reason === 'blur' && typeof document !== 'undefined' && !document.hidden) {
          this.removePauseReason('blur');
        }
      },
    });

    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    canvas.addEventListener('webglcontextlost', this.onContextLost);
    canvas.addEventListener('webglcontextrestored', this.onContextRestored);

    this.maybeStartTutorialForStage(STAGES[this.stageIndex]);
    this.syncHud();
    this.installDebugApi();
    this.loop.start();
  }

  private clearHintFeedback(): void {
    this.view.clearHint();
    this.hud.setSoftlockHighlight(false);
  }

  private addPauseReason(reason: PauseReason): void {
    this.pauseReasons.add(reason);
    this.syncPauseState();
  }

  private removePauseReason(reason: PauseReason): void {
    this.pauseReasons.delete(reason);
    this.syncPauseState();
  }

  private syncPauseState(): void {
    const paused = this.pauseReasons.size > 0;
    this.adaptiveDpr.setSuspended(paused);
    if (paused) {
      this.loop.pause();
    } else {
      this.loop.resume();
    }
  }

  private openUserMenu(): void {
    this.soundFx.playUiClick();
    this.hud.refreshMenu(this.progress, this.mode, this.stageIndex, this.dailyDateKey);
    this.hud.showMenu();
    this.addPauseReason('user');
  }

  private closeUserMenu(): void {
    this.hud.hideMenu();
    this.removePauseReason('user');
  }

  private toggleUserMenu(): void {
    if (this.hud.isMenuOpen()) {
      this.soundFx.playUiClick();
      this.closeUserMenu();
    } else {
      this.openUserMenu();
    }
  }

  loadStage(index: number): void {
    this.mode = 'campaign';
    this.isRandomDrop = false;
    this.seedTag = null;
    this.clearHintFeedback();
    const clamped = Math.max(0, Math.min(STAGES.length - 1, index));
    this.stageIndex = clamped;
    const stage = STAGES[this.stageIndex];
    this.sim.loadStage(stage);
    this.view.syncStage(stage, 0, this.sim.bridgeMask);
    this.hud.hideClearOverlay();
    this.maybeStartTutorialForStage(stage);
    this.syncHud();
  }

  startEndless(seed?: number): void {
    this.mode = 'endless';
    this.isRandomDrop = false;
    this.seedTag = null;
    this.clearHintFeedback();
    this.endlessSeed = seed ?? ((Date.now() ^ 0x5f3759df) >>> 0);
    this.endlessFloor = 1;
    this.tutorial.hide();
    this.loadEndlessFloor(this.endlessFloor);
  }

  randomizeMap(seed?: number): boolean {
    if (this.pauseReasons.size > 0 || this.view.isEntryAnimating()) {
      return false;
    }

    let nextSeed = seed;
    if (nextSeed === undefined) {
      const randPart =
        typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function'
          ? crypto.getRandomValues(new Uint32Array(1))[0]
          : ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0);
      nextSeed = (randPart ^ ((this.endlessSeed + 0x9e3779b9) >>> 0)) >>> 0;
      if (nextSeed === this.endlessSeed) {
        nextSeed = (nextSeed + 1) >>> 0;
      }
    } else {
      nextSeed = nextSeed >>> 0;
    }

    this.mode = 'endless';
    this.isRandomDrop = true;
    this.endlessSeed = nextSeed;
    this.seedTag = formatSeedTag(nextSeed);
    this.clearHintFeedback();
    this.tutorial.hide();

    const generated = generateRandomDropStage(nextSeed);
    this.soundFx.resetMapDropTicks();
    this.sim.loadStage(generated.stage);
    this.view.syncStage(generated.stage, 0, this.sim.bridgeMask, {
      dropIn: true,
      onDropTick: (step, total) => this.soundFx.playMapDropTick(step, total),
    });
    this.hud.hideClearOverlay();
    this.syncHud();
    return true;
  }

  private advanceEndlessFloor(): void {
    this.endlessFloor += 1;
    if (this.isRandomDrop) {
      this.randomizeMap();
      return;
    }
    this.loadEndlessFloor(this.endlessFloor);
  }

  private loadEndlessFloor(floor: number): void {
    const generated = generateEndlessStage(this.endlessSeed, floor);
    this.sim.loadStage(generated.stage);
    this.view.syncStage(generated.stage, 0, this.sim.bridgeMask);
    this.hud.hideClearOverlay();
    this.syncHud();
  }

  startDaily(dateKey?: string): void {
    this.mode = 'daily';
    this.isRandomDrop = false;
    this.seedTag = null;
    this.clearHintFeedback();
    const gauntlet = generateDailyGauntlet(dateKey);
    this.dailyDateKey = gauntlet.dateKey;
    this.dailyStages = gauntlet.stages;
    this.dailyTotalPar = gauntlet.totalPar;
    this.dailyFloorIndex = 0;
    this.dailyTotalMoves = 0;
    this.tutorial.hide();
    this.loadDailyFloor(0);
  }

  private advanceDailyFloor(): void {
    if (this.dailyFloorIndex + 1 >= this.dailyStages.length) return;
    this.dailyFloorIndex += 1;
    this.loadDailyFloor(this.dailyFloorIndex);
  }

  private loadDailyFloor(index: number): void {
    const stage = this.dailyStages[index];
    this.sim.loadStage(stage);
    this.view.syncStage(stage, 0, this.sim.bridgeMask);
    this.hud.hideClearOverlay();
    this.syncHud();
  }

  selectSkin(skinId: SkinId): boolean {
    if (!this.progress.setSelectedSkin(skinId)) return false;
    this.soundFx.setSkin(skinId);
    this.view.applySkin(getSkinById(skinId));
    this.hud.refreshMenu(this.progress, this.mode, this.stageIndex, this.dailyDateKey);
    return true;
  }

  handleHint(): HintResult['status'] | null {
    if (
      this.pauseReasons.size > 0 ||
      this.hud.isMenuOpen() ||
      this.view.isEntryAnimating() ||
      this.sim.phase !== 'IDLE'
    ) {
      return null;
    }

    const res = getHintResult(
      this.sim.stage,
      this.sim.layerIndex,
      this.sim.pose,
      this.sim.bridgeMask,
    );
    this.lastHintStatus = res.status;

    if (res.status === 'SOLVABLE') {
      this.hud.setSoftlockHighlight(false);
      this.view.showHint(this.sim.pose, this.sim.layerIndex, res.dir);
      this.hud.showToast(`Hint: ${DIR_TO_ARROW[res.dir]}`);
      this.soundFx.playUiClick();
    } else if (res.status === 'SOFTLOCKED') {
      this.view.clearHint();
      this.hud.setSoftlockHighlight(true);
      this.hud.showToast('Path blocked — Undo or Restart');
      this.soundFx.playUiClick();
    } else if (res.status === 'NODE_CAP') {
      this.view.clearHint();
      this.hud.showToast('Hint unavailable — try another angle');
    }

    return res.status;
  }

  private maybeStartTutorialForStage(stage: StageDef): void {
    if (this.mode !== 'campaign') {
      this.tutorial.hide();
      return;
    }

    if (this.stageIndex === 0 && !this.progress.isTutorialDone()) {
      this.tutorial.startBeat1();
    } else {
      this.tutorial.hide();
    }

    let hasFragile = false;
    let hasSwitch = false;
    for (const layer of stage.layers) {
      for (const row of layer.grid) {
        for (const tile of row) {
          if (tile === 'FRAGILE') hasFragile = true;
          if (tile === 'SWITCH_SOFT' || tile === 'SWITCH_HEAVY') hasSwitch = true;
        }
      }
    }
    if (hasFragile && this.tutorial.consumeFragileToast()) {
      this.hud.showToast('Amber glass breaks upright — roll flat!');
    } else if (hasSwitch && this.tutorial.consumeSwitchToast()) {
      this.hud.showToast('Press colored plates to shift matching bridges');
    }
  }

  private handleToggleMute(): void {
    const muted = this.soundFx.toggleMute();
    this.hud.setMuted(muted);
  }

  private handleToggleHaptics(): void {
    const enabled = this.haptics.toggle();
    this.hud.setHapticsEnabled(enabled);
    if (enabled) this.haptics.vibrate(12);
    this.soundFx.playUiClick();
  }

  private handleUndo(): void {
    if (this.pauseReasons.size > 0 || this.hud.isMenuOpen()) return;
    if (this.sim.undo()) {
      this.clearHintFeedback();
      this.soundFx.playUiClick();
      const events = this.sim.drainEvents();
      this.view.handleEvents(events);
      this.syncHud();
    }
  }

  private handleRestart(): void {
    if (this.pauseReasons.size > 0 || this.hud.isMenuOpen()) return;
    this.clearHintFeedback();
    this.soundFx.playUiClick();
    this.sim.restart();
    const events = this.sim.drainEvents();
    this.view.handleEvents(events);
    this.view.syncStage(this.sim.stage, 0, this.sim.bridgeMask);
    this.hud.hideClearOverlay();
    this.maybeStartTutorialForStage(this.sim.stage);
    this.syncHud();
  }

  private resolveLandedTileKind(
    layerIndex: number,
    cells: readonly { x: number; z: number }[],
  ): TileKind {
    const layer = this.sim.stage.layers[layerIndex];
    if (!layer) return 'SOLID';
    let best: TileKind = 'SOLID';
    let bestPriority = 0;
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i];
      const kind = layer.grid[c.z]?.[c.x] ?? 'SOLID';
      let p = 0;
      if (kind === 'SWITCH_HEAVY' || kind === 'SWITCH_SOFT') p = 4;
      else if (kind === 'FRAGILE') p = 3;
      else if (kind === 'BRIDGE') p = 2;
      else if (kind === 'GOAL') p = 1;
      if (p > bestPriority) {
        bestPriority = p;
        best = kind;
      }
    }
    return best;
  }

  private dispatchAudioAndHaptics(ev: SimEvent): void {
    if (ev.type === 'rollStart') {
      if (this.tutorial.getBeat() === 'ROLL') {
        this.tutorial.advanceToBeat2();
      }
    } else if (ev.type === 'land') {
      const upright = ev.pose.orientation === 'UPRIGHT';
      const landedKind = this.resolveLandedTileKind(ev.layerIndex, ev.cells);
      this.soundFx.playLand(upright, landedKind);
      this.haptics.vibrate(upright ? 16 : 8);
    } else if (ev.type === 'bridgeToggle') {
      const crossLayer = ev.crossLayerGroups.length > 0;
      const opened = (ev.bridgeMask & (1 << ev.groupIds[0])) !== 0;
      this.soundFx.playBridgeToggle(opened, crossLayer);
      this.haptics.vibrate(12);
      if (crossLayer) {
        this.hud.showToast('Lower bridge shifted');
      }
    } else if (ev.type === 'fall') {
      this.soundFx.playFall(ev.kind);
      this.haptics.vibrate([24, 36, 16]);
    } else if (ev.type === 'layerDrop') {
      this.soundFx.playLayerDrop();
      this.haptics.vibrate([12, 30, 18]);
    } else if (ev.type === 'layerLanded') {
      this.soundFx.playLayerLand();
      this.haptics.vibrate(18);
    } else if (ev.type === 'stageClear') {
      this.soundFx.playStageClear(ev.stars);
      if (this.mode === 'endless') {
        this.progress.recordEndlessFloor(this.endlessFloor);
      } else if (this.mode === 'daily') {
        this.dailyTotalMoves += ev.moves;
        if (this.dailyFloorIndex === this.dailyStages.length - 1) {
          this.progress.recordDailyClear(this.dailyDateKey, this.dailyTotalMoves);
        }
      } else {
        this.progress.recordCampaignClear(this.sim.stage.id, ev.moves, ev.stars);
        if (this.stageIndex === 0 && !this.progress.isTutorialDone()) {
          this.progress.setTutorialDone(true);
          this.tutorial.hide();
        }
      }
      this.hud.refreshMenu(this.progress, this.mode, this.stageIndex, this.dailyDateKey);
      this.hud.showClearOverlay(
        this.mode,
        this.stageIndex,
        this.endlessFloor,
        this.dailyFloorIndex,
        this.dailyTotalMoves,
        this.dailyTotalPar,
        this.sim.stage.name,
        ev.moves,
        ev.par,
        ev.stars,
        this.stageIndex + 1 < STAGES.length,
      );
    }
  }

  private onFixedUpdate(dt: number): void {
    this.sim.step(dt);
    const events = this.sim.drainEvents();
    if (events.length > 0) {
      this.view.handleEvents(events);
      for (let i = 0; i < events.length; i++) {
        this.dispatchAudioAndHaptics(events[i]);
      }
      this.syncHud();
    }
    this.view.update(this.sim, dt, this.pauseReasons.size > 0);
  }

  private onRender(rawDt: number): void {
    if (typeof document === 'undefined' || !document.hidden) {
      this.view.tickEntry(rawDt);
    }
    if (this.pauseReasons.size === 0) {
      const fps = this.loop.getPerfMetrics().fps;
      if (this.adaptiveDpr.sample(fps, rawDt)) {
        this.view.setMaxDpr(this.adaptiveDpr.getMaxDpr());
      }
    }
    this.view.render();
  }

  private syncHud(): void {
    this.hud.updateStats(
      this.mode,
      this.stageIndex,
      this.endlessFloor,
      this.dailyFloorIndex,
      this.sim.layerIndex,
      this.sim.stage.layers.length,
      this.sim.moves,
      this.sim.stage.par,
      this.sim.undoStack.length > 0 && this.sim.phase !== 'CLEARED',
      this.seedTag,
    );
  }

  private readonly onResize = () => {
    this.view.handleResize();
  };

  private readonly onVisibilityChange = () => {
    if (document.hidden) {
      this.addPauseReason('hidden');
    } else {
      this.removePauseReason('hidden');
      this.removePauseReason('blur');
    }
  };

  private readonly onContextLost = (e: Event) => {
    e.preventDefault();
    this.addPauseReason('contextlost');
  };

  private readonly onContextRestored = () => {
    this.removePauseReason('contextlost');
    this.view.handleResize();
  };

  private installDebugApi(): void {
    window.__monolithDebug = {
      getState: () => ({
        mode: this.mode,
        stageIndex: this.stageIndex,
        stageId: this.sim.stage.id,
        endlessFloor: this.endlessFloor,
        endlessBest: this.progress.getEndlessBest(),
        seedTag: this.seedTag,
        dailyFloor: this.dailyFloorIndex + 1,
        dailyBest: this.progress.getDailyBest(this.dailyDateKey),
        dailyDateKey: this.dailyDateKey,
        totalStars: this.progress.getTotalStars(),
        selectedSkin: this.progress.getSelectedSkin(),
        layerIndex: this.sim.layerIndex,
        totalLayers: this.sim.stage.layers.length,
        phase: this.sim.phase,
        pose: { ...this.sim.pose },
        bridgeMask: this.sim.bridgeMask,
        moves: this.sim.moves,
        par: this.sim.stage.par,
        stars: this.sim.stars,
        muted: this.soundFx.isMuted(),
        hapticsEnabled: this.haptics.isEnabled(),
        menuOpen: this.hud.isMenuOpen(),
        tutorialActive: this.tutorial.isActive(),
        tutorialDone: this.progress.isTutorialDone(),
        entryAnimating: this.view.isEntryAnimating(),
        paused: this.pauseReasons.size > 0,
        lastHintStatus: this.lastHintStatus,
        blockWorldPos: this.view.getBlockWorldPosition(),
      }),
      getMetrics: () => ({
        drawCalls: this.view.getDrawCalls(),
        geometries: this.view.getGeometryCount(),
        textures: this.view.getTextureCount(),
        dpr: this.view.renderer.getPixelRatio(),
      }),
      loadStage: (index: number) => this.loadStage(index),
      restartStage: () => this.handleRestart(),
      startEndless: (seed?: number) => this.startEndless(seed),
      randomizeMap: (seed?: number) => this.randomizeMap(seed),
      startDaily: (dateKey?: string) => this.startDaily(dateKey),
      selectSkin: (id: SkinId) => this.selectSkin(id),
      triggerHint: () => this.handleHint(),
      getCurrentSolution: () => solveStage(this.sim.stage).moves,
      queueMove: (dir: RollDir) => this.sim.queueMove(dir),
    };
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestored);
    this.loop.stop();
    this.lifecycle.dispose();
    this.input.dispose();
    this.soundFx.dispose();
    this.view.dispose();
  }
}
