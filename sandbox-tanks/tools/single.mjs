// node tools/single.mjs [out.html] : the whole game in one HTML file, for sending to a phone
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { loadConfigFromFile, build } from 'vite';
const out = process.argv[2] ?? 'game-single.html';
const { config } = await loadConfigFromFile({ command: 'build', mode: 'production' });
const plugins = (config.plugins ?? []).flat(9).filter((p) => p && !String(p.name).includes('pwa'));
plugins.push({ name: 'no-pwa', resolveId: (id) => (id === 'virtual:pwa-register' ? '\0pwa' : null), load: (id) => (id === '\0pwa' ? 'export const registerSW = () => () => {}' : null) });
await build({ ...config, configFile: false, plugins, logLevel: 'warn', build: { ...config.build, outDir: 'dist-single', emptyOutDir: true, assetsInlineLimit: 1e8, rolldownOptions: { output: { codeSplitting: false } } } });
let html = readFileSync('dist-single/index.html', 'utf8');
for (const f of readdirSync('dist-single/assets')) {
  const code = readFileSync(`dist-single/assets/${f}`, 'utf8');
  if (f.endsWith('.js')) html = html.replace(new RegExp(`<script[^>]*${f}[^>]*></script>`), '').replace('</body>', () => `<script type="module">${code.replaceAll('</script', '<\\/script')}</script></body>`);
  if (f.endsWith('.css')) html = html.replace(new RegExp(`<link[^>]*${f}[^>]*>`), () => `<style>${code}</style>`);
}
writeFileSync(out, html);
console.log(out, (html.length / 1024).toFixed(0), 'KB');
