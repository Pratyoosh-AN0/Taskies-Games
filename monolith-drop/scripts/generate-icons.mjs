import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = resolve(ROOT, 'public/icons');

function makeIcon(size, maskable = false) {
  const png = new PNG({ width: size, height: size });
  const cx = size * 0.5;
  const cy = size * 0.5;
  const blockW = size * (maskable ? 0.24 : 0.3);
  const blockH = size * (maskable ? 0.48 : 0.6);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const t = y / size;
      // Deep obsidian gradient #16111B -> #09070C
      let r = Math.round(22 + (9 - 22) * t);
      let g = Math.round(17 + (7 - 17) * t);
      let b = Math.round(27 + (12 - 27) * t);

      // Subtle warm copper radial glow behind monolith
      const distGlow = Math.hypot(x - cx, y - cy);
      if (distGlow < size * 0.44) {
        const gStrength = Math.pow(1 - distGlow / (size * 0.44), 2) * 0.28;
        r = Math.min(255, Math.round(r + 220 * gStrength));
        g = Math.min(255, Math.round(g + 120 * gStrength));
        b = Math.min(255, Math.round(b + 65 * gStrength));
      }

      // 1x2 metallic copper monolith silhouette
      const dx = Math.abs(x - cx);
      const dy = Math.abs(y - cy);
      if (dx <= blockW * 0.5 && dy <= blockH * 0.5) {
        const bevel = Math.min(blockW * 0.5 - dx, blockH * 0.5 - dy);
        const shade = (x - (cx - blockW * 0.5)) / blockW;
        if (bevel < size * 0.022) {
          // Crisp copper highlight rim
          r = 235;
          g = 164;
          b = 110;
        } else {
          // Oxidized copper body gradient
          r = Math.round(158 - 46 * shade);
          g = Math.round(98 - 30 * shade);
          b = Math.round(68 - 22 * shade);
        }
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
