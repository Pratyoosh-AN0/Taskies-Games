# Monolith Drop (`monolith-drop`) — Master Plan

A high-tactile, multi-layer 3D Bloxorz-style metallic tumbling puzzle built with Three.js, TypeScript, and the shared Taskies game shell (`@shell/*`).

## Architecture & Guardrails
- **Strict Isolation**: All game code, assets, and tests live inside `./monolith-drop/`. Zero edits to `../shared/shell/` or sibling games.
- **Strict Single-Player**: Local progression, star ratings, and settings persisted via `localStorage`.
- **Full Adaptive Orientation (Zero `OrientationGate`)**: Seamless framing on desktop (`1280×720`), mobile portrait (`390×844`), and mobile landscape (`844×390`).
- **Ports**: Dev `5194` (`strictPort: true`), Preview `4194` (`strictPort: true`).
- **Pure Headless Simulation**: `src/sim/` and `src/data/` have zero `three` or DOM imports and are verified in Node via Playwright's `node-sim` project.

---

## Phase 1: Multi-Layer Core, PBR Metal & BFS Solver (Current)
1. **Headless Simulation (`src/sim/BlockSim.ts`)**:
   - `1×1×2` block states: `UPRIGHT(x, z)`, `FLAT_X(x, z)`, `FLAT_Z(x, z)`.
   - Exact discrete roll transitions (`+X`, `-X`, `+Z`, `-Z`) with overhang/void fall detection and `0.6 s` respawn to current layer spawn.
   - Multi-layer goal plunge: standing `UPRIGHT` on `GOAL` emits `layerDrop` and drops `-8.0 u` vertically to the aligned spawn on `layerIndex + 1`; on the final layer, emits `stageClear` with `1–3★` star rating (`<= par` -> `3★`, `<= ceil(par * 1.4)` -> `2★`, else `1★`).
   - Full Undo stack across moves and layer transitions + instant Restart.
   - 1-move input buffer while tumbling for crisp chained rolls.
2. **BFS Shortest-Path Solver (`src/sim/BfsSolver.ts`)**:
   - Solves each layer independently and sums optimal move counts to guarantee every handcrafted stage is solvable and has exact `par`.
3. **6 Handcrafted Escalating Stages (`src/data/stages.ts`)**:
   - Stages 1–2: 1 layer (warm-up & upright alignment twist).
   - Stages 3–4: 2 stacked layers (narrow bridges & tighter islands).
   - Stages 5–6: 3 stacked layers (decoy cutouts, dead-ends & vertical plunges).
4. **Screen-Aligned Input (`src/input/TumbleInput.ts`)**:
   - Desktop `WASD` / `Arrow Keys`, `Z` (Undo), `R` (Restart).
   - Mobile 4-way swipe (`>= 24 px`, `pointerId` isolated, `touch-action: none`, `GestureGuards`).
5. **Heavy Metallic PBR View & Drop Camera (`src/view/MetalTextures.ts`, `src/view/TowerView.ts`)**:
   - Procedural `CanvasTexture` PBR maps (albedo, bump, roughness) for oxidized copper/brushed iron block and beveled stone slab tiles (`InstancedMesh`, `<= 22` draw calls).
   - Exact bottom-edge pivot tumble animation, impact tile dip (`-0.06 u`), micro-shake (`prefers-reduced-motion` aware), pooled dust/spark specks, and `-8.0 u` vertical drop camera tracking.
6. **Minimal Crisp HUD (`index.html`, `src/styles.css`, `src/ui/Hud.ts`)**:
   - Top bar (`Stage`, `Layer`, `Moves / Par`, Undo `↩`, Restart `↻`) with `>= 44×44 px` touch targets and `env(safe-area-inset-*)` padding.
   - Stage Complete overlay (`1–3★`, Moves vs Par, Replay, Next Stage, Stage `1–6` switcher).

---

## Phase 2: Special Tiles & Mechanical Depth (Planned)
- Fragile glass/slate tiles that shatter under `UPRIGHT` weight (safe when `FLAT`).
- Pressure-plate switches (`O` soft / `X` heavy-upright) toggling retractable bridge tiles.
- Teleport/split-pair tiles or ice-slide tiles for later stage packs.
- Expanded 12–18 stage campaign with BFS validation for all new mechanics.

## Phase 3: Procedural Web Audio & Tactile Haptics (Planned)
- Integrate `@shell/audio` (`AudioManager`) with procedural Web Audio synthesis: heavy metallic clank on roll land, deep stone thud on `UPRIGHT` impact, hollow whoosh + resonant chime on layer plunge, and crumble sound on fall.
- Integrate `@shell/platform` `Haptics` for mobile tap/impact vibration with mute/haptics toggles in HUD.

## Phase 4: PWA, Offline Support & Local Meta-Progression (Planned)
- Add `vite-plugin-pwa`, `manifest.webmanifest`, app icons, and offline precaching.
- Persist per-stage best moves, stars (`1–3★`), unlocked stages, and audio/haptic settings in `localStorage` via `@shell/headless` `SafeStorage`.
- Polished title screen, stage select drawer, and best-score badges.

## Phase 5: Final Polish, Profiling & Release QA (Planned)
- Profile draw calls, GPU memory stability, and frame pacing across desktop and mobile viewports.
- Full end-to-end Playwright verification of PWA manifest, service worker, offline cache, and full stage progression.
