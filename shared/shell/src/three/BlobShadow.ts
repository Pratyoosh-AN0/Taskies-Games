import * as THREE from 'three';

export interface BlobShadowOptions {
  radius?: number;
  color?: number;
  baseOpacity?: number;
  minScale?: number;
  maxHeight?: number;
  yOffset?: number;
}

/**
 * Lightweight ground-projected circular blob shadow.
 * Avoids real-time shadow maps and hides cleanly over open pits.
 */
export class BlobShadow {
  readonly mesh: THREE.Mesh;
  private readonly geometry: THREE.CircleGeometry;
  private readonly material: THREE.MeshBasicMaterial;
  private readonly baseOpacity: number;
  private readonly minScale: number;
  private readonly maxHeight: number;
  private readonly yOffset: number;

  constructor(options: BlobShadowOptions = {}) {
    const radius = options.radius ?? 0.45;
    this.baseOpacity = options.baseOpacity ?? 0.28;
    this.minScale = options.minScale ?? 0.35;
    this.maxHeight = options.maxHeight ?? 5.0;
    this.yOffset = options.yOffset ?? 0.015;

    this.geometry = new THREE.CircleGeometry(radius, 20);
    this.geometry.rotateX(-Math.PI / 2);
    this.material = new THREE.MeshBasicMaterial({
      color: options.color ?? 0x17332b,
      transparent: true,
      opacity: this.baseOpacity,
      depthWrite: false,
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'blob-shadow';
    this.mesh.frustumCulled = false;
  }

  update(x: number, groundY: number | null, heightAboveGround: number, visible = true): void {
    if (!visible || groundY === null || heightAboveGround < -0.1) {
      this.mesh.visible = false;
      return;
    }
    this.mesh.visible = true;
    const t = Math.min(1, Math.max(0, heightAboveGround / this.maxHeight));
    const scale = 1 - (1 - this.minScale) * t;
    this.mesh.position.set(x, groundY + this.yOffset, 0);
    this.mesh.scale.set(scale, 1, scale);
    this.material.opacity = this.baseOpacity * (1 - 0.75 * t);
  }

  dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
