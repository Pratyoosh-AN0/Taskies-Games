import { build } from 'esbuild';
import fs from 'node:fs';
fs.rmSync('public', { recursive: true, force: true }); fs.mkdirSync('public');
await build({ entryPoints: ['src/client/main.js'], bundle: true, minify: true, format: 'esm', target: ['es2020', 'safari15'], outfile: 'public/game.js', legalComments: 'none' });
await build({ entryPoints: ['src/client/host.js'], bundle: true, minify: true, format: 'iife', target: ['es2020'], outfile: 'public/host.js', legalComments: 'none' });
await build({ entryPoints: ['src/server/main.js'], bundle: true, platform: 'node', format: 'esm', target: 'node20', outfile: 'server.js', legalComments: 'none',
  banner: { js: "import{createRequire as __cr}from'node:module';const require=__cr(import.meta.url);" } });
fs.mkdirSync('api', { recursive: true });
await build({ entryPoints: ['src/server/vercel.js'], bundle: true, platform: 'node', format: 'esm', target: 'node22', outfile: 'api/ws.js', legalComments: 'none',
  banner: { js: "import{createRequire as __cr}from'node:module';const require=__cr(import.meta.url);" } });
for (const f of ['index.html', 'style.css', 'icon.svg', 'theme-calm.mp3', 'theme-drive.mp3']) fs.copyFileSync('src/client/' + f, 'public/' + f);
for (const w of [600, 900]) fs.copyFileSync(`node_modules/@fontsource/overpass/files/overpass-latin-${w}-normal.woff2`, `public/overpass-${w}.woff2`);
console.log('Built. Run: node server.js   game.js', (fs.statSync('public/game.js').size / 1024 | 0) + ' KB');
