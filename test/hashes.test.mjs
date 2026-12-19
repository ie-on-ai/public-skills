import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAll } from '../scripts/lib/bundle.mjs';
import { tmp } from './helpers.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');

test('hashes.json is what this commit builds', () => {
  assert.deepEqual(buildAll(REPO, tmp()), JSON.parse(readFileSync(join(REPO, 'hashes.json'), 'utf8')));
});

test('the repository passes its own check', () => {
  execFileSync('node', ['scripts/check.mjs'], { cwd: REPO });
});
