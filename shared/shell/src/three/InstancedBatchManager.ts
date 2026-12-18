import * as THREE from 'three';

interface BatchSlot {
  mesh: THREE.InstancedMesh;
  capacity: number;
  count: number;
  hasColor: boolean;
  ownsGeometry: boolean;
  ownsMaterial: boolean;
}

/**
 * Manages named dynamic InstancedMesh batches with zero per-frame allocations.
 */
export class InstancedBatchManager {
  readonly group = new THREE.Group();
  private readonly slots = new Map<string, BatchSlot>();
  private readonly dummy = new THREE.Object3D();
  private readonly tempColor = new THREE.Color();

  register(
    name: string,
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    capacity: number,
    options: { hasColor?: boolean; ownsGeometry?: boolean; ownsMaterial?: boolean } = {},
  ): THREE.InstancedMesh {
    if (this.slots.has(name)) {
      throw new Error(`InstancedBatchManager: duplicate batch "${name}"`);
    }
    const mesh = new THREE.InstancedMesh(geometry, material, capacity);
    mesh.name = name;
    mesh.count = 0;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (options.hasColor && 'color' in material && (material as THREE.MeshStandardMaterial).color) {
      // Three.js multiplies material.color * instanceColor, so white preserves instanceColor.
      (material as THREE.MeshStandardMaterial).color.setHex(0xffffff);
    }
    this.group.add(mesh);
    this.slots.set(name, {
      mesh,
      capacity,
      count: 0,
      hasColor: options.hasColor === true,
      ownsGeometry: options.ownsGeometry !== false,
      ownsMaterial: options.ownsMaterial !== false,
    });
    return mesh;
  }

  beginFrame(): void {
    for (const slot of this.slots.values()) {
      slot.count = 0;
    }
  }

  push(
    name: string,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    rotZ = 0,
    colorHex?: number,
  ): void {
    const slot = this.slots.get(name);
    if (!slot || slot.count >= slot.capacity) return;
    const index = slot.count;
    this.dummy.position.set(x, y, z);
    this.dummy.rotation.set(0, 0, rotZ);
    this.dummy.scale.set(sx, sy, sz);
    this.dummy.updateMatrix();
    slot.mesh.setMatrixAt(index, this.dummy.matrix);
    if (slot.hasColor && colorHex !== undefined) {
      this.tempColor.setHex(colorHex);
      slot.mesh.setColorAt(index, this.tempColor);
    }
    slot.count = index + 1;
  }

  endFrame(): void {
    for (const slot of this.slots.values()) {
      slot.mesh.count = slot.count;
      if (slot.count > 0) {
        slot.mesh.instanceMatrix.needsUpdate = true;
        if (slot.hasColor && slot.mesh.instanceColor) {
          slot.mesh.instanceColor.needsUpdate = true;
        }
      }
    }
  }

  dispose(): void {
    const disposedGeos = new Set<THREE.BufferGeometry>();
    const disposedMats = new Set<THREE.Material>();
    for (const slot of this.slots.values()) {
      if (slot.ownsGeometry && !disposedGeos.has(slot.mesh.geometry)) {
        slot.mesh.geometry.dispose();
        disposedGeos.add(slot.mesh.geometry);
      }
      const mat = slot.mesh.material;
      if (slot.ownsMaterial && !Array.isArray(mat) && !disposedMats.has(mat)) {
        mat.dispose();
        disposedMats.add(mat);
      }
    }
    this.slots.clear();
  }
}
