/** Debug readout for `?fps=1`: average fps and worst frame over the last 2 s, updated twice a second. */
export function startFpsReadout(): void {
  const el = document.createElement('div');
  el.id = 'fps-readout';
  el.style.cssText =
    'position:fixed;left:max(8px,env(safe-area-inset-left));top:40%;z-index:1000;pointer-events:none;' +
    'padding:2px 6px;background:rgba(0,0,0,0.7);color:#fff;font:12px monospace';
  el.textContent = 'fps …';
  document.body.appendChild(el);

  // Four 500 ms buckets make up the 2 s window, so nothing is allocated per frame.
  const frames = [0, 0, 0, 0];
  const time = [0, 0, 0, 0];
  const worst = [0, 0, 0, 0];
  let bucket = 0;
  let last = -1;

  // A hidden tab stops requestAnimationFrame; don't count that gap as one slow frame.
  document.addEventListener('visibilitychange', () => {
    last = -1;
  });

  const tick = (now: number): void => {
    if (last >= 0) {
      const dt = now - last;
      frames[bucket] += 1;
      time[bucket] += dt;
      worst[bucket] = Math.max(worst[bucket], dt);

      if (time[bucket] >= 500) {
        const total = time[0] + time[1] + time[2] + time[3];
        const count = frames[0] + frames[1] + frames[2] + frames[3];
        el.textContent = `${((count * 1000) / total).toFixed(0)} fps · worst ${Math.max(...worst).toFixed(0)} ms`;
        bucket = (bucket + 1) % 4;
        frames[bucket] = 0;
        time[bucket] = 0;
        worst[bucket] = 0;
      }
    }
    last = now;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
