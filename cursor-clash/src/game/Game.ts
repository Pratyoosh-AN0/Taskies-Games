import * as THREE from 'three';
import { FixedLoop } from '@shell/headless';
import { createRenderer, resizeRenderer } from '@shell/three';
import { FIXED_HZ } from '../data/arena.ts';
import { CursorInput } from '../input/CursorInput.ts';
import { ArenaSim } from '../sim/ArenaSim.ts';
import { Hud } from '../ui/Hud.ts';
import { ArenaView } from '../view/ArenaView.ts';

export class Game {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly sim: ArenaSim;
  private readonly view: ArenaView;
  private readonly hud: Hud;
  private readonly input: CursorInput;
  private readonly loop: FixedLoop;

  private hitStopTimer = 0;
  private seedCounter = 1337;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = createRenderer(canvas, {
      antialias: true,
      shadows: false,
      toneMappingExposure: 1.05,
    });

    this.sim = new ArenaSim({ seed: this.seedCounter });
    this.view = new ArenaView();
    this.hud = new Hud({
      onRestart: () => this.restart(),
    });

    this.input = new CursorInput({
      canvas: this.canvas,
      parryButton: this.hud.getParryButton(),
      dashButton: this.hud.getDashButton(),
      camera: this.view.camera,
      onRestart: () => this.restart(),
    });

    this.handleResize();
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('orientationchange', this.handleResize);

    this.loop = new FixedLoop(
      (fixedDt) => {
        const player = this.sim.cursors[0];
        const pInput = this.input.sample(player ? player.x : 0, player ? player.z : 0);
        this.sim.step(fixedDt, pInput);
        this.view.handleSimEvents(this.sim.events);

        for (let i = 0; i < this.sim.events.length; i++) {
          const ev = this.sim.events[i];
          if (ev.type === 'perfectParry') {
            this.hitStopTimer = Math.max(this.hitStopTimer, 0.055);
          } else if (ev.type === 'parry') {
            this.hitStopTimer = Math.max(this.hitStopTimer, 0.035);
          } else if (ev.type === 'eliminated') {
            this.hitStopTimer = Math.max(this.hitStopTimer, 0.08);
          }
        }
      },
      (_alpha, rawDt) => {
        if (this.hitStopTimer > 0) {
          this.hitStopTimer = Math.max(0, this.hitStopTimer - rawDt);
          this.loop.setTimeScale(0);
        } else {
          this.loop.setTimeScale(1);
        }

        this.view.sync(this.sim, rawDt);
        this.hud.sync(this.sim);
        this.renderer.render(this.view.scene, this.view.camera);
      },
      {
        fixedHz: FIXED_HZ,
        maxFrameDeltaSeconds: 0.08,
        maxSubSteps: 6,
      },
    );

    this.exposeDebug();
    this.loop.start();
  }

  private handleResize = (): void => {
    if (this.disposed) return;
    resizeRenderer(this.renderer, 2, (cssW, cssH) => {
      this.view.updateCameraFraming(cssW, cssH);
    });
  };

  public restart(): void {
    this.seedCounter = (this.seedCounter + 7919) % 100000;
    this.hitStopTimer = 0;
    this.loop.setTimeScale(1);
    this.sim.reset(this.seedCounter);
    this.view.resetTrail();
    this.hud.sync(this.sim);
  }

  private exposeDebug(): void {
    const win = window as unknown as Record<string, unknown>;
    win.__CURSOR_CLASH_DEBUG__ = {
      getStats: () => ({
        drawCalls: this.renderer.info.render.calls,
        triangles: this.renderer.info.render.triangles,
        geometries: this.renderer.info.memory.geometries,
        dpr: this.renderer.getPixelRatio(),
        phase: this.sim.phase,
        aliveCount: this.sim.aliveCount,
        orbSpeed: this.sim.getHudOrbSpeed(),
        playerPos: this.sim.cursors[0]
          ? { x: this.sim.cursors[0].x, z: this.sim.cursors[0].z }
          : null,
        playerParryActive: this.sim.cursors[0]?.parryActiveTimer ?? 0,
        playerDashCd: this.sim.cursors[0]?.dashCooldownTimer ?? 0,
      }),
      restart: () => this.restart(),
    };
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.loop.stop();
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('orientationchange', this.handleResize);
    this.input.dispose();
    this.view.dispose();
    this.renderer.dispose();
  }
}
