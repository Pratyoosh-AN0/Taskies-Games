import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

function listTsFiles(dir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listTsFiles(full));
    } else if (entry.name.endsWith('.ts')) {
      files.push(full);
    }
  }
  return files;
}

const FORBIDDEN_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: 'Three.js import', regex: /from\s+['"]three(\/|['"])/ },
  { label: 'window reference', regex: /\bwindow\./ },
  { label: 'document reference', regex: /\bdocument\./ },
  { label: 'import.meta reference', regex: /\bimport\.meta\b/ },
  { label: 'view/game/systems import', regex: /from\s+['"][^'"]*\/(view|game|systems)\// },
];

test('src/sim and src/data stay strictly headless (G2)', () => {
  const simFiles = listTsFiles(path.resolve('src/sim'));
  const dataFiles = listTsFiles(path.resolve('src/data'));
  const all = [...simFiles, ...dataFiles];
  expect(all.length).toBeGreaterThan(5);

  const violations: string[] = [];
  for (const file of all) {
    const content = readFileSync(file, 'utf8');
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(content)) {
        violations.push(`${path.relative(process.cwd(), file)}: ${rule.label}`);
      }
    }
  }

  expect(violations).toEqual([]);
});
