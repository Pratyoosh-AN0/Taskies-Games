import { FixedLoop, SafeStorage } from '@shell/headless';
import { GestureGuards, Haptics, OrientationGate } from '@shell/platform';
import { createRenderer, resizeRenderer } from '@shell/three';
import { ART } from '../view/look/artDirection';
import * as THREE from 'three';
import { SoundFx } from '../audio/SoundFx';
import { REBUILD_BUDGET } from '../data/city';
import { PALETTE, PLAYER, SOLVER } from '../data/physics';
import { RUN, STARS, dailyDateKey, dailySeedFromDate } from '../data/run';
import { PHASE5_TOOLS, getToolSpec, type ToolId } from '../data/tools';
import { TouchControls } from '../input/TouchControls';
import { CitySim, type SimEvent } from '../sim/CitySim';
import { CityView } from '../view/CityView';
import { ViewmodelView } from '../view/ViewmodelView';

interface SeedRecord {
  bestScore: number;
  bestStars: number;
  updatedAt: number;
}

type SeedRecordMap = Record<string, SeedRecord>;

interface GameSettings {
  sensitivity: number;
  aimAssist: boolean;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isNumber(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

function isBoolean(v: unknown): v is boolean {
  return typeof v === 'boolean';
}

function isSettings(v: unknown): v is GameSettings {
  return isRecord(v) && isNumber(v.sensitivity) && isBoolean(v.aimAssist);
}

function isSeedRecordMap(v: unknown): v is SeedRecordMap {
  if (!isRecord(v)) return false;
  for (const val of Object.values(v)) {
    if (!isRecord(val)) return false;
    if (!isNumber(val.bestScore) || !isNumber(val.bestStars)) return false;
  }
  return true;
}

function isDailyRecord(v: unknown): v is { bestScore: number; bestStars: number } {
  return isRecord(v) && isNumber(v.bestScore) && isNumber(v.bestStars);
}

function generateRandomSixDigitSeed(): number {
  return 100000 + Math.floor(Math.random() * 900000);
}

function syncUrlSeed(seed: number): void {
  const url = new URL(window.location.href);
  url.searchParams.delete('daily');
  url.searchParams.set('seed', String(seed));
  window.history.replaceState(null, '', url.toString());
}

function readUrlParams(): { seed: number; isDaily: boolean; mobile: boolean; slice: boolean } {
  const params = new URLSearchParams(window.location.search);
  const isDaily = params.get('daily') === '1';
  let seed = 1;
  if (isDaily) {
    seed = dailySeedFromDate(dailyDateKey());
  } else {
    const raw = params.get('seed');
    if (raw === 'random') {
      seed = generateRandomSixDigitSeed();
      syncUrlSeed(seed);
    } else if (raw) {
      const n = Math.floor(Math.abs(Number(raw))) >>> 0;
      if (Number.isFinite(n) && n > 0) seed = n;
    }
  }
  let mobile = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  if (params.get('mobile') === '1') mobile = true;
  if (params.get('mobile') === '0') mobile = false;

  const slice = params.get('mode') === 'slice';
  return { seed, isDaily, mobile, slice };
}

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly sim: CitySim;
  private readonly view: CityView;
  private readonly viewmodel: ViewmodelView;
  private readonly loop: FixedLoop;
  private readonly sfx = new SoundFx();
  private readonly storage = new SafeStorage();
  private readonly haptics: Haptics;
  private readonly orientationGate: OrientationGate;
  private readonly gestureGuards: GestureGuards;
  private readonly touchControls: TouchControls;
  private readonly mobileProfile: boolean;
  private readonly reducedMotion: boolean;
  private isDaily: boolean;

  private readonly crosshairEl: HTMLElement;
  private readonly timerValueEl: HTMLElement;
  private readonly timerPillEl: HTMLElement;
  private readonly scoreValueEl: HTMLElement;
  private readonly comboValueEl: HTMLElement;
  private readonly meterFillEl: HTMLElement;
  private readonly meterNextEl: HTMLElement;
  private readonly demoPctEl: HTMLElement;
  private readonly toolNameEl: HTMLElement;
  private readonly toolPillEl: HTMLButtonElement;
  private readonly modeBadgeEl: HTMLElement;
  private readonly seedValueEl: HTMLElement;
  private readonly cellsCountEl: HTMLElement;
  private readonly chunksCountEl: HTMLElement;
  private readonly topplesCountEl: HTMLElement;
  private readonly muteBtnEl: HTMLButtonElement;
  private readonly pauseBtnEl: HTMLButtonElement;
  private readonly muteLabelEl: HTMLElement;
  private readonly cueBannerEl: HTMLElement;
  private readonly chargeRingEl: HTMLElement;
  private readonly lockOverlayEl: HTMLElement;
  private readonly rotateOverlayEl: HTMLElement;
  private readonly portraitContinueBtn: HTMLButtonElement;
  private readonly touchControlsEl: HTMLElement;
  private readonly wipeOverlayEl: HTMLElement;
  private readonly resumeBtn: HTMLButtonElement;

  private readonly seedInputEl: HTMLInputElement;
  private readonly loadSeedBtn: HTMLButtonElement;
  private readonly randomSeedBtn: HTMLButtonElement;
  private readonly copySeedBtn: HTMLButtonElement;
  private readonly sensSliderEl: HTMLInputElement;
  private readonly aimAssistBtn: HTMLButtonElement;
  private readonly vibrateBtn: HTMLButtonElement;
  private readonly overlayMuteBtn: HTMLButtonElement;

  private readonly resultsOverlayEl: HTMLElement;
  private readonly resultsTitleEl: HTMLElement;
  private readonly resultsStarsEl: HTMLElement;
  private readonly resultsNextStarEl: HTMLElement;
  private readonly resScoreEl: HTMLElement;
  private readonly resBestEl: HTMLElement;
  private readonly resDemoEl: HTMLElement;
  private readonly resToppledEl: HTMLElement;
  private readonly resSurgicalEl: HTMLElement;
  private readonly resTotalStarsEl: HTMLElement;
  private readonly resSeedLabelEl: HTMLElement;
  private readonly resCopySeedBtn: HTMLButtonElement;
  private readonly retryBtn: HTMLButtonElement;
  private readonly newCityBtn: HTMLButtonElement;
  private readonly dailyBtn: HTMLButtonElement;

  private readonly keys = new Set<string>();
  private readonly simEvents: SimEvent[] = [];
  private readonly slowMoToppledIds = new Set<number>();

  private pointerLocked = false;
  private paused = true;
  private portraitPaused = false;
  private allowPortrait = false;
  private resultsShown = false;
  private resultsOpenedAtMs = 0;
  private frameCount = 0;
  private cueTimer = 0;
  private wipeTimer = 0;
  private towerBInitialCells = 0;
  private bestScore = 0;
  private totalStars = 0;
  private lastUnlockedCount = 1;
  private settings: GameSettings = { sensitivity: 1.0, aimAssist: true };

  // Hit-stop & slow-mo wall-clock timers + cooldowns
  private lastFrameTimeMs = 0;
  private hitStopTimer = 0;
  private lastHitStopMs = -1000;
  private slowMoTimer = 0;
  private lastSlowMoMs = -10_000;
  private crosshairRecoilTimer = 0;
  private crosshairFlashTimer = 0;
  private lastMoveSpeed = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const cfg = readUrlParams();
    this.mobileProfile = cfg.mobile;
    this.isDaily = cfg.isDaily;
    this.reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    this.renderer = createRenderer(canvas, {
      antialias: !this.mobileProfile,
      shadows: !this.mobileProfile,
      toneMapping: THREE.NeutralToneMapping,
      toneMappingExposure: ART.exposure,
    });
    this.renderer.setClearColor(PALETTE.skyHex, 1);

    this.sim = new CitySim({
      seed: cfg.seed,
      isMobile: this.mobileProfile,
      sliceMode: cfg.slice,
    });
    this.sim.run.paused = true;
    this.view = new CityView(this.mobileProfile);
    this.viewmodel = new ViewmodelView();
    this.view.rebuildStaticCity(this.sim);
    this.towerBInitialCells = this.sim.buildings[1]?.solidCount ?? 0;
    this.lastUnlockedCount = this.sim.run.unlockedTools.size;

    const muted = this.storage.getJson(`${RUN.storagePrefix}muted`, false, isBoolean);
    this.sfx.setMuted(muted);
    this.bestScore = this.storage.getJson(`${RUN.storagePrefix}best`, 0, isNumber);
    this.totalStars = this.storage.getJson(`${RUN.storagePrefix}totalStars`, 0, isNumber);
    this.settings = this.storage.getJson(
      `${RUN.storagePrefix}settings`,
      { sensitivity: 1.0, aimAssist: true },
      isSettings,
    );
    this.haptics = new Haptics({
      storage: this.storage,
      storageKey: `${RUN.storagePrefix}haptics`,
    });

    this.crosshairEl = document.getElementById('crosshair')!;
    this.timerValueEl = document.getElementById('timer-value')!;
    this.timerPillEl = this.timerValueEl.closest('.hud-timer') as HTMLElement;
    this.scoreValueEl = document.getElementById('score-value')!;
    this.comboValueEl = document.getElementById('combo-value')!;
    this.meterFillEl = document.getElementById('meter-fill')!;
    this.meterNextEl = document.getElementById('meter-next')!;
    this.demoPctEl = document.getElementById('demo-pct')!;
    this.toolNameEl = document.getElementById('tool-name')!;
    this.toolPillEl = document.getElementById('tool-pill') as HTMLButtonElement;
    this.modeBadgeEl = document.getElementById('mode-badge')!;
    this.seedValueEl = document.getElementById('seed-value')!;
    this.cellsCountEl = document.getElementById('cells-count')!;
    this.chunksCountEl = document.getElementById('chunks-count')!;
    this.topplesCountEl = document.getElementById('topples-count')!;
    this.muteBtnEl = document.getElementById('mute-btn') as HTMLButtonElement;
    this.pauseBtnEl = document.getElementById('pause-btn') as HTMLButtonElement;
    this.muteLabelEl = document.getElementById('mute-label')!;
    this.cueBannerEl = document.getElementById('cue-banner')!;
    this.chargeRingEl = document.getElementById('charge-ring')!;
    this.lockOverlayEl = document.getElementById('lock-overlay')!;
    this.rotateOverlayEl = document.getElementById('rotate-overlay')!;
    this.portraitContinueBtn = document.getElementById('portrait-continue-btn') as HTMLButtonElement;
    this.touchControlsEl = document.getElementById('touch-controls')!;
    this.wipeOverlayEl = document.getElementById('wipe-overlay')!;
    this.resumeBtn = document.getElementById('resume-btn') as HTMLButtonElement;

    this.seedInputEl = document.getElementById('seed-input') as HTMLInputElement;
    this.loadSeedBtn = document.getElementById('load-seed-btn') as HTMLButtonElement;
    this.randomSeedBtn = document.getElementById('random-seed-btn') as HTMLButtonElement;
    this.copySeedBtn = document.getElementById('copy-seed-btn') as HTMLButtonElement;
    this.sensSliderEl = document.getElementById('sens-slider') as HTMLInputElement;
    this.aimAssistBtn = document.getElementById('aim-assist-btn') as HTMLButtonElement;
    this.vibrateBtn = document.getElementById('vibrate-btn') as HTMLButtonElement;
    this.overlayMuteBtn = document.getElementById('overlay-mute-btn') as HTMLButtonElement;

    this.resultsOverlayEl = document.getElementById('results-overlay')!;
    this.resultsTitleEl = document.getElementById('results-title')!;
    this.resultsStarsEl = document.getElementById('results-stars')!;
    this.resultsNextStarEl = document.getElementById('results-next-star')!;
    this.resScoreEl = document.getElementById('res-score')!;
    this.resBestEl = document.getElementById('res-best')!;
    this.resDemoEl = document.getElementById('res-demo')!;
    this.resToppledEl = document.getElementById('res-toppled')!;
    this.resSurgicalEl = document.getElementById('res-surgical')!;
    this.resTotalStarsEl = document.getElementById('res-total-stars')!;
    this.resSeedLabelEl = document.getElementById('res-seed-label')!;
    this.resCopySeedBtn = document.getElementById('res-copy-seed-btn') as HTMLButtonElement;
    this.retryBtn = document.getElementById('retry-btn') as HTMLButtonElement;
    this.newCityBtn = document.getElementById('new-city-btn') as HTMLButtonElement;
    this.dailyBtn = document.getElementById('daily-btn') as HTMLButtonElement;

    this.touchControlsEl.classList.toggle('hidden', !this.mobileProfile);

    const appEl = document.getElementById('app')!;
    this.gestureGuards = new GestureGuards(appEl);
    this.touchControls = new TouchControls(appEl, {
      onFireDown: () => {
        this.sfx.unlock();
        if (this.paused || this.portraitPaused || this.resultsShown) return;
        const spec = getToolSpec(this.sim.player.toolId);
        if (spec.isContinuous) {
          this.sim.player.streamingFlame = true;
        } else if (spec.chargeMaxSec > 0) {
          this.sim.player.beginCharge();
        } else {
          this.fireWithAimAssist(0);
        }
      },
      onFireUp: () => {
        this.sim.player.streamingFlame = false;
        if (!this.sim.player.charging) return;
        const norm = this.sim.player.releaseCharge();
        if (!this.paused && !this.portraitPaused && !this.resultsShown) {
          this.fireWithAimAssist(norm);
        }
      },
    });

    this.loop = new FixedLoop(
      (dt) => this.fixedStep(dt),
      () => this.renderFrame(),
      { fixedHz: SOLVER.fixedHz },
    );

    this.orientationGate = new OrientationGate({
      onPortraitChange: (isPortrait) => {
        this.handleOrientationChange(isPortrait);
      },
    });
    this.handleOrientationChange(this.orientationGate.isPortrait());

    this.bindEvents();
    this.syncSettingsUi();
    this.fitViewport(true);
    this.syncHud();
    this.exposeTestHooks();
    this.publishDiagnostics();
  }

  start(): void {
    this.lastFrameTimeMs = performance.now();
    this.loop.start();
  }

  dispose(): void {
    this.loop.stop();
    this.orientationGate.dispose();
    this.gestureGuards.dispose();
    this.touchControls.dispose();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('pagehide', this.onLifecyclePause);
    window.removeEventListener('blur', this.onLifecyclePause);
    document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.removeEventListener('pointerdown', this.onCanvasPointerDown);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerUp);
    window.removeEventListener('pointerdown', this.onFirstGesture);
    window.removeEventListener('touchstart', this.onFirstGesture);
    window.removeEventListener('mousemove', this.onMouseMove);
    this.resumeBtn.removeEventListener('click', this.onResumeClick);
    this.portraitContinueBtn.removeEventListener('click', this.onPortraitContinueClick);
    this.toolPillEl.removeEventListener('click', this.onToolPillClick);
    this.muteBtnEl.removeEventListener('click', this.onMuteClick);
    this.pauseBtnEl.removeEventListener('click', this.onPauseClick);
    this.overlayMuteBtn.removeEventListener('click', this.onMuteClick);
    this.retryBtn.removeEventListener('click', this.onRetryClick);
    this.newCityBtn.removeEventListener('click', this.onNewCityClick);
    this.dailyBtn.removeEventListener('click', this.onDailyClick);
    this.loadSeedBtn.removeEventListener('click', this.onLoadSeedClick);
    this.copySeedBtn.removeEventListener('click', this.onCopySeedClick);
    this.resCopySeedBtn.removeEventListener('click', this.onCopySeedClick);
    this.sensSliderEl.removeEventListener('input', this.onSensInput);
    this.aimAssistBtn.removeEventListener('click', this.onAimAssistClick);
    this.vibrateBtn.removeEventListener('click', this.onVibrateClick);
    this.viewmodel.dispose();
    this.view.dispose();
    this.renderer.dispose();
  }

  private handleOrientationChange(isPortrait: boolean): void {
    const gateActive = this.mobileProfile && isPortrait && !this.allowPortrait;
    this.portraitPaused = gateActive;
    this.rotateOverlayEl.classList.toggle('hidden', !gateActive);
    if (gateActive) {
      this.sim.run.paused = true;
      this.sim.player.cancelActiveActions();
      this.touchControls.releaseAll();
      this.resetTimeEffects();
    } else if (!this.paused && !this.resultsShown) {
      this.sim.run.paused = false;
    }
    this.publishDiagnostics();
  }

  private resetTimeEffects(): void {
    this.hitStopTimer = 0;
    this.slowMoTimer = 0;
    this.loop?.setTimeScale(1);
    this.view.setFovPunch(0);
  }

  private triggerHitStop(durationSec = 0.035): void {
    const now = performance.now();
    if (now - this.lastHitStopMs < 200) return;
    this.lastHitStopMs = now;
    this.hitStopTimer = Math.max(this.hitStopTimer, durationSec);
    this.loop.setTimeScale(0);
  }

  private triggerSlowMo(buildingId: number): void {
    if (this.reducedMotion) return;
    if (this.slowMoToppledIds.has(buildingId)) return;
    const now = performance.now();
    if (now - this.lastSlowMoMs < 4500) return;
    this.slowMoToppledIds.add(buildingId);
    this.lastSlowMoMs = now;
    this.slowMoTimer = 1.1;
    if (this.hitStopTimer <= 0) {
      this.loop.setTimeScale(0.5);
    }
    this.view.setFovPunch(6);
  }

  private fireWithAimAssist(chargeNorm: number): boolean {
    if (this.settings.aimAssist && this.mobileProfile) {
      // Soft-snap within ~6 deg toward nearest solid building or active prop
      const eyeY = this.sim.player.eyeY;
      const cosP = Math.cos(this.sim.player.pitch);
      const fwdX = -Math.sin(this.sim.player.yaw) * cosP;
      const fwdY = Math.sin(this.sim.player.pitch);
      const fwdZ = -Math.cos(this.sim.player.yaw) * cosP;
      let bestDot = Math.cos(0.11); // ~6.3 deg
      let bestYaw = this.sim.player.yaw;
      let bestPitch = this.sim.player.pitch;

      for (let i = 0; i < this.sim.props.activeCount; i += 1) {
        const p = this.sim.props.props[i];
        if (!p.active) continue;
        const dx = p.x - this.sim.player.x;
        const dy = p.y - eyeY;
        const dz = p.z - this.sim.player.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 0.8 || dist > 26) continue;
        const dot = (dx * fwdX + dy * fwdY + dz * fwdZ) / dist;
        if (dot > bestDot) {
          bestDot = dot;
          const horiz = Math.max(0.001, Math.hypot(dx, dz));
          bestYaw = Math.atan2(-dx, -dz);
          bestPitch = Math.atan2(dy, horiz);
        }
      }
      this.sim.player.yaw = bestYaw;
      this.sim.player.pitch = Math.max(-PLAYER.maxPitchRad, Math.min(PLAYER.maxPitchRad, bestPitch));
    }

    const spec = getToolSpec(this.sim.player.toolId);
    this.sfx.playSwing(spec.tier >= 3);
    const ok = this.sim.usePrimaryTool(chargeNorm);
    if (ok) {
      this.crosshairRecoilTimer = 0.08;
      if (spec.isProjectile || spec.isThrowable) {
        this.viewmodel.triggerRecoil();
      } else {
        this.viewmodel.triggerSwing();
      }
    }
    this.processSimEvents();
    return ok;
  }

  private requestPlayStart(): void {
    if (this.resultsShown || this.portraitPaused) return;
    this.sfx.unlock();
    this.paused = false;
    this.sim.run.paused = false;
    this.lockOverlayEl.classList.add('hidden');

    if (this.mobileProfile) return;
    try {
      const maybePromise = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {});
      }
    } catch {
      // Ignore Pointer Lock denial
    }
  }

  private pauseGame(showOverlay = true): void {
    this.paused = true;
    this.sim.run.paused = true;
    this.sim.player.cancelActiveActions();
    this.touchControls.releaseAll();
    this.resetTimeEffects();
    this.keys.clear();
    if (document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
    if (showOverlay && !this.resultsShown && !this.portraitPaused) {
      this.lockOverlayEl.classList.remove('hidden');
    }
    this.syncHud();
    this.publishDiagnostics();
  }

  private fixedStep(dt: number): void {
    if (this.wipeTimer > 0) {
      this.wipeTimer = Math.max(0, this.wipeTimer - dt);
      if (this.wipeTimer <= REBUILD_BUDGET.wipeDurationSec * 0.5) {
        this.wipeOverlayEl.classList.remove('active');
      }
      if (this.wipeTimer === 0) {
        this.wipeOverlayEl.classList.add('hidden');
      }
    }

    const effectivePaused = this.paused || this.portraitPaused || this.wipeTimer > 0;
    this.sim.run.paused = effectivePaused;
    if (effectivePaused) return;

    if (!this.resultsShown) {
      // Combine keyboard + touch controls
      const look = this.touchControls.consumeLookDelta();
      if (look.dx !== 0 || look.dy !== 0) {
        const sens = PLAYER.lookSensitivity * 1.65 * this.settings.sensitivity;
        this.sim.player.yaw -= look.dx * sens;
        this.sim.player.pitch = Math.max(
          -PLAYER.maxPitchRad,
          Math.min(PLAYER.maxPitchRad, this.sim.player.pitch - look.dy * sens),
        );
      }

      const keyFwd =
        (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
        (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
      const keyRight =
        (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) -
        (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);
      const fwd = Math.max(-1, Math.min(1, keyFwd + this.touchControls.moveForward));
      const right = Math.max(-1, Math.min(1, keyRight + this.touchControls.moveRight));
      const jump = this.keys.has('Space') || this.touchControls.jumpPressed;
      this.lastMoveSpeed = Math.hypot(fwd, right) * PLAYER.moveSpeed;

      this.sim.step(dt, fwd, right, jump);
      this.processSimEvents();

      if (this.sim.run.unlockedTools.size > this.lastUnlockedCount) {
        this.lastUnlockedCount = this.sim.run.unlockedTools.size;
        this.sfx.playUnlock(this.sim.run.comboMult);
      }

      if (this.sim.run.ended && !this.resultsShown) {
        this.openResultsScreen();
      }
    }

    if (this.cueTimer > 0) {
      this.cueTimer = Math.max(0, this.cueTimer - dt);
      if (this.cueTimer === 0) {
        this.cueBannerEl.classList.add('hidden');
      }
    }
  }

  private openResultsScreen(): void {
    this.resultsShown = true;
    this.resultsOpenedAtMs = performance.now();
    this.sim.player.cancelActiveActions();
    this.touchControls.releaseAll();
    this.resetTimeEffects();
    this.keys.clear();

    try {
      if (document.pointerLockElement) {
        document.exitPointerLock();
      }
    } catch {
      // Ignore exitPointerLock errors
    }

    this.sfx.playFinish();
    const summary = this.sim.run.getSummary();

    if (summary.score > this.bestScore) {
      this.bestScore = summary.score;
      this.storage.setJson(`${RUN.storagePrefix}best`, this.bestScore);
    }

    let displayBest = this.bestScore;
    if (this.isDaily) {
      const dKey = `${RUN.storagePrefix}dailyBest:${dailyDateKey()}`;
      const prevDaily = this.storage.getJson(
        dKey,
        { bestScore: 0, bestStars: 0 },
        isDailyRecord,
      );
      const nextBestScore = Math.max(prevDaily.bestScore, summary.score);
      const nextBestStars = Math.max(prevDaily.bestStars, summary.stars);
      const starDelta = Math.max(0, summary.stars - prevDaily.bestStars);
      if (starDelta > 0) {
        this.totalStars += starDelta;
        this.storage.setJson(`${RUN.storagePrefix}totalStars`, this.totalStars);
      }
      this.storage.setJson(dKey, { bestScore: nextBestScore, bestStars: nextBestStars });
      displayBest = nextBestScore;
    } else {
      const seeds = this.storage.getJson<SeedRecordMap>(
        `${RUN.storagePrefix}seeds`,
        {},
        isSeedRecordMap,
      );
      const key = String(this.sim.seed);
      const prev = seeds[key] ?? { bestScore: 0, bestStars: 0, updatedAt: 0 };
      const starDelta = Math.max(0, summary.stars - prev.bestStars);
      if (starDelta > 0) {
        this.totalStars += starDelta;
        this.storage.setJson(`${RUN.storagePrefix}totalStars`, this.totalStars);
      }
      seeds[key] = {
        bestScore: Math.max(prev.bestScore, summary.score),
        bestStars: Math.max(prev.bestStars, summary.stars),
        updatedAt: Date.now(),
      };
      this.pruneSeedMap(seeds);
      this.storage.setJson(`${RUN.storagePrefix}seeds`, seeds);
      displayBest = seeds[key].bestScore;
    }

    this.resultsTitleEl.textContent = this.isDaily
      ? 'Daily Run Complete! — Block Buster'
      : "Time's Up! — Block Buster";
    this.resultsStarsEl.textContent = '★'.repeat(summary.stars) + '☆'.repeat(3 - summary.stars);
    if (summary.stars >= 3) {
      this.resultsNextStarEl.textContent = `Maximum 3 Stars! (${STARS.threeStarPct}%+ wrecked)`;
    } else {
      this.resultsNextStarEl.textContent = `${summary.nextStarPctRemaining}% more demolition to next star`;
    }
    this.resScoreEl.textContent = `$${summary.score.toLocaleString()}`;
    this.resBestEl.textContent = `$${displayBest.toLocaleString()}`;
    this.resDemoEl.textContent = `${summary.demolitionPct}%`;
    this.resToppledEl.textContent = String(summary.buildingsToppled);
    this.resSurgicalEl.textContent = String(summary.surgicalCount);
    this.resTotalStarsEl.textContent = String(this.totalStars);
    this.resSeedLabelEl.textContent = String(this.sim.seed);

    this.lockOverlayEl.classList.add('hidden');
    this.resultsOverlayEl.classList.remove('hidden');
    this.publishDiagnostics();
  }

  private pruneSeedMap(seeds: SeedRecordMap): void {
    const entries = Object.entries(seeds);
    if (entries.length <= RUN.maxStoredSeeds) return;
    entries.sort((a, b) => (a[1].updatedAt ?? 0) - (b[1].updatedAt ?? 0));
    const toDelete = entries.length - RUN.maxStoredSeeds;
    for (let i = 0; i < toDelete; i += 1) {
      delete seeds[entries[i][0]];
    }
  }

  private processSimEvents(): void {
    const events = this.sim.drainEvents(this.simEvents);
    for (let i = 0; i < events.length; i += 1) {
      const ev = events[i];
      if (ev.type === 'hit') {
        this.view.triggerCameraShake(0.06, 0.14);
        this.sfx.playHit(Math.min(2, ev.destroyed * 0.15));
        this.crosshairFlashTimer = 0.1;
        if (ev.heavy) {
          this.triggerHitStop(0.035);
          this.haptics.vibrate(28);
        }
      } else if (ev.type === 'clink') {
        this.sfx.playClink();
        if (this.sim.sliceMode) {
          this.showCue('CLINK! Upgrade tool (press 2 for RPG)');
        } else {
          const next = this.sim.run.getNextToolInfo();
          if (next) {
            this.showCue(`CLINK! Smash softer targets (${next.remainingMeter} to ${next.name})`);
          } else {
            this.showCue('CLINK! Switch to RPG');
          }
        }
      } else if (ev.type === 'explosion') {
        this.view.triggerFlash(ev.x, ev.y, ev.z, ev.radius);
        this.view.triggerCameraShake(0.18, 0.28);
        this.sfx.playExplosion();
        this.crosshairFlashTimer = 0.14;
        this.triggerHitStop(0.035);
        this.haptics.vibrate(40);
      } else if (ev.type === 'pop') {
        this.view.triggerFlash(ev.x, ev.y, ev.z, 1.1);
        this.view.triggerCameraShake(0.05, 0.1);
        this.sfx.playPop();
      } else if (ev.type === 'beep') {
        this.sfx.playBeep(ev.urgency);
      } else if (ev.type === 'flame') {
        this.sfx.playFlameTick();
      } else if (ev.type === 'salvo') {
        this.sfx.playSalvoLaunch();
      } else if (ev.type === 'topple') {
        this.view.triggerCameraShake(0.24, 0.42);
        this.sfx.playTimeBonus();
        this.showCue('+10s TOPPLED!');
        this.triggerSlowMo(ev.buildingId);
        this.haptics.vibrate(60);
      }
    }

    if (this.sim.run.banners.length > 0 && this.cueTimer <= 0) {
      const b = this.sim.run.banners[this.sim.run.banners.length - 1];
      this.showCue(b.text);
      if (b.kind === 'time') this.sfx.playTimeBonus();
    }
  }

  private showCue(msg: string): void {
    this.cueBannerEl.textContent = msg;
    this.cueBannerEl.classList.remove('hidden');
    this.cueTimer = 1.6;
  }

  private renderFrame(): void {
    const nowMs = performance.now();
    const rawDt = Math.min(0.05, Math.max(0.001, (nowMs - this.lastFrameTimeMs) * 0.001));
    this.lastFrameTimeMs = nowMs;

    // Unscaled wall-clock hit-stop & slow-mo countdown
    if (this.hitStopTimer > 0) {
      this.hitStopTimer = Math.max(0, this.hitStopTimer - rawDt);
      if (this.hitStopTimer === 0) {
        this.loop.setTimeScale(this.slowMoTimer > 0 ? 0.5 : 1);
      }
    }
    if (this.slowMoTimer > 0) {
      this.slowMoTimer = Math.max(0, this.slowMoTimer - rawDt);
      if (this.slowMoTimer === 0) {
        if (this.hitStopTimer <= 0) this.loop.setTimeScale(1);
        this.view.setFovPunch(0);
      }
    }

    if (this.crosshairRecoilTimer > 0) {
      this.crosshairRecoilTimer = Math.max(0, this.crosshairRecoilTimer - rawDt);
    }
    if (this.crosshairFlashTimer > 0) {
      this.crosshairFlashTimer = Math.max(0, this.crosshairFlashTimer - rawDt);
    }
    this.crosshairEl.classList.toggle('recoil', this.crosshairRecoilTimer > 0);
    this.crosshairEl.classList.toggle('hit-flash', this.crosshairFlashTimer > 0);

    this.fitViewport(false);
    this.frameCount += 1;
    this.view.sync(this.sim, 1 / SOLVER.fixedHz);
    this.viewmodel.sync(this.sim, rawDt, this.lastMoveSpeed);

    // Render world scene, then clear depth and render self-occluding 3D viewmodel
    this.renderer.autoClear = false;
    this.renderer.clear();
    this.renderer.render(this.view.scene, this.view.camera);
    this.renderer.clearDepth();
    this.renderer.render(this.viewmodel.scene, this.viewmodel.camera);
    this.renderer.autoClear = true;

    this.syncHud();
    this.publishDiagnostics();
  }

  private fitViewport(force: boolean): void {
    const maxDpr = this.mobileProfile ? 1.5 : 2;
    const resized = resizeRenderer(this.renderer, maxDpr, (w, h) => {
      this.view.resize(w, h);
      this.viewmodel.resize(w, h);
    });
    if (!resized && force) {
      const w = Math.max(1, Math.floor(this.canvas.clientWidth));
      const h = Math.max(1, Math.floor(this.canvas.clientHeight));
      this.view.resize(w, h);
      this.viewmodel.resize(w, h);
    }
  }

  private syncHud(): void {
    const spec = getToolSpec(this.sim.player.toolId);
    this.toolNameEl.textContent = `${spec.name} (T${spec.tier})`;
    this.modeBadgeEl.textContent = this.isDaily ? 'Daily' : 'Seed';
    this.seedValueEl.textContent = this.sim.sliceMode ? 'Slice' : String(this.sim.seed);
    this.cellsCountEl.textContent = String(this.sim.totalSolidCells);
    this.chunksCountEl.textContent = String(this.sim.collapse.activeChunkCount);
    this.topplesCountEl.textContent = String(this.sim.collapse.toppleCount);

    const secs = Math.ceil(this.sim.run.timeLeftSec);
    this.timerValueEl.textContent = `${secs}s`;
    this.timerPillEl.classList.toggle('low', secs <= 15);
    this.scoreValueEl.textContent = `$${this.sim.run.score.toLocaleString()}`;
    this.comboValueEl.textContent = `x${this.sim.run.comboMult.toFixed(1)}`;
    this.demoPctEl.textContent = `${this.sim.run.getDemolitionPct()}%`;
    this.demoPctEl.parentElement!.style.setProperty('--wrecked', this.demoPctEl.textContent);
    this.comboValueEl.parentElement!.classList.toggle('hidden', this.sim.run.comboMult.toFixed(1) === '1.0');
    this.muteLabelEl.textContent = this.sfx.muted ? 'OFF' : 'ON';

    const next = this.sim.run.getNextToolInfo();
    if (next) {
      this.meterFillEl.style.width = `${Math.round(next.progress * 100)}%`;
      this.meterNextEl.textContent = `Next: ${next.name} (${next.remainingMeter})`;
    } else {
      this.meterFillEl.style.width = '100%';
      this.meterNextEl.textContent = 'All Tools Unlocked!';
    }

    const chargeNorm = this.sim.player.getChargeNorm();
    if (chargeNorm > 0 && !this.paused && !this.portraitPaused && !this.resultsShown) {
      this.chargeRingEl.classList.remove('hidden');
      this.chargeRingEl.style.transform = `translate(-50%, -50%) scale(${(0.75 + chargeNorm * 0.75).toFixed(2)})`;
    } else {
      this.chargeRingEl.classList.add('hidden');
    }
  }

  private syncSettingsUi(): void {
    this.seedInputEl.value = String(this.sim.seed);
    this.sensSliderEl.value = String(this.settings.sensitivity);
    this.aimAssistBtn.textContent = `Aim Assist: ${this.settings.aimAssist ? 'ON' : 'OFF'}`;
    this.vibrateBtn.textContent = `Vibrate: ${this.haptics.isEnabled() ? 'ON' : 'OFF'}`;
    this.overlayMuteBtn.textContent = `Audio: ${this.sfx.muted ? 'OFF' : 'ON'}`;
  }

  private triggerWipe(): void {
    this.wipeTimer = REBUILD_BUDGET.wipeDurationSec;
    this.wipeOverlayEl.classList.remove('hidden');
    this.wipeOverlayEl.classList.add('active');
  }

  private resetLot(newSeed?: number, withWipe = false, dailyMode = this.isDaily): number {
    this.isDaily = dailyMode;
    this.resultsShown = false;
    this.resultsOverlayEl.classList.add('hidden');
    this.paused = false;
    this.slowMoToppledIds.clear();
    this.resetTimeEffects();
    this.touchControls.releaseAll();

    if (withWipe) {
      this.triggerWipe();
    } else {
      this.wipeTimer = 0;
      this.wipeOverlayEl.classList.remove('active');
      this.wipeOverlayEl.classList.add('hidden');
    }
    const t0 = performance.now();
    if (newSeed !== undefined) {
      this.sim.rebuildCity(newSeed, this.mobileProfile);
    } else {
      this.sim.reset();
    }
    this.view.rebuildStaticCity(this.sim);
    const totalMs = performance.now() - t0;
    this.sim.lastRebuildMs = totalMs;
    this.towerBInitialCells = this.sim.buildings[1]?.solidCount ?? 0;
    this.lastUnlockedCount = this.sim.run.unlockedTools.size;
    this.cueTimer = 0;
    this.cueBannerEl.classList.add('hidden');
    this.syncSettingsUi();
    this.syncHud();
    this.publishDiagnostics();
    return totalMs;
  }

  private cycleUnlockedTool(dir = 1): void {
    const unlocked = PHASE5_TOOLS.filter((t) => this.sim.run.unlockedTools.has(t.id));
    if (unlocked.length <= 1) return;
    const idx = unlocked.findIndex((t) => t.id === this.sim.player.toolId);
    const next = unlocked[(idx + dir + unlocked.length) % unlocked.length];
    this.sim.selectTool(next.id);
    this.syncHud();
    this.publishDiagnostics();
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('wheel', this.onWheel, { passive: true });
    window.addEventListener('pagehide', this.onLifecyclePause);
    window.addEventListener('blur', this.onLifecyclePause);
    document.addEventListener('pointerlockchange', this.onPointerLockChange);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.addEventListener('pointerdown', this.onCanvasPointerDown);
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerUp);
    window.addEventListener('pointerdown', this.onFirstGesture, { passive: true });
    window.addEventListener('touchstart', this.onFirstGesture, { passive: true });
    window.addEventListener('mousemove', this.onMouseMove);
    this.resumeBtn.addEventListener('click', this.onResumeClick);
    this.portraitContinueBtn.addEventListener('click', this.onPortraitContinueClick);
    this.toolPillEl.addEventListener('click', this.onToolPillClick);
    this.muteBtnEl.addEventListener('click', this.onMuteClick);
    this.pauseBtnEl.addEventListener('click', this.onPauseClick);
    this.overlayMuteBtn.addEventListener('click', this.onMuteClick);
    this.retryBtn.addEventListener('click', this.onRetryClick);
    this.newCityBtn.addEventListener('click', this.onNewCityClick);
    this.dailyBtn.addEventListener('click', this.onDailyClick);
    this.loadSeedBtn.addEventListener('click', this.onLoadSeedClick);
    this.randomSeedBtn.addEventListener('click', this.onRandomSeedClick);
    this.copySeedBtn.addEventListener('click', this.onCopySeedClick);
    this.resCopySeedBtn.addEventListener('click', this.onCopySeedClick);
    this.sensSliderEl.addEventListener('input', this.onSensInput);
    this.aimAssistBtn.addEventListener('click', this.onAimAssistClick);
    this.vibrateBtn.addEventListener('click', this.onVibrateClick);
  }

  private readonly onFirstGesture = (): void => {
    this.sfx.unlock();
  };

  private readonly onResize = (): void => {
    this.fitViewport(true);
  };

  private readonly onResumeClick = (): void => {
    this.requestPlayStart();
  };

  private readonly onPortraitContinueClick = (): void => {
    this.sfx.unlock();
    this.allowPortrait = true;
    this.handleOrientationChange(this.orientationGate.isPortrait());
    this.fitViewport(true);
  };

  private readonly onPauseClick = (e: MouseEvent): void => {
    e.stopPropagation();
    this.pauseGame(true);
  };

  private readonly onToolPillClick = (e: MouseEvent): void => {
    e.stopPropagation();
    this.sfx.unlock();
    this.cycleUnlockedTool();
  };

  private readonly onMuteClick = (e: MouseEvent): void => {
    e.stopPropagation();
    const nextMuted = !this.sfx.muted;
    this.sfx.setMuted(nextMuted);
    if (!nextMuted) this.sfx.unlock();
    this.storage.setJson(`${RUN.storagePrefix}muted`, nextMuted);
    this.syncSettingsUi();
    this.syncHud();
    this.publishDiagnostics();
  };

  private readonly onLoadSeedClick = (): void => {
    const parsed = Math.floor(Math.abs(Number(this.seedInputEl.value))) >>> 0;
    const nextSeed = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
    syncUrlSeed(nextSeed);
    this.resetLot(nextSeed, true, false);
    this.showCue(`SEED #${nextSeed}`);
    this.requestPlayStart();
  };

  private readonly onRandomSeedClick = (): void => {
    this.sfx.unlock();
    const nextSeed = generateRandomSixDigitSeed();
    syncUrlSeed(nextSeed);
    this.resetLot(nextSeed, true, false);
    this.showCue(`SEED #${nextSeed}`);
    this.requestPlayStart();
  };

  private readonly onCopySeedClick = (): void => {
    const url = `${window.location.origin}${window.location.pathname}?seed=${this.sim.seed}`;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(url).catch(() => {});
    }
    this.showCue(`Seed #${this.sim.seed} copied!`);
  };

  private readonly onSensInput = (): void => {
    const val = Number(this.sensSliderEl.value);
    if (Number.isFinite(val)) {
      this.settings.sensitivity = Math.max(0.5, Math.min(2.0, val));
      this.storage.setJson(`${RUN.storagePrefix}settings`, this.settings);
    }
  };

  private readonly onAimAssistClick = (): void => {
    this.settings.aimAssist = !this.settings.aimAssist;
    this.storage.setJson(`${RUN.storagePrefix}settings`, this.settings);
    this.syncSettingsUi();
  };

  private readonly onVibrateClick = (): void => {
    this.haptics.toggle();
    this.syncSettingsUi();
  };

  private readonly onRetryClick = (): void => {
    this.sfx.unlock();
    this.resetLot(undefined, true, this.isDaily);
  };

  private readonly onNewCityClick = (): void => {
    this.sfx.unlock();
    const nextSeed = generateRandomSixDigitSeed();
    syncUrlSeed(nextSeed);
    this.resetLot(nextSeed, true, false);
    this.showCue(`SEED #${nextSeed}`);
  };

  private readonly onDailyClick = (): void => {
    this.sfx.unlock();
    this.resetLot(dailySeedFromDate(dailyDateKey()), true, true);
  };

  private readonly onPointerLockChange = (): void => {
    this.pointerLocked = document.pointerLockElement === this.canvas;
    if (!this.pointerLocked) {
      this.keys.clear();
      if (!this.resultsShown && !this.mobileProfile && !this.portraitPaused) {
        this.lockOverlayEl.classList.remove('hidden');
      }
    } else {
      this.paused = false;
      this.sim.run.paused = false;
      this.lockOverlayEl.classList.add('hidden');
    }
    this.publishDiagnostics();
  };

  private readonly onVisibilityChange = (): void => {
    if (document.hidden) {
      this.pauseGame(true);
    }
  };

  private readonly onLifecyclePause = (): void => {
    this.pauseGame(true);
  };

  private readonly onCanvasPointerDown = (e: PointerEvent): void => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (this.resultsShown || this.portraitPaused) return;
    this.sfx.unlock();
    if (!this.mobileProfile && !this.pointerLocked) {
      this.requestPlayStart();
      return;
    }
    if (!this.paused) {
      const spec = getToolSpec(this.sim.player.toolId);
      if (spec.isContinuous) {
        this.sim.player.streamingFlame = true;
      } else if (spec.chargeMaxSec > 0) {
        this.sim.player.beginCharge();
      } else {
        this.fireWithAimAssist(0);
      }
    }
  };

  private readonly onWindowPointerUp = (e: PointerEvent): void => {
    if (e.pointerType !== 'mouse') return;
    if (e.type === 'pointerup' && e.button !== 0) return;
    if (this.sim.player.streamingFlame) {
      this.sim.player.streamingFlame = false;
    }
    if (!this.sim.player.charging) return;
    const chargeNorm = this.sim.player.releaseCharge();
    if (!this.paused && !this.portraitPaused && !this.resultsShown) {
      this.fireWithAimAssist(chargeNorm);
    }
  };

  private readonly onMouseMove = (e: MouseEvent): void => {
    if (!this.pointerLocked || this.paused || this.portraitPaused || this.resultsShown) return;
    const sens = PLAYER.lookSensitivity * this.settings.sensitivity;
    this.sim.player.yaw -= e.movementX * sens;
    this.sim.player.pitch = Math.max(
      -PLAYER.maxPitchRad,
      Math.min(PLAYER.maxPitchRad, this.sim.player.pitch - e.movementY * sens),
    );
  };

  private readonly onWheel = (e: WheelEvent): void => {
    if (this.paused || this.portraitPaused || this.resultsShown) return;
    if (e.deltaY !== 0) {
      this.cycleUnlockedTool();
    }
  };

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    this.sfx.unlock();

    // Ignore all gameplay hotkeys while typing inside Seed <input>
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
      return;
    }

    if (this.resultsShown) {
      const elapsedSinceResults = performance.now() - this.resultsOpenedAtMs;
      if (elapsedSinceResults < RUN.resultsInputGraceSec * 1000 || e.repeat) {
        return;
      }
      if (e.code === 'KeyR') {
        e.preventDefault();
        this.resetLot(undefined, true, this.isDaily);
      } else if (e.code === 'KeyN') {
        e.preventDefault();
        this.resetLot(this.sim.seed + 1, true, false);
      } else if (e.code === 'KeyD') {
        e.preventDefault();
        this.resetLot(dailySeedFromDate(dailyDateKey()), true, true);
      }
      return;
    }

    if (e.code === 'Digit1') {
      this.sim.selectTool(this.sim.sliceMode ? 'sledgehammer' : 'fists');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit2') {
      this.sim.selectTool(this.sim.sliceMode ? 'rpg' : 'wooden_hammer');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit3') {
      this.sim.selectTool(this.sim.sliceMode ? 'fists' : 'ball_peen');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit4') {
      this.sim.selectTool('sledgehammer');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit5') {
      this.sim.selectTool('firecrackers');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit6') {
      this.sim.selectTool('dynamite');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit7') {
      this.sim.selectTool('flamethrower');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit8') {
      this.sim.selectTool('rpg');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit9') {
      this.sim.selectTool('missile_launcher');
      this.syncHud();
      return;
    }
    if (e.code === 'KeyQ') {
      this.cycleUnlockedTool(-1);
      return;
    }
    if (e.code === 'KeyR') {
      e.preventDefault();
      this.resetLot(undefined, true, this.isDaily);
      return;
    }
    if (e.code === 'KeyN') {
      e.preventDefault();
      const nextSeed = generateRandomSixDigitSeed();
      syncUrlSeed(nextSeed);
      this.resetLot(nextSeed, true, false);
      this.showCue(`SEED #${nextSeed}`);
      return;
    }
    if (e.code === 'Escape') {
      this.pauseGame(true);
      return;
    }
    this.keys.add(e.code);
  };

  private readonly onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private publishDiagnostics(): void {
    const info = this.renderer.info;
    const towerA = this.sim.buildings[0];
    const towerB = this.sim.buildings[1];
    window.__CITY_DIAGNOSTICS__ = {
      frame: this.frameCount,
      paused: this.paused || this.portraitPaused,
      portraitPaused: this.portraitPaused,
      pointerLocked: this.pointerLocked,
      isMobile: this.mobileProfile,
      seed: this.sim.seed,
      isDaily: this.isDaily,
      cityHash: this.sim.cityHash,
      activeBuildings: this.sim.activeBuildingCount,
      propCount: this.sim.props.activeCount,
      rebuildMs: this.sim.lastRebuildMs,
      toolId: this.sim.player.toolId,
      toolName: getToolSpec(this.sim.player.toolId).name,
      toolCount: PHASE5_TOOLS.length,
      unlockedTools: Array.from(this.sim.run.unlockedTools),
      activeThrowables: this.sim.throwables.activeCount,
      activeBurningCells: this.sim.fire.activeBurningCount,
      maxBurningCells: this.sim.fire.maxBurningCells,
      activeRockets: this.sim.player.activeRocketCount,
      activeNpcs: this.sim.npcs.activeNpcCount,
      activeRagdolls: this.sim.npcs.activeRagdollCount,
      viewmodelActive: this.viewmodel.scene.children.length > 0,
      slowMoActive: this.slowMoTimer > 0,
      hitStopActive: this.hitStopTimer > 0,
      sledgeCharge: this.sim.player.getChargeNorm(),
      timeLeftSec: Math.round(this.sim.run.timeLeftSec * 100) / 100,
      score: this.sim.run.score,
      meterScore: this.sim.run.meterScore,
      comboMult: this.sim.run.comboMult,
      demolitionPct: this.sim.run.getDemolitionPct(),
      stars: this.sim.run.getStars(),
      nextStarPctRemaining: this.sim.run.getNextStarPctRemaining(),
      bestScore: this.bestScore,
      totalStars: this.totalStars,
      resultsVisible: this.resultsShown,
      muted: this.sfx.muted,
      solidCells: this.sim.totalSolidCells,
      exposedCells: this.sim.totalExposedCells,
      exposedCellCount: this.sim.totalExposedCells,
      staticInstanceCount: this.view.getStaticInstanceCount(),
      activeChunks: this.sim.collapse.activeChunkCount,
      debrisCount: this.sim.collapse.activeDebrisCount,
      toppleCount: this.sim.collapse.toppleCount,
      towerACells: towerA?.solidCount ?? 0,
      towerBCells: towerB?.solidCount ?? 0,
      towerBCellsDestroyed: Math.max(0, this.towerBInitialCells - (towerB?.solidCount ?? 0)),
      towerBLoadBearingDestroyed: towerB?.loadBearingDestroyedCount ?? 0,
      towerBChunksSpawned: this.sim.chunksSpawnedByBuilding[1] ?? 0,
      lastSolveMs: this.sim.lastSolveMs,
      playerX: this.sim.player.x,
      playerY: this.sim.player.y,
      playerZ: this.sim.player.z,
      calls: info.render.calls,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      dpr: this.renderer.getPixelRatio(),
    };
  }

  private exposeTestHooks(): void {
    if (!import.meta.env.DEV) return;
    window.__CITY_HOOKS__ = {
      reset: () => this.resetLot(undefined, false, this.isDaily),
      rebuildCity: (seed: number, isMobile?: boolean) => {
        this.isDaily = false;
        this.resultsShown = false;
        this.resultsOverlayEl.classList.add('hidden');
        const t0 = performance.now();
        this.sim.rebuildCity(seed, isMobile ?? this.mobileProfile);
        this.view.rebuildStaticCity(this.sim);
        const ms = performance.now() - t0;
        this.sim.lastRebuildMs = ms;
        this.syncHud();
        this.publishDiagnostics();
        return ms;
      },
      loadSeed: (seed: number) => this.resetLot(seed, false, false),
      startDaily: () => this.resetLot(dailySeedFromDate(dailyDateKey()), false, true),
      getNpcSpawnHash: () => this.sim.npcs.spawnHash,
      cutTallestTower: () => {
        const idx = this.sim.tallestBuildingIndex;
        const g = this.sim.buildings[idx];
        if (!g) return 0;
        const count = this.sim.cutBuildingBase(idx, Math.floor(g.nx * 0.4), g.nx - 1, 2);
        this.sim.step(1 / SOLVER.fixedHz, 0, 0, false);
        this.processSimEvents();
        this.view.sync(this.sim, 1 / SOLVER.fixedHz);
        this.viewmodel.sync(this.sim, 1 / SOLVER.fixedHz, 0);
        this.renderer.render(this.view.scene, this.view.camera);
        this.syncHud();
        this.publishDiagnostics();
        return count;
      },
      setPlayerPose: (x: number, y: number, z: number, yaw: number, pitch: number) => {
        this.sim.player.reset(x, y, z, yaw, pitch);
        this.view.sync(this.sim, 0);
        this.renderer.render(this.view.scene, this.view.camera);
        this.publishDiagnostics();
      },
      selectTool: (id: ToolId) => {
        const ok = this.sim.selectTool(id);
        this.syncHud();
        this.publishDiagnostics();
        return ok;
      },
      fire: (chargeNorm = 0) => {
        const ok = this.sim.usePrimaryTool(chargeNorm);
        this.processSimEvents();
        this.syncHud();
        this.publishDiagnostics();
        return ok;
      },
      beginCharge: () => {
        this.sim.player.beginCharge();
        this.syncHud();
        this.publishDiagnostics();
      },
      releaseCharge: () => {
        const chargeNorm = this.sim.player.releaseCharge();
        const ok = this.sim.usePrimaryTool(chargeNorm);
        this.processSimEvents();
        this.syncHud();
        this.publishDiagnostics();
        return ok;
      },
      setFlameStreaming: (active: boolean) => {
        this.sim.player.streamingFlame = active;
        this.syncHud();
        this.publishDiagnostics();
      },
      cutTowerBase: (bIdx: number, minX: number, maxX: number, maxY: number) => {
        const count = this.sim.cutBuildingBase(bIdx, minX, maxX, maxY);
        this.sim.step(1 / SOLVER.fixedHz, 0, 0, false);
        this.processSimEvents();
        this.view.sync(this.sim, 1 / SOLVER.fixedHz);
        this.renderer.render(this.view.scene, this.view.camera);
        this.syncHud();
        this.publishDiagnostics();
        return count;
      },
      simulate: (seconds: number) => {
        const dt = 1 / SOLVER.fixedHz;
        const steps = Math.max(1, Math.round(seconds * SOLVER.fixedHz));
        for (let i = 0; i < steps; i += 1) {
          this.sim.step(dt, 0, 0, false);
          this.processSimEvents();
          if (this.sim.run.ended && !this.resultsShown) {
            this.openResultsScreen();
            break;
          }
        }
        this.view.sync(this.sim, dt);
        this.viewmodel.sync(this.sim, dt, 0);
        this.renderer.render(this.view.scene, this.view.camera);
        this.syncHud();
        this.publishDiagnostics();
      },
      setTimeLeft: (seconds: number) => {
        this.sim.run.timeLeftSec = Math.max(0, seconds);
        this.syncHud();
        this.publishDiagnostics();
      },
    };
  }
}
