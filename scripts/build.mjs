import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAll } from './lib/bundle.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
let out = 'dist';
let writeHashes = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') out = args[++i];
  else if (args[i] === '--write-hashes') writeHashes = true;
  else {
    console.error('usage: node scripts/build.mjs [--out <dir>] [--write-hashes]');
    process.exit(2);
  }
}
if (!out) {
  console.error('--out needs a folder');
  process.exit(2);
}
const hashes = buildAll(root, resolve(out));
console.log(`built ${Object.keys(hashes).length} files into ${out}`);
if (writeHashes) {
  writeFileSync(join(root, 'hashes.json'), `${JSON.stringify(hashes, null, 2)}\n`);
  console.log('wrote hashes.json');
}
