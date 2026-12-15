export interface DebugTuning {
  exposure: number;
  maxDpr: number;
  timeScale: number;
  enemyHpMult: number;
  enemySpeedMult: number;
  towerDamageMult: number;
  bountyMult: number;
}

export interface DebugActions {
  onRenderChange: () => void;
  onBalanceChange: () => void;
  onJumpWave: (wave: number) => void;
  onGrantCoins: (amount: number) => void;
  onStressTest: (count: number) => void;
  getReadout: () => { fps: number; calls: number; triangles: number; enemiesAlive: number };
}

interface MinimalGui {
  hide(): void;
  show(): void;
  destroy(): void;
}

export class DebugTools {
  private gui: MinimalGui | null = null;
  private intervalId: number | null = null;
  private disposed = false;

  constructor(tuning: DebugTuning, actions: DebugActions) {
    if (!import.meta.env.DEV) return;
    const enabled = new URLSearchParams(window.location.search).has('debug');
    if (!enabled) return;

    // Safeguard 3: dynamic import strictly inside import.meta.env.DEV keeps lil-gui out of dist/
    void import('lil-gui').then(({ default: GUI }) => {
      if (this.disposed) return;
      const gui = new GUI({ title: 'Tabletop Siege Tuning' });
      this.gui = gui;

      const renderFolder = gui.addFolder('Render & Speed');
      renderFolder.add(tuning, 'maxDpr', 1, 2, 0.25).onChange(actions.onRenderChange);
      renderFolder.add(tuning, 'exposure', 0.6, 1.8, 0.01).onChange(actions.onRenderChange);
      renderFolder.add(tuning, 'timeScale', 0.25, 8, 0.25);

      const balFolder = gui.addFolder('Balance Multipliers');
      balFolder.add(tuning, 'enemyHpMult', 0.5, 2.5, 0.05).onChange(actions.onBalanceChange);
      balFolder.add(tuning, 'enemySpeedMult', 0.5, 2.0, 0.05).onChange(actions.onBalanceChange);
      balFolder.add(tuning, 'towerDamageMult', 0.5, 2.5, 0.05).onChange(actions.onBalanceChange);
      balFolder.add(tuning, 'bountyMult', 0.5, 2.5, 0.05).onChange(actions.onBalanceChange);

      const toolsState = {
        wave: 5,
        jumpWave: () => actions.onJumpWave(toolsState.wave),
        grantCoins: () => actions.onGrantCoins(2000),
        spawn100Stress: () => actions.onStressTest(100),
        fps: 60,
        calls: 0,
        triangles: 0,
        enemiesAlive: 0,
      };
      const waveFolder = gui.addFolder('Wave & Stress');
      waveFolder.add(toolsState, 'wave', 1, 30, 1);
      waveFolder.add(toolsState, 'jumpWave');
      waveFolder.add(toolsState, 'grantCoins');
      waveFolder.add(toolsState, 'spawn100Stress');

      const perfFolder = gui.addFolder('Live Telemetry');
      const fpsCtrl = perfFolder.add(toolsState, 'fps').listen().disable();
      const callsCtrl = perfFolder.add(toolsState, 'calls').listen().disable();
      const triCtrl = perfFolder.add(toolsState, 'triangles').listen().disable();
      const enemyCtrl = perfFolder.add(toolsState, 'enemiesAlive').listen().disable();
      void fpsCtrl;
      void callsCtrl;
      void triCtrl;
      void enemyCtrl;

      this.intervalId = window.setInterval(() => {
        const r = actions.getReadout();
        toolsState.fps = r.fps;
        toolsState.calls = r.calls;
        toolsState.triangles = r.triangles;
        toolsState.enemiesAlive = r.enemiesAlive;
      }, 250);
    });
  }

  setHidden(hidden: boolean): void {
    if (!this.gui) return;
    if (hidden) this.gui.hide();
    else this.gui.show();
  }

  dispose(): void {
    this.disposed = true;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.gui?.destroy();
    this.gui = null;
  }
}
