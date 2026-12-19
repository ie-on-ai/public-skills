import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const AREAS = ['production', 'simulation', 'equipment'];
export const LANGS = ['en', 'ko'];

export function areaSlug(area) {
  return `ie-on-ai-${area}`;
}

// Guide folders under <area>/<lang>/guides, sorted by code unit.
export function guideSlugs(root, area, lang) {
  const dir = join(root, area, lang, 'guides');
  return readdirSync(dir)
    .filter((name) => statSync(join(dir, name)).isDirectory())
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}
