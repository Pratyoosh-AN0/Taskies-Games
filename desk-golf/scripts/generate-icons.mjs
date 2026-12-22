import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PNG } from 'pngjs';

const OUT_DIR = resolve('public/icons');
mkdirSync(OUT_DIR, { recursive: true });

function renderIcon(size, maskable) {
  const png = new PNG({ width: size, height: size });
  const cx = size * 0.5;
  const cy = size * 0.5;
  const ballR = size * (maskable ? 0.14 : 0.18);
  const ballX = cx - size * 0.08;
  const ballY = cy + size * 0.14;
  const cupX = cx + size * 0.16;
  const cupY = cy + size * 0.14;
  const cupR = size * (maskable ? 0.085 : 0.1);
  const poleX = cupX;
  const poleTop = cy - size * 0.28;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (size * y + x) << 2;
      const stripe = ((x >> 4) & 1) === 0;
      let r = stripe ? 56 : 47;
      let g = stripe ? 181 : 160;
      let b = stripe ? 107 : 93;

      // Outer wood frame on non-maskable icons
      if (!maskable && (x < size * 0.05 || x > size * 0.95 || y < size * 0.05 || y > size * 0.95)) {
        r = 184;
        g = 125;
        b = 75;
      }

      // Cup dark well + white collar
      const dCup = Math.hypot(x - cupX, (y - cupY) * 1.45);
      if (dCup < cupR * 0.85) {
        r = 15;
        g = 32;
        b = 26;
      } else if (dCup < cupR) {
        r = 244;
        g = 247;
        b = 245;
      }

      // Flag pole
      if (Math.abs(x - poleX) <= size * 0.014 && y >= poleTop && y <= cupY) {
        r = 236;
        g = 240;
        b = 242;
      }

      // Red pennant
      const fy = y - poleTop;
      const fx = x - poleX;
      const fh = size * 0.16;
      const fw = size * 0.22;
      if (fx >= 0 && fx <= fw && fy >= 0 && fy <= fh && Math.abs(fy - fh * 0.5) <= (1 - fx / fw) * fh * 0.5) {
        r = 229;
        g = 72;
        b = 77;
      }

      // Glossy white golf ball
      const dBall = Math.hypot(x - ballX, y - ballY);
      if (dBall < ballR) {
        const shade = Math.max(0.75, 1 - (dBall / ballR) * 0.28);
        r = Math.round(255 * shade);
        g = Math.round(255 * shade);
        b = Math.round(255 * shade);
      }

      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = 255;
    }
  }

  return PNG.sync.write(png);
}

writeFileSync(resolve(OUT_DIR, 'icon-192.png'), renderIcon(192, false));
writeFileSync(resolve(OUT_DIR, 'icon-512.png'), renderIcon(512, false));
writeFileSync(resolve(OUT_DIR, 'icon-maskable-512.png'), renderIcon(512, true));
console.log(`Generated PWA icons in ${OUT_DIR}`);
