import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAll } from '../scripts/lib/bundle.mjs';
import { tmp } from './helpers.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');

test('hashes.json is what this commit builds', () => {
  assert.deepEqual(buildAll(REPO, tmp()), JSON.parse(readFileSync(join(REPO, 'hashes.json'), 'utf8')));
});
