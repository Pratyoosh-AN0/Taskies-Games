# Chalk GP

Draw a track in chalk, then race it with up to 10 people. One device hosts, everyone else opens a web page. Works between Windows, Mac, Android and iPhone.

Open the page and play: draw a circuit, quick race, tour, time trial. Those run entirely in the browser, need no server, and pause properly. **Play friends** is the only part that needs a host.

## Host a game

| Host on | Do this |
|---|---|
| Windows | Run `ChalkGP.exe`. Allow it through the firewall when Windows asks. |
| Android | Install `ChalkGP-host.apk` and open it. Keep the app on screen while people play. |
| Mac, Linux, or Windows with Node 20+ | `node server.js`, or double-click `start.bat` / `start-mac.command`. |

The host picks Play friends, then Host a game. Friends join the same Wi-Fi or hotspot and scan the QR code. They install nothing. iPhones can join but cannot host.

No internet is needed. On college or office Wi-Fi that blocks devices from seeing each other, put everyone on a phone hotspot, or use website mode.

## Website mode

People who open the site from the same network see each other and can send a challenge. Traffic goes through the server, so Wi-Fi that blocks device-to-device traffic does not matter.

```
PUBLIC=1 PROXY_HOPS=1 PORT=8080 node server.js
```

- Needs one always-on process that accepts WebSockets. Rooms live in memory, so run exactly one instance. A `Dockerfile` is included.
- "Same network" means the same public IP address (IPv6: same /64).
- `PROXY_HOPS` is how many proxies sit in front of the server. If your platform sets a single-value client address header, use `CLIENT_IP_HEADER` instead. Get this wrong and everybody looks like one network, or nobody does.
- To serve the page from somewhere else, set `<meta name="chalk-server">` in `src/client/index.html` to `wss://your-host` and rebuild.
- Large campuses can use several public addresses, and mobile carriers share one between strangers. Room codes work across networks, and players can hide themselves in My settings.

### On Vercel (playtest)

```
npx vercel --prod
```

Needs no build step: `npm run build` already wrote `public/` and `api/ws.js`. Open the short project address, not the long per-deployment one, which asks for a Vercel login.

Vercel closes each connection after 5 minutes on the free plan. The page moves to a new one just before that, without interrupting a race. Rooms live in one function instance, so if Vercel starts a second one, people on it get their own list. For real launch traffic use an always-on server.

## Code

```
src/shared/  clock (pause), const, track (drawing to circuit), sim (physics, bots), room, hub (discovery, challenges)
src/client/  page, solo.js (runs a room in the page), 3D world, cars, input, sound; host.js runs the hub inside the Android app
src/server/  web server and sockets for Node and the exe
android/     app shell and its small socket server (Relay.java)
test/        solo.py (menu, modes, pause), lan.mjs (10-player race, start the server with MAIN_ROOM=1), hub.mjs (discovery), resume.mjs (reconnects), sim.mjs (tracks), *.py (browser checks)
```

Your own car is simulated on your device, so steering never waits for the network. Other cars are moved forward to "now" from their last report. The host runs bots, laps and results.

```
npm install
npm run build        # public/ and server.js
npm run build:exe    # dist/ChalkGP.exe
npm run build:apk    # dist/ChalkGP-host.apk, see android/build.sh for what it needs
```

`android/key.jks` signs the app and is deliberately not in git. Keep it: without the same key, phones refuse to update an installed copy.

## What is in it

- **Driving help:** Assisted brakes and steers for you, and any steering you add moves the car off that line. Standard keeps anti-lock brakes and traction control. Pro has no help: brake too hard and the wheels lock, too much throttle and it slides.
- **Tyres:** soft, medium, hard. They warm up, wear per corner of the car and fall away past 75% worn. `B` (or the Pit button, or Y on a gamepad) asks for a stop, `T` picks the tyre. The car drives itself through the pit lane.
- **Boost:** Shift, RB or the Boost button. Braking recharges the battery.
- **Stewards:** 3 deleted laps give a warning, each one after costs 5 s. Hitting a car from behind costs 5 or 10 s if it hurts them. Penalties are served at your next stop or added at the end. Off in time trial and practice.
- **Bots** (`botInput` in `sim.js`): one decision per corner (follow the line, dive inside, go round, defend, or make a mistake), weighted by each driver's character. They manage tyres and pit.
- **Sound** (`src/client/audio.js`, made by `tools/sound/render.py`): a turbo V6 built from nine loops blended by revs and throttle, gear shifts, exhaust pops, kerbs, dirt, tyres, wind, rain, crowd and pit guns, with Doppler and a different mix for each camera. No recordings are used.
- **Night rain** (`wet.js`, `post.js`): a mirrored view smeared across the road, spray from every car, rain, glow and motion blur. Grip drops 10%. Heavy effects switch off by themselves if the frame rate falls. `C` cycles chase, close, driver and TV cameras.
- **Cars** (`src/client/model.js`): one detailed shape shared by all cars, about 20,000 triangles on High and 8,000 on Medium, with a painted skin per car. Distant cars swap to the lighter shape, and Low keeps the simple car. All sponsors are invented.
- **Commentary:** `src/client/lines.js` is the script. Stock lines are recorded by `tools/voice`. Lines with a player's name are spoken in the browser by Kitten TTS nano (`tts.js`, 38 MB with its runtime, loaded once). Licences: Kitten TTS and Kokoro are Apache 2.0; the `phonemizer` package contains eSpeak NG, which is GPL 3.
- **Networks that block WebSockets** (some colleges and offices): the page switches to plain web requests by itself (`Pipe` in `net.js`).
- **Draw:** undo, clear, carry on an unfinished line, drag the start line, five settings, corner numbers, sector and speed-trap marks. The line is read about 12 times a second while you draw: corners get numbers, crossings get a ring (solid: bridge, dashed: will be untangled).
- **Drawing to circuit** (`src/shared/track.js`): scale to a sensible lap, widen corners tighter than 17 m, decide each crossing, push close strands apart, then set bridge heights. A crossing becomes a bridge if the lines meet at 25 degrees or more, the loop is at least 135 m, and there are at most four. Any other crossing is untangled: a small curl is cut off, otherwise the stretch between the two passes is reversed. If something still does not fit, the line is eased and tried again. `npm run test:draw` checks awkward drawings.
- **Race:** sector times (purple is fastest of anyone, green is your best), track limits, slipstream, ten bot personalities, a lap record and ghost for every circuit, optional manual gears.
- **After:** classification, lap times, position chart, share image, and a challenge link that carries the circuit and the time to beat.

The look is a circuit plan: white chalk on blueprint. Colours are the variables at the top of `src/client/style.css`; light and scenery are the tables at the top of `src/client/world.js`.

The theme is written as notes in `tools/theme/theme.js`; `python3 tools/theme/render.py` turns it into the two loops the game plays.

## Versions

`main` always runs. Each release is a tag, starting at `v1.0.0`. For a change: branch, commit, merge, then `npm version patch|minor` to bump and tag. Raise `versionCode` in `android/AndroidManifest.xml` for every APK you hand out.
