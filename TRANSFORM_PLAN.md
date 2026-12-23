# Transform plan (22 Dec 2026)

Rule for every task below: **change the view layer only.** `src/sim/` and `src/data/` are the good part. Do not touch them unless a task says so.

## Verdicts

| Game | Verdict | Why |
|---|---|---|
| city-collapse | **Hero. Do first** | Real structural collapse, fire and ragdolls, hidden behind untextured cubes |
| sky-surf | **Second** | Good speed mechanic and endless mode. Looks like a flat pink ramp with grey rocks |
| desk-golf | **Third** | Most content (9 holes, generator, ghost). Desk props are bare blocks and the camera is far away |
| tabletop-siege | Fourth | Solid game, but the board fills about half the screen and units are tiny |
| monolith-drop | Quick fix | Good puzzle, almost black on screen. Mostly lighting |
| jelly-drop | Leave | Works, but it is a merge-game clone that looks 2D. Low return on tokens |
| desktop-dash | Drop | Already replaced |
| cursor-clash | Don't restart | A sixth unfinished game helps nobody |

## City Collapse

City Collapse and Block Buster are the same game: the folder is `city-collapse`, players see "Block Buster".

### Done in the prototype (view layer only)
- [x] `look/artDirection.ts`: every colour and light value in one file
- [x] `look/cellMaterial.ts`: procedural windows, brick, panels, sky reflections. No textures
- [x] `look/SkyDome.ts`: gradient sky, sun, clouds
- [x] `look/SoftParticles.ts`: soft dust, smoke, fire and sparks in one draw call
- [x] `look/propGeometry.ts`: toy cars and rounded trees
- [x] Tone mapping, warm sun, cooler shadows, one colour scheme per building
- [x] Bug fixed: falling towers switched to raw material colours the moment they detached
- [x] Debug readouts (Seed, Cells, Chunks, Topples) removed from the HUD

### Tonight, in this order
1. [ ] **Phone test first.** Play 90 s on a real phone. Below about 50 fps: lower the mobile particle cap (160) and cloud octaves (3) before cutting anything else.
2. [ ] **The first 10 seconds** (your logic). A run starts with fists, facing a shop. The best thing in the game is a falling tower, and new players may quit before seeing one. Decide how the player causes a topple within 10 s of every run, then build it.
3. [ ] **Topple payoff** (your logic). Slow-mo and shake exist. Add a rising combo sound, a score that counts up, and a bigger moment when tower A hits tower B.
4. [x] **HUD:** time and money large at the top, tool and unlock meter at the bottom, everything else in the pause menu.
5. [x] **Lamps, bins, crates and people** are still plain boxes. Give them geometry the way `propGeometry.ts` does.
6. [ ] Record a 20 s clip: one hit, one topple, one chain reaction.

### Checks
- `npm test`: simulation tests stay green. They passed 35/35 with the new look.
- Draw calls seen in the test scenes: 18 (was 15).

## Antigravity tasks, from the 24th
One task per session. Paste the task and the rule at the top, nothing else.

### A. Sky Surf look
Files: `sky-surf/src/view/WorldView.ts`, `SpeedVfx.ts`, new `src/view/look/`.
Copy `artDirection.ts` and `SkyDome.ts` from city-collapse and give this game its own palette. Replace the grey octahedron rocks with floating islands: grass top, tapered rock underside, 2 or 3 variants, instanced. Give ramps a bevelled edge, a painted centre stripe and direction chevrons. Add a cloud layer below the player so height is readable.
Accept: draw calls stay at 32 or less, `src/sim/` has no diff, and before/after screenshots come from the same camera.

### B. Desk Golf look
Files: `desk-golf/src/view/EnvironmentView.ts`, `CourseView.ts`, `CameraRig.ts`.
The desk has bare blocks. Replace them with 5 recognisable props: mug, stapler, books, pencil, sticky notes. Frame the hole so the course fills at least 70% of the screen. Add a soft contact shadow under every prop.
Accept: ball physics unchanged, all nine holes framed correctly on 390x844 and 844x390.

### C. Tabletop Siege camera
Files: `tabletop-siege/src/core/BoardCamera.ts`, `src/core/Renderer.ts`, `src/view/BoardView.ts`.
Tilt the camera lower and closer so the board fills at least 85% of the screen width on desktop. Scale towers and enemies up about 1.4x in the view only. Use one warm key light with soft shadows.
Accept: every cell can still be tapped on a phone, and balance tests are unchanged.

### D. Monolith Drop lighting
Files: `monolith-drop/src/view/TowerView.ts` only.
Raise the fill light until tile edges are readable at 50% phone brightness. Add a warm rim light on the block. Make the goal tile the brightest thing on screen.
Accept: readable in a screenshot viewed at thumbnail size.
