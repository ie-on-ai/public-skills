import { readFileSync } from 'node:fs';
import { checkReplyQuotes } from './lib/quotes.mjs';

const [replyPath, cautionsPath] = process.argv.slice(2);
if (!replyPath || !cautionsPath) {
  console.error('usage: node scripts/quotes.mjs <reply.md> <cautions.md>');
  process.exit(2);
}

const { checked, problems } = checkReplyQuotes(
  readFileSync(replyPath, 'utf8'),
  readFileSync(cautionsPath, 'utf8'),
);
for (const p of problems) console.log(p);
console.log(`${checked} quotes checked, ${problems.length} problems`);
if (problems.length > 0) process.exit(1);
