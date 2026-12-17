import * as THREE from 'three';
import { AudioManager } from '@shell/audio';
import { FixedLoop, SafeStorage } from '@shell/headless';
import { AdaptiveDpr, GestureGuards, Haptics, LifecyclePause } from '@shell/platform';
import { createRenderer, resizeRenderer } from '@shell/three';
import { SoundFx } from '../audio/SoundFx';
import {
  BLOB_LEVELS,
  COLOUR_SETS,
  type ColourSetSpec,
  dailyDateKey,
  dailySeedFromDate,
  getColourSet,
  PHYSICS,
  SLOW_MO,
} from '../data/jelly';
import { JellySim, type SimEvent } from '../sim/JellySim';
import { JellyView } from '../view/JellyView';

type PauseReason = 'user' | 'hidden' | 'blur' | 'contextlost';

interface ScorePopup {
  el: HTMLDivElement;
  active: boolean;
  x: number;
  y: number;
  age: number;
  duration: number;
}

const POPUP_POOL_SIZE = 8;
const KEY_BEST_SCORE = 'jelly-drop:v1:bestScore';
const KEY_BEST_LEVEL = 'jelly-drop:v1:highestLevel';
const KEY_MUTED = 'jelly-drop:v1:muted';
const KEY_HAPTICS = 'jelly-drop:v1:haptics';
const KEY_SELECTED_SET = 'jelly-drop:v1:selectedSet';
const KEY_UNLOCKED_SETS = 'jelly-drop:v1:unlockedSets';
const KEY_STATS = 'jelly-drop:v1:stats';

function dailyBestKey(): string {
  return `jelly-drop:v1:dailyBest:${dailyDateKey()}`;
}

function isDailyUrl(): boolean {
  return new URLSearchParams(window.location.search).get('daily') === '1';
}

function readUrlSeed(): number {
  const raw = new URLSearchParams(window.location.search).get('seed');
  if (!raw) return 1;
  const n = Math.floor(Math.abs(Number(raw))) >>> 0;
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function isValidStats(v: unknown): v is JellyStats {
  if (!v || typeof v !== 'object') return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.runsPlayed === 'number' &&
    typeof o.totalMerges === 'number' &&
    typeof o.totalSupernovas === 'number' &&
    typeof o.lifetimeBestScore === 'number' &&
    typeof o.dailyBestScore === 'number' &&
    typeof o.highestLevel === 'number'
  );
}

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly sim: JellySim;
  private readonly view: JellyView;
  private readonly loop: FixedLoop;
  private readonly storage = new SafeStorage();
  private readonly audio: AudioManager;
  private readonly sfx: SoundFx;
  private readonly haptics: Haptics;
  private readonly gestureGuards: GestureGuards;
  private readonly lifecyclePause: LifecyclePause;
  private readonly adaptiveDpr = new AdaptiveDpr({ maxDpr: 2, minDpr: 1 });
  private readonly pauseReasons = new Set<PauseReason>();

  private readonly scoreEl: HTMLElement;
  private readonly bestEl: HTMLElement;
  private readonly nextSwatchEl: HTMLElement;
  private readonly nextLevelEl: HTMLElement;
  private readonly maxLevelEl: HTMLElement;
  private readonly shakeBtn: HTMLButtonElement;
  private readonly pauseBtn: HTMLButtonElement;
  private readonly restartBtn: HTMLButtonElement;
  private readonly loadingOverlay: HTMLElement;
  private readonly loadingFill: HTMLElement;
  private readonly pauseOverlay: HTMLElement;
  private readonly pauseBestEl: HTMLElement;
  private readonly resumeBtn: HTMLButtonElement;
  private readonly pauseRestartBtn: HTMLButtonElement;
  private readonly muteBtn: HTMLButtonElement;
  private readonly hapticsBtn: HTMLButtonElement;
  private readonly dailyBtn: HTMLButtonElement;
  private readonly paletteBtn: HTMLButtonElement;
  private readonly statsBtn: HTMLButtonElement;
  private readonly dailyBadge: HTMLElement;
  private readonly statsOverlay: HTMLElement;
  private readonly statsCloseBtn: HTMLButtonElement;
  private readonly statRunsEl: HTMLElement;
  private readonly statBestEl: HTMLElement;
  private readonly statDailyBestEl: HTMLElement;
  private readonly statMergesEl: HTMLElement;
  private readonly statSupernovasEl: HTMLElement;
  private readonly statHighestEl: HTMLElement;
  private readonly statPalettesEl: HTMLElement;
  private readonly gameOverOverlay: HTMLElement;
  private readonly finalScoreEl: HTMLElement;
  private readonly finalBestEl: HTMLElement;
  private readonly finalLevelEl: HTMLElement;
  private readonly gameOverRestartBtn: HTMLButtonElement;
  private readonly evoDots: HTMLElement[] = [];
  private readonly popups: ScorePopup[] = [];
  private readonly simEvents: SimEvent[] = [];

  private bestScore = 0;
  private dailyBestScore = 0;
  private bestLevel = 0;
  private dailyMode = false;
  private unlockedSets: string[] = ['classic'];
  private activeColourSet: ColourSetSpec = COLOUR_SETS[0];
  private stats: JellyStats = {
    runsPlayed: 0,
    totalMerges: 0,
    totalSupernovas: 0,
    lifetimeBestScore: 0,
    dailyBestScore: 0,
    highestLevel: 0,
  };
  private runCounted = false;
  private statsOpen = false;
  private activePointerId: number | null = null;
  private moveLeft = false;
  private moveRight = false;
  private frameCount = 0;
  private elapsedSec = 0;
  private slowMoTimer = 0;
  private lastRenderMs = 0;
  private loadingDone = false;
  private reducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  private lastScore = -1;
  private lastBest = -1;
  private lastNextLevel = -1;
  private lastMaxLevel = -1;
  private lastShakesLeft = -1;
  private lastState = '';
  private lastPaused = false;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.renderer = createRenderer(canvas, {
      antialias: true,
      shadows: false,
      toneMapping: THREE.NoToneMapping,
    });

    this.bestScore = this.storage.getJson<number>(
      KEY_BEST_SCORE,
      0,
      (v): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0,
    );
    this.dailyBestScore = this.storage.getJson<number>(
      dailyBestKey(),
      0,
      (v): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0,
    );
    this.bestLevel = this.storage.getJson<number>(
      KEY_BEST_LEVEL,
      0,
      (v): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 9,
    );
    this.stats = this.storage.getJson<JellyStats>(
      KEY_STATS,
      {
        runsPlayed: 0,
        totalMerges: 0,
        totalSupernovas: 0,
        lifetimeBestScore: this.bestScore,
        dailyBestScore: this.dailyBestScore,
        highestLevel: this.bestLevel,
      },
      isValidStats,
    );
    this.unlockedSets = this.storage.getJson<string[]>(
      KEY_UNLOCKED_SETS,
      ['classic'],
      (v): v is string[] => Array.isArray(v) && v.every((s) => typeof s === 'string') && v.includes('classic'),
    );
    const savedSetId = this.storage.getJson<string>(
      KEY_SELECTED_SET,
      'classic',
      (v): v is string => typeof v === 'string',
    );
    this.dailyMode = isDailyUrl();

    this.audio = new AudioManager({ storage: this.storage, muteStorageKey: KEY_MUTED });
    this.sfx = new SoundFx(this.audio);
    this.haptics = new Haptics({ storage: this.storage, storageKey: KEY_HAPTICS });
    this.gestureGuards = new GestureGuards(canvas);
    this.lifecyclePause = new LifecyclePause({
      onPause: (reason) => this.addPauseReason(reason),
      onResume: (reason) => {
        if (reason === 'blur') this.removePauseReason('blur');
      },
    });

    this.sim = new JellySim(this.dailyMode ? dailySeedFromDate() : readUrlSeed());
    this.view = new JellyView();
    this.view.scene.background = new THREE.Color(0xcceeff);

    this.scoreEl = document.getElementById('score-value')!;
    this.bestEl = document.getElementById('best-value')!;
    this.nextSwatchEl = document.getElementById('next-swatch')!;
    this.nextLevelEl = document.getElementById('next-level')!;
    this.maxLevelEl = document.getElementById('max-level-value')!;
    this.shakeBtn = document.getElementById('shake-btn') as HTMLButtonElement;
    this.pauseBtn = document.getElementById('pause-btn') as HTMLButtonElement;
    this.restartBtn = document.getElementById('restart-btn') as HTMLButtonElement;
    this.loadingOverlay = document.getElementById('loading-overlay')!;
    this.loadingFill = document.getElementById('loading-fill')!;
    this.pauseOverlay = document.getElementById('pause-overlay')!;
    this.pauseBestEl = document.getElementById('pause-best')!;
    this.resumeBtn = document.getElementById('resume-btn') as HTMLButtonElement;
    this.pauseRestartBtn = document.getElementById('pause-restart-btn') as HTMLButtonElement;
    this.muteBtn = document.getElementById('mute-btn') as HTMLButtonElement;
    this.hapticsBtn = document.getElementById('haptics-btn') as HTMLButtonElement;
    this.dailyBtn = document.getElementById('daily-btn') as HTMLButtonElement;
    this.paletteBtn = document.getElementById('palette-btn') as HTMLButtonElement;
    this.statsBtn = document.getElementById('stats-btn') as HTMLButtonElement;
    this.dailyBadge = document.getElementById('daily-badge')!;
    this.statsOverlay = document.getElementById('stats-overlay')!;
    this.statsCloseBtn = document.getElementById('stats-close-btn') as HTMLButtonElement;
    this.statRunsEl = document.getElementById('stat-runs')!;
    this.statBestEl = document.getElementById('stat-best')!;
    this.statDailyBestEl = document.getElementById('stat-daily-best')!;
    this.statMergesEl = document.getElementById('stat-merges')!;
    this.statSupernovasEl = document.getElementById('stat-supernovas')!;
    this.statHighestEl = document.getElementById('stat-highest')!;
    this.statPalettesEl = document.getElementById('stat-palettes')!;
    this.gameOverOverlay = document.getElementById('gameover-overlay')!;
    this.finalScoreEl = document.getElementById('final-score')!;
    this.finalBestEl = document.getElementById('final-best')!;
    this.finalLevelEl = document.getElementById('final-level')!;
    this.gameOverRestartBtn = document.getElementById('gameover-restart-btn') as HTMLButtonElement;

    this.initEvolutionRing();
    this.initPopupPool();
    this.checkMilestoneUnlocks(Math.max(this.bestScore, this.dailyBestScore));
    this.applyColourSet(
      this.unlockedSets.includes(savedSetId) ? savedSetId : 'classic',
    );
    this.syncSettingsUi();

    this.loop = new FixedLoop(
      (dt) => this.fixedStep(dt),
      (alpha) => this.renderFrame(alpha),
      { fixedHz: PHYSICS.fixedHz },
    );

    this.bindEvents();
    this.fitViewport(true);
    this.syncHud();
    this.exposeTestHooks();

    // Finish loading bar smoothly once scene + renderer are ready
    this.loadingFill.style.width = '100%';
    window.requestAnimationFrame(() => {
      this.loadingDone = true;
      this.loadingOverlay.classList.add('hidden');
      this.publishDiagnostics();
    });
  }

  start(): void {
    this.lastRenderMs = performance.now();
    this.loop.start();
  }

  dispose(): void {
    this.loop.stop();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
    this.canvas.removeEventListener('pointercancel', this.onPointerCancel);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestored);
    this.shakeBtn.removeEventListener('click', this.onShakeClick);
    this.pauseBtn.removeEventListener('click', this.onPauseClick);
    this.restartBtn.removeEventListener('click', this.onRestartClick);
    this.resumeBtn.removeEventListener('click', this.onResumeClick);
    this.pauseRestartBtn.removeEventListener('click', this.onRestartClick);
    this.muteBtn.removeEventListener('click', this.onMuteClick);
    this.hapticsBtn.removeEventListener('click', this.onHapticsClick);
    this.dailyBtn.removeEventListener('click', this.onDailyClick);
    this.paletteBtn.removeEventListener('click', this.onPaletteClick);
    this.statsBtn.removeEventListener('click', this.onStatsOpenClick);
    this.statsCloseBtn.removeEventListener('click', this.onStatsCloseClick);
    this.gameOverRestartBtn.removeEventListener('click', this.onRestartClick);
    this.gestureGuards.dispose();
    this.lifecyclePause.dispose();
    this.audio.dispose();
    this.view.dispose();
    this.renderer.dispose();
  }

  private addPauseReason(reason: PauseReason): void {
    this.pauseReasons.add(reason);
    this.moveLeft = false;
    this.moveRight = false;
    this.activePointerId = null;
    this.resetSlowMo();
    this.adaptiveDpr.setSuspended(true);
    this.loop.pause();
    this.syncHud();
    this.publishDiagnostics();
  }

  private removePauseReason(reason: PauseReason): void {
    this.pauseReasons.delete(reason);
    if (this.pauseReasons.size === 0) {
      this.resetSlowMo();
      this.lastRenderMs = performance.now();
      this.adaptiveDpr.setSuspended(false);
      this.loop.resume();
    }
    this.syncHud();
    this.publishDiagnostics();
  }

  private isPaused(): boolean {
    return this.pauseReasons.size > 0;
  }

  private initEvolutionRing(): void {
    const container = document.getElementById('evolution-ring');
    if (!container) return;
    container.innerHTML = '';
    const count = BLOB_LEVELS.length;
    for (let i = 0; i < count; i += 1) {
      const spec = BLOB_LEVELS[i];
      const dot = document.createElement('span');
      dot.className = 'evo-dot';
      const sizePx = Math.round(10 + i * 1.8);
      dot.style.width = `${sizePx}px`;
      dot.style.height = `${sizePx}px`;
      dot.style.background = spec.cssColor;
      dot.title = `${spec.name} (L${spec.level})`;

      const angle = -Math.PI / 2 + (i / count) * Math.PI * 2;
      const pctX = 50 + Math.cos(angle) * 38;
      const pctY = 50 + Math.sin(angle) * 38;
      dot.style.left = `${pctX.toFixed(1)}%`;
      dot.style.top = `${pctY.toFixed(1)}%`;

      container.appendChild(dot);
      this.evoDots.push(dot);
    }
  }

  private initPopupPool(): void {
    const container = document.getElementById('score-popups');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < POPUP_POOL_SIZE; i += 1) {
      const el = document.createElement('div');
      el.className = 'score-pop';
      container.appendChild(el);
      this.popups.push({
        el,
        active: false,
        x: 0,
        y: 0,
        age: 0,
        duration: 0.75,
      });
    }
  }

  private spawnScorePopup(worldX: number, worldY: number, text: string, isChain: boolean): void {
    let slot: ScorePopup | null = null;
    for (let i = 0; i < this.popups.length; i += 1) {
      if (!this.popups[i].active) {
        slot = this.popups[i];
        break;
      }
    }
    if (!slot) slot = this.popups[0];
    if (!slot) return;

    const screen = this.view.worldToScreen(worldX, worldY, this.canvas);
    slot.active = true;
    slot.x = screen.x;
    slot.y = screen.y;
    slot.age = 0;
    slot.duration = isChain ? 0.9 : 0.7;
    slot.el.textContent = text;
    slot.el.className = isChain ? 'score-pop chain' : 'score-pop';
    slot.el.style.opacity = '1';
    slot.el.style.transform = `translate3d(${slot.x.toFixed(1)}px, ${slot.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
  }

  private updatePopups(dt: number): void {
    for (let i = 0; i < this.popups.length; i += 1) {
      const p = this.popups[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.duration) {
        p.active = false;
        p.el.style.opacity = '0';
        continue;
      }
      const t = p.age / p.duration;
      const yOffset = -42 * t;
      const alpha = t < 0.7 ? 1 : Math.max(0, (1 - t) / 0.3);
      p.el.style.opacity = alpha.toFixed(2);
      p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${(p.y + yOffset).toFixed(1)}px, 0) translate(-50%, -50%)`;
    }
  }

  private triggerSlowMo(scale: number, durationSec: number): void {
    if (this.reducedMotion) return;
    this.slowMoTimer = Math.max(this.slowMoTimer, durationSec);
    this.loop.setTimeScale(scale);
  }

  private resetSlowMo(): void {
    this.slowMoTimer = 0;
    this.loop.setTimeScale(1);
  }

  private fixedStep(dt: number): void {
    if (this.isPaused()) return;
    this.elapsedSec += dt;
    if (this.sim.flow.isPlaying()) {
      const dir = (this.moveRight ? 1 : 0) - (this.moveLeft ? 1 : 0);
      if (dir !== 0) {
        this.sim.moveHeldBy(dir * PHYSICS.keyboardMoveSpeed * dt);
      }
    }
    this.sim.step(dt, performance.now());
    this.processSimEvents();
    this.view.particles.update(dt);
    this.updatePopups(dt);
  }

  private processSimEvents(): void {
    const events = this.sim.drainEvents(this.simEvents);
    for (let i = 0; i < events.length; i += 1) {
      const ev = events[i];
      if (ev.type === 'drop') {
        if (!this.runCounted) {
          this.runCounted = true;
          this.stats.runsPlayed += 1;
          this.storage.setJson(KEY_STATS, this.stats);
        }
        const dropColorHex = this.activeColourSet.colors[ev.level]?.hex ?? BLOB_LEVELS[ev.level].colorHex;
        this.sfx.playDrop(ev.level);
        this.view.triggerDropSquish();
        this.view.particles.spawnDropPuff(ev.x, ev.y - 0.15, dropColorHex);
      } else if (ev.type === 'impact') {
        this.sfx.playImpact(ev.speed);
      } else if (ev.type === 'merge') {
        const spec = BLOB_LEVELS[ev.level];
        const mergeHex = this.activeColourSet.colors[ev.level]?.hex ?? spec.colorHex;
        this.stats.totalMerges += 1;
        this.storage.setJson(KEY_STATS, this.stats);
        this.sfx.playMerge(ev.level, ev.chain);
        this.view.particles.spawnShockwave(ev.x, ev.y, spec.radius, mergeHex);
        this.view.particles.spawnMergeBurst(ev.x, ev.y, mergeHex, 10 + ev.level);
        if (ev.level >= 4) {
          this.haptics.vibrate(16);
        }
        let label = `+${ev.points}`;
        if (ev.chain >= 4) {
          label = `AMAZING +${ev.points} ×${(1 + (ev.chain - 1) * 0.5).toFixed(1)}!`;
        } else if (ev.chain === 3) {
          label = `SUPER +${ev.points} ×2.0!`;
        } else if (ev.chain === 2) {
          label = `NICE +${ev.points} ×1.5!`;
        } else if (ev.level >= 6) {
          label = `NICE! +${ev.points}`;
        }
        this.spawnScorePopup(ev.x, ev.y, label, ev.chain > 1 || ev.level >= 6);
      } else if (ev.type === 'supernova') {
        this.stats.totalSupernovas += 1;
        this.storage.setJson(KEY_STATS, this.stats);
        this.sfx.playSupernova();
        this.haptics.vibrate([24, 30, 32]);
        this.view.particles.spawnShockwave(ev.x, ev.y, 1.8, 0xfff3b0);
        this.view.particles.spawnConfetti(ev.x, ev.y);
        this.view.triggerCameraShake(0.16, 0.35, 0.45);
        this.triggerSlowMo(SLOW_MO.supernovaScale, SLOW_MO.supernovaDurationSec);
        this.spawnScorePopup(ev.x, ev.y, `SUPERNOVA +${ev.points}!`, true);
      } else if (ev.type === 'nearMiss') {
        this.triggerSlowMo(SLOW_MO.nearMissScale, SLOW_MO.nearMissDurationSec);
      } else if (ev.type === 'shake') {
        this.sfx.playShake();
        this.haptics.vibrate(20);
      } else if (ev.type === 'gameOver') {
        this.resetSlowMo();
        this.sfx.playGameOver();
        this.haptics.vibrate(40);
        this.view.triggerCameraShake(0.18, 0.4, 0);
      }
    }
  }

  private renderFrame(alpha: number): void {
    const nowMs = performance.now();
    const unscaledDt = Math.min(0.1, Math.max(0, (nowMs - this.lastRenderMs) / 1000));
    this.lastRenderMs = nowMs;

    if (!this.isPaused()) {
      const perf = this.loop.getPerfMetrics();
      if (this.adaptiveDpr.sample(perf.fps, unscaledDt)) {
        this.fitViewport(true);
      }
      if (this.slowMoTimer > 0) {
        this.slowMoTimer = Math.max(0, this.slowMoTimer - unscaledDt);
        if (this.slowMoTimer === 0) {
          this.loop.setTimeScale(1);
        }
      }
      this.view.updateCameraEffects(unscaledDt, this.reducedMotion);
    }

    this.fitViewport(false);
    this.frameCount += 1;
    this.view.sync(this.sim, alpha, this.elapsedSec);
    this.renderer.render(this.view.scene, this.view.camera);
    this.syncHud();
    this.publishDiagnostics();
  }

  private fitViewport(force: boolean): void {
    const maxDpr = this.adaptiveDpr.getMaxDpr();
    const resized = resizeRenderer(this.renderer, maxDpr, (w, h) => {
      this.view.resize(w, h);
    });
    if (!resized && force) {
      const w = Math.max(1, Math.floor(this.canvas.clientWidth));
      const h = Math.max(1, Math.floor(this.canvas.clientHeight));
      this.view.resize(w, h);
    }
  }

  private syncSettingsUi(): void {
    this.muteBtn.textContent = this.audio.isMuted() ? 'Sound: Off' : 'Sound: On';
    this.hapticsBtn.textContent = this.haptics.isEnabled() ? 'Haptics: On' : 'Haptics: Off';
    this.dailyBtn.textContent = this.dailyMode ? 'Daily Seed: On' : 'Daily Seed: Off';
    this.dailyBadge.classList.toggle('hidden', !this.dailyMode);
    this.paletteBtn.textContent = `Palette: ${this.activeColourSet.name}`;
  }

  private applyColourSet(id: string): void {
    const set = getColourSet(id);
    this.activeColourSet = set;
    this.view.setColourSet(set);
    this.storage.setJson(KEY_SELECTED_SET, set.id);
    for (let i = 0; i < this.evoDots.length; i += 1) {
      const swatch = set.colors[i];
      if (swatch) this.evoDots[i].style.background = swatch.css;
    }
    const nextSwatch = set.colors[this.sim.getSnapshot().nextLevel];
    if (nextSwatch) this.nextSwatchEl.style.background = nextSwatch.css;
    this.syncSettingsUi();
  }

  private checkMilestoneUnlocks(score: number): void {
    let changed = false;
    for (const set of COLOUR_SETS) {
      if (score >= set.unlockScore && !this.unlockedSets.includes(set.id)) {
        this.unlockedSets.push(set.id);
        changed = true;
        if (this.loadingDone) {
          this.spawnScorePopup(0, 5.2, `UNLOCKED: ${set.name}!`, true);
        }
      }
    }
    if (changed) {
      this.storage.setJson(KEY_UNLOCKED_SETS, this.unlockedSets);
    }
  }

  private syncStatsOverlay(): void {
    this.statRunsEl.textContent = String(this.stats.runsPlayed);
    this.statBestEl.textContent = String(this.stats.lifetimeBestScore);
    this.statDailyBestEl.textContent = String(this.stats.dailyBestScore);
    this.statMergesEl.textContent = String(this.stats.totalMerges);
    this.statSupernovasEl.textContent = String(this.stats.totalSupernovas);
    this.statHighestEl.textContent = BLOB_LEVELS[this.stats.highestLevel]?.name ?? 'Drop';
    this.statPalettesEl.textContent = `${this.unlockedSets.length} / ${COLOUR_SETS.length}`;
  }

  private syncHud(): void {
    const snap = this.sim.getSnapshot();
    if (this.dailyMode) {
      if (snap.score > this.dailyBestScore) {
        this.dailyBestScore = snap.score;
        this.storage.setJson(dailyBestKey(), this.dailyBestScore);
        if (this.dailyBestScore > this.stats.dailyBestScore) {
          this.stats.dailyBestScore = this.dailyBestScore;
          this.storage.setJson(KEY_STATS, this.stats);
        }
        this.checkMilestoneUnlocks(this.dailyBestScore);
      }
    } else if (snap.score > this.bestScore) {
      this.bestScore = snap.score;
      this.storage.setJson(KEY_BEST_SCORE, this.bestScore);
      if (this.bestScore > this.stats.lifetimeBestScore) {
        this.stats.lifetimeBestScore = this.bestScore;
        this.storage.setJson(KEY_STATS, this.stats);
      }
      this.checkMilestoneUnlocks(this.bestScore);
    }
    if (snap.highestLevel > this.bestLevel) {
      this.bestLevel = snap.highestLevel;
      this.storage.setJson(KEY_BEST_LEVEL, this.bestLevel);
      if (this.bestLevel > this.stats.highestLevel) {
        this.stats.highestLevel = this.bestLevel;
        this.storage.setJson(KEY_STATS, this.stats);
      }
    }

    const activeBest = this.dailyMode ? this.dailyBestScore : this.bestScore;
    if (snap.score !== this.lastScore) {
      this.lastScore = snap.score;
      this.scoreEl.textContent = String(snap.score);
    }
    if (activeBest !== this.lastBest) {
      this.lastBest = activeBest;
      this.bestEl.textContent = String(activeBest);
      this.pauseBestEl.textContent = String(activeBest);
    }
    if (snap.nextLevel !== this.lastNextLevel) {
      this.lastNextLevel = snap.nextLevel;
      const spec = BLOB_LEVELS[snap.nextLevel];
      this.nextLevelEl.textContent = spec.name;
      this.nextSwatchEl.style.background =
        this.activeColourSet.colors[snap.nextLevel]?.css ?? spec.cssColor;
    }
    if (snap.highestLevel !== this.lastMaxLevel) {
      this.lastMaxLevel = snap.highestLevel;
      this.maxLevelEl.textContent = BLOB_LEVELS[snap.highestLevel].name;
      for (let i = 0; i < this.evoDots.length; i += 1) {
        this.evoDots[i].classList.toggle('unlocked', i <= snap.highestLevel);
      }
    }
    if (snap.shakesLeft !== this.lastShakesLeft) {
      this.lastShakesLeft = snap.shakesLeft;
      this.shakeBtn.textContent = `Shake (${snap.shakesLeft})`;
      this.shakeBtn.disabled = snap.shakesLeft <= 0;
    }

    const paused = this.isPaused();
    if (paused !== this.lastPaused || snap.state !== this.lastState) {
      this.lastPaused = paused;
      this.lastState = snap.state;
      const isDead = snap.state === 'dead';
      this.pauseOverlay.classList.toggle('hidden', !paused || isDead || this.statsOpen);
      this.statsOverlay.classList.toggle('hidden', !this.statsOpen);
      this.gameOverOverlay.classList.toggle('hidden', !isDead);
      if (isDead) {
        this.finalScoreEl.textContent = String(snap.score);
        this.finalBestEl.textContent = String(activeBest);
        this.finalLevelEl.textContent = BLOB_LEVELS[snap.highestLevel].name;
      }
    }
  }

  private restartRun(seed?: number): void {
    this.activePointerId = null;
    this.runCounted = false;
    this.statsOpen = false;
    this.pauseReasons.clear();
    this.adaptiveDpr.setSuspended(false);
    this.loop.resume();
    this.resetSlowMo();
    this.view.particles.reset();
    for (let i = 0; i < this.popups.length; i += 1) {
      this.popups[i].active = false;
      this.popups[i].el.style.opacity = '0';
    }
    const targetSeed = seed ?? (this.dailyMode ? dailySeedFromDate() : readUrlSeed());
    this.sim.reset(targetSeed);
    this.lastState = '';
    this.lastPaused = false;
    this.lastBest = -1;
    this.lastMaxLevel = -1;
    this.lastShakesLeft = -1;
    this.syncSettingsUi();
    this.syncHud();
    this.publishDiagnostics();
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('pointermove', this.onPointerMove);
    this.canvas.addEventListener('pointerdown', this.onPointerDown);
    this.canvas.addEventListener('pointerup', this.onPointerUp);
    this.canvas.addEventListener('pointercancel', this.onPointerCancel);
    this.canvas.addEventListener('webglcontextlost', this.onContextLost);
    this.canvas.addEventListener('webglcontextrestored', this.onContextRestored);
    this.shakeBtn.addEventListener('click', this.onShakeClick);
    this.pauseBtn.addEventListener('click', this.onPauseClick);
    this.restartBtn.addEventListener('click', this.onRestartClick);
    this.resumeBtn.addEventListener('click', this.onResumeClick);
    this.pauseRestartBtn.addEventListener('click', this.onRestartClick);
    this.muteBtn.addEventListener('click', this.onMuteClick);
    this.hapticsBtn.addEventListener('click', this.onHapticsClick);
    this.dailyBtn.addEventListener('click', this.onDailyClick);
    this.paletteBtn.addEventListener('click', this.onPaletteClick);
    this.statsBtn.addEventListener('click', this.onStatsOpenClick);
    this.statsCloseBtn.addEventListener('click', this.onStatsCloseClick);
    this.gameOverRestartBtn.addEventListener('click', this.onRestartClick);
  }

  private readonly onResize = (): void => {
    this.fitViewport(true);
  };

  private readonly onContextLost = (e: Event): void => {
    e.preventDefault();
    this.addPauseReason('contextlost');
  };

  private readonly onContextRestored = (): void => {
    this.removePauseReason('contextlost');
  };

  private readonly onShakeClick = (): void => {
    if (this.isPaused()) return;
    this.sim.triggerShake();
    this.processSimEvents();
    this.syncHud();
  };

  private readonly onPauseClick = (): void => {
    if (this.sim.flow.isDead()) return;
    if (this.isPaused()) {
      this.pauseReasons.clear();
      this.removePauseReason('user');
    } else {
      this.addPauseReason('user');
    }
  };

  private readonly onResumeClick = (): void => {
    this.pauseReasons.clear();
    this.removePauseReason('user');
  };

  private readonly onMuteClick = (): void => {
    this.audio.toggleMuted();
    this.syncSettingsUi();
    this.publishDiagnostics();
  };

  private readonly onHapticsClick = (): void => {
    this.haptics.toggle();
    this.syncSettingsUi();
    this.publishDiagnostics();
  };

  private readonly onDailyClick = (): void => {
    this.dailyMode = !this.dailyMode;
    this.restartRun();
  };

  private readonly onPaletteClick = (): void => {
    const idx = this.unlockedSets.indexOf(this.activeColourSet.id);
    const nextId = this.unlockedSets[(idx + 1) % this.unlockedSets.length] ?? 'classic';
    this.applyColourSet(nextId);
    this.publishDiagnostics();
  };

  private readonly onStatsOpenClick = (): void => {
    this.statsOpen = true;
    this.syncStatsOverlay();
    this.pauseOverlay.classList.add('hidden');
    this.statsOverlay.classList.remove('hidden');
  };

  private readonly onStatsCloseClick = (): void => {
    this.statsOpen = false;
    this.statsOverlay.classList.add('hidden');
    if (this.isPaused() && !this.sim.flow.isDead()) {
      this.pauseOverlay.classList.remove('hidden');
    }
  };

  private readonly onRestartClick = (): void => {
    this.restartRun();
  };

  private readonly onPointerDown = (e: PointerEvent): void => {
    if ((e.target as HTMLElement | null)?.closest('[data-ui-control]')) return;
    if (this.isPaused()) return;
    if (this.sim.flow.isDead()) {
      if (this.sim.flow.canRestart(performance.now())) {
        this.restartRun();
      }
      return;
    }
    if (!this.sim.flow.isPlaying()) return;
    if (this.activePointerId !== null) return;

    this.activePointerId = e.pointerId;
    try {
      this.canvas.setPointerCapture(e.pointerId);
    } catch {
      // ignore synthetic pointer events
    }
    const wx = this.view.screenToWorldX(e.clientX, e.clientY, this.canvas);
    if (wx !== null) this.sim.setHeldX(wx);
  };

  private readonly onPointerMove = (e: PointerEvent): void => {
    if (this.isPaused() || !this.sim.flow.isPlaying()) return;
    if (e.pointerType === 'touch' && this.activePointerId !== e.pointerId) return;
    const wx = this.view.screenToWorldX(e.clientX, e.clientY, this.canvas);
    if (wx !== null) this.sim.setHeldX(wx);
  };

  private readonly onPointerUp = (e: PointerEvent): void => {
    if (this.activePointerId !== e.pointerId) return;
    this.activePointerId = null;
    try {
      this.canvas.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (this.isPaused()) return;
    const wx = this.view.screenToWorldX(e.clientX, e.clientY, this.canvas);
    if (wx !== null) this.sim.setHeldX(wx);
    this.sim.drop();
  };

  private readonly onPointerCancel = (e: PointerEvent): void => {
    if (this.activePointerId === e.pointerId) {
      this.activePointerId = null;
    }
  };

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (e.code === 'KeyP' || e.code === 'Escape') {
      e.preventDefault();
      this.onPauseClick();
      return;
    }
    if (e.code === 'KeyM') {
      e.preventDefault();
      this.onMuteClick();
      return;
    }
    if (this.isPaused()) return;

    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      e.preventDefault();
      this.moveLeft = true;
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      e.preventDefault();
      this.moveRight = true;
    } else if (e.code === 'KeyS') {
      e.preventDefault();
      this.sim.triggerShake();
      this.processSimEvents();
      this.syncHud();
    } else if (e.code === 'Space') {
      e.preventDefault();
      if (this.sim.flow.isDead()) {
        if (this.sim.flow.canRestart(performance.now())) {
          this.restartRun();
        }
      } else {
        this.sim.drop();
      }
    } else if (e.code === 'KeyR') {
      e.preventDefault();
      this.restartRun();
    }
  };

  private readonly onKeyUp = (e: KeyboardEvent): void => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      this.moveLeft = false;
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      this.moveRight = false;
    }
  };

  private publishDiagnostics(): void {
    const snap = this.sim.getSnapshot();
    const info = this.renderer.info;
    window.__JELLY_DIAGNOSTICS__ = {
      frame: this.frameCount,
      state: snap.state,
      paused: this.isPaused(),
      loadingDone: this.loadingDone,
      muted: this.audio.isMuted(),
      audioInitialized: this.audio.getContext() !== null,
      audioUnlocked: this.audio.isUnlocked(),
      hapticsEnabled: this.haptics.isEnabled(),
      score: snap.score,
      bestScore: this.bestScore,
      dailyBestScore: this.dailyBestScore,
      dailyMode: this.dailyMode,
      seed: snap.seed,
      selectedSet: this.activeColourSet.id,
      unlockedSets: [...this.unlockedSets],
      stats: { ...this.stats },
      highestLevel: snap.highestLevel,
      blobCount: snap.blobCount,
      mergeCount: snap.mergeCount,
      dropsCount: snap.dropsCount,
      chainCount: snap.chainCount,
      shakesLeft: snap.shakesLeft,
      heldLevel: snap.heldLevel,
      nextLevel: snap.nextLevel,
      heldX: snap.heldX,
      dangerTimer: snap.dangerTimer,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      calls: info.render.calls,
      dpr: this.renderer.getPixelRatio(),
    };
  }

  private exposeTestHooks(): void {
    if (!import.meta.env.DEV) return;
    window.__JELLY_HOOKS__ = {
      reset: (seed?: number) => this.restartRun(seed),
      setHeldX: (x: number) => this.sim.setHeldX(x),
      drop: () => this.sim.drop() !== null,
      spawnBlob: (level: number, x: number, y: number) => {
        this.sim.spawnBlobForTest(level, x, y, true);
      },
      simulate: (seconds: number) => {
        const dt = 1 / PHYSICS.fixedHz;
        const steps = Math.max(1, Math.round(seconds * PHYSICS.fixedHz));
        const baseNow = performance.now();
        for (let i = 0; i < steps; i += 1) {
          this.sim.step(dt, baseNow + i * dt * 1000);
          this.processSimEvents();
          this.view.particles.update(dt);
        }
        this.view.sync(this.sim, 1, this.elapsedSec);
        this.renderer.render(this.view.scene, this.view.camera);
        this.syncHud();
        this.publishDiagnostics();
      },
    };
  }
}
