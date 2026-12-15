import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { EnemyId } from '../data/enemies';

function buildPart(
  source: THREE.BufferGeometry,
  hex: number,
  tx = 0,
  ty = 0,
  tz = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  sx = 1,
  sy = 1,
  sz = 1,
): THREE.BufferGeometry {
  const geo = source.index ? source.toNonIndexed() : source.clone();
  source.dispose();
  if (geo.getAttribute('uv')) {
    geo.deleteAttribute('uv');
  }
  geo.scale(sx, sy, sz);
  if (rx !== 0) geo.rotateX(rx);
  if (ry !== 0) geo.rotateY(ry);
  if (rz !== 0) geo.rotateZ(rz);
  geo.translate(tx, ty, tz);
  geo.computeVertexNormals();

  const count = geo.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color(hex);
  for (let i = 0; i < count; i += 1) {
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function mergeParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  if (!merged) {
    throw new Error('Failed to merge enemy geometry parts');
  }
  return merged;
}

function createMouseGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Tapered painted-wood body pointing +Z
    buildPart(new THREE.CylinderGeometry(0.1, 0.17, 0.36, 10), 0x8d99ae, 0, 0.14, -0.02, Math.PI / 2),
    // Nose cone & dark whisker bead
    buildPart(new THREE.ConeGeometry(0.1, 0.16, 10), 0xffb4a2, 0, 0.14, 0.22, Math.PI / 2),
    buildPart(new THREE.SphereGeometry(0.032, 6, 6), 0x2b2d42, 0, 0.14, 0.3),
    // Beady eyes
    buildPart(new THREE.SphereGeometry(0.024, 6, 6), 0x2b2d42, -0.055, 0.18, 0.16),
    buildPart(new THREE.SphereGeometry(0.024, 6, 6), 0x2b2d42, 0.055, 0.18, 0.16),
    // Round ears
    buildPart(new THREE.SphereGeometry(0.075, 8, 8), 0xedf2f4, -0.1, 0.25, 0.08),
    buildPart(new THREE.SphereGeometry(0.075, 8, 8), 0xedf2f4, 0.1, 0.25, 0.08),
    // Tail
    buildPart(new THREE.CylinderGeometry(0.02, 0.025, 0.24, 6), 0xffb4a2, 0, 0.1, -0.28, Math.PI / 2.2),
    // Wind-up key stem & brass loop
    buildPart(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 6), 0xffc857, 0, 0.3, -0.04),
    buildPart(new THREE.TorusGeometry(0.06, 0.018, 6, 12), 0xffc857, 0, 0.4, -0.04, 0, Math.PI / 2),
  ];
  return mergeParts(parts);
}

export const MARBLE_RADIUS = 0.16;
export const MARBLE_CENTER_Y = 0.17;

function createMarbleGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Glossy sphere core centered at local origin so X-axis rolling spins in place
    buildPart(new THREE.SphereGeometry(MARBLE_RADIUS, 12, 10), 0x4cc9f0, 0, 0, 0),
    // Multi-ribbon glass swirl
    buildPart(new THREE.TorusGeometry(0.14, 0.032, 6, 14), 0xffc857, 0, 0, 0, Math.PI / 3, 0, Math.PI / 6),
    buildPart(new THREE.TorusGeometry(0.14, 0.026, 6, 14), 0xff6b8b, 0, 0, 0, -Math.PI / 3, 0, -Math.PI / 6),
    buildPart(new THREE.TorusGeometry(0.14, 0.02, 6, 14), 0xfdf6e7, 0, 0, 0, 0, Math.PI / 2, 0),
  ];
  return mergeParts(parts);
}

function createRobotGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Legs + tin feet
    buildPart(new THREE.BoxGeometry(0.1, 0.18, 0.12), 0x5c677d, -0.09, 0.09, 0),
    buildPart(new THREE.BoxGeometry(0.1, 0.18, 0.12), 0x5c677d, 0.09, 0.09, 0),
    // Torso
    buildPart(new THREE.BoxGeometry(0.32, 0.26, 0.24), 0x979dac, 0, 0.3, 0),
    // Chest plate accent & shoulder rivets
    buildPart(new THREE.BoxGeometry(0.2, 0.14, 0.04), 0xffc857, 0, 0.3, 0.13),
    buildPart(new THREE.SphereGeometry(0.045, 6, 6), 0xd97736, -0.18, 0.39, 0),
    buildPart(new THREE.SphereGeometry(0.045, 6, 6), 0xd97736, 0.18, 0.39, 0),
    // Arms
    buildPart(new THREE.BoxGeometry(0.08, 0.22, 0.08), 0x7d8597, -0.21, 0.29, 0.02, -0.2),
    buildPart(new THREE.BoxGeometry(0.08, 0.22, 0.08), 0x7d8597, 0.21, 0.29, 0.02, -0.2),
    // Domed head + glowing visor strip
    buildPart(new THREE.SphereGeometry(0.14, 10, 8), 0xb8c0d0, 0, 0.49, 0),
    buildPart(new THREE.BoxGeometry(0.18, 0.05, 0.05), 0x4cc9f0, 0, 0.5, 0.12),
    // Antenna rod & red bulb
    buildPart(new THREE.CylinderGeometry(0.015, 0.015, 0.14, 6), 0x2b2d42, 0, 0.65, 0),
    buildPart(new THREE.SphereGeometry(0.04, 8, 6), 0xff4d6d, 0, 0.73, 0),
  ];
  return mergeParts(parts);
}

function createPlaneGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Center keel
    buildPart(new THREE.BoxGeometry(0.05, 0.14, 0.56), 0xe5e0d5, 0, -0.04, 0),
    // Left & right folded origami wings
    buildPart(new THREE.BoxGeometry(0.28, 0.03, 0.52), 0xfdf6e7, -0.14, 0.02, -0.02, 0, 0.28, 0.16),
    buildPart(new THREE.BoxGeometry(0.28, 0.03, 0.52), 0xfdf6e7, 0.14, 0.02, -0.02, 0, -0.28, -0.16),
    // Vertical tail fin & nose accent
    buildPart(new THREE.BoxGeometry(0.03, 0.12, 0.14), 0x3f6e9a, 0, 0.07, -0.2),
    buildPart(new THREE.ConeGeometry(0.06, 0.14, 4), 0xff6b8b, 0, 0.0, 0.28, Math.PI / 2),
  ];
  return mergeParts(parts);
}

function createBossGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Oversized toy box
    buildPart(new THREE.BoxGeometry(0.56, 0.42, 0.56), 0xd90429, 0, 0.21, 0),
    // Diamond side ornaments
    buildPart(new THREE.OctahedronGeometry(0.11, 0), 0xffc857, 0, 0.21, 0.28, 0, 0, 0, 1, 1, 0.3),
    buildPart(new THREE.OctahedronGeometry(0.11, 0), 0xffc857, 0.28, 0.21, 0, 0, 0, 0, 0.3, 1, 1),
    buildPart(new THREE.OctahedronGeometry(0.11, 0), 0xffc857, -0.28, 0.21, 0, 0, 0, 0, 0.3, 1, 1),
    // Yellow trim lid
    buildPart(new THREE.BoxGeometry(0.6, 0.08, 0.6), 0xffc857, 0, 0.44, 0),
    // Side crank handle
    buildPart(new THREE.CylinderGeometry(0.025, 0.025, 0.18, 6), 0xffc857, 0.34, 0.22, 0, 0, 0, Math.PI / 2),
    // Spring neck (3 stacked coils)
    buildPart(new THREE.TorusGeometry(0.11, 0.025, 6, 12), 0xadb5bd, 0, 0.54, 0, Math.PI / 2),
    buildPart(new THREE.TorusGeometry(0.11, 0.025, 6, 12), 0xadb5bd, 0, 0.62, 0, Math.PI / 2),
    buildPart(new THREE.TorusGeometry(0.11, 0.025, 6, 12), 0xadb5bd, 0, 0.7, 0, Math.PI / 2),
    // Jester head + rosy cheeks
    buildPart(new THREE.SphereGeometry(0.18, 12, 10), 0xfdf6e7, 0, 0.88, 0),
    buildPart(new THREE.SphereGeometry(0.032, 6, 6), 0xff6b8b, -0.09, 0.85, 0.15),
    buildPart(new THREE.SphereGeometry(0.032, 6, 6), 0xff6b8b, 0.09, 0.85, 0.15),
    // Two-pronged jester hat & bells
    buildPart(new THREE.ConeGeometry(0.09, 0.24, 8), 0x7209b7, -0.14, 1.06, 0, 0, 0, 0.45),
    buildPart(new THREE.ConeGeometry(0.09, 0.24, 8), 0x4cc9f0, 0.14, 1.06, 0, 0, 0, -0.45),
    buildPart(new THREE.SphereGeometry(0.045, 8, 6), 0xffc857, -0.23, 1.15, 0),
    buildPart(new THREE.SphereGeometry(0.045, 8, 6), 0xffc857, 0.23, 1.15, 0),
  ];
  return mergeParts(parts);
}

function createBossBlimpGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Zeppelin dirigible envelope oriented along +Z
    buildPart(new THREE.SphereGeometry(0.26, 14, 10), 0x3f6e9a, 0, 0.24, 0, 0, 0, 0, 0.88, 0.88, 1.65),
    // Striped gold & pink trim bands
    buildPart(new THREE.TorusGeometry(0.22, 0.028, 6, 16), 0xffc857, 0, 0.24, 0.12),
    buildPart(new THREE.TorusGeometry(0.21, 0.026, 6, 16), 0xff6b8b, 0, 0.24, -0.12),
    // Tail stabilizers
    buildPart(new THREE.BoxGeometry(0.04, 0.28, 0.24), 0xd90429, 0, 0.32, -0.38),
    buildPart(new THREE.BoxGeometry(0.36, 0.04, 0.22), 0xd90429, 0, 0.24, -0.38),
    // Underslung wooden gondola + brass propeller
    buildPart(new THREE.BoxGeometry(0.2, 0.14, 0.34), 0x8a5a3b, 0, -0.02, 0.02),
    buildPart(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 6), 0xffc857, 0, -0.02, -0.19, Math.PI / 2),
    buildPart(new THREE.BoxGeometry(0.24, 0.04, 0.03), 0xffc857, 0, -0.02, -0.23),
  ];
  return mergeParts(parts);
}

function createBossGolemGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    // Heavy legs
    buildPart(new THREE.BoxGeometry(0.18, 0.26, 0.2), 0x373c4d, -0.15, 0.13, 0),
    buildPart(new THREE.BoxGeometry(0.18, 0.26, 0.2), 0x373c4d, 0.15, 0.13, 0),
    // Riveted heavy tin torso + glowing orange furnace core
    buildPart(new THREE.BoxGeometry(0.56, 0.44, 0.4), 0x5c677d, 0, 0.48, 0),
    buildPart(new THREE.SphereGeometry(0.12, 10, 8), 0xff6b35, 0, 0.48, 0.19),
    buildPart(new THREE.TorusGeometry(0.13, 0.028, 6, 14), 0xffc857, 0, 0.48, 0.2),
    // Brass pauldrons + heavy arms
    buildPart(new THREE.SphereGeometry(0.14, 10, 8), 0xd97736, -0.34, 0.64, 0),
    buildPart(new THREE.SphereGeometry(0.14, 10, 8), 0xd97736, 0.34, 0.64, 0),
    buildPart(new THREE.BoxGeometry(0.14, 0.36, 0.14), 0x7d8597, -0.36, 0.4, 0.06, -0.25),
    buildPart(new THREE.BoxGeometry(0.14, 0.36, 0.14), 0x7d8597, 0.36, 0.4, 0.06, -0.25),
    // Helmeted head + brass crown spikes
    buildPart(new THREE.BoxGeometry(0.28, 0.24, 0.26), 0x979dac, 0, 0.82, 0),
    buildPart(new THREE.BoxGeometry(0.22, 0.06, 0.06), 0xff6b35, 0, 0.83, 0.13),
    buildPart(new THREE.ConeGeometry(0.06, 0.16, 6), 0xffc857, -0.09, 1.0, 0),
    buildPart(new THREE.ConeGeometry(0.06, 0.16, 6), 0xffc857, 0, 1.02, 0),
    buildPart(new THREE.ConeGeometry(0.06, 0.16, 6), 0xffc857, 0.09, 1.0, 0),
  ];
  return mergeParts(parts);
}

export function createEnemyGeometryMap(): Record<EnemyId, THREE.BufferGeometry> {
  return {
    mouse: createMouseGeometry(),
    marble: createMarbleGeometry(),
    robot: createRobotGeometry(),
    plane: createPlaneGeometry(),
    boss: createBossGeometry(),
    boss_blimp: createBossBlimpGeometry(),
    boss_golem: createBossGolemGeometry(),
  };
}
