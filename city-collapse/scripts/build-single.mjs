// Run after `vite build`: inlines the JS and CSS into one file that opens by double-click.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
const inlined = new Set();

const take = (path) => {
  inlined.add(path.replace('./assets/', ''));
  return read(path);
};

// Replacer functions, so `$` sequences in the bundle are copied literally.
const html = read('index.html')
  .replace(/<script type="module" crossorigin src="(\.\/assets\/[^"]+\.js)"><\/script>/g, (_, path) => {
    const js = take(path).replace(/<\/script/gi, '<\\/script');
    return `<script type="module">${js}</script>`;
  })
  .replace(/<link rel="stylesheet" crossorigin href="(\.\/assets\/[^"]+\.css)">/g, (_, path) => {
    return `<style>${take(path)}</style>`;
  });

const missed = readdirSync(new URL('assets/', dist)).filter((name) => !inlined.has(name));
if (missed.length > 0 || inlined.size === 0) {
  throw new Error(`Not inlined: ${missed.join(', ') || 'found no script or stylesheet tag'}`);
}

writeFileSync(new URL('block-buster.html', dist), html);
console.log(`dist/block-buster.html ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`);
