import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { replyQuoteProblems } from '../scripts/lib/quotes.mjs';
import { tmp, write } from './helpers.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const ID_A = 'aB3_dE6-gH9';
const ID_B = 'zY8_xW5-vU2';
const QUOTE = 'the heat flux drops once the pipe spacing doubles';
const CAUTIONS = [
  '# Cautions',
  '',
  `- \`${ID_A}\` [12:34] He says "${QUOTE}" and moves on.`,
  `- \`${ID_B}\` [01:02] He says "something else entirely, said here" and stops.`,
  '',
].join('\n');

test('a verbatim quote passes', () => {
  const reply = `At \`${ID_A}\` [12:34] the speaker says "${QUOTE}".\n`;
  assert.deepEqual(replyQuoteProblems(reply, CAUTIONS), []);
});

test('curly quotes are read as quotes too', () => {
  const reply = `At \`${ID_A}\` [12:34] the speaker says \u201C${QUOTE}\u201D.\n`;
  assert.deepEqual(replyQuoteProblems(reply, CAUTIONS), []);
  const changed = QUOTE.replace('drops', 'falls');
  const bad = `At \`${ID_A}\` [12:34] the speaker says \u201C${changed}\u201D.\n`;
  assert.deepEqual(replyQuoteProblems(bad, CAUTIONS), [
    `not in the cautions file: "${changed}"`,
  ]);
});

test('a changed word is not in the cautions file', () => {
  const changed = QUOTE.replace('drops', 'falls');
  const reply = `At \`${ID_A}\` [12:34] the speaker says "${changed}".\n`;
  assert.deepEqual(replyQuoteProblems(reply, CAUTIONS), [
    `not in the cautions file: "${changed.slice(0, 60)}"`,
  ]);
});

test('a long quote is cut to its first 60 characters in the message', () => {
  const long = `${QUOTE} and then the same thing is said again at greater length`;
  const reply = `At \`${ID_A}\` [12:34] "${long}"\n`;
  const [msg] = replyQuoteProblems(reply, CAUTIONS);
  assert.equal(msg, `not in the cautions file: "${long.slice(0, 60)}"`);
});

test('a right quote under another video id is the wrong video', () => {
  const reply = `At \`${ID_B}\` [12:34] the speaker says "${QUOTE}".\n`;
  assert.deepEqual(replyQuoteProblems(reply, CAUTIONS), [
    `wrong video or time: "${QUOTE.slice(0, 60)}"`,
  ]);
});

test('a right quote with a wrong stamp is the wrong time', () => {
  const reply = `At \`${ID_A}\` [12:35] the speaker says "${QUOTE}".\n`;
  assert.deepEqual(replyQuoteProblems(reply, CAUTIONS), [
    `wrong video or time: "${QUOTE.slice(0, 60)}"`,
  ]);
});

test('a quote with only an id, or only a stamp, is matched on what it gives', () => {
  assert.deepEqual(replyQuoteProblems(`\`${ID_A}\` says "${QUOTE}"\n`, CAUTIONS), []);
  assert.deepEqual(replyQuoteProblems(`[12:34] says "${QUOTE}"\n`, CAUTIONS), []);
  assert.deepEqual(replyQuoteProblems(`[01:02] says "${QUOTE}"\n`, CAUTIONS), [
    `wrong video or time: "${QUOTE.slice(0, 60)}"`,
  ]);
});

test('a quoted passage of 20 characters or fewer is not checked', () => {
  const short = 'x'.repeat(20);
  assert.equal(short.length, 20);
  assert.deepEqual(replyQuoteProblems(`\`${ID_A}\` [12:34] "${short}"\n`, CAUTIONS), []);
  const longer = 'x'.repeat(21);
  assert.equal(replyQuoteProblems(`\`${ID_A}\` [12:34] "${longer}"\n`, CAUTIONS).length, 1);
});

test('a quote with no video id and no stamp on its line is not checked', () => {
  const reply = `The speaker says "${QUOTE.replace('drops', 'falls')}".\n\`${ID_A}\` [12:34]\n`;
  assert.deepEqual(replyQuoteProblems(reply, CAUTIONS), []);
});

function runCli(reply, cautions) {
  const dir = tmp('quotes-');
  write(dir, 'reply.md', reply);
  write(dir, 'cautions.md', cautions);
  return spawnSync(
    process.execPath,
    [join(ROOT, 'scripts', 'quotes.mjs'), join(dir, 'reply.md'), join(dir, 'cautions.md')],
    { encoding: 'utf8' },
  );
}

test('the command prints the count line and exits 0 when all quotes hold', () => {
  const reply = `\`${ID_A}\` [12:34] "${QUOTE}"\n\`${ID_B}\` [01:02] "something else entirely, said here"\n`;
  const res = runCli(reply, CAUTIONS);
  assert.equal(res.status, 0);
  assert.equal(res.stdout.trim().split('\n').at(-1), '2 quotes checked, 0 problems');
});

test('the command prints each problem, then the count line, and exits 1', () => {
  const changed = QUOTE.replace('drops', 'falls');
  const reply = `\`${ID_A}\` [12:34] "${QUOTE}"\n\`${ID_A}\` [12:34] "${changed}"\n`;
  const res = runCli(reply, CAUTIONS);
  assert.equal(res.status, 1);
  const lines = res.stdout.trim().split('\n');
  assert.equal(lines.at(-2), `not in the cautions file: "${changed.slice(0, 60)}"`);
  assert.equal(lines.at(-1), '2 quotes checked, 1 problems');
});
