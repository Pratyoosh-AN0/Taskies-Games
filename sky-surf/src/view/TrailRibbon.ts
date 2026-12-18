import * as THREE from 'three';

const MAX_POINTS = 36;

export class TrailRibbon {
  readonly mesh: THREE.Mesh;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.MeshBasicMaterial;
  private readonly positions: Float32Array;
  private readonly posAttr: THREE.BufferAttribute;

  private readonly ptsX = new Float32Array(MAX_POINTS);
  private readonly ptsY = new Float32Array(MAX_POINTS);
  private readonly ptsZ = new Float32Array(MAX_POINTS);
  private count = 0;

  constructor(colorHex = 0x22d3ee) {
    this.positions = new Float32Array(MAX_POINTS * 2 * 3);
    this.geometry = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.positions, 3);
    this.posAttr.setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.posAttr);

    const indices: number[] = [];
    for (let i = 0; i < MAX_POINTS - 1; i += 1) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
    this.geometry.setIndex(indices);
    this.geometry.setDrawRange(0, 0);

    this.material = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }

  setColor(colorHex: number): void {
    this.material.color.setHex(colorHex);
  }

  setVisible(visible: boolean): void {
    this.mesh.visible = visible;
    if (!visible) {
      this.clear();
    }
  }

  clear(): void {
    this.count = 0;
    this.geometry.setDrawRange(0, 0);
  }

  applyOriginShift(dx: number, dy: number, dz: number): void {
    for (let i = 0; i < this.count; i += 1) {
      this.ptsX[i] += dx;
      this.ptsY[i] += dy;
      this.ptsZ[i] += dz;
    }
    this.rebuildVertices(0.3);
  }

  pushPoint(x: number, y: number, z: number, speedUnits: number): void {
    if (!this.mesh.visible) return;

    if (this.count > 0) {
      const dx = x - this.ptsX[0];
      const dy = y - this.ptsY[0];
      const dz = z - this.ptsZ[0];
      const distSq = dx * dx + dy * dy + dz * dz;
      // Guard zero-length segments to prevent NaN normals
      if (distSq < 0.04) return;
    }

    const limit = Math.min(this.count, MAX_POINTS - 1);
    for (let i = limit; i > 0; i -= 1) {
      this.ptsX[i] = this.ptsX[i - 1];
      this.ptsY[i] = this.ptsY[i - 1];
      this.ptsZ[i] = this.ptsZ[i - 1];
    }
    this.ptsX[0] = x;
    this.ptsY[0] = y;
    this.ptsZ[0] = z;
    if (this.count < MAX_POINTS) {
      this.count += 1;
    }

    const speedT = Math.max(0, Math.min(1, (speedUnits - 300) / 900));
    this.rebuildVertices(0.22 + speedT * 0.28);
  }

  private rebuildVertices(maxHalfWidth: number): void {
    if (this.count < 2) {
      this.geometry.setDrawRange(0, 0);
      return;
    }

    for (let i = 0; i < this.count; i += 1) {
      const prevIdx = Math.max(0, i - 1);
      const nextIdx = Math.min(this.count - 1, i + 1);
      let tx = this.ptsX[nextIdx] - this.ptsX[prevIdx];
      let tz = this.ptsZ[nextIdx] - this.ptsZ[prevIdx];
      const len = Math.hypot(tx, tz);
      let rx = 1;
      let rz = 0;
      if (len > 1e-4) {
        tx /= len;
        tz /= len;
        rx = -tz;
        rz = tx;
      }

      const taper = 1 - i / (this.count - 1);
      const hw = maxHalfWidth * taper;
      const base = i * 6;
      const px = this.ptsX[i];
      const py = this.ptsY[i] - 0.1;
      const pz = this.ptsZ[i];

      this.positions[base] = px - rx * hw;
      this.positions[base + 1] = py;
      this.positions[base + 2] = pz - rz * hw;
      this.positions[base + 3] = px + rx * hw;
      this.positions[base + 4] = py;
      this.positions[base + 5] = pz + rz * hw;
    }

    this.posAttr.needsUpdate = true;
    this.geometry.setDrawRange(0, (this.count - 1) * 6);
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
