import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';

const MINT = [0xcf, 0xf1, 0xe4, 0xff];
const BRAND = [0x2f, 0xae, 0x7a, 0xff];
const WHITE = [0xff, 0xff, 0xff, 0xff];
const INK = [0x17, 0x33, 0x2b, 0xff];
const GOLD = [0xff, 0xc8, 0x3d, 0xff];

function fillRect(png, x0, y0, w, h, rgba) {
  const xStart = Math.max(0, Math.floor(x0));
  const yStart = Math.max(0, Math.floor(y0));
  const xEnd = Math.min(png.width, Math.ceil(x0 + w));
  const yEnd = Math.min(png.height, Math.ceil(y0 + h));
  for (let y = yStart; y < yEnd; y += 1) {
    for (let x = xStart; x < xEnd; x += 1) {
      const idx = (y * png.width + x) * 4;
      png.data[idx] = rgba[0];
      png.data[idx + 1] = rgba[1];
      png.data[idx + 2] = rgba[2];
      png.data[idx + 3] = rgba[3];
    }
  }
}

function drawIcon(size, maskable) {
  const png = new PNG({ width: size, height: size });
  fillRect(png, 0, 0, size, size, MINT);

  const scale = maskable ? 0.62 : 0.8;
  const box = size * scale;
  const cx = size / 2;
  const cy = size / 2;

  // White window floor + ink trim
  fillRect(png, cx - box * 0.48, cy + box * 0.16, box * 0.96, box * 0.24, WHITE);
  fillRect(png, cx - box * 0.48, cy + box * 0.34, box * 0.96, box * 0.06, INK);
  // Brand green runner cube
  fillRect(png, cx - box * 0.24, cy - box * 0.22, box * 0.38, box * 0.38, BRAND);
  // Eyes
  fillRect(png, cx - box * 0.02, cy - box * 0.12, box * 0.05, box * 0.08, INK);
  fillRect(png, cx + box * 0.06, cy - box * 0.12, box * 0.05, box * 0.08, INK);
  // Gold checkmark accent
  fillRect(png, cx + box * 0.24, cy - box * 0.28, box * 0.16, box * 0.16, GOLD);

  return PNG.sync.write(png);
}

const outDir = path.resolve('public', 'icons');
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, 'icon-192.png'), drawIcon(192, false));
writeFileSync(path.join(outDir, 'icon-512.png'), drawIcon(512, false));
writeFileSync(path.join(outDir, 'icon-maskable-512.png'), drawIcon(512, true));
console.log(`Generated PWA icons in ${outDir}`);
