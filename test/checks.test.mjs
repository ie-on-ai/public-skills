import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import os from 'node:os';
import { join } from 'node:path';
import {
  HAND_WRITTEN,
  citationProblems,
  dateProblems,
  fileProblems,
  frontmatterProblems,
  handWrittenProblems,
  routerProblems,
  scanProblems,
  trialProblems,
} from '../scripts/lib/checks.mjs';
import { fixtureRepo, read, sha256, write } from './helpers.mjs';

test('a stray file in a skill folder', () => {
  const r = fixtureRepo();
  assert.deepEqual(fileProblems(r), []);
  write(r, 'production/en/guides/g1/.DS_Store', 'x');
  assert.deepEqual(fileProblems(r), ['not a Markdown file: production/en/guides/g1/.DS_Store']);
});

test('CRLF and BOM', () => {
  const r = fixtureRepo();
  assert.deepEqual(fileProblems(r), []);
  const g1 = read(r, 'production/en/guides/g1/GUIDE.md').replaceAll('\n', '\r\n');
  write(r, 'production/en/guides/g1/GUIDE.md', g1);
  assert.deepEqual(fileProblems(r), ['carriage return: production/en/guides/g1/GUIDE.md']);

  const r2 = fixtureRepo();
  const g2 = Buffer.concat([
    Buffer.from([0xef, 0xbb, 0xbf]),
    Buffer.from(read(r2, 'production/en/guides/g2/GUIDE.md'), 'utf8'),
  ]);
  write(r2, 'production/en/guides/g2/GUIDE.md', g2);
  assert.deepEqual(fileProblems(r2), ['byte-order mark: production/en/guides/g2/GUIDE.md']);
});

test('a guide folder with no router row', () => {
  const r = fixtureRepo();
  assert.deepEqual(routerProblems(r), []);
  write(
    r,
    'production/en/guides/g3/GUIDE.md',
    '---\nname: g3\ndescription: "Use when x"\nlicense: CC-BY-4.0\n---\n\n# G3\n',
  );
  assert.deepEqual(routerProblems(r), ['not linked from router: production/en/guides/g3']);
});

test('a router link to a missing file', () => {
  const r = fixtureRepo();
  assert.deepEqual(routerProblems(r), []);
  write(
    r,
    'production/en/SKILL.md',
    `${read(r, 'production/en/SKILL.md')}- [g9](guides/g9/GUIDE.md)\n`,
  );
  assert.deepEqual(routerProblems(r), ['broken link: production/en/SKILL.md -> guides/g9/GUIDE.md']);
});

test('a private path in a trial record', () => {
  const r = fixtureRepo();
  assert.deepEqual(scanProblems(r), []);
  const privatePath = ['', 'Users', 'someone', 'x'].join('/');
  write(r, 'production/tests/g1/RESULTS.md', `see ${privatePath}\n`);
  assert.deepEqual(scanProblems(r), ['home-path: production/tests/g1/RESULTS.md']);
});

test('the login name and an e-mail address in README.md', () => {
  const r = fixtureRepo();
  assert.deepEqual(scanProblems(r), []);
  const login = os.userInfo().username;
  const email = ['user', 'example.com'].join('@');
  write(r, 'README.md', `owner ${login}, mail ${email}\n`);
  assert.deepEqual(scanProblems(r), ['user-name: README.md', 'email: README.md']);
});

test('a tilde path', () => {
  const r = fixtureRepo();
  assert.deepEqual(scanProblems(r), []);
  write(r, 'README.md', `ok ${['a~', 'b'].join('/')}\n`);
  assert.deepEqual(scanProblems(r), []);
  const tilde = ['~', 'workspace', 'x'].join('/');
  write(r, 'production/tests/g1/RESULTS.md', `dir ${tilde}\n`);
  assert.deepEqual(scanProblems(r), ['tilde-path: production/tests/g1/RESULTS.md']);
});

test('a date before 2026-11-18', () => {
  const r = fixtureRepo();
  assert.deepEqual(dateProblems(r, { dates: [] }), []);
  const early = ['2026', '11', '15'].join('-');
  write(r, 'production/tests/g1/RESULTS.md', `run of ${early}\n`);
  assert.deepEqual(dateProblems(r, { dates: [] }), [
    `early date ${early}: production/tests/g1/RESULTS.md`,
  ]);
  assert.deepEqual(dateProblems(r, { dates: [`production/tests/g1/RESULTS.md:${early}`] }), []);
});

test('2026-11-18 itself and 2025 dates pass', () => {
  const r = fixtureRepo();
  write(r, 'README.md', 'launch 2026-11-18, ref 2025-05-01, later 2026-12-19\n');
  assert.deepEqual(dateProblems(r, { dates: [] }), []);
});

test('a Korean copy of a hand-written guide that drifted', () => {
  const r = fixtureRepo();
  const slug = HAND_WRITTEN[2];
  const body = `---\nname: ${slug}\ndescription: "Use when choosing"\n---\n\n# Hand-written\n`;
  write(r, `production/en/guides/${slug}/GUIDE.md`, body);
  write(r, `production/ko/guides/${slug}/GUIDE.md`, body);
  assert.deepEqual(handWrittenProblems(r), []);
  write(r, `production/ko/guides/${slug}/GUIDE.md`, `${body}extra\n`);
  assert.deepEqual(handWrittenProblems(r), [
    `ko differs from en: production/ko/guides/${slug}/GUIDE.md`,
  ]);
});

test('an unresolved citation, a listed gap, and a stale gap', () => {
  const r = fixtureRepo();
  assert.deepEqual(citationProblems(r, { citations: [] }), []);
  write(
    r,
    'production/en/guides/g1/GUIDE.md',
    `${read(r, 'production/en/guides/g1/GUIDE.md')}Fact [1] and [2].\n\n\`\`\`\ncode [9]\n\`\`\`\n`,
  );
  write(r, 'production/en/guides/g1/sources.md', '- [1] Defined source.\n');
  const probs = citationProblems(r, { citations: [] });
  assert.equal(probs.length, 1);
  assert.match(probs[0], /g1/);
  assert.match(probs[0], /\[2\]/);
  assert.doesNotMatch(probs[0], /\[1\]/);
  assert.doesNotMatch(probs[0], /\[9\]/);
  assert.deepEqual(citationProblems(r, { citations: ['g1'] }), []);
  assert.deepEqual(citationProblems(r, { citations: ['g1', 'g2'] }), ['stale gap: g2']);
});

test('frontmatter problems carry the file path', () => {
  const r = fixtureRepo();
  assert.deepEqual(frontmatterProblems(r), []);
  write(
    r,
    'production/en/guides/g1/GUIDE.md',
    '---\nname: wrong-name\ndescription: "Use when x"\nlicense: CC-BY-4.0\n---\n\n# G1\n',
  );
  assert.deepEqual(frontmatterProblems(r), [
    'production/en/guides/g1/GUIDE.md: name does not match slug: wrong-name != g1',
  ]);
});

// A clean trial record for guide g2 (GUIDE.md and the companion refs/a.md).
function trialRepo() {
  const r = fixtureRepo();
  const dir = 'production/tests/g2';
  write(r, `${dir}/fixture-1.md`, '# Fixture\n');
  write(r, `${dir}/answer-key-1.md`, '# Key\n');
  writeResults(r, [
    ['GUIDE.md', read(r, 'production/en/guides/g2/GUIDE.md')],
    ['refs/a.md', read(r, 'production/en/guides/g2/refs/a.md')],
  ]);
  return r;
}

function writeResults(r, files) {
  const lines = files.map(([file, text]) => `Trialled text: ${file} sha256 ${sha256(text)}`);
  write(r, 'production/tests/g2/RESULTS.md', `# Results\n\n${lines.join('\n')}\n`);
}

test('a clean trial record, and a guide with no tests folder', () => {
  const r = trialRepo();
  assert.deepEqual(trialProblems(r), []);
  assert.deepEqual(trialProblems(fixtureRepo()), []);
});

test('a trial folder with no guide', () => {
  const r = trialRepo();
  write(r, 'production/tests/g9/fixture-1.md', 'x\n');
  write(r, 'production/tests/g9/answer-key-1.md', 'x\n');
  write(r, 'production/tests/g9/RESULTS.md', '# Results\n');
  assert.deepEqual(trialProblems(r), ['no such guide: production/tests/g9']);
});

test('a trial folder with no RESULTS.md', () => {
  const r = trialRepo();
  rmSync(join(r, 'production/tests/g2/RESULTS.md'));
  assert.deepEqual(trialProblems(r), ['missing RESULTS.md: production/tests/g2']);
});

test('a trial folder with no fixture', () => {
  const r = trialRepo();
  rmSync(join(r, 'production/tests/g2/fixture-1.md'));
  assert.deepEqual(trialProblems(r), ['no fixture: production/tests/g2']);
});

test('a trial folder with no answer key', () => {
  const r = trialRepo();
  rmSync(join(r, 'production/tests/g2/answer-key-1.md'));
  assert.deepEqual(trialProblems(r), ['no answer key: production/tests/g2']);
});

test('RESULTS.md with no hash for a companion', () => {
  const r = trialRepo();
  writeResults(r, [['GUIDE.md', read(r, 'production/en/guides/g2/GUIDE.md')]]);
  assert.deepEqual(trialProblems(r), [
    'no trialled hash for refs/a.md: production/tests/g2/RESULTS.md',
  ]);
});

test('RESULTS.md with no hash for GUIDE.md', () => {
  const r = trialRepo();
  writeResults(r, [['refs/a.md', read(r, 'production/en/guides/g2/refs/a.md')]]);
  assert.deepEqual(trialProblems(r), ['no trialled hash for GUIDE.md: production/tests/g2/RESULTS.md']);
});

test('a guide changed after its trial', () => {
  const r = trialRepo();
  write(r, 'production/en/guides/g2/refs/a.md', '# A, edited\n');
  assert.deepEqual(trialProblems(r), [
    'trialled text differs from production/en/guides/g2/refs/a.md: run the trial again',
  ]);
  write(r, 'production/en/guides/g2/GUIDE.md', `${read(r, 'production/en/guides/g2/GUIDE.md')}more\n`);
  assert.deepEqual(trialProblems(r), [
    'trialled text differs from production/en/guides/g2/GUIDE.md: run the trial again',
    'trialled text differs from production/en/guides/g2/refs/a.md: run the trial again',
  ]);
});
