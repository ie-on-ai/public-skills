import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listFiles } from './lib/zip.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'hashes.json'), 'utf8'));
const sha = (data) => createHash('sha256').update(data).digest('hex');

const args = process.argv.slice(2);
const urlMode = args[0] === '--url';
const target = urlMode ? args[1] : args[0];
if (!target || args.length !== (urlMode ? 2 : 1)) {
  console.error('usage: node scripts/compare.mjs <dir> | --url <base>');
  process.exit(2);
}

let failed = false;
const report = (kind, path) => {
  console.log(`${kind}: ${path}`);
  if (kind !== 'extra') failed = true;
};

if (urlMode) {
  const base = target.replace(/\/+$/, '');
  for (const [rel, want] of Object.entries(manifest)) {
    let res;
    try { res = await fetch(`${base}/${rel}`); } catch { report('missing', rel); continue; }
    if (!res.ok) { report('missing', rel); continue; }
    if (sha(Buffer.from(await res.arrayBuffer())) !== want) report('differs', rel);
  }
} else {
  const dir = resolve(target);
  for (const [rel, want] of Object.entries(manifest)) {
    const file = join(dir, rel);
    if (!existsSync(file)) { report('missing', rel); continue; }
    if (sha(readFileSync(file)) !== want) report('differs', rel);
  }
  for (const rel of listFiles(dir)) {
    if (!(rel in manifest)) report('extra', rel);
  }
}
if (!failed) console.log(`ok: ${Object.keys(manifest).length} files match`);
process.exit(failed ? 1 : 0);
