import { FixedLoop } from '@shell/headless';
import { createRenderer, resizeRenderer } from '@shell/three';
import * as THREE from 'three';
import { REBUILD_BUDGET } from '../data/city';
import { PALETTE, PLAYER, SOLVER } from '../data/physics';
import { getToolSpec, type ToolId } from '../data/tools';
import { CitySim, type SimEvent } from '../sim/CitySim';
import { CityView } from '../view/CityView';

function readUrlSeed(): number {
  const raw = new URLSearchParams(window.location.search).get('seed');
  if (!raw) return 1;
  const n = Math.floor(Math.abs(Number(raw))) >>> 0;
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function isMobileMode(): boolean {
  const params = new URLSearchParams(window.location.search);
  if (params.get('mobile') === '1') return true;
  if (params.get('mobile') === '0') return false;
  return window.matchMedia?.('(pointer: coarse)').matches ?? false;
}

function isSliceMode(): boolean {
  return new URLSearchParams(window.location.search).get('mode') === 'slice';
}

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly sim: CitySim;
  private readonly view: CityView;
  private readonly loop: FixedLoop;
  private readonly mobileProfile: boolean;

  private readonly toolNameEl: HTMLElement;
  private readonly seedValueEl: HTMLElement;
  private readonly cellsCountEl: HTMLElement;
  private readonly chunksCountEl: HTMLElement;
  private readonly topplesCountEl: HTMLElement;
  private readonly cueBannerEl: HTMLElement;
  private readonly lockOverlayEl: HTMLElement;
  private readonly wipeOverlayEl: HTMLElement;
  private readonly resumeBtn: HTMLButtonElement;

  private readonly keys = new Set<string>();
  private readonly simEvents: SimEvent[] = [];
  private pointerLocked = false;
  private paused = false;
  private frameCount = 0;
  private cueTimer = 0;
  private wipeTimer = 0;
  private towerBInitialCells = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.mobileProfile = isMobileMode();
    this.renderer = createRenderer(canvas, {
      antialias: !this.mobileProfile,
      shadows: !this.mobileProfile,
      toneMapping: THREE.NoToneMapping,
    });
    this.renderer.setClearColor(PALETTE.skyHex, 1);

    this.sim = new CitySim({
      seed: readUrlSeed(),
      isMobile: this.mobileProfile,
      sliceMode: isSliceMode(),
    });
    this.view = new CityView(this.mobileProfile);
    this.view.rebuildStaticCity(this.sim);
    this.towerBInitialCells = this.sim.buildings[1]?.solidCount ?? 0;

    this.toolNameEl = document.getElementById('tool-name')!;
    this.seedValueEl = document.getElementById('seed-value')!;
    this.cellsCountEl = document.getElementById('cells-count')!;
    this.chunksCountEl = document.getElementById('chunks-count')!;
    this.topplesCountEl = document.getElementById('topples-count')!;
    this.cueBannerEl = document.getElementById('cue-banner')!;
    this.lockOverlayEl = document.getElementById('lock-overlay')!;
    this.wipeOverlayEl = document.getElementById('wipe-overlay')!;
    this.resumeBtn = document.getElementById('resume-btn') as HTMLButtonElement;

    this.loop = new FixedLoop(
      (dt) => this.fixedStep(dt),
      () => this.renderFrame(),
      { fixedHz: SOLVER.fixedHz },
    );

    this.bindEvents();
    this.fitViewport(true);
    this.syncHud();
    this.exposeTestHooks();
    this.publishDiagnostics();
  }

  start(): void {
    this.loop.start();
  }

  dispose(): void {
    this.loop.stop();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('wheel', this.onWheel);
    document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('mousemove', this.onMouseMove);
    this.resumeBtn.removeEventListener('click', this.onResumeClick);
    this.view.dispose();
    this.renderer.dispose();
  }

  private requestLock(): void {
    this.paused = false;
    this.lockOverlayEl.classList.add('hidden');
    try {
      const maybePromise = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {});
      }
    } catch {
      // Ignore Pointer Lock denial in headless/sandboxed environments
    }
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

    if (this.paused) return;

    const fwd =
      (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
      (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
    const right =
      (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0) -
      (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0);
    const jump = this.keys.has('Space');

    this.sim.step(dt, fwd, right, jump);
    this.processSimEvents();

    if (this.cueTimer > 0) {
      this.cueTimer = Math.max(0, this.cueTimer - dt);
      if (this.cueTimer === 0) {
        this.cueBannerEl.classList.add('hidden');
      }
    }
  }

  private processSimEvents(): void {
    const events = this.sim.drainEvents(this.simEvents);
    for (let i = 0; i < events.length; i += 1) {
      const ev = events[i];
      if (ev.type === 'hit') {
        this.view.triggerCameraShake(0.06, 0.14);
      } else if (ev.type === 'clink') {
        this.showCue('CLINK! Upgrade tool (press 2 for RPG)');
      } else if (ev.type === 'explosion') {
        this.view.triggerFlash(ev.x, ev.y, ev.z, ev.radius);
        this.view.triggerCameraShake(0.18, 0.28);
      } else if (ev.type === 'topple') {
        this.view.triggerCameraShake(0.24, 0.42);
        this.showCue('TOPPLED!');
      }
    }
  }

  private showCue(msg: string): void {
    this.cueBannerEl.textContent = msg;
    this.cueBannerEl.classList.remove('hidden');
    this.cueTimer = 2.0;
  }

  private renderFrame(): void {
    this.fitViewport(false);
    this.frameCount += 1;
    this.view.sync(this.sim, 1 / SOLVER.fixedHz);
    this.renderer.render(this.view.scene, this.view.camera);
    this.syncHud();
    this.publishDiagnostics();
  }

  private fitViewport(force: boolean): void {
    const maxDpr = this.mobileProfile ? 1.5 : 2;
    const resized = resizeRenderer(this.renderer, maxDpr, (w, h) => {
      this.view.resize(w, h);
    });
    if (!resized && force) {
      const w = Math.max(1, Math.floor(this.canvas.clientWidth));
      const h = Math.max(1, Math.floor(this.canvas.clientHeight));
      this.view.resize(w, h);
    }
  }

  private syncHud(): void {
    const spec = getToolSpec(this.sim.player.toolId);
    this.toolNameEl.textContent = `${spec.name} (Tier ${spec.tier})`;
    this.seedValueEl.textContent = this.sim.sliceMode ? 'Slice' : String(this.sim.seed);
    this.cellsCountEl.textContent = String(this.sim.totalSolidCells);
    this.chunksCountEl.textContent = String(this.sim.collapse.activeChunkCount);
    this.topplesCountEl.textContent = String(this.sim.collapse.toppleCount);
  }

  private triggerWipe(): void {
    this.wipeTimer = REBUILD_BUDGET.wipeDurationSec;
    this.wipeOverlayEl.classList.remove('hidden');
    this.wipeOverlayEl.classList.add('active');
  }

  private resetLot(newSeed?: number, withWipe = false): number {
    if (withWipe) this.triggerWipe();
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
    this.cueTimer = 0;
    this.cueBannerEl.classList.add('hidden');
    this.syncHud();
    this.publishDiagnostics();
    return totalMs;
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('wheel', this.onWheel, { passive: true });
    document.addEventListener('pointerlockchange', this.onPointerLockChange);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    this.canvas.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mousemove', this.onMouseMove);
    this.resumeBtn.addEventListener('click', this.onResumeClick);
  }

  private readonly onResize = (): void => {
    this.fitViewport(true);
  };

  private readonly onResumeClick = (): void => {
    this.requestLock();
  };

  private readonly onPointerLockChange = (): void => {
    this.pointerLocked = document.pointerLockElement === this.canvas;
    if (!this.pointerLocked) {
      this.keys.clear();
      this.lockOverlayEl.classList.remove('hidden');
    } else {
      this.paused = false;
      this.lockOverlayEl.classList.add('hidden');
    }
    this.publishDiagnostics();
  };

  private readonly onVisibilityChange = (): void => {
    if (document.hidden) {
      this.paused = true;
      this.keys.clear();
      this.lockOverlayEl.classList.remove('hidden');
    }
  };

  private readonly onMouseDown = (e: MouseEvent): void => {
    if (e.button !== 0) return;
    if (!this.pointerLocked) {
      this.requestLock();
      return;
    }
    if (!this.paused) {
      this.sim.usePrimaryTool();
      this.processSimEvents();
    }
  };

  private readonly onMouseMove = (e: MouseEvent): void => {
    if (!this.pointerLocked || this.paused) return;
    this.sim.player.yaw -= e.movementX * PLAYER.lookSensitivity;
    this.sim.player.pitch = Math.max(
      -PLAYER.maxPitchRad,
      Math.min(PLAYER.maxPitchRad, this.sim.player.pitch - e.movementY * PLAYER.lookSensitivity),
    );
  };

  private readonly onWheel = (e: WheelEvent): void => {
    if (this.paused) return;
    const next: ToolId =
      this.sim.player.toolId === 'sledgehammer' ? 'rpg' : 'sledgehammer';
    if (e.deltaY !== 0) {
      this.sim.selectTool(next);
      this.syncHud();
    }
  };

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    if (e.code === 'Digit1') {
      this.sim.selectTool('sledgehammer');
      this.syncHud();
      return;
    }
    if (e.code === 'Digit2') {
      this.sim.selectTool('rpg');
      this.syncHud();
      return;
    }
    if (e.code === 'KeyR') {
      e.preventDefault();
      this.resetLot(undefined, true);
      return;
    }
    if (e.code === 'KeyN') {
      e.preventDefault();
      this.resetLot(this.sim.seed + 1, true);
      return;
    }
    if (e.code === 'Escape') {
      this.paused = true;
      this.keys.clear();
      this.lockOverlayEl.classList.remove('hidden');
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
      paused: this.paused,
      pointerLocked: this.pointerLocked,
      isMobile: this.mobileProfile,
      seed: this.sim.seed,
      cityHash: this.sim.cityHash,
      activeBuildings: this.sim.activeBuildingCount,
      propCount: this.sim.props.activeCount,
      rebuildMs: this.sim.lastRebuildMs,
      toolId: this.sim.player.toolId,
      toolName: getToolSpec(this.sim.player.toolId).name,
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
      reset: () => this.resetLot(undefined, false),
      rebuildCity: (seed: number, isMobile?: boolean) => {
        const t0 = performance.now();
        this.sim.rebuildCity(seed, isMobile ?? this.mobileProfile);
        this.view.rebuildStaticCity(this.sim);
        const ms = performance.now() - t0;
        this.sim.lastRebuildMs = ms;
        this.syncHud();
        this.publishDiagnostics();
        return ms;
      },
      cutTallestTower: () => {
        const idx = this.sim.tallestBuildingIndex;
        const g = this.sim.buildings[idx];
        if (!g) return 0;
        const count = this.sim.cutBuildingBase(idx, Math.floor(g.nx * 0.4), g.nx - 1, 2);
        this.sim.step(1 / SOLVER.fixedHz, 0, 0, false);
        this.processSimEvents();
        this.view.sync(this.sim, 1 / SOLVER.fixedHz);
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
      selectTool: (id: 'sledgehammer' | 'rpg') => {
        this.sim.selectTool(id);
        this.syncHud();
        this.publishDiagnostics();
      },
      fire: () => {
        const ok = this.sim.usePrimaryTool();
        this.processSimEvents();
        this.publishDiagnostics();
        return ok;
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
        }
        this.view.sync(this.sim, dt);
        this.renderer.render(this.view.scene, this.view.camera);
        this.syncHud();
        this.publishDiagnostics();
      },
    };
  }
}
