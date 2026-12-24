// Keyboard, touch and gamepad all end up as {steer, throttle, brake}.
export const input = { steer: 0, throttle: 0, brake: 0, touch: matchMedia('(pointer: coarse)').matches };
const keys = new Set(); let tSteer = 0, tGas = false, tBrake = false, tBoost = false, padWas = 0; export const tapped = new Set();
const KEY = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'g', KeyW: 'g', ArrowDown: 'b', KeyS: 'b', Space: 'b', ShiftLeft: 'x', ShiftRight: 'x' };
addEventListener('keydown', e => { if (e.target.matches?.('input')) return; if (KEY[e.code]) { keys.add(KEY[e.code]); if (document.body.dataset.screen === 'race') e.preventDefault(); } if (!e.repeat) tapped.add(e.code); });
addEventListener('keyup', e => keys.delete(KEY[e.code])); addEventListener('blur', () => { keys.clear(); tGas = tBrake = tBoost = false; tSteer = 0; });
export function bindTouch(zone, knob, gas, brake, boost) {
  let id = null, x0 = 0; const reach = () => Math.min(78, Math.max(48, innerWidth * .085));
  const base = knob.parentElement, move = x => { const r = reach(); let d = x - x0; if (d > r) { x0 = x - r; d = r; } if (d < -r) { x0 = x + r; d = -r; } const v = d / r; tSteer = Math.sign(v) * Math.max(0, (Math.abs(v) - .06) / .94) ** 1.25; knob.style.transform = `translateX(${d}px)`; };
  zone.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; try { zone.setPointerCapture(id); } catch {} x0 = e.clientX; base.style.left = x0 + 'px'; base.style.top = e.clientY + 'px'; base.classList.add('on'); move(e.clientX); e.preventDefault(); });
  zone.addEventListener('pointermove', e => { if (e.pointerId === id) move(e.clientX); });
  const end = e => { if (e.pointerId !== id) return; id = null; tSteer = 0; knob.style.transform = ''; base.classList.remove('on'); }; for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) zone.addEventListener(k, end);
  const pedal = (el, set) => { const s = new Set(), up = e => { s.delete(e.pointerId); set(s.size > 0); el.classList.toggle('on', s.size > 0); }; el.addEventListener('pointerdown', e => { e.preventDefault(); s.add(e.pointerId); try { el.setPointerCapture(e.pointerId); } catch {} set(true); el.classList.add('on'); }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(k, up); };
  pedal(gas, v => tGas = v); pedal(brake, v => tBrake = v); pedal(boost, v => tBoost = v);
}
export function poll(autoGas) {
  let s = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0), g = keys.has('g') ? 1 : 0, b = keys.has('b') ? 1 : 0;
  if (tSteer) s = tSteer; if (tGas) g = 1; if (tBrake) b = 1; let x = keys.has('x') || tBoost;
  const pads = navigator.getGamepads?.() || []; for (const p of pads) { if (!p?.connected) continue; const a = p.axes[0] || 0; if (Math.abs(a) > .12) s = Math.sign(a) * ((Math.abs(a) - .12) / .88) ** 1.4; g = Math.max(g, p.buttons[7]?.value || 0, p.buttons[0]?.pressed ? 1 : 0); b = Math.max(b, p.buttons[6]?.value || 0, p.buttons[2]?.pressed ? 1 : 0); if (p.buttons[5]?.pressed) x = true; const now = (p.buttons[3]?.pressed ? 1 : 0) | (p.buttons[12]?.pressed ? 2 : 0); if (now & ~padWas & 1) tapped.add('KeyB'); if (now & ~padWas & 2) tapped.add('KeyT'); padWas = now; }
  if (autoGas && !b) g = 1; input.steer = s; input.throttle = g; input.brake = b; input.boost = x; return input;
}
