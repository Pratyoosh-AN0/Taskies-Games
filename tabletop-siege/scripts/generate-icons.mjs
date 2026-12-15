import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';

const COIN = [0xff, 0xc8, 0x57, 0xff];
const INK = [0x2b, 0x2d, 0x42, 0xff];
const FROSTING = [0xff, 0x6b, 0x8b, 0xff];
const CREAM = [0xfd, 0xf6, 0xe7, 0xff];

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
  fillRect(png, 0, 0, size, size, COIN);

  const scale = maskable ? 0.62 : 0.78;
  const boxW = size * scale;
  const cx = size / 2;
  const cy = size / 2;

  // Ink base band
  fillRect(png, cx - boxW * 0.45, cy + boxW * 0.16, boxW * 0.9, boxW * 0.24, INK);
  // Cake sponge
  fillRect(png, cx - boxW * 0.36, cy - boxW * 0.12, boxW * 0.72, boxW * 0.3, CREAM);
  // Frosting layer
  fillRect(png, cx - boxW * 0.39, cy - boxW * 0.26, boxW * 0.78, boxW * 0.2, FROSTING);
  // Candle
  fillRect(png, cx - boxW * 0.04, cy - boxW * 0.44, boxW * 0.08, boxW * 0.18, INK);
  fillRect(png, cx - boxW * 0.06, cy - boxW * 0.52, boxW * 0.12, boxW * 0.09, FROSTING);

  return PNG.sync.write(png);
}

const outDir = path.resolve('public', 'icons');
mkdirSync(outDir, { recursive: true });
writeFileSync(path.join(outDir, 'icon-192.png'), drawIcon(192, false));
writeFileSync(path.join(outDir, 'icon-512.png'), drawIcon(512, false));
writeFileSync(path.join(outDir, 'icon-maskable-512.png'), drawIcon(512, true));
console.log(`Generated PWA icons in ${outDir}`);
