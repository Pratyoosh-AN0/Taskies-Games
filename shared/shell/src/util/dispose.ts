import * as THREE from 'three';

/**
 * Releases GPU resources held by an Object3D subtree. Shared geometries,
 * materials and textures are disposed once even if referenced by many nodes.
 */
export function disposeObject3D(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((node) => {
    const renderable = node as unknown as {
      geometry?: THREE.BufferGeometry;
      material?: THREE.Material | THREE.Material[];
    };
    if (renderable.geometry) {
      geometries.add(renderable.geometry);
    }
    if (Array.isArray(renderable.material)) {
      for (const material of renderable.material) materials.add(material);
    } else if (renderable.material) {
      materials.add(renderable.material);
    }
  });

  for (const material of materials) {
    for (const value of Object.values(material as unknown as Record<string, unknown>)) {
      if (isTexture(value)) textures.add(value);
    }
  }

  for (const texture of textures) texture.dispose();
  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) material.dispose();
}

function isTexture(value: unknown): value is THREE.Texture {
  return (
    Boolean(value) &&
    typeof value === 'object' &&
    (value as { isTexture?: boolean }).isTexture === true
  );
}
