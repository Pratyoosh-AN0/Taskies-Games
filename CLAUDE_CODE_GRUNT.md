# Claude Code grunt work: City Collapse, night of 22 Dec

**Pratyoosh: how to run this**

1. Close Antigravity and any other agent using this folder.
2. Open a terminal in `3 JS Games`, start `claude`, and paste:
   `Read CLAUDE_CODE_GRUNT.md. Do the first unchecked task only, then stop and report.`
3. When it reports, check the result, type `/clear`, and paste the same line again.

One task per session keeps the context small, which is what saves your quota. If quota gets tight, stop after Task 3. Everything up to there is already a complete, showable upgrade.

---

# Instructions for Claude Code

## Rules

This file wins over `CLAUDE.md` where they conflict. For this job:

- **Never run `git add -A` or `git add .`** The working tree holds unrelated uncommitted work. Add only the paths a task names.
- **No subagents.** They use the same quota here. There is no free pool.
- **Never push, merge, rebase, stash, force, or delete a branch.** Pratyoosh pushes.
- One task per session. Tick its box in this file, then stop. Don't start the next one.
- Don't read whole large files. `CityView.ts` and `Game.ts` are each over 40 KB: grep for the symbol, then read that range.
- Don't edit `src/sim/`, `src/data/`, `shared/`, or any other game unless the task names it.
- Don't change a test to make it pass. The one exception is a test that checks something a task deliberately removed. Say so in the report.
- Two failed attempts at the same problem means stop and report. Don't try a third.
- **Pratyoosh writes the game logic.** Where you see `TODO(Pratyoosh)`, leave it. Don't fill it in, even if it's easy. If he says he has no clue, write it, then add a line to `skill-gaps/README.md` with the concept and the file.

**Report format, 6 lines at most:** what changed, test result, commit hash, what to look at on screen, anything odd, next task.

---

## Tasks

### [x] Task 0. Save the uncommitted work (done 23 Dec, 00:15)

Already committed. **Do not redo this.** The current state should be:

- Branch `games/save-2026-12-22`, branched from `cursor-clash/dev` (`2c2d4bc`, untouched)
- `5286545 feat(monolith-drop): replace cursor-clash with monolith-drop`
- `e2b5f0f feat(desk-golf): save phases 2-5, hole generator and PWA shell`
- `_handoff/` is listed in `.git/info/exclude`

If `git log -1` is not `e2b5f0f` (or a later commit from this file), stop and report.

**Line endings:** if `git status` lists dozens of files under `.agents/`, `tabletop-siege/` or `CLAUDE.md`, run `git diff --ignore-cr-at-eol --stat`. If that comes out empty, they are line-ending differences only. Leave them, and never commit them.

### [x] Task 1. Baseline the tests, then apply the new look (committed 06851e5; frame-rate regression open)

1. In `city-collapse`, run `npm install` if `node_modules` is missing, then `npm test`. Save the pass and fail list. **This is the baseline.**
2. Run `git switch -c city-collapse/new-look`, then check the originals are unmodified: `git diff --ignore-cr-at-eol --quiet HEAD -- city-collapse/src`. If not, stop.
3. Copy everything in `_handoff/city-collapse/src/` over `city-collapse/src/`. It is 4 replaced files plus a new folder, `view/look/`.
4. Run `npx tsc --noEmit`, `npm test` and `npm run build`.
5. Commit `city-collapse/src` only: `feat(city-collapse): golden-hour look pass`.

Compare with the baseline. The 35 simulation tests must pass. If `phase3` or `phase4` passed in the baseline and fails now, treat it as a **frame-rate problem**, not a flaky test. Report it, and don't loosen the timeout.

### [x] Task 1b. Sky render cost fix (committed; phase3 desktop still fails)

Why: measured in the same environment, the new look cost about 2x per frame, and the sky was the avoidable part. It was drawn first, so every pixel ran two noise loops even where buildings cover it. The slow `rebuildCity` number in the last report was machine load, not code: old and new code both measure 20-45 ms.

1. `copy _handoff\city-collapse\src\view\look\SkyDome.ts city-collapse\src\view\look\SkyDome.ts` (one file only; it draws the sky last, skips clouds below the horizon, and uses one noise call instead of a second fbm).
2. Run `npx tsc --noEmit` and `npm test` in `city-collapse`. Compare with the Task 1 results; do not loosen any limit. phase2 rebuild and phase3 are timing tests, so if they still fail, re-run them alone: `npx playwright test tests/ui/phase2.spec.ts --project=desktop-chrome`.
3. Look at the page with `npm run dev`: sky gradient, clouds and sun glow should look the same as before the change.
4. `git add city-collapse/src/view/look/SkyDome.ts` and commit `perf(city-collapse): draw sky after opaque pass`. Tick this task. Do not start Task 2 in the same session.

### [x] Task G1. Desk Golf: play like golf, random 9-hole round

This task names `src/sim`, `src/data` and `tests`, so editing them is allowed here.

1. Finish or commit anything open. Then `git switch -c desk-golf/golf-feel games/save-2026-12-22`.
2. Check nothing newer would be lost: `git diff --ignore-cr-at-eol --quiet HEAD -- desk-golf/src desk-golf/index.html desk-golf/tests`. If it reports changes, stop and report.
3. In `desk-golf`, run `npm test` and note the baseline.
4. Copy `_handoff/desk-golf/src/`, `_handoff/desk-golf/tests/` and `_handoff/desk-golf/index.html` over `desk-golf/`. Existing tests are not replaced; two are added (`tests/sim/chip.spec.ts`, `tests/ui/round.spec.ts`).
5. `npx tsc --noEmit`, `npm test`, `npm run build`. Expected: 33 simulation tests pass. Report failures; do not edit tests or limits.
6. `git add desk-golf/src desk-golf/tests desk-golf/index.html` and commit `feat(desk-golf): chip shots, grass physics, random 9-hole round, new look`. Tick this task.

### [x] Task G2. Overdue: add the new game (the Getting Over It style climber, replaces Desktop Dash)

A rubber duck climbs a messy desk with a pencil. No jump button and no checkpoints.

1. `git switch -c overdue/first-build games/save-2026-12-22`. The `overdue/` folder is already in place, untracked.
2. In `overdue`: `npm install`, `npx tsc --noEmit`, `npm test` (12 checks), `npm run build`.
3. `git add overdue` and commit `feat(overdue): physics climbing game`. Tick this task. Do not delete `desktop-dash`.

### [x] Task G3. Deploy both to Vercel (done by hand 23 Dec)

**Update 23 Dec, 13:40:** `vercel build` fails on this PC in every shell (`spawn cmd.exe ENOENT`), Command Prompt included. Both games are already packaged in `desk-golf/.vercel/output` and `overdue/.vercel/output`, built from the committed source. **Do not run `vercel build`**; it would overwrite them. Pratyoosh is deploying by hand. If asked to deploy, run only the `vercel link` (Overdue) and `npx vercel deploy --prebuilt --prod` steps, from the current branch.

Pratyoosh asked for these two production deploys. Deploy nothing else.

`desk-golf` and `overdue` import from `../shared`, so Vercel cannot build them remotely. **Build here, upload the result.** Never run plain `vercel` or `vercel --prod` on them.

0. **Known problem: `Error: spawn cmd.exe ENOENT`.** This session's bash shell hides the `ComSpec` variable from Node, so `vercel build` cannot start `cmd.exe`. Put this in front of every `vercel build` command: `ComSpec='C:\Windows\System32\cmd.exe' COMSPEC='C:\Windows\System32\cmd.exe'`, for example `ComSpec='C:\Windows\System32\cmd.exe' COMSPEC='C:\Windows\System32\cmd.exe' npx vercel build --prod`. If it still fails with the same error, stop and tell Pratyoosh to run this task's commands himself in Command Prompt.
   `git status` will show Desk Golf files as modified. That is line-ending noise only (`git diff --ignore-cr-at-eol` is empty): ignore it and never commit it.
1. `npx vercel whoami`. If it is not signed in, stop and ask Pratyoosh to run `npx vercel login` himself.
2. Desk Golf (already linked to the project `desk-golf`): `git switch desk-golf/golf-feel`, then in `desk-golf`: `npx vercel build --prod`, then `npx vercel deploy --prebuilt --prod`.
3. Overdue (new project): first run `git diff --ignore-cr-at-eol --quiet -- desk-golf`; if it exits 0, run `git restore desk-golf` (clears the line-ending noise that blocks switching; nothing real is lost). If it exits 1, stop and report. Then `git switch overdue/first-build`, then in `overdue`: `npx vercel link --yes --project overdue --scope pratyooshbs-projects`, `npx vercel pull --yes --environment=production` (if `link` says the project was not found, run `npx vercel project add overdue --scope pratyooshbs-projects` first, then link again), `npx vercel build --prod`, `npx vercel deploy --prebuilt --prod`. The project does not exist yet; `link` creates it. The only team is `pratyooshbs-projects`.
4. Open both URLs and check that the page and its `/assets/*.js` return 200. Report both URLs. Commit nothing. Tick this task.

### [x] Task G6. Commit round 2: Desk Golf remix + phone camera, Overdue easier warm-up

Already built and ready to deploy; this task only commits the source. The files are in `_handoff/round2/`.

1. Check the line-ending noise is only noise: `git diff --ignore-cr-at-eol --quiet -- desk-golf overdue`. If it exits 1, stop and report.
2. Desk Golf: `git switch desk-golf/golf-feel`. Copy `_handoff/round2/desk-golf/` over `desk-golf/` (8 files; `src/sim/HoleRemixer.ts` and `tests/sim/remix.spec.ts` are new). In `desk-golf`: `npx tsc --noEmit`, then `npx playwright test --project=node-sim` (35 must pass). Do not run `vercel build`. `git add desk-golf/src desk-golf/tests desk-golf/index.html`, commit `feat(desk-golf): Random 9 remixes the nine designed holes, phone camera framing and turn buttons`.
3. Overdue: `git restore desk-golf overdue` only if step 1 passed, then `git switch overdue/first-build`. Copy `_handoff/round2/overdue/` over `overdue/` (5 files). In `overdue`: `npx tsc --noEmit`, `npm test` (15 checks, about 2 minutes). `git add overdue/src overdue/tools`, commit `tune(overdue): gentle warm-up up to 40 cm`.
4. Tick this task. Report both commit hashes. Do not deploy, and do not touch `.vercel/`.

### [x] Task G7. Commit round 3: Overdue gets three climbers (do after G6)

Noodle cup (fork, the old pencil physics), hamster ball (rolls, slingshot jump) and computer mouse (cable grapple). Already built and ready to deploy; this task only commits the source. Files are in `_handoff/round3/overdue/`.

1. `git switch overdue/first-build` (G6 must be committed first). Check `git diff --ignore-cr-at-eol --quiet -- overdue`; if it exits 1, stop and report.
2. Copy `_handoff/round3/overdue/` over `overdue/` (18 files). Then `git rm overdue/src/game/Aim.ts overdue/src/view/DuckView.ts` (replaced by `Controls.ts` and `Climbers.ts`).
3. In `overdue`: `npx tsc --noEmit`, `npm test` (21 checks, about 3 minutes; it replays a winning route for each climber). Do not run `vercel build`.
4. `git add overdue/src overdue/tools overdue/index.html overdue/package.json`, commit `feat(overdue): three climbers - noodle cup, hamster ball, computer mouse`. Tick this task. Do not deploy, and do not touch `.vercel/`.

### [x] Task G8. Commit round 4: Overdue checkpoints and easier climbers (do after G7)

Checkpoint flags (9 on the climb, "Back to flag" button and R key), a "✓ Saved" tick, Save and exit, stronger climbers (longer fork, higher hamster jump with a little air steering and a jump-path preview, longer mouse cable that slips off the room walls), a 1-unit staircase in front of the PC, and a last mile with two steps instead of the binder chimney. New bot routes for all three. Already built and ready to deploy; this task only commits the source. Files are in `_handoff/round4/overdue/` (12 files).

1. Stay on `overdue/first-build` (G7 must be committed first). Check `git diff --ignore-cr-at-eol --quiet -- overdue`; if it exits 1, stop and report.
2. Copy `_handoff/round4/overdue/` over `overdue/`.
3. In `overdue`: `npx tsc --noEmit`, `npm test` (21 checks, about 3 minutes). Do not run `vercel build`.
4. `git add overdue/src overdue/tools overdue/index.html`, commit `feat(overdue): checkpoint flags, easier climbers, gentler warm-up and last mile`. Tick this task. Do not deploy, and do not touch `.vercel/`.

### [x] Task G9. Ship: merge the three games into `main`, push, deploy Overdue

**One-time exception, approved by Pratyoosh on 23 Dec:** for this task only, you may merge into `main` and push. Everything else in the Rules still holds: no force, no rebase, no stash, no deleting branches, never `git add -A` or `git add .`. If any step fails, stop and report; do not try to repair history.

The three branches each grew from `games/save-2026-12-22`, which already contains `main`, and they touch separate folders (`city-collapse/`, `desk-golf/`, `overdue/`), so none of this should conflict.

1. Check the tree is clean apart from the usual untracked files: `git status --short` may show only `?? CLAUDE_CODE_GRUNT.md`, `?? TRANSFORM_PLAN.md` and `?? overdue/`. If it shows anything modified, run `git diff --ignore-cr-at-eol --stat`: if that is empty it is line-ending noise, so `git restore .` it; otherwise stop and report.
2. `git fetch origin`. If `git rev-parse main` differs from `git rev-parse origin/main`, stop and report (someone pushed to main).
3. `git switch main`, then `git merge --ff-only games/save-2026-12-22`.
4. Merge each game, one at a time, keeping a merge commit:
   - `git merge --no-ff city-collapse/new-look -m "merge: City Collapse golden-hour look and sky fix"`
   - `git merge --no-ff desk-golf/golf-feel -m "merge: Desk Golf plays like golf, Random 9 remix round"`
   - `git merge --no-ff overdue/first-build -m "merge: Overdue, three climbers with checkpoints"`
   If any merge conflicts, `git merge --abort` and stop and report.
5. Add `.vercel/` on its own line to the root `.gitignore` (the Vercel folders hold builds and project ids; desk-golf already ignores its own). `git add .gitignore`, commit `chore: ignore Vercel output folders`. Then `git status --short` must not list any `.vercel` path.
6. Test each game on `main` (run `npm ci` first in any folder without `node_modules`):
   - `overdue`: `npx tsc --noEmit` and `npm test` (21 checks).
   - `desk-golf`: `npx tsc --noEmit` and the sim tests, `npx playwright test --project=node-sim` (35 tests).
   - `city-collapse`: `npx tsc --noEmit`.
   If anything fails that passed on its own branch, stop and report before pushing.
7. Push, no force: `git push origin main games/save-2026-12-22 city-collapse/new-look desk-golf/golf-feel overdue/first-build`. If the push is rejected, stop and report.
8. Deploy Overdue (the build in `overdue/.vercel/output` is the checkpoints build): in `overdue`, `npx vercel deploy --prebuilt --prod`. Never `vercel build`, which fails on this PC. If the deploy errors, don't retry: report it, and Pratyoosh runs the same command in Command Prompt.
9. Tick this task. Report: the four commit hashes on `main`, test results, the push result and the Overdue URL.

### [x] Task G10. Deploy City Collapse to its existing Vercel project, Block Buster (done by Pratyoosh, 23 Dec)

City Collapse is live as the Vercel project `block-buster` (https://block-buster-beta.vercel.app/) with the old build from 17 Dec. `city-collapse/.vercel/` is now linked to that project and holds a prebuilt copy of `city-collapse/new-look` (430dbe1, the golden-hour look and sky fix, same code now on `main`). Nothing to commit; `.vercel/` is ignored.

1. In `city-collapse`: `npx vercel deploy --prebuilt --prod`. Never `vercel build`. If it errors, don't retry: report it, and Pratyoosh runs the same command in Command Prompt.
2. Tick this task. Report the deployment URL.

### [x] Task G11. Game 5, Tank Hills: commit it, merge it into `main` and push

A Pocket Tanks style artillery game in a Tank Stars style cartoon look: grassy noise-generated hills, 7 tank types (Scout, Light, Main Battle Tank, Heavy, Artillery, Howitzer, Anti-Aircraft) with their own health, armour, fuel per turn, barrel limits and 2 special shells each, about 80 weapons (10 of a 65-weapon pile dealt at random each match), angle and power arrow panel, wind, turns against the computer (Easy, Normal, Hard), original synth music. Already built and tested by Claude. The source is in `sandbox-tanks/` (untracked; the folder keeps its old name) and a prebuilt copy is in `sandbox-tanks/.vercel/output/`.

**One-time exception, approved by Pratyoosh on 23 Dec:** for this task only, you may merge into `main` and push. Everything else in the Rules still holds: no force, no rebase, no stash, no deleting branches, never `git add -A` or `git add .`. Do not touch Vercel: Pratyoosh deploys it himself. If any step fails, stop and report; do not try to repair history.

1. `git switch main`. If `git status --short` shows `M desk-golf/test-results/.last-run.json`, `git restore` it (test output noise). Anything else modified: stop and report.
2. `git fetch origin`. If `git rev-parse main` differs from `git rev-parse origin/main`, stop and report (someone pushed to main).
3. `git switch sandbox-tanks/first-build` if it already exists (an earlier run made it at `main`, empty), otherwise `git switch -c sandbox-tanks/first-build`. `sandbox-tanks/package-lock.json` was replaced on 23 Dec with a clean, cross-platform one (the old one only installed on Linux).
4. In `sandbox-tanks`: `npm ci` (if it still fails with `notsup` or a Linux-only package, stop and report; do not switch to `npm install`), `npx tsc --noEmit`, `npm test` (14 checks, about 3 minutes). `tools/balance.ts` is a slow tank-against-tank tournament (about 8 minutes): don't run it. Do not run `vercel build`.
5. `git add sandbox-tanks/src sandbox-tanks/tools sandbox-tanks/public sandbox-tanks/index.html sandbox-tanks/package.json sandbox-tanks/package-lock.json sandbox-tanks/tsconfig.json sandbox-tanks/vite.config.ts sandbox-tanks/vercel.json sandbox-tanks/.gitignore`, commit `feat(tank-hills): game 5, Pocket Tanks style artillery with 7 tank types`. `git status --short` must not list `.vercel` or `node_modules`.
6. `git switch main`, then `git merge --no-ff sandbox-tanks/first-build -m "merge: Tank Hills, game 5"`. If it conflicts, `git merge --abort` and stop and report.
7. Push, no force: `git push origin main sandbox-tanks/first-build`. If the push is rejected, stop and report.
8. Tick this task. Report the commit hash, the merge hash, the test results and the push result.

### [x] Task G4. City Collapse: is the slowdown real? (closed 23 Dec: inconclusive, the test forces SwiftShader CPU drawing even headed; Pratyoosh checks the live game in Chrome instead)

`phase3` still fails on desktop. The tests draw on the CPU, so this decides whether players would notice.

1. `git switch city-collapse/new-look`. In `city-collapse`, run `npx playwright test tests/ui/phase3.spec.ts --project=desktop-chrome --headed`, twice.
2. If it passes headed, the graphics chip copes: say so and tick this task. If it fails, report the exact assertion and the frame times. Change nothing.

### [x] Task G5. Overdue: tune the feel (closed 23 Dec: Pratyoosh played it and says everything feels fine; no changes)

Pratyoosh's notes after playing on his phone: _not written yet_

If the notes are empty, skip this task and do the next one. Otherwise:

1. `git switch overdue/first-build`. Change only what the notes ask for: `src/data/tuning.ts` for feel (`armForce`, `armMax`, `gravity`, `tipFriction`), `src/data/level.ts` for one ledge that is unfair.
2. Any change breaks the saved bot route, so record a new one: `node tools/explore.ts 300`. It must print `CLIMBED`. If it does not in two tries, the change made the climb unfair: undo it and report.
3. `npm test`, `npm run build`, commit `tune(overdue): <what changed>`. Tick this task. Do not redeploy unless asked.

### [x] Task 2. Real geometry for the remaining box props

`src/view/look/propGeometry.ts` already builds the car and the tree. Follow that pattern exactly.

- Add `createLampGeometry`, `createBinGeometry`, `createCrateGeometry`, `createMailboxGeometry` and `createChairGeometry`. Sizes come from `PROP_SPECS` in `src/data/props.ts`, with the origin at the prop's centre.
- Lamp: thin tapered pole, curved arm, warm lamp head. Bin: tapered cylinder with a lid. Crate: visible planks and a frame. Mailbox: rounded top on a post. Chair: seat, back and four legs.
- In `CityView.syncProps`, replace `propsMesh` with one `InstancedMesh` per kind, using the existing `paintedMat`. Create the meshes in the constructor. Allocate nothing per frame.
- People: swap the box used by `npcsMesh` for `RoundedBoxGeometry` from `three/examples/jsm/geometries/RoundedBoxGeometry.js`, 2 segments. Change nothing else about them.

Done when: tests match Task 1, and draw calls are within the tests' limits (35 desktop, 25 mobile). If mobile goes over, merge lamp and mailbox into fewer kinds and report it.
Commit: `feat(city-collapse): prop geometry`.

### [x] Task 3. HUD layout

Files: `index.html`, `src/styles.css`. Touch `Game.ts` only if an element must move into the menu.

- Top centre: money, large. Combo directly under it, visible only above x1.0.
- Top left: time. Top right: one menu button of at least 48 px. Move the audio toggle into the pause menu, which already has one.
- Bottom centre: current tool name with the unlock meter under it.
- Wrecked %: a thin bar along the very top edge.
- **Keep every element `id`.** `Game.ts` and the tests look them up. Move or hide elements, never delete them.
- Text over the 3D view needs a dark shadow or backing so it reads against the sky.

Done when: nothing overlaps at 1280x720, 844x390 and 390x844, and the touch buttons don't cover the tool name. Take a screenshot at each size.
Commit: `feat(city-collapse): HUD layout`.

### [x] Task 4. One-file phone build

- Add `scripts/build-single.mjs` and an npm script `build:single`. After `vite build`, inline the JS and CSS into `dist/block-buster.html`. Escape `</script` inside the JS.
- Add an FPS readout that appears only with `?fps=1`: average and worst frame over the last 2 seconds, in a corner, updated twice a second.

Done when: the file opens by double-click with no console errors.
Commit: `chore(city-collapse): single-file build and fps readout`.

Then stop. Pratyoosh plays 90 seconds on his phone with `?fps=1` and reports the numbers.

### [x] Task 5. Scaffold the opening. Do not design it

Wait until Pratyoosh has written his idea here:

> **Opening idea (Pratyoosh, 23 Dec):** In the first 30 seconds, the player is prompted to break the glass with their hands. That upgrades them to a ball-peen hammer, which breaks wood. Breaking enough wood quickly triggers the next upgrade, a sledgehammer. It carries on like that, tool by tool, all the way up to RPGs, in the game's existing tool order (no new tools, no reordering).
>
> Behaviours to stub (one `test.fixme` each): a prompt to break glass by hand at the start; breaking the glass grants the ball-peen hammer; the ball-peen hammer can break wood; breaking enough wood quickly grants the sledgehammer; each further upgrade unlocks the next tool, up to the RPG; the opening fits in the first 30 seconds.
>
> Numbers (Pratyoosh): "quickly" means **5 pieces of wood within 4 seconds**. Put these at the top of `OpeningDirector.ts` as named constants, `WOOD_TO_UPGRADE = 5`, `WOOD_WINDOW_SECONDS = 4`, `OPENING_SECONDS = 30`, and use them in the `test.fixme` names. The logic that uses them stays `TODO(Pratyoosh)`.

If that line still says "not written yet", **stop and ask him for it.** Don't suggest one.

Once it's written:
- Create `src/sim/OpeningDirector.ts` with typed inputs and outputs and empty method bodies marked `TODO(Pratyoosh)`. No `three` or DOM imports.
- Wire it into `CitySim`: created on reset, stepped each fixed step, and doing nothing until he fills it in.
- Add `tests/sim/opening.spec.ts` with one `test.fixme` for each behaviour in his idea, plus a real test that a daily seed still gives the same city hash.

`src/sim/` edits are allowed for this task only.
Done when: the game behaves exactly as before.
Commit: `chore(city-collapse): opening scaffold`.

### [x] Task 6. Update the docs

Naming (Pratyoosh, 23 Dec): **City Collapse and Block Buster are the same game.** The folder, code and branches are `city-collapse`; players see "Block Buster" (page title, Vercel project `block-buster`, https://block-buster-beta.vercel.app/). Say this once near the top of the City Collapse docs, and keep the folder name as it is.

- `PROGRESS.md`: its roster is out of date. Correct the status of every game from what is on disk, and add City Collapse, Sky Surf and Monolith Drop.
- `TRANSFORM_PLAN.md`: tick what is finished.
- Delete `_handoff/` only if Task 1 is committed.
- Commit those two files plus this one: `docs: update progress`.

---

## Not in this file, on purpose

- **The opening and the topple payoff.** Those are Pratyoosh's logic.
- **Sky Surf, Desk Golf, Tabletop Siege, Monolith Drop.** Those are Antigravity tasks A to D in `TRANSFORM_PLAN.md`, from the 24th.
