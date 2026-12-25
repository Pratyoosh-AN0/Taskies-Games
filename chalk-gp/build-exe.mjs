// Builds dist/ChalkGP.exe: the official Node binary for Windows with the game packed inside.
// Uses Node's single-executable feature, and works from Windows, Mac or Linux.
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const T = '.exe'; fs.rmSync(T, { recursive: true, force: true }); fs.mkdirSync(T); fs.mkdirSync('dist', { recursive: true });
const names = fs.readdirSync('public'); fs.writeFileSync(T + '/files.json', JSON.stringify(names));
await build({ entryPoints: ['src/server/main.js'], bundle: true, platform: 'node', format: 'cjs', target: 'node22', outfile: T + '/app.cjs', define: { __EMBED__: '__PACK' }, banner: { js: "const __PACK=()=>require('node:sea');" }, logOverride: { 'empty-import-meta': 'silent' } });
fs.writeFileSync(T + '/sea.json', JSON.stringify({ main: T + '/app.cjs', output: T + '/app.blob', disableExperimentalSEAWarning: true, assets: { 'files.json': T + '/files.json', ...Object.fromEntries(names.map(f => [f, 'public/' + f])) } }));
execFileSync(process.execPath, ['--experimental-sea-config', T + '/sea.json'], { stdio: 'inherit' });
const v = process.versions.node, run = (c, a, o) => execFileSync(process.platform === 'win32' ? c + '.cmd' : c, a, { stdio: 'inherit', shell: process.platform === 'win32', ...o });
fs.writeFileSync(T + '/package.json', '{}'); run('npm', ['i', '--silent', '--no-save', '--force', '--ignore-scripts', `node-win-x64@${v}`, 'postject@1.0.0-alpha.6'], { cwd: T });
fs.copyFileSync(`${T}/node_modules/node-win-x64/bin/node.exe`, 'dist/ChalkGP.exe');
execFileSync(process.execPath, [T + '/node_modules/postject/dist/cli.js', 'dist/ChalkGP.exe', 'NODE_SEA_BLOB', T + '/app.blob', '--sentinel-fuse', 'NODE_SEA_FUSE_fce680ab2cc467b6e072b8b5df1996b2'], { stdio: 'inherit' });
console.log('dist/ChalkGP.exe', (fs.statSync('dist/ChalkGP.exe').size / 1048576 | 0) + ' MB');
