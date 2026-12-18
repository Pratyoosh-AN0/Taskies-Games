# Cursor Clash — Neon Parry Duel (Phases 1–4 Plan)

High-speed 3D Neon Parry Duel (*Blade Ball* × *Lethal League* style deflection arena) built with Three.js, `@shell/*`, and a pure headless `120 Hz` simulation.

## Phase 1 — Core Parry & Clash Arena (Current)
- Pure headless `120 Hz` simulation (`src/data/arena.ts`, `src/sim/ArenaSim.ts`, `src/sim/AiRivals.ts`) with swept segment-vs-sphere anti-tunneling, directional cone retargeting, `0.45 s` curve arcs, Perfect Parry (`< 1.8 u`), Clash Standoffs (`< 5.0 u` & `< 0.35 s`), `Blink Dash` starter ability (`5.0 s` cd, `4.5 u`), and deterministic `SeededRng`.
- Adaptive multi-viewport camera (`390×844`, `844×390`, `1280×720`) with zero `OrientationGate`, Clash zoom-in, hit-stop, and micro-shake.
- Reactive neon floor grid, 3D cursor arrowheads, parry/lock-on shield rings, plasma orb + ribbon trail + red lock-on tether, pooled shatter shards (`<= 22` draw calls).
- Multi-touch `pointerId`-isolated `PARRY` & `DASH` buttons + touch-drag / mouse / WASD steering.

## Phase 2 — Audio, Juice & Ability Loadouts
- Procedural Web Audio synth (`@shell/audio`) for parry clangs, Perfect Parry chimes, Clash rising pitch, dash whoosh, and elimination bass drop.
- Selectable starter abilities (Blink Dash, Repulse Nova, Curve Surge, Time Freeze) + local unlock progression.

## Phase 3 — Arena Modifiers, Ranked Streak & Daily Challenge
- Rotating arena hazards/modifiers (Speed Surge, Twin-Orb Frenzy, Shrinking Ring) and `SeededRng` Daily Gauntlet (`localStorage` `cursor-clash:v1:*`).

## Phase 4 — PWA, Settings & Release Soak
- Pause/Settings overlay (audio, haptics, sensitivity), `vite-plugin-pwa` offline precaching (`orientation: 'any'`), `AdaptiveDpr`, and 60s multi-viewport soak.
