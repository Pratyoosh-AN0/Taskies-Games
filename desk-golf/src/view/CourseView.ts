import * as THREE from 'three';
import { HOLES, type HoleDef, type RotatingGateDef, type SurfaceDef } from '../data/holes';
import { PALETTE } from '../data/palette';
import { PHYSICS } from '../data/physics';
import { WORLD } from '../data/world';
import { getSurfaceCorners, sampleSurface } from '../sim/terrain';
import type { ThemeTextureBundle } from './PbrTextures';
import type { ThemeDef } from './ThemeConfig';

const DESK_BASE_Y = -0.65;
const INK_ELEVATION = 0.008;
const PROP_ELEVATION = 0.015;
const STICKY_ELEVATION = 0.022;
const BRIDGE_ELEVATION = 0.024;

interface GateVisual {
  group: THREE.Group;
  def: RotatingGateDef;
}

function createExactSurfaceGeometry(s: SurfaceDef): THREE.BufferGeometry {
  const c = getSurfaceCorners(s);
  const yb = DESK_BASE_Y;

  const positions = new Float32Array([
    // Top face (2 tris)
    c.x0, c.yNW, c.z0,  c.x0, c.ySW, c.z1,  c.x1, c.yNE, c.z0,
    c.x1, c.yNE, c.z0,  c.x0, c.ySW, c.z1,  c.x1, c.ySE, c.z1,
    // North face (z0)
    c.x0, yb, c.z0,     c.x0, c.yNW, c.z0,  c.x1, yb, c.z0,
    c.x1, yb, c.z0,     c.x0, c.yNW, c.z0,  c.x1, c.yNE, c.z0,
    // South face (z1)
    c.x0, c.ySW, c.z1,  c.x0, yb, c.z1,     c.x1, c.ySE, c.z1,
    c.x1, c.ySE, c.z1,  c.x0, yb, c.z1,     c.x1, yb, c.z1,
    // West face (x0)
    c.x0, yb, c.z0,     c.x0, yb, c.z1,     c.x0, c.yNW, c.z0,
    c.x0, c.yNW, c.z0,  c.x0, yb, c.z1,     c.x0, c.ySW, c.z1,
    // East face (x1)
    c.x1, c.yNE, c.z0,  c.x1, yb, c.z1,     c.x1, yb, c.z0,
    c.x1, c.yNE, c.z0,  c.x1, c.ySE, c.z1,  c.x1, yb, c.z1,
  ]);

  const uvs = new Float32Array([
    0, 0,  0, 1,  1, 0,   1, 0,  0, 1,  1, 1,
    0, 0,  0, 1,  1, 0,   1, 0,  0, 1,  1, 1,
    0, 0,  0, 1,  1, 0,   1, 0,  0, 1,  1, 1,
    0, 0,  0, 1,  1, 0,   1, 0,  0, 1,  1, 1,
    0, 0,  0, 1,  1, 0,   1, 0,  0, 1,  1, 1,
  ]);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * HD Miniclip / Golf Battle 3D course renderer.
 *
 * Uses exact corner heights from `src/sim/terrain.ts` for 1:1 visual/physics
 * parity and borrows theme PBR textures from PbrTextureLibrary so GPU texture
 * memory stays strictly flat across hole & theme swaps.
 */
export class CourseView {
  readonly group = new THREE.Group();
  private readonly gateVisuals: GateVisual[] = [];
  private activeHole: HoleDef;
  private theme: ThemeDef;
  private bundle: ThemeTextureBundle;
  private flagGroup: THREE.Group | null = null;
  private cupX = 0;
  private cupY = 0;
  private cupZ = 0;

  constructor(
    initialHole: HoleDef = HOLES[0],
    initialTheme: ThemeDef,
    initialBundle: ThemeTextureBundle,
  ) {
    this.activeHole = initialHole;
    this.theme = initialTheme;
    this.bundle = initialBundle;
    this.buildHole(initialHole);
  }

  applyTheme(theme: ThemeDef, bundle: ThemeTextureBundle): void {
    this.theme = theme;
    this.bundle = bundle;
    this.buildHole(this.activeHole);
  }

  private disposeHoleMeshes(): void {
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
    this.group.clear();
  }

  buildHole(hole: HoleDef): void {
    this.activeHole = hole;
    this.disposeHoleMeshes();
    this.gateVisuals.length = 0;
    this.flagGroup = null;

    const hw = hole.halfWidth;
    const hd = hole.halfDepth;
    const theme = this.theme;
    const bundle = this.bundle;

    const turfMat = new THREE.MeshStandardMaterial({
      map: bundle.turf.map,
      bumpMap: bundle.turf.bumpMap,
      bumpScale: 0.018,
      roughnessMap: bundle.turf.roughnessMap,
      roughness: 0.88,
      metalness: 0.02,
    });
    const baseSideMat = new THREE.MeshStandardMaterial({
      color: theme.skirtColor,
      roughness: 0.85,
    });
    const wallMaterial = new THREE.MeshStandardMaterial({
      map: bundle.rail.map,
      bumpMap: bundle.rail.bumpMap,
      bumpScale: 0.024,
      roughnessMap: bundle.rail.roughnessMap,
      roughness: 0.48,
      metalness: 0.06,
    });
    const trimMat = new THREE.MeshStandardMaterial({
      color: theme.railTrim,
      roughness: 0.35,
      metalness: 0.12,
    });

    // Retaining base & exact 3D turf surfaces (built directly from terrain.ts corners)
    if (hole.surfaces && hole.surfaces.length > 0) {
      for (const s of hole.surfaces) {
        const sx = s.slopeX ?? 0;
        const sz = s.slopeZ ?? 0;
        if (Math.abs(sx) < 1e-6 && Math.abs(sz) < 1e-6) {
          const height = Math.max(0.15, s.y - DESK_BASE_Y);
          const slab = new THREE.Mesh(
            new THREE.BoxGeometry(s.width, height, s.depth),
            [baseSideMat, baseSideMat, turfMat, baseSideMat, baseSideMat, baseSideMat],
          );
          slab.position.set(s.x, DESK_BASE_Y + height * 0.5, s.z);
          slab.receiveShadow = true;
          slab.castShadow = true;
          this.group.add(slab);
        } else {
          const rampMesh = new THREE.Mesh(createExactSurfaceGeometry(s), turfMat);
          rampMesh.receiveShadow = true;
          rampMesh.castShadow = true;
          this.group.add(rampMesh);
        }
      }
    } else {
      const height = 0 - DESK_BASE_Y;
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(hw * 2, height, hd * 2),
        [baseSideMat, baseSideMat, turfMat, baseSideMat, baseSideMat, baseSideMat],
      );
      slab.position.set(0, DESK_BASE_Y + height * 0.5, 0);
      slab.receiveShadow = true;
      this.group.add(slab);
    }

    // Beveled/layered outer rails ONLY for rectangular 'box' holes.
    // Compound multi-deck holes draw their true L/U/Z/hourglass/island perimeter
    // directly from hole.walls so empty desk space is visibly exposed around cutouts.
    if (hole.footprint !== 'compound') {
      const maxSurfY =
        hole.surfaces && hole.surfaces.length > 0
          ? Math.max(
              ...hole.surfaces.map(
                (s) =>
                  s.y +
                  Math.abs(s.slopeX ?? 0) * s.width * 0.5 +
                  Math.abs(s.slopeZ ?? 0) * s.depth * 0.5,
              ),
            )
          : 0;
      const outerTopY = maxSurfY + WORLD.wallHeight;
      const outerHeight = outerTopY - DESK_BASE_Y;
      const outerCenterY = DESK_BASE_Y + outerHeight * 0.5;
      const halfWall = WORLD.wallThickness * 0.5;
      const wallLengthX = hw * 2 + WORLD.wallThickness * 2;
      const wallLengthZ = hd * 2 + WORLD.wallThickness * 2;

      const addOuterRail = (w: number, d: number, px: number, pz: number) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(w, outerHeight, d), wallMaterial);
        rail.position.set(px, outerCenterY, pz);
        rail.castShadow = true;
        rail.receiveShadow = true;
        this.group.add(rail);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), trimMat);
        cap.position.set(px, outerTopY + 0.025, pz);
        cap.castShadow = true;
        cap.receiveShadow = true;
        this.group.add(cap);
      };
      // Exact visual-to-physics parity: inner faces sit flush at x = ±hw and z = ±hd
      addOuterRail(WORLD.wallThickness, wallLengthZ, -hw - halfWall, 0);
      addOuterRail(WORLD.wallThickness, wallLengthZ, hw + halfWall, 0);
      addOuterRail(wallLengthX, WORLD.wallThickness, 0, -hd - halfWall);
      addOuterRail(wallLengthX, WORLD.wallThickness, 0, hd + halfWall);

      // Flush rounded corner bumper posts aligned with outer rail centerlines
      const cornerPostGeo = new THREE.CylinderGeometry(halfWall + 0.03, halfWall + 0.03, outerHeight + 0.09, 14);
      const corners: readonly [number, number][] = [
        [-hw - halfWall, -hd - halfWall],
        [hw + halfWall, -hd - halfWall],
        [hw + halfWall, hd + halfWall],
        [-hw - halfWall, hd + halfWall],
      ];
      for (const [cx, cz] of corners) {
        const post = new THREE.Mesh(cornerPostGeo, trimMat);
        post.position.set(cx, outerCenterY + 0.045, cz);
        post.castShadow = true;
        this.group.add(post);
      }
    }

    // Interior wall segments with cylindrical endcaps matching swept capsule colliders
    for (const seg of hole.walls) {
      const dx = seg.bx - seg.ax;
      const dz = seg.bz - seg.az;
      const segLen = Math.hypot(dx, dz);
      const thick = seg.thickness ?? PHYSICS.wallSegmentHalfThickness * 2;
      const halfThick = thick * 0.5;
      const sA = sampleSurface(hole, seg.ax, seg.az);
      const sB = sampleSurface(hole, seg.bx, seg.bz);
      const baseTop = Math.max(sA.y, sB.y) + WORLD.wallHeight;
      const wallH = Math.max(WORLD.wallHeight, baseTop - DESK_BASE_Y);
      const wallCenterY = DESK_BASE_Y + wallH * 0.5;

      if (segLen >= 1e-6) {
        const wallMesh = new THREE.Mesh(
          new THREE.BoxGeometry(segLen, wallH, thick),
          wallMaterial,
        );
        wallMesh.position.set((seg.ax + seg.bx) * 0.5, wallCenterY, (seg.az + seg.bz) * 0.5);
        wallMesh.rotation.y = -Math.atan2(dz, dx);
        wallMesh.castShadow = true;
        wallMesh.receiveShadow = true;
        this.group.add(wallMesh);

        const capStrip = new THREE.Mesh(
          new THREE.BoxGeometry(segLen, 0.045, thick + 0.03),
          trimMat,
        );
        capStrip.position.set((seg.ax + seg.bx) * 0.5, baseTop + 0.02, (seg.az + seg.bz) * 0.5);
        capStrip.rotation.y = -Math.atan2(dz, dx);
        capStrip.castShadow = true;
        this.group.add(capStrip);
      }

      const capGeo = new THREE.CylinderGeometry(halfThick, halfThick, wallH + 0.04, 16);
      const capA = new THREE.Mesh(capGeo, trimMat);
      capA.position.set(seg.ax, wallCenterY + 0.02, seg.az);
      capA.castShadow = true;
      capA.receiveShadow = true;
      this.group.add(capA);

      const capB = new THREE.Mesh(capGeo, trimMat);
      capB.position.set(seg.bx, wallCenterY + 0.02, seg.bz);
      capB.castShadow = true;
      capB.receiveShadow = true;
      this.group.add(capB);
    }

    // Zones (sticky, ink/water, bridge, ramp, boost)
    if (hole.zones.length > 0) {
      const stickyTopMat = new THREE.MeshStandardMaterial({ color: '#FFE066', roughness: 0.78 });
      const stickyBaseMat = new THREE.MeshStandardMaterial({ color: '#E5B83B', roughness: 0.85 });
      const inkMat = new THREE.MeshStandardMaterial({
        map: bundle.water,
        roughness: 0.05,
        metalness: 0.38,
        envMapIntensity: 1.75,
      });
      const bridgeMat = new THREE.MeshStandardMaterial({ color: theme.railBase, roughness: 0.55 });
      const bridgeTrimMat = new THREE.MeshStandardMaterial({ color: theme.skirtColor, roughness: 0.65 });
      const rampMat = new THREE.MeshStandardMaterial({ color: '#9AA3AE', roughness: 0.38, metalness: 0.55 });
      const boostMat = new THREE.MeshStandardMaterial({ color: '#D95D39', roughness: 0.5 });
      const brassMat = new THREE.MeshStandardMaterial({
        color: theme.accentColor,
        roughness: 0.25,
        metalness: 0.85,
      });
      const chevronMat = new THREE.MeshBasicMaterial({ color: '#FFF3B0' });

      for (const zone of hole.zones) {
        const surf = sampleSurface(hole, zone.x, zone.z);
        const zy = surf.y;

        if (zone.kind === 'sticky') {
          const base = new THREE.Mesh(
            new THREE.BoxGeometry(zone.width, 0.04, zone.depth),
            stickyBaseMat,
          );
          base.position.set(zone.x, zy + STICKY_ELEVATION, zone.z);
          base.receiveShadow = true;
          base.castShadow = true;
          this.group.add(base);

          const top = new THREE.Mesh(
            new THREE.BoxGeometry(zone.width * 0.94, 0.02, zone.depth * 0.94),
            stickyTopMat,
          );
          top.position.set(zone.x, zy + STICKY_ELEVATION + 0.025, zone.z);
          top.receiveShadow = true;
          this.group.add(top);
        } else if (zone.kind === 'ink') {
          const ink = new THREE.Mesh(new THREE.PlaneGeometry(zone.width, zone.depth), inkMat);
          ink.rotation.x = -Math.PI / 2;
          ink.position.set(zone.x, (zone.minY ?? 0) + INK_ELEVATION, zone.z);
          ink.receiveShadow = true;
          this.group.add(ink);
        } else if (zone.kind === 'bridge') {
          const deck = new THREE.Mesh(
            new THREE.BoxGeometry(zone.width, 0.06, zone.depth),
            bridgeMat,
          );
          deck.position.set(zone.x, zy + BRIDGE_ELEVATION, zone.z);
          deck.castShadow = true;
          deck.receiveShadow = true;
          this.group.add(deck);

          const railTop = new THREE.Mesh(
            new THREE.BoxGeometry(zone.width, 0.08, 0.07),
            bridgeTrimMat,
          );
          railTop.position.set(zone.x, zy + BRIDGE_ELEVATION + 0.05, zone.z - zone.depth * 0.46);
          railTop.castShadow = true;
          this.group.add(railTop);

          const railBot = new THREE.Mesh(
            new THREE.BoxGeometry(zone.width, 0.08, 0.07),
            bridgeTrimMat,
          );
          railBot.position.set(zone.x, zy + BRIDGE_ELEVATION + 0.05, zone.z + zone.depth * 0.46);
          railBot.castShadow = true;
          this.group.add(railBot);
        } else if (zone.kind === 'ramp' || zone.kind === 'boost') {
          const mat = zone.launch ? brassMat : zone.kind === 'ramp' ? rampMat : boostMat;
          const pad = new THREE.Mesh(new THREE.BoxGeometry(zone.width, 0.03, zone.depth), mat);
          pad.position.set(zone.x, zy + PROP_ELEVATION, zone.z);
          if (zone.launch) {
            pad.rotation.z = 0.22;
            pad.position.y += 0.08;
          }
          pad.receiveShadow = true;
          this.group.add(pad);

          if (zone.kind === 'boost') {
            const postGeo = new THREE.CylinderGeometry(0.06, 0.07, 0.36, 12);
            const p1 = new THREE.Mesh(postGeo, brassMat);
            p1.position.set(zone.x - zone.width * 0.45, zy + 0.18, zone.z - zone.depth * 0.42);
            p1.castShadow = true;
            this.group.add(p1);
            const p2 = new THREE.Mesh(postGeo, brassMat);
            p2.position.set(zone.x - zone.width * 0.45, zy + 0.18, zone.z + zone.depth * 0.42);
            p2.castShadow = true;
            this.group.add(p2);
          }

          const arrowShape = new THREE.Shape();
          arrowShape.moveTo(0.28, 0);
          arrowShape.lineTo(-0.18, 0.22);
          arrowShape.lineTo(-0.08, 0);
          arrowShape.lineTo(-0.18, -0.22);
          arrowShape.closePath();

          const arrow = new THREE.Mesh(new THREE.ShapeGeometry(arrowShape), chevronMat);
          arrow.rotation.x = -Math.PI / 2;
          arrow.rotation.z = -Math.atan2(zone.dirZ ?? 0, zone.dirX ?? 1);
          arrow.position.set(zone.x, zy + PROP_ELEVATION + 0.022, zone.z);
          this.group.add(arrow);
        }
      }
    }

    // Rotating pencil gates on raised brass hub pedestal
    if (hole.gates && hole.gates.length > 0) {
      const pencilBodyMat = new THREE.MeshStandardMaterial({ color: '#F5C443', roughness: 0.4 });
      const ferruleMat = new THREE.MeshStandardMaterial({
        color: theme.accentColor,
        roughness: 0.22,
        metalness: 0.85,
      });
      const eraserMat = new THREE.MeshStandardMaterial({ color: '#F28482', roughness: 0.78 });
      const tipMat = new THREE.MeshStandardMaterial({ color: '#2B2D42', roughness: 0.48 });

      for (const gate of hole.gates) {
        const gSurf = sampleSurface(hole, gate.cx, gate.cz);
        const gy = gSurf.y + WORLD.wallHeight * 0.5;

        const hub = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.22, 0.24, 16),
          ferruleMat,
        );
        hub.position.set(gate.cx, gSurf.y + 0.12, gate.cz);
        hub.castShadow = true;
        this.group.add(hub);

        const gGroup = new THREE.Group();
        gGroup.position.set(gate.cx, gy, gate.cz);

        const thick = gate.thickness ?? PHYSICS.wallSegmentHalfThickness * 2;
        const radius = thick * 0.54;
        const len = gate.halfLength * 2;

        const shaft = new THREE.Mesh(
          new THREE.CylinderGeometry(radius, radius, len * 0.82, 6),
          pencilBodyMat,
        );
        shaft.rotation.z = Math.PI / 2;
        shaft.castShadow = true;
        gGroup.add(shaft);

        const ferrule = new THREE.Mesh(
          new THREE.CylinderGeometry(radius * 1.04, radius * 1.04, len * 0.08, 12),
          ferruleMat,
        );
        ferrule.rotation.z = Math.PI / 2;
        ferrule.position.x = -len * 0.43;
        gGroup.add(ferrule);

        const eraser = new THREE.Mesh(
          new THREE.CylinderGeometry(radius, radius, len * 0.09, 12),
          eraserMat,
        );
        eraser.rotation.z = Math.PI / 2;
        eraser.position.x = -len * 0.48;
        gGroup.add(eraser);

        const tip = new THREE.Mesh(
          new THREE.ConeGeometry(radius, len * 0.14, 12),
          tipMat,
        );
        tip.rotation.z = -Math.PI / 2;
        tip.position.x = len * 0.45;
        gGroup.add(tip);

        gGroup.rotation.y = -gate.phase0;
        this.group.add(gGroup);
        this.gateVisuals.push({ group: gGroup, def: gate });
      }
    }

    // Mug bumpers
    if (hole.bumpers.length > 0) {
      const ceramicMat = new THREE.MeshStandardMaterial({ color: '#FAF7F2', roughness: 0.2 });
      const coasterMat = new THREE.MeshStandardMaterial({ color: '#8d5b34', roughness: 0.8 });
      const coffeeMat = new THREE.MeshStandardMaterial({ color: '#3b2114', roughness: 0.12 });

      for (const b of hole.bumpers) {
        const bSurf = sampleSurface(hole, b.x, b.z);
        const by = bSurf.y;
        const mugHeight = 0.72;

        const coaster = new THREE.Mesh(
          new THREE.CylinderGeometry(b.radius * 1.06, b.radius * 1.08, 0.04, 24),
          coasterMat,
        );
        coaster.position.set(b.x, by + 0.02, b.z);
        coaster.receiveShadow = true;
        this.group.add(coaster);

        const body = new THREE.Mesh(
          new THREE.CylinderGeometry(b.radius, b.radius * 0.96, mugHeight, 24),
          ceramicMat,
        );
        body.position.set(b.x, by + mugHeight * 0.5 + 0.03, b.z);
        body.castShadow = true;
        body.receiveShadow = true;
        this.group.add(body);

        const coffee = new THREE.Mesh(
          new THREE.CircleGeometry(b.radius * 0.84, 24),
          coffeeMat,
        );
        coffee.rotation.x = -Math.PI / 2;
        coffee.position.set(b.x, by + mugHeight + 0.032, b.z);
        this.group.add(coffee);

        const handle = new THREE.Mesh(
          new THREE.TorusGeometry(b.radius * 0.34, 0.07, 10, 20, Math.PI),
          ceramicMat,
        );
        handle.rotation.z = -Math.PI / 2;
        handle.position.set(b.x + b.radius * 0.95, by + mugHeight * 0.56 + 0.03, b.z);
        handle.castShadow = true;
        this.group.add(handle);
      }
    }

    // 3D Recessed Cup & Lifting Flag
    const cupSurf = sampleSurface(hole, hole.cup.x, hole.cup.z);
    this.cupX = hole.cup.x;
    this.cupY = cupSurf.y;
    this.cupZ = hole.cup.z;

    const cupWell = new THREE.Mesh(
      new THREE.CircleGeometry(WORLD.cupVisualRadius, 32),
      new THREE.MeshBasicMaterial({ color: '#0d1a15' }),
    );
    cupWell.rotation.x = -Math.PI / 2;
    cupWell.position.set(this.cupX, this.cupY + 0.006, this.cupZ);
    this.group.add(cupWell);

    const cupCollar = new THREE.Mesh(
      new THREE.RingGeometry(WORLD.cupVisualRadius * 0.88, WORLD.cupVisualRadius * 1.05, 32),
      new THREE.MeshStandardMaterial({ color: '#f4f7f5', roughness: 0.3 }),
    );
    cupCollar.rotation.x = -Math.PI / 2;
    cupCollar.position.set(this.cupX, this.cupY + 0.012, this.cupZ);
    this.group.add(cupCollar);

    const flagGrp = new THREE.Group();
    flagGrp.position.set(this.cupX, this.cupY, this.cupZ);
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.08, 10),
      new THREE.MeshStandardMaterial({ color: '#E8ECEF', roughness: 0.25, metalness: 0.45 }),
    );
    pole.position.y = 0.54;
    pole.castShadow = true;
    flagGrp.add(pole);

    const pennantShape = new THREE.Shape();
    pennantShape.moveTo(0, 0);
    pennantShape.lineTo(0.46, -0.12);
    pennantShape.lineTo(0, -0.24);
    pennantShape.closePath();

    const pennant = new THREE.Mesh(
      new THREE.ShapeGeometry(pennantShape),
      new THREE.MeshBasicMaterial({ color: PALETTE.flag, side: THREE.DoubleSide }),
    );
    pennant.position.y = 1.06;
    flagGrp.add(pennant);

    this.group.add(flagGrp);
    this.flagGroup = flagGrp;
  }

  updateDynamicProps(
    simTime: number,
    dt = 0,
    ballX = 999,
    ballZ = 999,
    reducedMotion = false,
  ): void {
    if (!reducedMotion && dt > 0) {
      this.bundle.water.offset.y = (this.bundle.water.offset.y + dt * 0.08) % 1;
      this.bundle.water.offset.x = (this.bundle.water.offset.x + dt * 0.03) % 1;
    }
    for (let i = 0; i < this.gateVisuals.length; i++) {
      const gv = this.gateVisuals[i];
      gv.group.rotation.y = -(gv.def.phase0 + gv.def.omega * simTime);
    }
    if (this.flagGroup) {
      const dist = Math.hypot(ballX - this.cupX, ballZ - this.cupZ);
      const lift = dist < 1.6 ? Math.min(1, (1.6 - dist) / 0.8) * 0.95 : 0;
      this.flagGroup.position.y = this.cupY + lift;
    }
  }

  dispose(): void {
    this.disposeHoleMeshes();
  }
}
