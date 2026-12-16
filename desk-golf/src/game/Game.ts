import * as THREE from 'three';
import { FixedLoop } from '@shell/headless';
import { createRenderer, disposeObject3D, resizeRenderer } from '@shell/three';
import { CAMERA } from '../data/camera';
import { PALETTE } from '../data/palette';
import { PHYSICS } from '../data/physics';
import { WORLD } from '../data/world';
import { AimInput, type AimInputState } from '../input/AimInput';
import { GolfSim } from '../sim/GolfSim';
import { BallView, type AimVisual } from '../view/BallView';
import { CourseView } from '../view/CourseView';

type GolfState = 'aiming' | 'rolling' | 'holed';

interface WorldPoint {
  x: number;
  z: number;
}

const NEUTRAL_INPUT: AimInputState = {
  aiming: false,
  startX: 0,
  startY: 0,
  currentX: 0,
  currentY: 0,
  released: false,
  restartPressed: false,
};

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly sim = new GolfSim();
  private readonly courseView = new CourseView();
  private readonly ballView = new BallView();
  private readonly input: AimInput;
  private readonly loop: FixedLoop;
  private readonly resizeObserver: ResizeObserver;

  private readonly raycaster = new THREE.Raycaster();
  private readonly groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly ndc = new THREE.Vector2();
  private readonly hitPoint = new THREE.Vector3();

  private state: GolfState = 'aiming';
  private strokes = 0;
  private lastInput: AimInputState = { ...NEUTRAL_INPUT };
  private lastAim: AimVisual | null = null;
  private renderedBallX: number = WORLD.tee.x;
  private renderedBallZ: number = WORLD.tee.z;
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
    this.scene.background = new THREE.Color(PALETTE.wood);

    this.camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
    this.camera.position.set(CAMERA.position.x, CAMERA.position.y, CAMERA.position.z);
    this.camera.lookAt(CAMERA.target.x, CAMERA.target.y, CAMERA.target.z);

    this.scene.add(this.courseView.group);
    this.scene.add(this.ballView.group);
    this.setupLighting();

    this.input = new AimInput(canvas);

    this.loop = new FixedLoop(
      (fixedDt) => this.fixedUpdate(fixedDt),
      (alpha) => this.render(alpha),
      {
        fixedHz: PHYSICS.fixedHz,
        maxFrameDeltaSeconds: PHYSICS.maxFrameDeltaSeconds,
        maxSubSteps: PHYSICS.maxSubSteps,
      },
    );

    this.handleResize();
    this.ballView.update(this.sim.x, this.sim.z, null);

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
    const hemisphere = new THREE.HemisphereLight(0xffffff, PALETTE.felt, 1.6);
    this.scene.add(hemisphere);

    const directional = new THREE.DirectionalLight(0xffffff, 2.0);
    directional.position.set(6, 12, 8);
    this.scene.add(directional);
  }

  private readonly handleResize = (): void => {
    const width = Math.max(1, this.canvas.clientWidth);
    const height = Math.max(1, this.canvas.clientHeight);
    resizeRenderer(this.renderer, 2);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  };

  private fixedUpdate(dt: number): void {
    this.lastInput = this.input.sample();

    if (!this.pausedForScreenshot) {
      if (this.lastInput.restartPressed) {
        this.resetRun();
      }

      if (this.state === 'aiming' && this.lastInput.released) {
        const shot = this.resolveAim(
          this.lastInput.startX,
          this.lastInput.startY,
          this.lastInput.currentX,
          this.lastInput.currentY,
        );
        if (shot) {
          const speed = (shot.pull / PHYSICS.maxPull) * PHYSICS.maxLaunchSpeed;
          this.sim.shoot(shot.dirX, shot.dirZ, speed);
          this.strokes += 1;
        }
      }

      this.sim.step(dt);

      if (this.sim.holed) {
        this.state = 'holed';
      } else if (this.sim.moving) {
        this.state = 'rolling';
      } else {
        this.state = 'aiming';
      }
    }

    this.fixedSteps += 1;
    this.elapsed += dt;
  }

  private render(alpha: number): void {
    const ballX = THREE.MathUtils.lerp(this.sim.prevX, this.sim.x, alpha);
    const ballZ = THREE.MathUtils.lerp(this.sim.prevZ, this.sim.z, alpha);
    this.renderedBallX = ballX;
    this.renderedBallZ = ballZ;

    this.lastAim = this.computeAimVisual();
    this.ballView.update(ballX, ballZ, this.lastAim);

    this.renderer.render(this.scene, this.camera);
    this.frame += 1;
    this.publishDiagnostics();
  }

  private computeAimVisual(): AimVisual | null {
    if (this.state !== 'aiming' || !this.lastInput.aiming) return null;
    const shot = this.resolveAim(
      this.lastInput.startX,
      this.lastInput.startY,
      this.lastInput.currentX,
      this.lastInput.currentY,
    );
    if (!shot) return null;
    return { active: true, dirX: shot.dirX, dirZ: shot.dirZ, pull: shot.pull };
  }

  /**
   * Resolves a drag (CSS-pixel press point and drag point) into a world-space
   * shot direction and pull distance. Returns null when the pull is inside the
   * dead zone, which cancels the shot.
   */
  private resolveAim(
    startX: number,
    startY: number,
    currentX: number,
    currentY: number,
  ): { dirX: number; dirZ: number; pull: number } | null {
    const start = this.unproject(startX, startY);
    const current = this.unproject(currentX, currentY);
    const dirX = start.x - current.x;
    const dirZ = start.z - current.z;
    const rawPull = Math.hypot(dirX, dirZ);
    if (rawPull < PHYSICS.deadZone) return null;
    const pull = Math.min(rawPull, PHYSICS.maxPull);
    return { dirX: dirX / rawPull, dirZ: dirZ / rawPull, pull };
  }

  private unproject(clientX: number, clientY: number): WorldPoint {
    const rect = this.canvas.getBoundingClientRect();
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.ndc.set(ndcX, ndcY);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    if (this.raycaster.ray.intersectPlane(this.groundPlane, this.hitPoint) === null) {
      return { x: 0, z: 0 };
    }
    return { x: this.hitPoint.x, z: this.hitPoint.z };
  }

  private screenPointOf(worldX: number, worldZ: number): { x: number; y: number } {
    this.hitPoint.set(worldX, 0, worldZ);
    this.hitPoint.project(this.camera);
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((this.hitPoint.x + 1) / 2) * rect.width + rect.left,
      y: ((1 - this.hitPoint.y) / 2) * rect.height + rect.top,
    };
  }

  private resetRun(): void {
    this.sim.reset();
    this.strokes = 0;
    this.state = 'aiming';
    this.lastAim = null;
    this.input.clear();
    this.lastInput = { ...NEUTRAL_INPUT };
    this.ballView.update(this.sim.x, this.sim.z, null);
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
      screenPointOf: (worldX: number, worldZ: number) => this.screenPointOf(worldX, worldZ),
    };
  }

  private publishDiagnostics(): void {
    const info = this.renderer.info;
    window.__THREE_GAME_DIAGNOSTICS__ = {
      frame: this.frame,
      elapsed: this.elapsed,
      fixedSteps: this.fixedSteps,
      paused: this.pausedForScreenshot,
      state: this.state,
      strokes: this.strokes,
      ball: {
        x: this.renderedBallX,
        z: this.renderedBallZ,
        vx: this.sim.vx,
        vz: this.sim.vz,
        speed: this.sim.speed,
        moving: this.sim.moving,
        holed: this.sim.holed,
      },
      aim: this.lastAim
        ? {
            active: this.lastAim.active,
            directionX: this.lastAim.dirX,
            directionZ: this.lastAim.dirZ,
            pull: this.lastAim.pull,
          }
        : { active: false, directionX: 0, directionZ: 0, pull: 0 },
      camera: {
        x: this.camera.position.x,
        y: this.camera.position.y,
        z: this.camera.position.z,
      },
      course: {
        halfWidth: WORLD.halfWidth,
        halfDepth: WORLD.halfDepth,
        teeX: WORLD.tee.x,
        teeZ: WORLD.tee.z,
        cupX: WORLD.cup.x,
        cupZ: WORLD.cup.z,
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
