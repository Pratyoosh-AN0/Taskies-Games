import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { PNG } from 'pngjs';

function drawIcon(size, maskable = false) {
  const png = new PNG({ width: size, height: size });
  const pad = maskable ? size * 0.2 : size * 0.1;
  const cx = size * 0.5;
  const cy = size * 0.5;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const idx = (size * y + x) << 2;
      // Deep slate background (#0f172a -> #1e293b gradient)
      const grad = y / size;
      let r = Math.round(15 + grad * 15);
      let g = Math.round(23 + grad * 18);
      let b = Math.round(42 + grad * 28);

      // Stylized Sky Surf cyan wedge chevron
      const dx = x - cx;
      const dy = y - cy;
      const halfSpan = size * 0.5 - pad;
      const inTriangle =
        dy >= -halfSpan * 0.7 &&
        dy <= halfSpan * 0.75 &&
        Math.abs(dx) <= ((dy + halfSpan * 0.7) / (halfSpan * 1.45)) * halfSpan * 0.95;

      const innerCutout =
        dy >= halfSpan * 0.1 &&
        dy <= halfSpan * 0.76 &&
        Math.abs(dx) <= ((dy - halfSpan * 0.1) / (halfSpan * 0.66)) * halfSpan * 0.42;

      if (inTriangle && !innerCutout) {
        r = 56;
        g = 189;
        b = 248;
      }

      // Accent pink spine tip
      if (Math.abs(dx) < size * 0.03 && dy > -halfSpan * 0.7 && dy < halfSpan * 0.15) {
        r = 244;
        g = 114;
        b = 182;
      }

      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = 255;
    }
  }

  return PNG.sync.write(png);
}

const outFiles = [
  { path: resolve('public/icons/icon-192.png'), size: 192, maskable: false },
  { path: resolve('public/icons/icon-512.png'), size: 512, maskable: false },
  { path: resolve('public/icons/icon-maskable-512.png'), size: 512, maskable: true },
];

for (const item of outFiles) {
  mkdirSync(dirname(item.path), { recursive: true });
  writeFileSync(item.path, drawIcon(item.size, item.maskable));
}

console.log('Generated Sky Surf PWA icons:', outFiles.map((o) => o.path).join(', '));
