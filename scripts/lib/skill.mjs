import { parse as parseYaml } from 'yaml';

export function stripFrontmatter(text) {
  return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '');
}

// `slug`: the name must equal it. `license: false` (folder skills, R33) skips the license
// line, which CONTENT-LICENSE.md covers; generated skills keep `license: CC-BY-4.0`.
export function skillProblems(text, lang = 'en', { slug, license = true } = {}) {
  const out = [];
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return ['missing frontmatter'];
  let fm;
  try { fm = parseYaml(m[1]) ?? {}; } catch (e) { return [`invalid frontmatter: ${e.message}`]; }
  if (typeof fm.name !== 'string' || fm.name.length > 64 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fm.name)) out.push(`invalid name: ${fm.name}`);
  if (slug !== undefined && fm.name !== slug) out.push(`name does not match slug: ${fm.name} != ${slug}`);
  const d = fm.description;
  if (typeof d !== 'string' || d.trim() === '') out.push('missing description');
  else {
    if (/[<>]/.test(d)) out.push('description cannot contain angle brackets (< or >)');
    if (d.length > 1024) out.push(`description over 1024 characters: ${d.length}`);
    if (lang === 'en' && !d.startsWith('Use when')) out.push('description does not start with "Use when"');
  }
  if (license && fm.license !== 'CC-BY-4.0') out.push(`invalid license: ${fm.license}`);
  return out;
}
