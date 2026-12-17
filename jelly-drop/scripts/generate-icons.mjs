import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = resolve(ROOT, 'public/icons');

function makeIcon(size, maskable = false) {
  const png = new PNG({ width: size, height: size });
  const cx = size * 0.5;
  const cy = size * 0.52;
  const rMain = size * (maskable ? 0.34 : 0.4);
  const rSub = size * 0.16;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const idx = (y * size + x) * 4;
      // Background gradient #17332B -> #1F6F57
      const t = y / size;
      let r = Math.round(23 + (31 - 23) * t);
      let g = Math.round(51 + (111 - 51) * t);
      let b = Math.round(43 + (87 - 43) * t);

      const dMain = Math.hypot(x - cx, y - cy);
      if (dMain <= rMain) {
        // Coral/pink glossy jelly #FF6B8B
        r = 255;
        g = 107;
        b = 139;
        // Specular highlight
        if (Math.hypot(x - (cx - rMain * 0.3), y - (cy - rMain * 0.32)) <= rMain * 0.22) {
          r = 255;
          g = 225;
          b = 235;
        }
        // Kawaii eyes
        const eyeY = cy - rMain * 0.05;
        const eyeOffX = rMain * 0.28;
        const eyeR = rMain * 0.11;
        if (
          Math.hypot(x - (cx - eyeOffX), y - eyeY) <= eyeR ||
          Math.hypot(x - (cx + eyeOffX), y - eyeY) <= eyeR
        ) {
          r = 23;
          g = 51;
          b = 43;
        }
      } else if (Math.hypot(x - (cx + rMain * 0.65), y - (cy - rMain * 0.85)) <= rSub) {
        // Small gold accent bubble #FFC83D
        r = 255;
        g = 200;
        b = 61;
      }

      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = 255;
    }
  }
  return PNG.sync.write(png);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(resolve(OUT_DIR, 'icon-192.png'), makeIcon(192, false));
writeFileSync(resolve(OUT_DIR, 'icon-512.png'), makeIcon(512, false));
writeFileSync(resolve(OUT_DIR, 'icon-maskable-512.png'), makeIcon(512, true));
console.log(`Generated PWA icons in ${OUT_DIR}`);
