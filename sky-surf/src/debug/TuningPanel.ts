import GUI from 'lil-gui';
import { PHYSICS } from '../data/physics';

export function mountTuningPanel(): { dispose: () => void } {
  const gui = new GUI({ title: 'Sky Surf Tuning' });
  gui.domElement.setAttribute('data-ui-control', 'true');
  gui.close();
  gui.add(PHYSICS, 'gravity', 10, 35, 0.5).name('Gravity');
  gui.add(PHYSICS, 'minForwardSpeed', 8, 28, 0.5).name('Min Glide (m/s)');
  gui.add(PHYSICS, 'airAccelerate', 40, 220, 5).name('AirAccelerate');
  gui.add(PHYSICS, 'airSpeedCap', 1.5, 8, 0.1).name('AirSpeedCap');
  gui.add(PHYSICS, 'rampHugStrength', 0, 12, 0.25).name('Ramp Hug');
  gui.add(PHYSICS, 'boostScale', 0.5, 2.0, 0.05).name('Boost Scale');
  gui.add(PHYSICS, 'targetHfovMin', 75, 110, 1).name('Base HFOV');
  gui.add(PHYSICS, 'targetHfovMax', 95, 130, 1).name('Max HFOV');
  return {
    dispose: () => gui.destroy(),
  };
}
