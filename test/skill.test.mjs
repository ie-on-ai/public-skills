import { test } from 'node:test';
import assert from 'node:assert/strict';
import { skillProblems, stripFrontmatter } from '../scripts/lib/skill.mjs';

const doc = (fm) => `---\n${fm}\n---\n\n# T\n`;
const good = 'name: a\ndescription: Use when testing\nlicense: CC-BY-4.0';

test('a valid skill has no problems', () => {
  assert.deepEqual(skillProblems(doc(good), 'en', { slug: 'a' }), []);
});

test('missing frontmatter', () => {
  assert.deepEqual(skillProblems('# T\n'), ['missing frontmatter']);
});

test('invalid name', () => {
  assert.deepEqual(
    skillProblems(doc('name: Bad_Name\ndescription: Use when x\nlicense: CC-BY-4.0')),
    ['invalid name: Bad_Name'],
  );
});

test('name must match the slug', () => {
  assert.deepEqual(skillProblems(doc(good), 'en', { slug: 'b' }), ['name does not match slug: a != b']);
});

test('missing description', () => {
  assert.deepEqual(skillProblems(doc('name: a\nlicense: CC-BY-4.0')), ['missing description']);
});

test('description cannot contain angle brackets', () => {
  assert.deepEqual(
    skillProblems(doc('name: a\ndescription: "Use when <x>"\nlicense: CC-BY-4.0')),
    ['description cannot contain angle brackets (< or >)'],
  );
});

test('description over 1024 characters', () => {
  const d = `Use when ${'x'.repeat(1025 - 'Use when '.length)}`;
  assert.equal(d.length, 1025);
  assert.deepEqual(
    skillProblems(doc(`name: a\ndescription: ${d}\nlicense: CC-BY-4.0`)),
    ['description over 1024 characters: 1025'],
  );
});

test('description must start with "Use when" in en only', () => {
  const fm = 'name: a\ndescription: Testing things\nlicense: CC-BY-4.0';
  assert.deepEqual(skillProblems(doc(fm), 'en'), ['description does not start with "Use when"']);
  assert.deepEqual(skillProblems(doc(fm), 'ko'), []);
});

test('license must be CC-BY-4.0 unless license is false', () => {
  const fm = 'name: a\ndescription: Use when x';
  assert.deepEqual(skillProblems(doc(fm)), ['invalid license: undefined']);
  assert.deepEqual(skillProblems(doc(fm), 'en', { license: false }), []);
});

test('stripFrontmatter drops the frontmatter and the blank line after it', () => {
  assert.equal(stripFrontmatter('---\nname: x\n---\n\n# T\n'), '# T\n');
});
