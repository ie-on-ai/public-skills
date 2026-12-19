import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, rmSync, appendFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAll } from '../scripts/lib/bundle.mjs';
import { tmp, write } from './helpers.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const COMPARE = join(REPO, 'scripts/compare.mjs');

function builtTree() {
  const out = tmp();
  buildAll(REPO, out);
  return out;
}
function compare(dir) {
  const r = spawnSync(process.execPath, [COMPARE, dir], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout + r.stderr };
}

test('compare.mjs exits 0 on an identical tree', () => {
  const r = compare(builtTree());
  assert.equal(r.code, 0, r.out);
  assert.doesNotMatch(r.out, /^(missing|differs):/m);
});

test('compare.mjs exits 1 and prints differs when one byte changes', () => {
  const dir = builtTree();
  appendFileSync(join(dir, 'en/which-or-problem/SKILL.md'), 'x');
  const r = compare(dir);
  assert.equal(r.code, 1);
  assert.match(r.out, /^differs: en\/which-or-problem\/SKILL\.md$/m);
});

test('compare.mjs exits 1 and prints missing when a file is absent', () => {
  const dir = builtTree();
  rmSync(join(dir, 'en/which-or-problem.zip'));
  const r = compare(dir);
  assert.equal(r.code, 1);
  assert.match(r.out, /^missing: en\/which-or-problem\.zip$/m);
});

test('compare.mjs exits 0 and prints extra for an unlisted file', () => {
  const dir = builtTree();
  write(dir, 'en/hanji-latex/SKILL.md', 'other\n');
  const r = compare(dir);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /^extra: en\/hanji-latex\/SKILL\.md$/m);
});
