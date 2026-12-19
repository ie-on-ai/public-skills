import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listFiles, zipFolder } from '../scripts/lib/zip.mjs';
import { tmp, write, sha256 } from './helpers.mjs';

// sha256 of the zip the site's own zip writer makes from the fixture below
// (prefix my-skill), computed once with a one-off run of that writer.
const SITE_ZIP_SHA = '11496e1ba94928a9eb293d5e0cd6117f065806ce9b8445cee11274d6f233d9cf';

function fixture() {
  const d = tmp();
  write(d, 'b.md', 'B\n');
  write(d, 'a/c.md', 'C\n');
  write(d, 'SKILL.md', 'S\n');
  return d;
}

test('zipFolder is deterministic and prefixes every entry', () => {
  const d = fixture();
  const z1 = join(tmp(), 'one.zip');
  const z2 = join(tmp(), 'two.zip');
  zipFolder(d, z1, 'my-skill');
  zipFolder(d, z2, 'my-skill');
  assert.deepEqual(readFileSync(z1), readFileSync(z2));
  const names = execFileSync('unzip', ['-Z1', z1], { encoding: 'utf8' }).trim().split('\n');
  assert.deepEqual(names, ['my-skill/SKILL.md', 'my-skill/a/c.md', 'my-skill/b.md']);
});

test('zipFolder output equals the site zip writer, byte for byte', () => {
  const z = join(tmp(), 'site.zip');
  zipFolder(fixture(), z, 'my-skill');
  assert.equal(sha256(readFileSync(z)), SITE_ZIP_SHA);
});

test('listFiles sorts by code unit, folders included', () => {
  assert.deepEqual(listFiles(fixture()), ['SKILL.md', 'a/c.md', 'b.md']);
});
