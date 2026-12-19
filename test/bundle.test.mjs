import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildAll } from '../scripts/lib/bundle.mjs';
import { tmp, write, read, sha256, fixtureRepo } from './helpers.mjs';

test('buildAll writes the served tree', () => {
  const root = fixtureRepo();
  const out = tmp();
  const h = buildAll(root, out);
  assert.equal(read(out, 'en/ie-on-ai-production/guides/g1/GUIDE.md'), '# G1\n'); // frontmatter stripped
  assert.equal(read(out, 'en/g1/SKILL.md'), '---\nname: g1\ndescription: "Use when x"\nlicense: CC-BY-4.0\n---\n\n# G1\n');
  assert.equal(read(out, 'en/ie-on-ai-production/guides/g2/refs/a.md'), '# A\n');
  assert.equal(read(out, 'en/g2/refs/a.md'), '# A\n');
  assert.equal(read(out, 'en/ie-on-ai-production/SKILL.md'), read(root, 'production/en/SKILL.md'));
  assert.equal(read(out, 'ko/ie-on-ai-production/CONTENT-LICENSE.md'), 'License text\n');
  assert.ok(existsSync(join(out, 'en/g2.zip'))); // g2 has a companion
  assert.ok(!existsSync(join(out, 'en/g1.zip'))); // g1 has none
  assert.ok(existsSync(join(out, 'ko/ie-on-ai-production.zip')));
  assert.deepEqual(Object.keys(h), Object.keys(h).toSorted());
  assert.equal(h['en/ie-on-ai-production.zip'], sha256(readFileSync(join(out, 'en/ie-on-ai-production.zip'))));
  assert.equal(h['en/g2.zip'], sha256(readFileSync(join(out, 'en/g2.zip'))));
  assert.ok(!('en/g1.zip' in h));
});

test('buildAll refuses a file that is not Markdown in a skill folder', () => {
  const root = fixtureRepo();
  write(root, 'production/en/guides/g1/.DS_Store', 'x');
  assert.throws(() => buildAll(root, tmp()), /not a Markdown file: production\/en\/guides\/g1\/\.DS_Store/);
});

test('buildAll clears a stale output folder first', () => {
  const root = fixtureRepo();
  const out = tmp();
  write(out, 'en/stale.md', 'old\n');
  const h = buildAll(root, out);
  assert.ok(!existsSync(join(out, 'en/stale.md')));
  assert.ok(!('en/stale.md' in h));
});
