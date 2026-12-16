import * as THREE from 'three';
import { FixedLoop } from '@shell/headless';
import { InputLayer } from '@shell/headless';
import { createRenderer, disposeObject3D, resizeRenderer } from '@shell/three';
import { CAMERA } from '../data/camera';
import { PALETTE } from '../data/palette';
import { PHYSICS } from '../data/physics';
import { WORLD } from '../data/world';
import { PlayerSim } from '../sim/PlayerSim';
import { PlayerView } from '../view/PlayerView';
import { WorldView } from '../view/WorldView';

type ActionName = 'jump' | 'slam';

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly sim = new PlayerSim(PHYSICS);
  private readonly playerView = new PlayerView();
  private readonly worldView = new WorldView();
  private readonly input: InputLayer<ActionName>;
  private readonly loop: FixedLoop;
  private readonly resizeObserver: ResizeObserver;

  private leadTarget: number = CAMERA.minLead;
  private leadCurrent: number = CAMERA.minLead;
  private renderedPlayerX = 0;
  private renderedPlayerY = PHYSICS.playerHeight / 2;
  private lastJumpHeld = false;
  private lastSlamHeld = false;
  private pausedForScreenshot = false;
  private frame = 0;
  private elapsed = 0;
  private fixedSteps = 0;
  private disposed = false;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.renderer = createRenderer(canvas, {
      toneMapping: THREE.NoToneMapping,
      shadows: false,
    });
    this.scene.background = new THREE.Color(PALETTE.mint);

    this.camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
    this.scene.add(this.playerView.mesh);
    this.scene.add(this.worldView.group);
    this.setupLighting();

    this.input = new InputLayer<ActionName>(canvas, {
      jump: { keys: ['Space', 'ArrowUp'], pointer: true },
      slam: { keys: ['ArrowDown', 'KeyS'], swipeDownPx: 24 },
    });

    this.loop = new FixedLoop(
      (fixedDt) => this.fixedUpdate(fixedDt),
      (alpha, rawFrameDt) => this.render(alpha, rawFrameDt),
      {
        fixedHz: PHYSICS.fixedHz,
        maxFrameDeltaSeconds: PHYSICS.maxFrameDeltaSeconds,
        maxSubSteps: PHYSICS.maxSubSteps,
      },
    );

    this.handleResize();
    this.leadCurrent = this.leadTarget;
    this.resetVisuals();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(canvas);
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('orientationchange', this.handleResize);

    this.installTestHooks();
    this.publishDiagnostics();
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
    this.input.dispose();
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

  private readonly handleResize = (): void => {
    const width = Math.max(1, this.canvas.clientWidth);
    const height = Math.max(1, this.canvas.clientHeight);
    resizeRenderer(this.renderer, 2);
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

    if (this.pausedForScreenshot) return;

    this.sim.step(
      fixedDt,
      {
        jumpDown: actions.jump.down,
        jumpUp: actions.jump.up,
        jumpHeld: actions.jump.held,
        slamDown: actions.slam.down,
      },
      WORLD.groundLevel,
    );
    this.fixedSteps += 1;
    this.elapsed += fixedDt;
  }

  private render(alpha: number, rawFrameDt: number): void {
    const playerX = THREE.MathUtils.lerp(this.sim.prevX, this.sim.x, alpha);
    const playerY = THREE.MathUtils.lerp(this.sim.prevY, this.sim.y, alpha);
    this.renderedPlayerX = playerX;
    this.renderedPlayerY = playerY;

    const blend =
      1 - Math.exp(-CAMERA.leadFollowLambda * Math.max(0, rawFrameDt));
    this.leadCurrent += (this.leadTarget - this.leadCurrent) * blend;

    this.playerView.update(playerX, playerY);
    const cameraCenterX = playerX + this.leadCurrent;
    this.worldView.update(cameraCenterX);
    this.updateCamera(cameraCenterX);

    this.renderer.render(this.scene, this.camera);
    this.frame += 1;
    this.publishDiagnostics();
  }

  private updateCamera(centerX: number): void {
    this.camera.position.set(centerX, CAMERA.height, CAMERA.distance);
    this.camera.lookAt(centerX, CAMERA.lookHeight, 0);
  }

  private resetVisuals(): void {
    this.renderedPlayerX = this.sim.x;
    this.renderedPlayerY = this.sim.y;
    this.playerView.update(this.sim.x, this.sim.y);
    const cameraCenterX = this.sim.x + this.leadCurrent;
    this.worldView.update(cameraCenterX);
    this.updateCamera(cameraCenterX);
  }

  private resetRun(): void {
    this.sim.reset();
    this.input.clear();
    this.leadCurrent = this.leadTarget;
    this.lastJumpHeld = false;
    this.lastSlamHeld = false;
    this.resetVisuals();
  }

  private installTestHooks(): void {
    window.__THREE_GAME_TEST_HOOKS__ = {
      setState: (name: string) => {
        if (name !== 'playing') {
          throw new Error(`Unknown state: ${name}`);
        }
        this.pausedForScreenshot = false;
        this.resetRun();
        this.publishDiagnostics();
        return { state: name };
      },
      setPausedForScreenshot: (paused: boolean) => {
        this.pausedForScreenshot = paused;
      },
    };
  }

  private publishDiagnostics(): void {
    const info = this.renderer.info;
    window.__THREE_GAME_DIAGNOSTICS__ = {
      frame: this.frame,
      elapsed: this.elapsed,
      fixedSteps: this.fixedSteps,
      paused: this.pausedForScreenshot,
      player: {
        x: this.renderedPlayerX,
        y: this.renderedPlayerY,
        vx: this.sim.vx,
        vy: this.sim.vy,
        boostVx: this.sim.boostVx,
        grounded: this.sim.grounded,
        airJumpsLeft: this.sim.airJumpsLeft,
        coyoteTimer: this.sim.coyoteTimer,
        bufferTimer: this.sim.bufferTimer,
        jumpCutApplied: this.sim.jumpCutApplied,
        slamming: this.sim.slamming,
        justSlammed: this.sim.justSlammed,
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
