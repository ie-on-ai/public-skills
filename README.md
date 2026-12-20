# public-skills

The written home of the IE on AI area skills. ie-on-ai.github.io serves the files of a tagged release of this repository.

한국어: [README.ko.md](README.ko.md)

## What an area skill is

An area skill is one folder that an AI agent loads as a skill. Its top-level `SKILL.md` is a router: it lists the guides of one engineering area and tells the agent which one to open for the question at hand. The guides sit under `guides/`, each with the files it points to, so the agent reads only the guide it needs.

There are three areas, each in English and Korean. The built folder and its zip are named `ie-on-ai-<area>`. The download page, with the zips and the single guides, is <https://ie-on-ai.github.io/en/skills/>.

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

## Install

Download an area zip from <https://ie-on-ai.github.io/en/skills/>, or build the same zips here with `npm run build` (they are written to `dist/<lang>/`). The commands below use the simulation zip; the other two work the same way.

**claude.ai (web and desktop).** Open Settings, go to Capabilities or Skills, and upload the area `.zip` as it is, without unzipping it. Each zip holds exactly one top-level `SKILL.md`.

**Claude Code.** Unzip into the `.claude/skills/` folder of your home folder to use the skill in every project, or into `.claude/skills/` inside one repository. Keep the `ie-on-ai-<area>/` folder intact.

```sh
unzip ie-on-ai-simulation.zip -d "$HOME/.claude/skills"
```

**Codex CLI and OpenCode.** Unzip into the `.agents/skills/` folder of your home folder for personal use across repositories, or into `.agents/skills/` inside one repository.

```sh
unzip ie-on-ai-simulation.zip -d "$HOME/.agents/skills"
```

**Antigravity.** Unzip into `.agents/skills/` inside your workspace, or extract to a local skills folder and register its path in `.gemini/config/skills.json` in your home folder.

```sh
unzip ie-on-ai-simulation.zip -d .agents/skills
```

The English and Korean zips share one folder name, so install one language per skills folder. To update, download the zip again and unzip it over the existing `ie-on-ai-<area>/` folder.

## How the skills were tested

A guide's trial gives the same invented document to several models, with and without the guide, and scores the replies against an answer key. The record names the models that wrote, ran and scored the trial, and reports what failed as well as what passed.

One guide has a trial record in this repository so far: `reviewing-fea-claims`. Its record is [simulation/tests/reviewing-fea-claims/RESULTS.md](simulation/tests/reviewing-fea-claims/RESULTS.md), with the fixtures and answer keys beside it. In that trial the revised text did not regress and did not over-flag, and the criterion that a new rule is shown failed in both rounds; the record gives the numbers and the limits. The other nine guides are here as published and have not yet been reviewed in this repository (see the Status column above).

`npm run check` compares the hashes in a trial record with the guide files, so a guide cannot change without its record going stale.

## Layout

```
<area>/<lang>/SKILL.md                      the area skill
<area>/<lang>/guides/<guide>/GUIDE.md       one guide, with its frontmatter
<area>/<lang>/guides/<guide>/<companion>.md  files the guide points to
<area>/tests/<guide>/   fixtures, answer keys and the result table of the guide's trial
CONTENT-LICENSE.md                          the license of the text
LICENSE                                     the license of the scripts and tests
CONTRIBUTING.md                             how to propose a change
README.ko.md                                this file in Korean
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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). A change to a published skill needs a diff, a `CHANGELOG.md` line and a trial record.

## License

Two licenses apply.

- **Text: CC BY 4.0.** The skills, guides and trial records are under [CONTENT-LICENSE.md](CONTENT-LICENSE.md). Where that file says "this site", it means ie-on-ai.github.io: the same file ships there inside each area zip, so it is kept here word for word.
- **Scripts and tests: MIT.** The code in `scripts/` and `test/` is under [LICENSE](LICENSE).
