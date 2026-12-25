// One clock for the whole game, so a solo race can truly stop. Online it never pauses.
let lost = 0, held = 0;
export const clock = {
  now: () => (held || performance.now()) - lost,
  get paused() { return !!held; },
  pause() { held ||= performance.now(); },
  resume() { if (held) { lost += performance.now() - held; held = 0; } },
};
