import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  citationProblems,
  dateProblems,
  fileProblems,
  frontmatterProblems,
  handWrittenProblems,
  routerProblems,
  scanProblems,
  trialProblems,
} from './lib/checks.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const gapsPath = join(ROOT, 'known-gaps.json');
const gaps = existsSync(gapsPath)
  ? JSON.parse(readFileSync(gapsPath, 'utf8'))
  : { citations: [], dates: [] };

const checks = [
  ['frontmatter', () => frontmatterProblems(ROOT)],
  ['router', () => routerProblems(ROOT)],
  ['files', () => fileProblems(ROOT)],
  ['hand-written', () => handWrittenProblems(ROOT)],
  ['scan', () => scanProblems(ROOT)],
  ['dates', () => dateProblems(ROOT, gaps)],
  ['citations', () => citationProblems(ROOT, gaps)],
  ['trials', () => trialProblems(ROOT)],
];

let failed = false;
for (const [name, fn] of checks) {
  const problems = fn();
  if (problems.length === 0) {
    console.log(`PASS ${name}`);
  } else {
    failed = true;
    console.log(`FAIL ${name}`);
    for (const p of problems) console.log(`  ${p}`);
  }
}

if (failed) process.exit(1);
