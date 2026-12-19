import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { AREAS, LANGS, areaSlug, guideSlugs } from './layout.mjs';
import { listFiles, zipFolder } from './zip.mjs';
import { stripFrontmatter } from './skill.mjs';
import { createHash } from 'node:crypto';

const byCodeUnit = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function put(file, data) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, data);
}
function copy(from, to) {
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
}

// An area folder that does not exist is skipped (a fixture may hold one area); hashes.json
// catches a real area going missing.
const present = (root) => AREAS.filter((area) => existsSync(join(root, area)));

// Every file under <area>/<lang>/ must be Markdown: a stray .DS_Store would be zipped and served.
function refuseNonMarkdown(root) {
  for (const area of present(root)) {
    for (const lang of LANGS) {
      const base = `${area}/${lang}`;
      for (const rel of listFiles(join(root, base))) {
        if (!rel.endsWith('.md')) throw new Error(`not a Markdown file: ${base}/${rel}`);
      }
    }
  }
}

// Writes the served tree under outDir and returns { relative path: sha256 hex }, keys sorted.
export function buildAll(root, outDir) {
  refuseNonMarkdown(root);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  for (const lang of LANGS) {
    for (const area of present(root)) {
      const slug = areaSlug(area);
      const areaOut = join(outDir, lang, slug);
      copy(join(root, area, lang, 'SKILL.md'), join(areaOut, 'SKILL.md'));
      copy(join(root, 'CONTENT-LICENSE.md'), join(areaOut, 'CONTENT-LICENSE.md'));
      for (const guide of guideSlugs(root, area, lang)) {
        const src = join(root, area, lang, 'guides', guide);
        const files = listFiles(src);
        const companions = files.filter((f) => f !== 'GUIDE.md');
        const text = readFileSync(join(src, 'GUIDE.md'), 'utf8');
        put(join(areaOut, 'guides', guide, 'GUIDE.md'), stripFrontmatter(text));
        const single = join(outDir, lang, guide);
        copy(join(src, 'GUIDE.md'), join(single, 'SKILL.md'));
        for (const c of companions) {
          copy(join(src, c), join(areaOut, 'guides', guide, c));
          copy(join(src, c), join(single, c));
        }
        if (companions.length > 0) zipFolder(single, join(outDir, lang, `${guide}.zip`), guide);
      }
      zipFolder(areaOut, join(outDir, lang, `${slug}.zip`), slug);
    }
  }
  const hashes = {};
  for (const rel of listFiles(outDir)) {
    hashes[rel] = createHash('sha256').update(readFileSync(join(outDir, rel))).digest('hex');
  }
  return Object.fromEntries(Object.entries(hashes).sort(([a], [b]) => byCodeUnit(a, b)));
}
