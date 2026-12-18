import * as THREE from 'three';
import { AudioManager } from '@shell/audio';
import { FixedLoop, GameFlow, InputLayer, SafeStorage } from '@shell/headless';
import {
  AdaptiveDpr,
  GestureGuards,
  Haptics,
  LifecyclePause,
  OrientationGate,
} from '@shell/platform';
import { createRenderer, disposeObject3D, resizeRenderer } from '@shell/three';
import { CAMERA } from '../data/camera';
import { CHECKPOINT_CHUNK, CHUNKS } from '../data/chunks';
import { CONTENT, STORAGE_KEYS } from '../data/content';
import { PALETTE } from '../data/palette';
import { PHYSICS } from '../data/physics';
import {
  SKINS,
  getSkinById,
  isSkinUnlocked,
  loadSelectedSkin,
  saveSelectedSkin,
  type PlayerSkin,
} from '../data/skins';
import { WORLD } from '../data/world';
import { CourseSim, type DeathReason } from '../sim/CourseSim';
import { DailyGoalsTracker } from '../sim/DailyGoals';
import { dailySeedForDate } from '../sim/DailySeed';
import { GhostRecorder } from '../sim/GhostRecorder';
import { PlayerSim } from '../sim/PlayerSim';
import { ParticlePool } from '../view/ParticlePool';
import { PlayerView } from '../view/PlayerView';
import { WorldView } from '../view/WorldView';
import { SoundFx } from './SoundFx';

type ActionName = 'jump' | 'slam';
type GameMode = 'flat' | 'course';
type PauseReason = 'user' | 'hidden' | 'blur' | 'portrait' | 'contextlost';

const isPositiveNumber = (v: unknown): v is number =>
  typeof v === 'number' && Number.isFinite(v) && v >= 0;

export class Game {
  private readonly mode: GameMode;
  private dailyMode: boolean;
  private readonly dailySeed: number;
  private readonly dailyDateKey: string;
  private customSeed: number;

  private readonly storage = new SafeStorage();
  private readonly audio = new AudioManager({
    storage: this.storage,
    muteStorageKey: STORAGE_KEYS.muted,
  });
  private readonly soundFx = new SoundFx(this.audio);
  private readonly haptics = new Haptics({
    storage: this.storage,
    storageKey: STORAGE_KEYS.haptics,
  });
  private readonly adaptiveDpr = new AdaptiveDpr({ maxDpr: 2, minDpr: 1 });
  private readonly dailyGoals = new DailyGoalsTracker(this.storage);
  private readonly ghostRecorder = new GhostRecorder(this.storage);
  private readonly particles = new ParticlePool();

  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly flatSim = new PlayerSim(PHYSICS);
  private readonly courseSim: CourseSim | null;
  private readonly flow = new GameFlow({ deathInputGuardMs: PHYSICS.deathInputGuardMs });
  private readonly playerView = new PlayerView();
  private readonly worldView = new WorldView();
  private readonly input: InputLayer<ActionName>;
  private readonly gestureGuards: GestureGuards;
  private readonly lifecyclePause: LifecyclePause;
  private readonly orientationGate: OrientationGate;
  private readonly loop: FixedLoop;
  private readonly resizeObserver: ResizeObserver;

  private readonly pauseReasons = new Set<PauseReason>();

  private readonly deathOverlay = document.querySelector<HTMLElement>('#death-overlay');
  private readonly deathReasonEl = document.querySelector<HTMLElement>('#death-reason');
  private readonly deathBestEl = document.querySelector<HTMLElement>('#death-best-gap');
  private readonly secondWindBanner = document.querySelector<HTMLElement>('#second-wind-banner');
  private readonly goalToastEl = document.querySelector<HTMLElement>('#goal-toast');
  private readonly hudEl = document.querySelector<HTMLElement>('#hud');
  private readonly hudDistEl = document.querySelector<HTMLElement>('#hud-distance');
  private readonly hudMarksEl = document.querySelector<HTMLElement>('#hud-checkmarks');
  private readonly hudFlowEl = document.querySelector<HTMLElement>('#hud-flow');
  private readonly hudOverdriveFill = document.querySelector<HTMLElement>('#hud-overdrive-fill');
  private readonly hudDailyEl = document.querySelector<HTMLElement>('#hud-daily-badge');
  private readonly pauseOverlay = document.querySelector<HTMLElement>('#pause-overlay');
  private readonly rotateOverlay = document.querySelector<HTMLElement>('#rotate-overlay');
  private readonly pauseBtn = document.querySelector<HTMLButtonElement>('#pause-btn');
  private readonly muteBtn = document.querySelector<HTMLButtonElement>('#mute-btn');
  private readonly muteIcoOn = document.querySelector<SVGElement>('#mute-ico-on');
  private readonly muteIcoOff = document.querySelector<SVGElement>('#mute-ico-off');
  private readonly resumeBtn = document.querySelector<HTMLButtonElement>('#resume-btn');
  private readonly pauseRestartBtn = document.querySelector<HTMLButtonElement>('#pause-restart-btn');
  private readonly pauseMuteBtn = document.querySelector<HTMLButtonElement>('#pause-mute-btn');
  private readonly pauseHapticsBtn = document.querySelector<HTMLButtonElement>('#pause-haptics-btn');
  private readonly pauseDailyBtn = document.querySelector<HTMLButtonElement>('#pause-daily-btn');
  private readonly skinPickerEl = document.querySelector<HTMLElement>('#skin-picker');
  private readonly skinStatusEl = document.querySelector<HTMLElement>('#skin-status');
  private readonly pauseGoalsEl = document.querySelector<HTMLElement>('#pause-goals');
  private readonly deathGoalsEl = document.querySelector<HTMLElement>('#death-goals');

  private selectedSkin: PlayerSkin = SKINS[0];
  private wasGrounded = true;
  private deathShakeTimer = 0;
  private goalToastTimer = 0;
  private tuningPanel: { isOpen(): boolean; toggle(): boolean; dispose(): void } | null = null;
  private lastHudDist = -1;
  private lastHudMarks = -1;
  private lastHudFlow = -1;
  private lastHudOdPct = -1;
  private lastHudOdActive = false;
  private lastHudDaily: boolean | null = null;
  private lastSkinUiKey = '';
  private lastGoalsUiKey = '';
  private readonly cameraShakeOffset = { x: 0, y: 0 };
  private readonly reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

  private leadTarget: number = CAMERA.minLead;
  private leadCurrent: number = CAMERA.minLead;
  private cameraYOffset = 0;
  private renderedPlayerX = 0;
  private renderedPlayerY = PHYSICS.playerHeight / 2;
  private lastJumpHeld = false;
  private lastSlamHeld = false;
  private pausedForScreenshot = false;
  private loadingComplete = false;
  private secondWindBannerTimer = 0;
  private slowMoTimer = 0;
  private lastRestartMs: number | null = null;
  private bestDistance = 0;
  private totalCheckmarks = 0;
  private runCheckmarksCommitted = 0;
  private forcedDeathReason: DeathReason | null = null;
  private frame = 0;
  private elapsed = 0;
  private fixedSteps = 0;
  private disposed = false;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly onFirstFrame?: () => void,
  ) {
    const params = new URLSearchParams(window.location.search);
    this.mode = params.get('mode') === 'flat' ? 'flat' : 'course';
    this.dailyMode = params.get('daily') === '1';
    const dailyInfo = dailySeedForDate();
    this.dailyDateKey = dailyInfo.dateKey;
    this.dailySeed = dailyInfo.seed;

    const seedParam = Number(params.get('seed'));
    this.customSeed =
      Number.isFinite(seedParam) && params.has('seed') ? seedParam : 1337;
    const activeSeed = this.dailyMode ? this.dailySeed : this.customSeed;

    this.bestDistance = this.storage.getJson<number>(this.pbStorageKey(), 0, isPositiveNumber);
    this.totalCheckmarks = this.storage.getJson<number>(
      STORAGE_KEYS.checkmarks,
      0,
      isPositiveNumber,
    );
    this.selectedSkin = loadSelectedSkin(this.storage, this.totalCheckmarks);
    this.playerView.setSkin(this.selectedSkin);

    this.courseSim =
      this.mode === 'course'
        ? new CourseSim({
            seed: activeSeed,
            catalog: CHUNKS,
            checkpointChunk: CHECKPOINT_CHUNK,
            onCheckpointRespawn: () => this.onSecondWindRespawn(),
          })
        : null;

    if (this.courseSim) {
      this.ghostRecorder.startRun(this.courseSim.getSeed());
    }

    this.renderer = createRenderer(canvas, {
      toneMapping: THREE.NoToneMapping,
      shadows: false,
    });
    this.scene.background = new THREE.Color(PALETTE.mint);
    if (this.mode === 'course') {
      this.scene.fog = new THREE.Fog(PALETTE.mint, 32, 85);
    }

    this.camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
    this.worldView.setMode(this.mode);
    this.scene.add(this.playerView.group);
    this.scene.add(this.worldView.group);
    this.scene.add(this.particles.batches.group);
    this.setupLighting();

    this.input = new InputLayer<ActionName>(canvas, {
      jump: { keys: ['Space', 'ArrowUp'], pointer: true },
      slam: { keys: ['ArrowDown', 'KeyS'], swipeDownPx: 24 },
    });
    this.gestureGuards = new GestureGuards(canvas);

    this.loop = new FixedLoop(
      (fixedDt) => this.fixedUpdate(fixedDt),
      (alpha, rawFrameDt) => this.render(alpha, rawFrameDt),
      {
        fixedHz: PHYSICS.fixedHz,
        maxFrameDeltaSeconds: PHYSICS.maxFrameDeltaSeconds,
        maxSubSteps: PHYSICS.maxSubSteps,
      },
    );

    this.orientationGate = new OrientationGate({
      onPortraitChange: (isPortrait) => {
        if (isPortrait) this.addPauseReason('portrait');
        else this.removePauseReason('portrait');
      },
    });
    if (this.orientationGate.isPortrait()) {
      this.addPauseReason('portrait');
    }

    this.lifecyclePause = new LifecyclePause({
      onPause: (reason) => {
        if (reason === 'hidden') this.addPauseReason('hidden');
        else this.addPauseReason('blur');
      },
      onResume: (reason) => {
        if (reason === 'blur') this.removePauseReason('blur');
      },
    });

    this.handleResize();
    this.leadCurrent = this.leadTarget;
    this.resetVisuals();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(canvas);
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('orientationchange', this.handleResize);
    window.addEventListener('keydown', this.onShortcutKeyDown);
    document.addEventListener('visibilitychange', this.onDocVisibility);
    canvas.addEventListener('webglcontextlost', this.onContextLost);
    canvas.addEventListener('webglcontextrestored', this.onContextRestored);

    this.bindUiControls();
    this.installTestHooks();
    if (import.meta.env.DEV && params.get('debug') === '1') {
      void this.mountTuningPanel();
    }
    this.syncPauseState();
    this.syncOverlays();
    this.publishDiagnostics();
  }

  private async mountTuningPanel(): Promise<void> {
    if (!import.meta.env.DEV || this.tuningPanel) return;
    const { TuningPanel } = await import('../debug/TuningPanel');
    if (this.disposed) return;
    const panel = new TuningPanel((t) => {
      const p = PHYSICS as unknown as Record<string, number>;
      p.gravity = t.gravity;
      p.jumpVelocity = t.jumpVelocity;
      p.doubleJumpVelocity = t.doubleJumpVelocity;
      p.jumpCutMultiplier = t.jumpCutMultiplier;
      p.slamVelocity = t.slamVelocity;
      p.runSpeedMin = t.runSpeedMin;
      p.runSpeedMax = t.runSpeedMax;
      p.coyoteTime = t.coyoteTime;
      p.jumpBufferTime = t.jumpBufferTime;

      const cam = CAMERA as unknown as Record<string, number>;
      cam.fov = t.fov;
      cam.height = t.cameraHeight;
      cam.distance = t.cameraDistance;
      cam.leadFraction = t.leadFraction;
      this.camera.fov = t.fov;
      this.camera.updateProjectionMatrix();
      this.leadTarget = this.computeLeadTarget(this.camera.aspect);

      const flow = CONTENT.flow as unknown as Record<string, number>;
      flow.nearMissMargin = t.nearMissMargin;
      const od = CONTENT.overdrive as unknown as Record<string, number>;
      od.durationSec = t.overdriveDurationSec;
      od.speedBonus = t.overdriveSpeedBonus;
    });
    await panel.mount();
    if (this.disposed) {
      panel.dispose();
      return;
    }
    this.tuningPanel = panel;
  }

  private pbStorageKey(): string {
    return this.dailyMode ? STORAGE_KEYS.dailyPb : STORAGE_KEYS.pb;
  }

  private get activePlayer(): PlayerSim {
    return this.courseSim ? this.courseSim.player : this.flatSim;
  }

  start(): void {
    this.loop.start();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.loop.stop();
    this.resizeObserver.disconnect();
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('orientationchange', this.handleResize);
    window.removeEventListener('keydown', this.onShortcutKeyDown);
    document.removeEventListener('visibilitychange', this.onDocVisibility);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestored);
    this.orientationGate.dispose();
    this.lifecyclePause.dispose();
    this.gestureGuards.dispose();
    this.input.dispose();
    this.audio.dispose();
    this.tuningPanel?.dispose();
    this.playerView.dispose();
    this.worldView.dispose();
    this.particles.dispose();
    disposeObject3D(this.scene);
    this.renderer.dispose();
    delete window.__THREE_GAME_TEST_HOOKS__;
    delete window.__THREE_GAME_DIAGNOSTICS__;
  }

  private setupLighting(): void {
    const hemisphere = new THREE.HemisphereLight(0xffffff, PALETTE.mint, 1.8);
    this.scene.add(hemisphere);

    const directional = new THREE.DirectionalLight(0xffffff, 2.0);
    directional.position.set(6, 10, 8);
    this.scene.add(directional);
  }

  private bindUiControls(): void {
    this.pauseBtn?.addEventListener('click', () => {
      if (this.pauseReasons.has('user')) {
        this.removePauseReason('user');
      } else if (!this.flow.isDead()) {
        this.addPauseReason('user');
      }
    });
    this.resumeBtn?.addEventListener('click', () => {
      this.removePauseReason('user');
      this.removePauseReason('hidden');
      this.removePauseReason('blur');
    });
    this.pauseRestartBtn?.addEventListener('click', () => {
      this.pauseReasons.delete('user');
      this.pauseReasons.delete('hidden');
      this.pauseReasons.delete('blur');
      this.flow.reset();
      this.resetRun();
      this.syncPauseState();
      this.syncOverlays();
    });
    this.muteBtn?.addEventListener('click', () => {
      this.audio.toggleMuted();
      this.syncControlsUi();
    });
    this.pauseMuteBtn?.addEventListener('click', () => {
      this.audio.toggleMuted();
      this.syncControlsUi();
    });
    this.pauseHapticsBtn?.addEventListener('click', () => {
      this.haptics.toggle();
      this.syncControlsUi();
    });
    this.pauseDailyBtn?.addEventListener('click', () => {
      this.dailyMode = !this.dailyMode;
      this.bestDistance = this.storage.getJson<number>(this.pbStorageKey(), 0, isPositiveNumber);
      this.pauseReasons.delete('user');
      this.flow.reset();
      this.resetRun(this.dailyMode ? this.dailySeed : this.customSeed);
      this.syncPauseState();
      this.syncOverlays();
    });
  }

  private readonly onShortcutKeyDown = (event: KeyboardEvent) => {
    if (event.repeat) return;
    if (event.code === 'KeyP' || event.code === 'Escape') {
      if (this.flow.isDead()) return;
      if (this.pauseReasons.has('user')) {
        this.removePauseReason('user');
      } else {
        this.addPauseReason('user');
      }
    } else if (event.code === 'KeyM') {
      this.audio.toggleMuted();
      this.syncControlsUi();
    } else if (import.meta.env.DEV && event.code === 'Backquote') {
      if (this.tuningPanel) {
        this.tuningPanel.toggle();
      } else {
        void this.mountTuningPanel();
      }
    }
  };

  private readonly onDocVisibility = () => {
    if (!document.hidden && this.pauseReasons.has('hidden')) {
      // Returning from background leaves pause overlay cleanly resumable if user wants,
      // or remove 'hidden' if we want manual resume via 'user'. Keep 'user' so player
      // never gets ambushed by instant auto-resume after switching apps!
      this.pauseReasons.delete('hidden');
      this.pauseReasons.add('user');
      this.syncPauseState();
      this.syncOverlays();
    }
  };

  private readonly onContextLost = (event: Event) => {
    event.preventDefault();
    this.addPauseReason('contextlost');
  };

  private readonly onContextRestored = () => {
    this.removePauseReason('contextlost');
  };

  private addPauseReason(reason: PauseReason): void {
    this.pauseReasons.add(reason);
    this.syncPauseState();
    this.syncOverlays();
  }

  private removePauseReason(reason: PauseReason): void {
    this.pauseReasons.delete(reason);
    this.syncPauseState();
    this.syncOverlays();
  }

  private isPaused(): boolean {
    return this.pauseReasons.size > 0 || this.pausedForScreenshot;
  }

  private syncPauseState(): void {
    const paused = this.isPaused();
    this.adaptiveDpr.setSuspended(paused);
    this.input.setEnabled(!paused && this.loadingComplete);

    if (paused) {
      this.clearSlowMo();
      this.loop.pause();
      if (this.flow.isPlaying()) {
        this.flow.pause();
      }
    } else {
      this.loop.resume();
      if (this.flow.getState() === 'paused') {
        this.flow.resume();
      }
    }
  }

  private readonly handleResize = (): void => {
    const width = Math.max(1, this.canvas.clientWidth);
    const height = Math.max(1, this.canvas.clientHeight);
    resizeRenderer(this.renderer, this.adaptiveDpr.getMaxDpr());
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.leadTarget = this.computeLeadTarget(this.camera.aspect);
  };

  private computeLeadTarget(aspect: number): number {
    const visibleHeight =
      2 * CAMERA.distance * Math.tan(THREE.MathUtils.degToRad(CAMERA.fov / 2));
    const visibleWidth = visibleHeight * aspect;
    return THREE.MathUtils.clamp(
      visibleWidth * CAMERA.leadFraction,
      CAMERA.minLead,
      CAMERA.maxLead,
    );
  }

  private fixedUpdate(fixedDt: number): void {
    const actions = this.input.sample();
    this.lastJumpHeld = actions.jump.held;
    this.lastSlamHeld = actions.slam.held;

    if (this.isPaused()) {
      this.clearSlowMo();
      return;
    }

    if (this.secondWindBannerTimer > 0) {
      this.secondWindBannerTimer = Math.max(0, this.secondWindBannerTimer - fixedDt);
      if (this.secondWindBannerTimer === 0) {
        this.syncOverlays();
      }
    }
    if (this.goalToastTimer > 0) {
      this.goalToastTimer = Math.max(0, this.goalToastTimer - fixedDt);
      if (this.goalToastTimer === 0 && this.goalToastEl) {
        this.goalToastEl.classList.add('hidden');
      }
    }

    if (this.flow.isDead()) {
      this.clearSlowMo();
      if (actions.jump.down && this.flow.canRestart(performance.now())) {
        this.restartRun();
      }
      return;
    }

    if (!this.flow.isPlaying()) {
      this.clearSlowMo();
      return;
    }

    if (this.courseSim) {
      const result = this.courseSim.step(fixedDt, {
        jumpDown: actions.jump.down,
        jumpUp: actions.jump.up,
        jumpHeld: actions.jump.held,
        slamDown: actions.slam.down,
      });

      this.ghostRecorder.recordTick(
        this.fixedSteps,
        this.courseSim.player.x,
        this.courseSim.player.y,
      );

      if (result.jumped) {
        this.playerView.triggerJumpStretch(false);
        this.particles.emitBurst(this.courseSim.player.x, this.courseSim.player.y - 0.35, 5, PALETTE.white, 2.2, 0.14, 0.28);
        this.soundFx.play('jump');
        this.haptics.vibrate(10);
      }
      if (result.doubleJumped) {
        this.playerView.triggerJumpStretch(true);
        this.particles.emitBurst(this.courseSim.player.x, this.courseSim.player.y - 0.3, 6, PALETTE.mint, 2.4, 0.14, 0.28);
        this.soundFx.play('doubleJump');
        this.haptics.vibrate(10);
        this.handleGoalProgress('double-jumps', 1);
      }
      if (result.slammedLanded) {
        this.playerView.triggerLandSquash(true);
        this.particles.emitBurst(this.courseSim.player.x, this.courseSim.player.y - 0.35, 10, PALETTE.white, 3.2, 0.18, 0.36);
        this.soundFx.play('slam');
        this.haptics.vibrate(18);
        this.handleGoalProgress('slam-landings', 1);
      } else if (!this.wasGrounded && this.courseSim.player.grounded) {
        this.playerView.triggerLandSquash(false);
        this.particles.emitBurst(this.courseSim.player.x, this.courseSim.player.y - 0.35, 5, PALETTE.white, 2.0, 0.13, 0.26);
        this.soundFx.play('land');
      }
      this.wasGrounded = this.courseSim.player.grounded;

      if (result.bouncedSpring) this.soundFx.play('spring');
      if (result.bouncedBoost) this.soundFx.play('boost');
      if (result.checkmarksGained > 0) {
        this.commitCheckmarks();
        this.particles.emitBurst(this.courseSim.player.x, this.courseSim.player.y, 7, PALETTE.checkGold, 2.8, 0.14, 0.3);
        this.soundFx.play('checkmark');
        this.handleGoalProgress('collect-checkmarks', result.checkmarksGained);
      }
      if (result.smashedHazard) {
        this.particles.emitBurst(this.courseSim.player.x + 0.3, this.courseSim.player.y, 9, PALETTE.error, 3.4, 0.16, 0.32);
      }
      if (result.overdriveTriggered) {
        this.soundFx.play('overdrive');
      }
      if (result.checkpointClaimed) {
        this.soundFx.play('checkpoint');
        this.handleGoalProgress('claim-checkpoint', 1);
      }
      if (result.nearMissTriggered) {
        this.slowMoTimer = CONTENT.flow.slowMoDurationSec;
        this.loop.setTimeScale(CONTENT.flow.slowMoScale);
        this.soundFx.play('nearMiss');
        this.haptics.vibrate(14);
        this.handleGoalProgress('near-misses', 1);
      }
      this.handleGoalProgress('reach-distance', Math.floor(this.courseSim.player.x));
      if (result.died) {
        this.soundFx.play('death');
        this.haptics.vibrate([30, 30, 40]);
        this.enterDeathState();
        return;
      }
    } else {
      this.flatSim.step(
        fixedDt,
        {
          jumpDown: actions.jump.down,
          jumpUp: actions.jump.up,
          jumpHeld: actions.jump.held,
          slamDown: actions.slam.down,
        },
        WORLD.groundLevel,
      );
    }

    this.fixedSteps += 1;
    this.elapsed += fixedDt;
    this.syncHud();
  }

  private handleGoalProgress(
    kind: 'collect-checkmarks' | 'double-jumps' | 'reach-distance' | 'near-misses' | 'slam-landings' | 'claim-checkpoint',
    amount: number,
  ): void {
    const completed = this.dailyGoals.recordProgress(kind, amount);
    if (completed.length > 0 && this.goalToastEl) {
      this.goalToastEl.textContent = `Goal Complete: ${completed[0]}!`;
      this.goalToastEl.classList.remove('hidden');
      this.goalToastTimer = 2.0;
      this.soundFx.play('checkpoint');
    }
  }

  private commitCheckmarks(): void {
    if (!this.courseSim) return;
    const current = this.courseSim.getCheckmarksCollected();
    const delta = current - this.runCheckmarksCommitted;
    if (delta > 0) {
      this.runCheckmarksCommitted = current;
      this.totalCheckmarks += delta;
      this.storage.setJson(STORAGE_KEYS.checkmarks, this.totalCheckmarks);
    }
  }

  private clearSlowMo(): void {
    if (this.slowMoTimer > 0) {
      this.slowMoTimer = 0;
    }
    this.loop.setTimeScale(1);
  }

  private enterDeathState(): void {
    this.clearSlowMo();
    this.commitCheckmarks();

    const dist = Math.floor(this.activePlayer.x);
    const prevBest = this.bestDistance;
    if (this.courseSim) {
      this.ghostRecorder.finishRun(dist);
    }
    if (dist > prevBest) {
      this.bestDistance = dist;
      this.storage.setJson(this.pbStorageKey(), this.bestDistance);
    }

    this.flow.triggerDeath(performance.now());
    this.deathShakeTimer = this.reducedMotion ? 0 : 0.22;
    this.input.clear();
    this.lastJumpHeld = false;
    this.lastSlamHeld = false;
    this.syncOverlays(dist, prevBest);
  }

  private onSecondWindRespawn(): void {
    this.clearSlowMo();
    this.soundFx.resetCombo();
    this.playerView.resetScale();
    this.particles.clear();
    this.deathShakeTimer = 0;
    this.cameraShakeOffset.x = 0;
    this.cameraShakeOffset.y = 0;
    this.wasGrounded = true;
    this.input.clear();
    this.lastJumpHeld = false;
    this.lastSlamHeld = false;
    this.secondWindBannerTimer = 1.1;
    this.cameraYOffset = 0;
    this.leadCurrent = this.leadTarget;
    this.resetVisuals();
    this.syncOverlays();
  }

  private restartRun(): void {
    const startMs = performance.now();
    this.resetRun();
    this.flow.restart();
    this.lastRestartMs = Math.round((performance.now() - startMs) * 100) / 100;
    this.syncOverlays();
  }

  private render(alpha: number, rawFrameDt: number): void {
    if (this.slowMoTimer > 0 && !this.isPaused() && this.flow.isPlaying()) {
      this.slowMoTimer = Math.max(0, this.slowMoTimer - rawFrameDt);
      if (this.slowMoTimer === 0) {
        this.loop.setTimeScale(1);
      }
    }

    const perf = this.loop.getPerfMetrics();
    if (this.adaptiveDpr.sample(perf.fps, rawFrameDt)) {
      resizeRenderer(this.renderer, this.adaptiveDpr.getMaxDpr());
    }

    const sim = this.activePlayer;
    const renderAlpha = this.flow.isDead() ? 1 : alpha;
    const playerX = THREE.MathUtils.lerp(sim.prevX, sim.x, renderAlpha);
    const playerY = THREE.MathUtils.lerp(sim.prevY, sim.y, renderAlpha);
    this.renderedPlayerX = playerX;
    this.renderedPlayerY = playerY;

    const leadBlend =
      1 - Math.exp(-CAMERA.leadFollowLambda * Math.max(0, rawFrameDt));
    this.leadCurrent += (this.leadTarget - this.leadCurrent) * leadBlend;

    const targetYOffset =
      this.mode === 'course'
        ? THREE.MathUtils.clamp(
            Math.max(0, playerY - CAMERA.verticalFollowStartY) * CAMERA.verticalFollowFactor,
            0,
            CAMERA.maxVerticalOffset,
          )
        : 0;
    const yBlend =
      1 - Math.exp(-CAMERA.verticalFollowLambda * Math.max(0, rawFrameDt));
    this.cameraYOffset += (targetYOffset - this.cameraYOffset) * yBlend;

    // Death-only screen shake (0 during normal play)
    if (this.deathShakeTimer > 0 && !this.isPaused()) {
      this.deathShakeTimer = Math.max(0, this.deathShakeTimer - rawFrameDt);
      const intensity = (this.deathShakeTimer / 0.22) * 0.35;
      this.cameraShakeOffset.x = Math.sin(this.frame * 2.1) * intensity;
      this.cameraShakeOffset.y = Math.cos(this.frame * 2.7) * intensity;
    } else {
      this.cameraShakeOffset.x = 0;
      this.cameraShakeOffset.y = 0;
    }

    if (!this.isPaused()) {
      this.particles.update(rawFrameDt);
    }

    if (this.courseSim) {
      const ghost = this.ghostRecorder.samplePlayback(this.fixedSteps, renderAlpha);
      this.playerView.update(playerX, playerY, {
        overdrive: this.courseSim.isOverdriveActive(),
        postGrace: this.courseSim.isInOverdriveGrace(),
        simTime: this.courseSim.getSimTime(),
        supportY: this.courseSim.getSupportYUnderPlayer(),
        ghostX: ghost.x,
        ghostY: ghost.y,
        ghostVisible: ghost.visible,
        dt: this.isPaused() ? 0 : rawFrameDt,
      });
      this.worldView.updateCourse(
        this.courseSim.activeChunks,
        renderAlpha,
        this.courseSim.getSimTime(),
        this.bestDistance,
        playerX + this.leadCurrent,
      );
    } else {
      this.playerView.update(playerX, playerY);
      this.worldView.update(playerX + this.leadCurrent);
    }

    const cameraCenterX = playerX + this.leadCurrent;
    this.updateCamera(cameraCenterX, this.cameraYOffset);

    this.renderer.render(this.scene, this.camera);
    this.frame += 1;

    if (!this.loadingComplete) {
      this.loadingComplete = true;
      this.syncPauseState();
      this.onFirstFrame?.();
    }

    this.publishDiagnostics();
  }

  private updateCamera(centerX: number, yOffset: number): void {
    this.camera.position.set(
      centerX + this.cameraShakeOffset.x,
      CAMERA.height + yOffset + this.cameraShakeOffset.y,
      CAMERA.distance,
    );
    this.camera.lookAt(centerX, CAMERA.lookHeight + yOffset, 0);
  }

  private resetVisuals(): void {
    const sim = this.activePlayer;
    this.renderedPlayerX = sim.x;
    this.renderedPlayerY = sim.y;
    this.playerView.resetScale();
    if (this.courseSim) {
      const ghost = this.ghostRecorder.samplePlayback(0, 0);
      this.playerView.update(sim.x, sim.y, {
        overdrive: false,
        postGrace: false,
        simTime: 0,
        supportY: this.courseSim.getSupportYUnderPlayer(),
        ghostX: ghost.x,
        ghostY: ghost.y,
        ghostVisible: ghost.visible,
        dt: 0,
      });
      this.worldView.updateCourse(
        this.courseSim.activeChunks,
        1,
        0,
        this.bestDistance,
        sim.x + this.leadCurrent,
      );
    } else {
      this.playerView.update(sim.x, sim.y);
      this.worldView.update(sim.x + this.leadCurrent);
    }
    this.updateCamera(sim.x + this.leadCurrent, this.cameraYOffset);
  }

  private resetRun(seed?: number): void {
    this.clearSlowMo();
    this.soundFx.resetCombo();
    this.particles.clear();
    this.deathShakeTimer = 0;
    this.cameraShakeOffset.x = 0;
    this.cameraShakeOffset.y = 0;
    this.wasGrounded = true;
    this.forcedDeathReason = null;
    this.runCheckmarksCommitted = 0;
    this.fixedSteps = 0;
    this.elapsed = 0;
    if (this.courseSim) {
      this.courseSim.reset(seed);
      this.ghostRecorder.startRun(this.courseSim.getSeed());
    } else {
      this.flatSim.reset();
    }
    this.input.clear();
    this.leadCurrent = this.leadTarget;
    this.cameraYOffset = 0;
    this.lastJumpHeld = false;
    this.lastSlamHeld = false;
    this.secondWindBannerTimer = 0;
    this.resetVisuals();
    this.syncHud();
  }

  private syncHud(): void {
    if (!this.hudEl) return;
    this.hudEl.classList.toggle('hidden', this.mode === 'flat');
    if (this.mode === 'flat' || !this.courseSim) return;

    const dist = Math.max(0, Math.floor(this.courseSim.player.x));
    if (this.hudDistEl && dist !== this.lastHudDist) {
      this.lastHudDist = dist;
      this.hudDistEl.textContent = `${dist} u`;
    }
    const marks = this.courseSim.getCheckmarksCollected();
    if (this.hudMarksEl && marks !== this.lastHudMarks) {
      this.lastHudMarks = marks;
      this.hudMarksEl.textContent = String(marks);
    }
    const flow = this.courseSim.getFlowMultiplier();
    if (this.hudFlowEl && flow !== this.lastHudFlow) {
      this.lastHudFlow = flow;
      this.hudFlowEl.textContent = `${flow}×`;
    }
    const odActive = this.courseSim.isOverdriveActive();
    const pct = odActive
      ? 100
      : Math.round((this.courseSim.getOverdriveCharge() / CONTENT.overdrive.maxCharge) * 100);
    if (this.hudOverdriveFill && (pct !== this.lastHudOdPct || odActive !== this.lastHudOdActive)) {
      this.lastHudOdPct = pct;
      this.lastHudOdActive = odActive;
      this.hudOverdriveFill.style.width = `${pct}%`;
      this.hudOverdriveFill.classList.toggle('active', odActive);
    }
    if (this.hudDailyEl && this.dailyMode !== this.lastHudDaily) {
      this.lastHudDaily = this.dailyMode;
      this.hudDailyEl.classList.toggle('hidden', !this.dailyMode);
    }
  }

  private syncControlsUi(): void {
    const muted = this.audio.isMuted();
    if (this.muteIcoOn) this.muteIcoOn.classList.toggle('hidden', muted);
    if (this.muteIcoOff) this.muteIcoOff.classList.toggle('hidden', !muted);
    if (this.pauseMuteBtn) {
      this.pauseMuteBtn.textContent = muted ? 'Sound: Off' : 'Sound: On';
    }
    if (this.pauseHapticsBtn) {
      this.pauseHapticsBtn.textContent = this.haptics.isEnabled()
        ? 'Haptics: On'
        : 'Haptics: Off';
    }
    if (this.pauseDailyBtn) {
      this.pauseDailyBtn.textContent = this.dailyMode
        ? 'Daily Seed: On (restarts run)'
        : 'Daily Seed: Off (restarts run)';
    }
    const skinKey = `${this.totalCheckmarks}:${this.selectedSkin.id}`;
    if (skinKey !== this.lastSkinUiKey) {
      this.lastSkinUiKey = skinKey;
      if (this.skinStatusEl) {
        this.skinStatusEl.textContent = `Skins (${this.totalCheckmarks} ✓): ${this.selectedSkin.name}`;
      }
      if (this.skinPickerEl) {
        this.skinPickerEl.innerHTML = '';
        for (const skin of SKINS) {
          const unlocked = isSkinUnlocked(skin, this.totalCheckmarks);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `skin-swatch${skin.id === this.selectedSkin.id ? ' selected' : ''}${unlocked ? '' : ' locked'}`;
          btn.style.background = skin.bodyHex;
          btn.setAttribute('data-ui-control', '');
          btn.setAttribute('data-skin-id', skin.id);
          btn.setAttribute(
            'aria-label',
            unlocked ? `${skin.name}` : `${skin.name} (unlocks at ${skin.requiredCheckmarks} checkmarks)`,
          );
          btn.disabled = !unlocked;
          btn.addEventListener('click', () => {
            this.selectedSkin = getSkinById(skin.id);
            saveSelectedSkin(this.storage, this.selectedSkin.id);
            this.playerView.setSkin(this.selectedSkin);
            this.syncControlsUi();
          });
          this.skinPickerEl.appendChild(btn);
        }
      }
    }

    const goals = this.dailyGoals.getGoals();
    const goalsKey = goals.map((g) => `${g.def.id}:${g.progress}:${g.completed}`).join('|');
    if (goalsKey !== this.lastGoalsUiKey) {
      this.lastGoalsUiKey = goalsKey;
      for (const container of [this.pauseGoalsEl, this.deathGoalsEl]) {
        if (!container) continue;
        container.innerHTML = '';
        for (const g of goals) {
          const row = document.createElement('div');
          row.className = `goal-row${g.completed ? ' done' : ''}`;
          const labelSpan = document.createElement('span');
          labelSpan.textContent = g.def.label;
          const progSpan = document.createElement('span');
          progSpan.textContent = g.completed ? '✓' : `${g.progress}/${g.def.target}`;
          row.append(labelSpan, progSpan);
          container.appendChild(row);
        }
      }
    }
  }

  private formatDeathReason(reason: DeathReason | null): string {
    switch (reason) {
      case 'wall':
        return 'Hit a window edge';
      case 'error-popup':
        return 'Hit an error pop-up';
      case 'loading-circle':
        return 'Hit a loading circle';
      case 'swinging-cursor':
        return 'Hit a swinging cursor';
      default:
        return 'Fell into the gap';
    }
  }

  private syncOverlays(dist = 0, prevBest = this.bestDistance): void {
    const portrait = this.pauseReasons.has('portrait');
    if (this.rotateOverlay) {
      this.rotateOverlay.classList.toggle('hidden', !portrait);
    }
    if (this.pauseOverlay) {
      const showPause = !portrait && this.isPaused() && !this.pausedForScreenshot && !this.flow.isDead();
      this.pauseOverlay.classList.toggle('hidden', !showPause);
    }
    if (this.deathOverlay) {
      const dead = !portrait && this.flow.isDead();
      this.deathOverlay.classList.toggle('hidden', !dead);
      if (dead) {
        if (this.deathReasonEl) {
          const reason = this.forcedDeathReason ?? this.courseSim?.getLastDeathReason() ?? 'pit';
          this.deathReasonEl.textContent = this.formatDeathReason(reason);
        }
        if (this.deathBestEl) {
          if (dist > prevBest) {
            this.deathBestEl.textContent = `New Best! (${dist} u)`;
          } else {
            this.deathBestEl.textContent = `${Math.max(0, prevBest - dist)} u to Best (${prevBest} u)`;
          }
        }
      }
    }
    if (this.secondWindBanner) {
      this.secondWindBanner.classList.toggle('hidden', this.secondWindBannerTimer <= 0);
    }
    this.syncControlsUi();
    this.syncHud();
  }

  private installTestHooks(): void {
    window.__THREE_GAME_TEST_HOOKS__ = {
      setState: (name: string) => {
        if (name !== 'playing') {
          throw new Error(`Unknown state: ${name}`);
        }
        this.pausedForScreenshot = false;
        this.pauseReasons.delete('user');
        this.pauseReasons.delete('hidden');
        this.pauseReasons.delete('blur');
        this.flow.reset();
        this.resetRun();
        this.syncPauseState();
        this.syncOverlays();
        this.publishDiagnostics();
        return { state: name };
      },
      setPausedForScreenshot: (paused: boolean) => {
        this.pausedForScreenshot = paused;
        this.syncPauseState();
      },
      setSeed: (seed: number) => {
        this.customSeed = seed;
        this.flow.reset();
        this.resetRun(seed);
        this.syncOverlays();
        this.publishDiagnostics();
      },
      forceDeath: (reason: DeathReason = 'pit') => {
        if (!this.courseSim) {
          this.forcedDeathReason = reason;
          this.enterDeathState();
          this.publishDiagnostics();
          return;
        }
        if (this.courseSim.getHasSecondWindCharge()) {
          this.courseSim.player.y = PHYSICS.pitFallY - 1;
          const res = this.courseSim.step(1 / PHYSICS.fixedHz, {
            jumpDown: false,
            jumpUp: false,
            jumpHeld: false,
            slamDown: false,
          });
          if (res.died) this.enterDeathState();
        } else {
          this.forcedDeathReason = reason;
          this.enterDeathState();
        }
        this.publishDiagnostics();
      },
      teleportToCheckpoint: () => {
        if (!this.courseSim) {
          throw new Error('teleportToCheckpoint requires course mode');
        }
        let guard = 0;
        const idle = { jumpDown: false, jumpUp: false, jumpHeld: false, slamDown: false };
        while (!this.courseSim.getHasSecondWindCharge() && guard < 1000) {
          const cp = this.courseSim.activeChunks.find((c) => c.hasCheckpoint && !c.checkpointClaimed);
          if (cp) {
            this.courseSim.player.snapPosition(
              cp.checkpointFlagX + 0.2,
              cp.checkpointFlagY + this.courseSim.player.halfHeight,
            );
          } else {
            const last = this.courseSim.activeChunks[this.courseSim.activeChunks.length - 1];
            this.courseSim.player.snapPosition(
              last.startX + 2,
              (last.def?.entryY ?? 0) + this.courseSim.player.halfHeight,
            );
          }
          this.courseSim.step(1 / PHYSICS.fixedHz, idle);
          guard += 1;
        }
        this.cameraYOffset = 0;
        this.resetVisuals();
        this.publishDiagnostics();
        return {
          x: this.courseSim.player.x,
          y: this.courseSim.player.y,
          hasSecondWindCharge: this.courseSim.getHasSecondWindCharge(),
        };
      },
    };
  }

  private publishDiagnostics(): void {
    const info = this.renderer.info;
    const sim = this.activePlayer;
    window.__THREE_GAME_DIAGNOSTICS__ = {
      frame: this.frame,
      elapsed: this.elapsed,
      fixedSteps: this.fixedSteps,
      paused: this.isPaused(),
      pauseReasons: Array.from(this.pauseReasons),
      portraitPaused: this.pauseReasons.has('portrait'),
      loadingComplete: this.loadingComplete,
      audioUnlocked: this.audio.isUnlocked(),
      muted: this.audio.isMuted(),
      hapticsEnabled: this.haptics.isEnabled(),
      mode: this.mode,
      flowState: this.flow.getState(),
      seed: this.courseSim?.getSeed() ?? 0,
      dailyMode: this.dailyMode,
      dailyDateKey: this.dailyDateKey,
      deathReason: this.forcedDeathReason ?? this.courseSim?.getLastDeathReason() ?? null,
      secondWindCharge: this.courseSim?.getHasSecondWindCharge() ?? false,
      secondWindCount: this.courseSim?.getSecondWindCount() ?? 0,
      activeChunks: this.courseSim?.activeChunks.length ?? 0,
      poolActive: this.courseSim?.chunkPool.activeCount ?? 0,
      poolCapacity: this.courseSim?.chunkPool.capacity ?? 0,
      lastRestartMs: this.lastRestartMs,
      score: this.courseSim?.getScore() ?? 0,
      distance: Math.max(0, Math.floor(sim.x)),
      bestDistance: this.bestDistance,
      checkmarks: this.courseSim?.getCheckmarksCollected() ?? 0,
      totalCheckmarks: this.totalCheckmarks,
      flowMultiplier: this.courseSim?.getFlowMultiplier() ?? 1,
      nearMissCount: this.courseSim?.getNearMissCount() ?? 0,
      overdriveCharge: this.courseSim?.getOverdriveCharge() ?? 0,
      overdriveActive: this.courseSim?.isOverdriveActive() ?? false,
      ghostActive: this.ghostRecorder.hasPlayback(),
      slowMoActive: this.slowMoTimer > 0,
      selectedSkin: this.selectedSkin.id,
      cameraShakeOffset: {
        x: this.cameraShakeOffset.x,
        y: this.cameraShakeOffset.y,
      },
      debugPanelOpen: this.tuningPanel?.isOpen() ?? false,
      dailyGoals: this.dailyGoals.getGoals().map((g) => ({
        id: g.def.id,
        label: g.def.label,
        progress: g.progress,
        target: g.def.target,
        completed: g.completed,
      })),
      player: {
        x: this.renderedPlayerX,
        y: this.renderedPlayerY,
        vx: sim.vx,
        vy: sim.vy,
        boostVx: sim.boostVx,
        grounded: sim.grounded,
        airJumpsLeft: sim.airJumpsLeft,
        coyoteTimer: sim.coyoteTimer,
        bufferTimer: sim.bufferTimer,
        jumpCutApplied: sim.jumpCutApplied,
        slamming: sim.slamming,
        justSlammed: sim.justSlammed,
      },
      input: {
        jumpHeld: this.lastJumpHeld,
        slamHeld: this.lastSlamHeld,
      },
      camera: {
        x: this.camera.position.x,
        baseX: this.renderedPlayerX,
        y: this.camera.position.y,
        z: this.camera.position.z,
        lead: this.leadCurrent,
        leadTarget: this.leadTarget,
      },
      world: {
        centerX: this.worldView.group.position.x,
        seamSpacing: WORLD.seamSpacing,
      },
      perf: this.loop.getPerfMetrics(),
      renderer: {
        calls: info.render.calls,
        triangles: info.render.triangles,
        geometries: info.memory.geometries,
        textures: info.memory.textures,
      },
      canvas: {
        clientWidth: this.canvas.clientWidth,
        clientHeight: this.canvas.clientHeight,
        width: this.canvas.width,
        height: this.canvas.height,
        dpr: this.renderer.getPixelRatio(),
      },
    };
  }
}
