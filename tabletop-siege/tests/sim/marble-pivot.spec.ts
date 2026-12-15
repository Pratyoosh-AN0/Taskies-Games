import { expect, test } from '@playwright/test';
import * as THREE from 'three';
import { Simulation } from '../../src/sim/Simulation';
import {
  createEnemyGeometryMap,
  MARBLE_CENTER_Y,
  MARBLE_RADIUS,
} from '../../src/view/enemyGeometries';
import { EnemyView } from '../../src/view/EnemyView';

test('marble geometry is centered at origin and never dips below the path surface when rolling', () => {
  const geos = createEnemyGeometryMap();
  const marbleGeo = geos.marble;
  marbleGeo.computeBoundingBox();
  const box = marbleGeo.boundingBox!;
  const centerY = (box.min.y + box.max.y) * 0.5;
  expect(Math.abs(centerY)).toBeLessThan(1e-4);

  const pos = marbleGeo.getAttribute('position');
  const v = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler(0, 0, 0, 'YXZ');
  const rollAngles = [0, Math.PI / 4, Math.PI / 2, Math.PI, (3 * Math.PI) / 2, Math.PI * 2];

  for (const angle of rollAngles) {
    e.set(angle, 0.75, 0, 'YXZ');
    q.setFromEuler(e);
    let minWorldY = Infinity;
    for (let i = 0; i < pos.count; i += 1) {
      v.fromBufferAttribute(pos, i).applyQuaternion(q);
      const worldY = v.y + 0.1 + MARBLE_CENTER_Y;
      if (worldY < minWorldY) minWorldY = worldY;
    }
    expect(minWorldY).toBeGreaterThanOrEqual(0.095);
  }

  for (const geo of Object.values(geos)) {
    geo.dispose();
  }
});

test('EnemyView places marbles at 0.10 + MARBLE_CENTER_Y across normal, stunned, and reduced-motion states', () => {
  const sim = new Simulation(1);
  const view = new EnemyView();
  const stats = sim.run.modifiers.resolveEnemyStats('marble', 2);
  const uid = sim.enemies.spawnAt(stats, MARBLE_RADIUS * Math.PI);
  expect(uid).not.toBeNull();

  const readActiveMarbleTranslationY = (): number => {
    const meshes = view.group.children.filter(
      (c): c is THREE.InstancedMesh => c instanceof THREE.InstancedMesh && c.count > 0,
    );
    expect(meshes).toHaveLength(1);
    const mat = new THREE.Matrix4();
    const pos = new THREE.Vector3();
    meshes[0].getMatrixAt(0, mat);
    pos.setFromMatrixPosition(mat);
    return pos.y;
  };

  view.sync(sim.enemies, 0.016, 1.0, false, false);
  expect(readActiveMarbleTranslationY()).toBeCloseTo(0.1 + MARBLE_CENTER_Y, 5);

  const rec = sim.enemies.pools.marble.find((r) => r.uid === uid)!;
  rec.stunTimer = 1.0;
  view.sync(sim.enemies, 0.016, 1.1, false, false);
  expect(readActiveMarbleTranslationY()).toBeCloseTo(0.1 + MARBLE_CENTER_Y, 5);

  rec.stunTimer = 0;
  view.sync(sim.enemies, 0.016, 1.2, true, true);
  expect(readActiveMarbleTranslationY()).toBeCloseTo(0.1 + MARBLE_CENTER_Y, 5);
});
