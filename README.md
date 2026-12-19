# public-skills

The written home of the IE on AI area skills. The same files are served at ie-on-ai.github.io.

## Areas

| Area | Guides |
| --- | --- |
| `simulation` | 6 |
| `equipment` | 3 |
| `production` | 1 |

## Guides

| Guide | Area | Status |
| --- | --- | --- |
| `checking-a-warpage-model` | simulation | as published, not yet reviewed here |
| `choosing-a-simulation-approach` | simulation | as published, not yet reviewed here |
| `cutting-runs-with-simulation` | simulation | as published, not yet reviewed here |
| `ranking-pipe-spacings` | simulation | as published, not yet reviewed here |
| `reviewing-fea-claims` | simulation | reviewed 2026-12-20; trial record in simulation/tests/reviewing-fea-claims/ |
| `testing-a-floor-heating-model` | simulation | as published, not yet reviewed here |
| `five-questions-equipment` | equipment | as published, not yet reviewed here |
| `reading-an-equipment-signal` | equipment | as published, not yet reviewed here |
| `testing-an-equipment-finding` | equipment | as published, not yet reviewed here |
| `which-or-problem` | production | as published, not yet reviewed here |

`reviewing-fea-claims`, `choosing-a-simulation-approach` and `which-or-problem` are English only. Their Korean folders hold the same English files.

## Layout

```
<area>/<lang>/SKILL.md                      the area skill
<area>/<lang>/guides/<guide>/GUIDE.md       one guide, with its frontmatter
<area>/<lang>/guides/<guide>/<companion>.md  files the guide points to
<area>/tests/<guide>/   fixtures, answer keys and the result table of the guide's trial
CONTENT-LICENSE.md                          the license of the text
hashes.json                                 sha256 of every file the build writes
scripts/, test/                             the build and its tests
```

`<area>` is `production`, `simulation` or `equipment`. `<lang>` is `en` or `ko`. Every file in an area folder is Markdown.

## Commands

```sh
npm install
npm run check
npm test
npm run build
```

`npm run build` writes the served tree to `dist/`. `hashes.json` lists the sha256 of every file in it, and a test fails if this commit builds anything else.

## License

The text is CC BY 4.0. See `CONTENT-LICENSE.md`.
