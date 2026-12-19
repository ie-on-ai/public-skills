import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import os from 'node:os';
import { join, posix } from 'node:path';
import { AREAS, LANGS, areaSlug, guideSlugs } from './layout.mjs';
import { skillProblems } from './skill.mjs';
import { listFiles } from './zip.mjs';

export const HAND_WRITTEN = [
  'choosing-a-simulation-approach',
  'reviewing-fea-claims',
  'which-or-problem',
];
const HAND_WRITTEN_SET = new Set(HAND_WRITTEN);

const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist']);
const SKIP_FILES = new Set(['package-lock.json']);

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/;

const SECRET_PATTERNS = [
  ['home-path', /\/Users\/[^/\s]+\/|\/home\/[^/\s]+\/|[A-Za-z]:\\Users\\[^\\\s]+\\/],
  [
    'token',
    /ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{20,}|\bsk-[A-Za-z0-9_-]{20,}|\bAKIA[0-9A-Z]{16}\b|\bxox[bp]-[A-Za-z0-9-]{10,}/,
  ],
  ['private-key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  [
    'private-ip',
    /(?<![\d.])(?:10(?:\.\d{1,3}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2}|192\.168(?:\.\d{1,3}){2})(?![\d.]*\d)/,
  ],
  ['email', EMAIL],
];

const TILDE_PATH = new RegExp(String.raw`(?<![A-Za-z0-9_/.~=?&#-])~/[A-Za-z0-9._-]`);

const DATE_CUTOFF = '2026-11-18';
const DATE_2026 = /\b2026-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])\b/g;

const CITATION_USE = /(?<![\w\]])\[(\d{1,3})\](?!\()/g;
const CITATION_DEF = /^\s*(?:[-*]\s+)?\[(\d{1,3})\]/;

const byCodeUnit = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const presentAreas = (root) => AREAS.filter((area) => existsSync(join(root, area)));
const presentLangs = (root, area) => LANGS.filter((lang) => existsSync(join(root, area, lang)));

function scannedFiles(root, base = '') {
  const out = [];
  for (const entry of readdirSync(join(root, base), { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) out.push(...scannedFiles(root, rel));
    } else if (entry.isFile()) {
      if (base === '' && SKIP_FILES.has(entry.name)) continue;
      out.push(rel);
    }
  }
  return out.sort(byCodeUnit);
}

function stripFencedBlocks(text) {
  const out = [];
  let fenceChar = null;
  let fenceLen = 0;
  for (const line of text.split('\n')) {
    if (fenceChar === null) {
      const m = line.match(/^\s{0,3}(`{3,}|~{3,})/);
      if (m) {
        fenceChar = m[1][0];
        fenceLen = m[1].length;
        continue;
      }
      out.push(line);
    } else {
      const close = new RegExp(`^\\s{0,3}${fenceChar}{${fenceLen},}\\s*$`);
      if (close.test(line)) {
        fenceChar = null;
        fenceLen = 0;
      }
    }
  }
  return out;
}

function relativeLinks(text) {
  const targets = [];
  for (const rawLine of stripFencedBlocks(text)) {
    const line = rawLine.replace(/(`+)[^`]*?\1/g, '');
    for (const m of line.matchAll(/\[(?:[^[\]]|\[[^\]]*\])*\]\(([^)\n]+)\)/g)) {
      let target = m[1].trim();
      target = target.replace(/\s+(?:"[^"]*"|'[^']*')\s*$/, '').trim();
      if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1).trim();
      if (
        !target ||
        target.startsWith('http://') ||
        target.startsWith('https://') ||
        target.startsWith('mailto:') ||
        target.startsWith('#')
      ) {
        continue;
      }
      targets.push(target);
    }
  }
  return targets;
}

export function frontmatterProblems(root) {
  const out = [];
  for (const area of presentAreas(root)) {
    for (const lang of presentLangs(root, area)) {
      const routerRel = `${area}/${lang}/SKILL.md`;
      const routerFile = join(root, routerRel);
      if (!existsSync(routerFile)) {
        out.push(`${routerRel}: missing file`);
      } else {
        const text = readFileSync(routerFile, 'utf8');
        for (const msg of skillProblems(text, lang, { slug: areaSlug(area) })) {
          out.push(`${routerRel}: ${msg}`);
        }
      }
      if (!existsSync(join(root, area, lang, 'guides'))) continue;
      for (const slug of guideSlugs(root, area, lang)) {
        const guideRel = `${area}/${lang}/guides/${slug}/GUIDE.md`;
        const guideFile = join(root, guideRel);
        if (!existsSync(guideFile)) {
          out.push(`${guideRel}: missing file`);
          continue;
        }
        const hw = HAND_WRITTEN_SET.has(slug);
        const text = readFileSync(guideFile, 'utf8');
        for (const msg of skillProblems(text, hw ? 'en' : lang, { slug, license: !hw })) {
          out.push(`${guideRel}: ${msg}`);
        }
      }
    }
  }
  return out;
}

export function routerProblems(root) {
  const out = [];
  for (const area of presentAreas(root)) {
    for (const lang of presentLangs(root, area)) {
      const skillDir = join(root, area, lang);
      const routerFile = join(skillDir, 'SKILL.md');
      const routerTargets = new Set();
      if (existsSync(routerFile)) {
        const links = relativeLinks(readFileSync(routerFile, 'utf8'));
        for (const target of links) {
          const clean = target.split('#')[0].split('?')[0];
          if (clean) routerTargets.add(posix.normalize(clean));
        }
      }
      if (existsSync(join(skillDir, 'guides'))) {
        for (const slug of guideSlugs(root, area, lang)) {
          if (!routerTargets.has(`guides/${slug}/GUIDE.md`)) {
            out.push(`not linked from router: ${area}/${lang}/guides/${slug}`);
          }
        }
      }
      for (const rel of listFiles(skillDir)) {
        if (!rel.endsWith('.md')) continue;
        const text = readFileSync(join(skillDir, rel), 'utf8');
        const dir = posix.dirname(rel);
        for (const target of relativeLinks(text)) {
          const clean = target.split('#')[0].split('?')[0];
          if (!clean) continue;
          const resolved = clean.startsWith('/') ? null : posix.normalize(posix.join(dir, clean));
          const ok =
            resolved !== null &&
            resolved !== '..' &&
            !resolved.startsWith('../') &&
            existsSync(join(skillDir, resolved)) &&
            statSync(join(skillDir, resolved)).isFile();
          if (!ok) out.push(`broken link: ${area}/${lang}/${rel} -> ${target}`);
        }
      }
    }
  }
  return out;
}

export function fileProblems(root) {
  const out = [];
  for (const area of presentAreas(root)) {
    for (const lang of presentLangs(root, area)) {
      const base = `${area}/${lang}`;
      for (const rel of listFiles(join(root, base))) {
        if (!rel.endsWith('.md')) out.push(`not a Markdown file: ${base}/${rel}`);
      }
    }
  }
  for (const rel of scannedFiles(root)) {
    const buf = readFileSync(join(root, rel));
    if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
      out.push(`byte-order mark: ${rel}`);
    }
    if (!buf.includes(0x00) && buf.includes(0x0d)) {
      out.push(`carriage return: ${rel}`);
    }
  }
  return out;
}

export function handWrittenProblems(root) {
  const out = [];
  for (const area of presentAreas(root)) {
    for (const slug of HAND_WRITTEN) {
      const enDir = join(root, area, 'en', 'guides', slug);
      const koDir = join(root, area, 'ko', 'guides', slug);
      const hasEn = existsSync(enDir);
      const hasKo = existsSync(koDir);
      if (!hasEn && !hasKo) continue;
      if (!hasEn || !hasKo) {
        out.push(`ko differs from en: ${area}/ko/guides/${slug}`);
        continue;
      }
      const enFiles = listFiles(enDir);
      const koFiles = listFiles(koDir);
      const enSet = new Set(enFiles);
      const koSet = new Set(koFiles);
      const all = [...new Set([...enFiles, ...koFiles])].sort(byCodeUnit);
      for (const rel of all) {
        if (!enSet.has(rel) || !koSet.has(rel)) {
          out.push(`ko differs from en: ${area}/ko/guides/${slug}/${rel}`);
        } else if (!readFileSync(join(enDir, rel)).equals(readFileSync(join(koDir, rel)))) {
          out.push(`ko differs from en: ${area}/ko/guides/${slug}/${rel}`);
        }
      }
    }
  }
  return out;
}

export function scanProblems(root) {
  const login = os.userInfo().username;
  const patterns = [...SECRET_PATTERNS];
  patterns.splice(1, 0, ['tilde-path', TILDE_PATH]);
  if (login) {
    patterns.splice(1, 0, [
      'user-name',
      new RegExp(`(?<![A-Za-z0-9_])${escapeRe(login)}(?![A-Za-z0-9_])`),
    ]);
  }
  const out = [];
  for (const rel of scannedFiles(root)) {
    const buf = readFileSync(join(root, rel));
    if (buf.includes(0x00)) continue;
    const text = buf.toString('utf8').normalize('NFC');
    for (const [kind, re] of patterns) {
      if (re.test(text)) out.push(`${kind}: ${rel}`);
    }
  }
  return out;
}

export function dateProblems(root, gaps = { dates: [] }) {
  const allowed = new Set(gaps?.dates ?? []);
  const out = [];
  for (const rel of scannedFiles(root)) {
    if (rel === 'known-gaps.json') continue;
    const buf = readFileSync(join(root, rel));
    if (buf.includes(0x00)) continue;
    const text = buf.toString('utf8');
    const seen = new Set();
    for (const m of text.matchAll(DATE_2026)) {
      const date = m[0];
      if (date >= DATE_CUTOFF || seen.has(date)) continue;
      seen.add(date);
      if (!allowed.has(`${rel}:${date}`)) out.push(`early date ${date}: ${rel}`);
    }
  }
  return out;
}

export function citationProblems(root, gaps = { citations: [] }) {
  const gapList = gaps?.citations ?? [];
  const gapSet = new Set(gapList);
  const unresolvedSlugs = new Set();
  const out = [];
  for (const area of presentAreas(root)) {
    const guidesDir = join(root, area, 'en', 'guides');
    if (!existsSync(guidesDir)) continue;
    for (const slug of guideSlugs(root, area, 'en')) {
      const dir = join(guidesDir, slug);
      const cited = new Set();
      const defined = new Set();
      for (const rel of listFiles(dir)) {
        if (!rel.endsWith('.md')) continue;
        const lines = stripFencedBlocks(readFileSync(join(dir, rel), 'utf8'));
        for (const line of lines) {
          const def = line.match(CITATION_DEF);
          if (def) defined.add(def[1]);
          for (const m of line.matchAll(CITATION_USE)) cited.add(m[1]);
        }
      }
      const unresolved = [...cited]
        .filter((n) => !defined.has(n))
        .sort((a, b) => Number(a) - Number(b));
      if (unresolved.length > 0) {
        unresolvedSlugs.add(slug);
        if (!gapSet.has(slug)) {
          out.push(
            `unresolved citations: ${area}/en/guides/${slug} (${unresolved.map((n) => `[${n}]`).join(', ')})`,
          );
        }
      }
    }
  }
  for (const slug of gapList) {
    if (!unresolvedSlugs.has(slug)) out.push(`stale gap: ${slug}`);
  }
  return out;
}

const TRIALLED = /^Trialled text: (\S+) sha256 ([0-9a-f]{64})\s*$/;

// Every <area>/tests/<slug>/ folder is the record of one guide's trial: fixtures, answer
// keys, and a RESULTS.md that names the exact text that was trialled.
export function trialProblems(root) {
  const out = [];
  for (const area of presentAreas(root)) {
    const testsDir = join(root, area, 'tests');
    if (!existsSync(testsDir)) continue;
    const slugs = readdirSync(testsDir, { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort(byCodeUnit);
    for (const slug of slugs) {
      const where = `${area}/tests/${slug}`;
      const dir = join(testsDir, slug);
      const guideRel = `${area}/en/guides/${slug}`;
      const guideDir = join(root, guideRel);
      const hasGuide = existsSync(join(guideDir, 'GUIDE.md'));
      if (!hasGuide) out.push(`no such guide: ${where}`);
      const names = readdirSync(dir);
      const resultsFile = join(dir, 'RESULTS.md');
      const hasResults = existsSync(resultsFile);
      if (!hasResults) out.push(`missing RESULTS.md: ${where}`);
      if (!names.some((n) => /^fixture.*\.md$/.test(n))) out.push(`no fixture: ${where}`);
      if (!names.some((n) => /^answer-key.*\.md$/.test(n))) out.push(`no answer key: ${where}`);
      if (!hasGuide || !hasResults) continue;
      const trialled = new Map();
      for (const line of readFileSync(resultsFile, 'utf8').split('\n')) {
        const m = line.match(TRIALLED);
        if (m) trialled.set(m[1], m[2]);
      }
      const files = ['GUIDE.md', ...listFiles(guideDir).filter((f) => f !== 'GUIDE.md')];
      for (const file of files) {
        if (!trialled.has(file)) {
          out.push(`no trialled hash for ${file}: ${where}/RESULTS.md`);
          continue;
        }
        const actual = createHash('sha256')
          .update(readFileSync(join(guideDir, file)))
          .digest('hex');
        if (actual !== trialled.get(file)) {
          out.push(`trialled text differs from ${guideRel}/${file}: run the trial again`);
        }
      }
    }
  }
  return out;
}
