import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const made = [];
process.on('exit', () => {
  for (const d of made) rmSync(d, { recursive: true, force: true });
});

export function tmp(prefix = 'public-skills-') {
  const d = mkdtempSync(join(tmpdir(), prefix));
  made.push(d);
  return d;
}

export function write(root, rel, data) {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}

export function read(root, rel) {
  return readFileSync(join(root, rel), 'utf8');
}

export function sha256(data) {
  return createHash('sha256').update(data).digest('hex');
}

const FM = (slug) => `---\nname: ${slug}\ndescription: "Use when x"\nlicense: CC-BY-4.0\n---\n\n`;

// A clean fixture repository: one area (production), both languages, two guides.
// g1 has no companion file; g2 has refs/a.md.
export function fixtureRepo() {
  const root = tmp('public-skills-repo-');
  write(root, 'CONTENT-LICENSE.md', 'License text\n');
  for (const lang of ['en', 'ko']) {
    write(
      root,
      `production/${lang}/SKILL.md`,
      `${FM('ie-on-ai-production')}# Area ${lang}\n\n- [g1](guides/g1/GUIDE.md)\n- [g2](guides/g2/GUIDE.md)\n`,
    );
    write(root, `production/${lang}/guides/g1/GUIDE.md`, `${FM('g1')}# G1\n`);
    write(root, `production/${lang}/guides/g2/GUIDE.md`, `${FM('g2')}# G2\n`);
    write(root, `production/${lang}/guides/g2/refs/a.md`, '# A\n');
  }
  return root;
}
