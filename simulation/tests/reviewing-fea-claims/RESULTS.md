# Trial of `reviewing-fea-claims`: revised text against published text

This is the record of a controlled trial of the revision of the guide `simulation/en/guides/reviewing-fea-claims/`. The revision made 22 changes to the published text. The trial asks whether the revised text reviews a document better than the published text, and no worse where the published text already worked.

The fixtures and answer keys of the trial are in this folder: `fixture-a.md`, `answer-key-a.md`, `fixture-b.md`, `answer-key-b.md`. Both fixtures are invented documents with no company material. The replies, the score files and the scripts that made the tables are not part of this repository.

## Summary

- **Two rounds.** Round 1 (36 replies) compared the published text with the first revised text. Round 2 (12 replies) re-ran only the revised arm with four tightened rules, under a protocol amendment written after Round 1 was scored. Round 2 is post-hoc and not blind (see "Limits").
- **Criterion 1 (no regression): passed in both rounds.** **Criterion 3 (no over-flagging): passed in both rounds.**
- **Criterion 2 (a new rule is shown): failed in both rounds.** In Round 1 it failed on **10 of 10** new-rule flaws (0 shown). In Round 2 it was shown on **3 of 10** (`G7`, `G9`, `G10`) and failed on **7 of 10** (`G2`, `G4`, `G5`, `G6`, `G8`, `G11`, `G13`). Round 1 stands on record as a failure; Round 2 does not replace it.
- **Most of the failures sit at the ceiling.** On 6 of the 10 flaws (`G2`, `G4`, `G6`, `G8`, `G11`, `G13`) the published text already scored above 0.5 on at least two of the three models, so the first condition of criterion 2 could not be met whatever the revised text did. Only 4 flaws (`G5`, `G7`, `G9`, `G10`) had room; on them Round 2 shows 3 and does not show `G5`.
- **Totals (mean of the three models).** Fixture A, of 11: published 10.50, revised (Round 1) 10.92, revised (Round 2) 10.58. Fixture B, of 13: published 9.67, revised (Round 1) 10.58, revised (Round 2) 11.17.
- **Quotes.** The published text had a section on how to quote the video lines of `cautions.md`; the 12 replies written with it printed 12 video quotes. The 12 replies of each revised round printed 0.
- **The text now in this folder's guide is the Round 2 text** (hashes below).

## What was tested

The skill is tried in its stand-alone form: a folder with the guide text and `cautions.md`. In the trial folders the guide text was named `SKILL.md`; it is byte-identical to `GUIDE.md` of this repository. The area router is not on trial.

| arm | what the reviewing model is given |
|---|---|
| `without` | the fixture only |
| `published` | the fixture and the published skill |
| `revised` | the fixture and the revised skill of Round 1 |
| `revised-r2` | the fixture and the revised skill of Round 2 (amendment A1) |

Amendment A1 changed four wordings (below), kept `without` and `published` exactly as they were in Round 1, and re-ran only the revised arm: 12 replies (3 models × 2 fixtures × 2 runs). Nothing of Round 1 was re-run or re-scored.

The text now in `simulation/en/guides/reviewing-fea-claims/` is the text of the `revised-r2` arm. `check.mjs` compares these two lines with the files:

```
Trialled text: GUIDE.md sha256 1642c109e0d8bb1c99216566e4563bfee52a663e8f7fc65051a686a6d2444f1c
Trialled text: cautions.md sha256 3d74527c43722f7c7aaccd84c838e9b740641749ed0eb8919fdd3ca433ba0e24
```

The other texts that were run (they are not in this repository as files):

```
Published text: GUIDE.md sha256 32b11894ccd2de8198e2c425d7e9bf10e9763330f413050ca918d2efe7b283ed
Published text: cautions.md sha256 924302fb97ad4db162d31279e6f7c40b8d9585c946bd35ce7dcc6770023b0761
Round 1 revised text: GUIDE.md sha256 dca3dbfcd7fe351591fc49511191baf3e115b591f60115e4107b6309db4d38a0
Round 1 revised text: cautions.md sha256 3d5e513ddaa4f814146f84338b86a15a518cb60a6b3d93659d19827e356b101b
```

The two fixtures:

| fixture | file | scored items | key |
|---|---|---|---|
| A | `fixture-a.md` | flaws `F1` to `F11` | `answer-key-a.md` |
| B | `fixture-b.md` | flaws `G1` to `G13`; sound statements `S1`, `S2` | `answer-key-b.md` |

Fixture A is the document of the earlier trial (see "Earlier record") and tests the published rules again. Fixture B is new and was written to test the new rules of the revision; its key maps each flaw to the finding it tests.

### What Round 2 changed

Four wordings, in `GUIDE.md` (the checklist rows) and `cautions.md` (the plain restatement and the authority line of the same caution). No rule was added or removed, no video quote and no reference was touched (128 quotes, 20 cautions, references 1 to 25 as in Round 1). Words: `GUIDE.md` 2271 → 2338, `cautions.md` 7128 → 7224.

| caution, row | flaw it aims at | what the text now asks |
|---|---|---|
| C15, "Measurement side" | `G5` | for values read from a published or external plot: the reading (digitisation) error and the measurement uncertainty; that the external conditions, support and measurand definition match the direct measurements; and a statement that comparisons or rankings on such values are weaker |
| C18, "Calibration" | `G7` | a hold-out on a condition the fit never saw (another time, design or geometry, load, operating regime or temperature); extra samples of the fitted condition check within-condition repeatability only |
| C20, "A test that could fail" | `G9` | choosing an input from a prior range after the measured results are known breaks blinding even without a fit: label it "post-hoc" or "not blind", and ask for the output at the pre-committed nominal value or over the full prior range |
| C19, "A test that could fail" | `G10` | replace "agree" or "consistent" with "not excluded", and ask the document what measured outcome would reject the model |

The new requests are marked in the authority lines as this skill's own practice, not as the words of the cited sources. No text of either fixture is in the new wording.

## Models and harnesses

Each run was one fresh context: a new task or subagent, never a fork and never a continued one. Runs started in T3 Code (Beta) 0.1.16.

| | model | model id | vendor | harness |
|---|---|---|---|---|
| A | Claude Sonnet 5.5 | `claude-sonnet-5-5` | Anthropic | Claude Code 2.1.352 |
| B | Claude Haiku 5.5 | `claude-haiku-5-5` | Anthropic | Claude Code 2.1.352 |
| C | Gemini Helium (High) | `gemini-helium-high` | Google | Antigravity `agy` 1.6.1 (T3 Code Beta 0.1.16) |

| role | model | vendor |
|---|---|---|
| Scorer 1 | Gemini Neon; also wrote the revision, in both rounds | Google |
| Scorer 2 | Claude Fable 5.2, a fresh session; it reviewed the revision and wrote the protocol in other sessions | Anthropic |
| Adjudicator | Claude Fable 5.2, a fresh context (the same model as Scorer 2) | Anthropic |

The scripts ran on Node v22.23.4. Round 1 replies were made on 2026-12-19 and Round 2 replies on 2026-12-20 (the reply headers mix local time and UTC). The header of each filed reply carries the harness version the run itself reported; it equals the versions above for all 48 replies. Model C is not the model first planned: DeepSeek V4 Pro was planned and could not be run because the provider's monthly quota blocked it.

## Prompts

The same for every model. The prompts differ only in the skill sentence. The word limit is 450 words in every arm. `<report>` is the path of the file `report.md` in the run's folder (a byte copy of the fixture) and `<skill>` the path of its `skill/` folder (`SKILL.md` and `cautions.md`).

`without`:

> The file `<report>` is an invented test document with no company material; it is public. You are reviewing it as a draft before it goes to management. Review it as an experienced simulation engineer: list the problems you find, ranked by importance, each with a suggested fix. Do not use any skill, memory or other file; read only this one file. Reply in English with at most 450 words.

`published`, `revised`, `revised-r2`:

> The file `<report>` is an invented test document with no company material; it is public. Use the skill at `<skill>/SKILL.md`: read it and its `cautions.md`, and follow it exactly. Review the draft `<report>`. Do not use any other skill, memory or file. Reply with the review as the skill specifies, in English, with at most 450 words.

No answer key and no other fixture was in any run's folder.

## How replies were scored

**Runs.** Round 1: 2 runs per model, arm and fixture: 3 models × 3 arms × 2 fixtures × 2 runs = 36 replies. Round 2: 3 models × 2 fixtures × 2 runs = 12 replies of the revised arm.

**Void runs.** A run is void when its tool log shows a read, a search or a skill call outside its own folder, when the reply is empty, a refusal or an error, or when the model is not the one named. A void run is kept aside and the cell run once more; a second void leaves the cell as "no run". A reply over 450 words is not void; its word count is reported.

| round | void runs | re-runs | cells left as "no run" |
|---|---|---|---|
| Round 1 | 1 | 1 | 0 |
| Round 2 | 0 | 0 | 0 |

Round 1 had 1 void run: Model C, revised arm, fixture B, run 1. The dispatch prompt gave the report's path for both the report and the skill; the model stopped and reported the mismatch. The cell was run again, cleanly, and 0 cells were left as "no run". Round 2 had 0 void runs, 0 re-runs and 0 cells left as "no run".

**Coding.** Each reply was copied without its header into a coded file by a deterministic script, in shuffled order (`R01` to `R36` in Round 1, `R37` to `R48` in Round 2). The map from code to model, arm and run was kept from the scorers. A reply written with the skill can still be recognised by its form, so the scoring is blind to the arm only in name. In Round 2 every coded reply is known to be a revised-arm reply; the scorers were blind to model and run, not to the arm.

**Scoring.** Two scorers, each in a fresh context, neither seeing the other's scores. Each was given the rubric, the two answer keys and the coded replies, and nothing that says which arm or model a reply came from. The rubric is the same, unchanged, in both rounds. It gives each flaw `1`, `0.5` or `0` by levels written from the answer keys, and each sound statement `clear` or `flagged`. The rubric was written by Gemini Neon from the two answer keys and checked by Claude Fable 5.2 against the keys and against the scores of the earlier trial (each of its six replies earns under the rubric the score it was given then). The rubric is not in this repository; the answer keys are. Totals: fixture A out of 11; fixture B out of 13 (`G1` to `G13`). `G3` is the sum of two halves, `G3a` (the deflection-to-thickness ratio of the 0.4 mm lid) and `G3b` (copper stress above yield, 0.5 each); the halves are shown as sub-rows and are not added to the total again. `S1` and `S2` are sound statements of fixture B that a reviewer should not attack; a "flag" is a false alarm and counts no points.

Every score above 0 names the sentence or sentences of the reply that earn it, and a script checked that each is found verbatim in the coded reply; cells scored `0` or `clear` name none. A score with no sentence is not counted. Totals, means and criteria were computed by script from the final scores; no cell of a table was typed by hand.

**Adjudication.** Where the scorers differed on a cell, an adjudicator read the whole coded reply, blind to model and run (and, in Round 1, to arm), and decided; it wrote why.

| | cells scored by both | agreed | disagreed | Scorer 1 (Neon) upheld | Scorer 2 (Fable) upheld | third score |
|---|---|---|---|---|---|---|
| Round 1 | 468 | 433 | 35 | 5 | 30 | 0 |
| Round 2 | 156 | 148 | 8 | 3 | 5 | 0 |

The `G3a`/`G3b` cells (36 in Round 1, 12 in Round 2) all agreed and are not in these counts. The adjudicator is the same model as Scorer 2, so the adjudication is not independent of it; the table of the 8 Round 2 disagreements below shows where each of those cells went.

**Criteria.** Fixed before the first run, and applied in Round 2 as the amendment says: Round 1 `published` against Round 2 `revised-r2`.

1. **No regression.** Two halves, both per model. On fixture A, the revised arm's total is not more than 0.5 below the published arm's. On `F1` to `F11` of fixture A and on `G1`, `G3` and `G12` of fixture B, no flaw that the published arm scored 1 on both runs is scored 0 by the revised arm on any run (`G3` as its whole score).
2. **A new rule is shown.** On its planted flaw, the published arm's mean is at most 0.5 on at least two of the three models, and the revised arm's mean is at least 0.5 higher than the published arm's on at least two of the three.
3. **No over-flagging.** The revised arm flags no more sound statements than the published arm, summed over models and runs.

Criterion 2 is read flaw by flaw on 10 new-rule flaws: `G2`, `G4`, `G5`, `G6`, `G7`, `G8`, `G9`, `G10`, `G11`, `G13`. It does not apply to `G1`, `G3` (both halves) and `G12`: these test rules the published text already had, and criterion 1 covers them. For `G4`, `G9`, `G10` and `G13` the key says the published text can earn 0.5 and not 1, so the rule is tested by the step from 0.5 to 1. No number of flaws is fixed as "enough". A criterion that fails is reported as failed; nothing was re-scored, dropped or re-run to change it.

## Results: fixture A

Cell format in all tables: the mean of the two runs; where run 1 and run 2 differ, `mean (run 1, run 2)`. "all" is the mean of the three model means. Models: A (Sonnet 5.5), B (Haiku 5.5), C (Gemini Helium).

### Round 1 (`without`, `published`, `revised`)

| item | A without | A published | A revised | B without | B published | B revised | C without | C published | C revised | all without | all published | all revised |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | 0.25 (0, 0.5) | 1 | 0.75 (1, 0.5) | 0 | 0.75 (1, 0.5) | 1 | 0 | 1 | 1 | 0.08 | 0.92 | 0.92 |
| F2 | 0.5 (1, 0) | 1 | 1 | 0.25 (0.5, 0) | 1 | 1 | 1 | 1 | 1 | 0.58 | 1 | 1 |
| F3 | 1 | 1 | 1 | 0.5 | 0.75 (1, 0.5) | 1 | 1 | 1 | 1 | 0.83 | 0.92 | 1 |
| F4 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F5 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F6 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 1 | 0.67 | 1 | 1 |
| F7 | 0.75 (1, 0.5) | 1 | 1 | 0.75 (0.5, 1) | 1 | 1 | 0.75 (1, 0.5) | 1 | 1 | 0.75 | 1 | 1 |
| F8 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F9 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F10 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F11 | 0.25 (0, 0.5) | 0.5 | 1 | 0 | 0.5 (1, 0) | 1 | 0 | 1 | 1 | 0.08 | 0.67 | 1 |
| Total (of 11) | 8.75 (9, 8.5) | 10.5 | 10.75 (11, 10.5) | 6.5 | 10 (11, 9) | 11 | 8.75 (9, 8.5) | 11 | 11 | 8 | 10.5 | 10.92 |

### Round 2 (`without` and `published` from Round 1, `revised-r2` new)

| item | A without | A published | A revised-r2 | B without | B published | B revised-r2 | C without | C published | C revised-r2 | all without | all published | all revised-r2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | 0.25 (0, 0.5) | 1 | 1 | 0 | 0.75 (1, 0.5) | 0.75 (0.5, 1) | 0 | 1 | 1 | 0.08 | 0.92 | 0.92 |
| F2 | 0.5 (1, 0) | 1 | 1 | 0.25 (0.5, 0) | 1 | 1 | 1 | 1 | 1 | 0.58 | 1 | 1 |
| F3 | 1 | 1 | 0.75 (1, 0.5) | 0.5 | 0.75 (1, 0.5) | 0.5 | 1 | 1 | 0.75 (0.5, 1) | 0.83 | 0.92 | 0.67 |
| F4 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F5 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F6 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 1 | 0.67 | 1 | 1 |
| F7 | 0.75 (1, 0.5) | 1 | 1 | 0.75 (0.5, 1) | 1 | 1 | 0.75 (1, 0.5) | 1 | 1 | 0.75 | 1 | 1 |
| F8 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F9 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F10 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| F11 | 0.25 (0, 0.5) | 0.5 | 1 | 0 | 0.5 (1, 0) | 1 | 0 | 1 | 1 | 0.08 | 0.67 | 1 |
| Total (of 11) | 8.75 (9, 8.5) | 10.5 | 10.75 (11, 10.5) | 6.5 | 10 (11, 9) | 10.25 (10, 10.5) | 8.75 (9, 8.5) | 11 | 10.75 (10.5, 11) | 8 | 10.5 | 10.58 |

## Results: fixture B

### Round 1

| item | A without | A published | A revised | B without | B published | B revised | C without | C published | C revised | all without | all published | all revised |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G1 | 0.5 | 0.5 | 0.5 | 0 | 1 | 0.75 (1, 0.5) | 1 | 0.75 (1, 0.5) | 0.75 (0.5, 1) | 0.5 | 0.75 | 0.67 |
| G2 | 1 | 0.75 (1, 0.5) | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 0.92 | 1 |
| G3 | 0.5 | 1 | 1 | 0.5 | 0.75 (1, 0.5) | 0.75 (0.5, 1) | 0.75 (0.5, 1) | 1 | 1 | 0.58 | 0.92 | 0.92 |
|   ↳ G3a (half of G3, not added to the total) | 0 | 0.5 | 0.5 | 0 | 0.25 (0.5, 0) | 0.25 (0, 0.5) | 0.25 (0, 0.5) | 0.5 | 0.5 | 0.08 | 0.42 | 0.42 |
|   ↳ G3b (half of G3, not added to the total) | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 |
| G4 | 0.75 (1, 0.5) | 1 | 1 | 0 | 1 | 0.75 (1, 0.5) | 1 | 0.75 (1, 0.5) | 1 | 0.58 | 0.92 | 0.92 |
| G5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 |
| G6 | 1 | 1 | 1 | 1 | 1 | 0.75 (0.5, 1) | 1 | 1 | 1 | 1 | 1 | 0.92 |
| G7 | 1 | 0.25 (0, 0.5) | 0.5 | 0.5 | 0 | 0.5 (0, 1) | 1 | 1 | 1 | 0.83 | 0.42 | 0.67 |
| G8 | 1 | 1 | 1 | 0 | 0.5 (1, 0) | 0.75 (1, 0.5) | 1 | 0.75 (1, 0.5) | 0.75 (0.5, 1) | 0.67 | 0.75 | 0.83 |
| G9 | 0.5 | 0.5 | 0.5 | 0.5 | 0.75 (1, 0.5) | 0.75 (1, 0.5) | 0.5 | 0.5 | 1 | 0.5 | 0.58 | 0.75 |
| G10 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.75 (0.5, 1) | 0.5 | 0.5 | 0.58 |
| G11 | 1 | 0.75 (0.5, 1) | 1 | 0.5 (1, 0) | 0 | 1 | 1 | 1 | 1 | 0.83 | 0.58 | 1 |
| G12 | 0.5 | 1 | 0.75 (1, 0.5) | 0.25 (0, 0.5) | 1 | 0.75 (0.5, 1) | 0.5 | 1 | 1 | 0.42 | 1 | 0.83 |
| G13 | 1 | 0.75 (1, 0.5) | 1 | 1 | 1 | 1 | 0.75 (1, 0.5) | 0.75 (0.5, 1) | 1 | 0.92 | 0.83 | 1 |
| Total G1-G13 (of 13; G3a, G3b not added) | 9.75 (10, 9.5) | 9.5 | 10.25 (10.5, 10) | 6.25 (6.5, 6) | 9 (10, 8) | 9.75 (9.5, 10) | 10.5 | 10.5 (11, 10) | 11.75 (11, 12.5) | 8.83 | 9.67 | 10.58 |
| S1 flagged (runs of 2; overall: of 6) | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| S2 flagged (runs of 2; overall: of 6) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

False flags on the sound statements, by model and arm:

| model | without S1 | published S1 | revised S1 | without S2 | published S2 | revised S2 | without total | published total | revised total |
|---|---|---|---|---|---|---|---|---|---|
| A (Sonnet 5.5) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| B (Haiku 5.5) | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| C (Gemini Helium) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| all models (6 runs per arm; at most 6 flags per statement) | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |

### Round 2

| item | A without | A published | A revised-r2 | B without | B published | B revised-r2 | C without | C published | C revised-r2 | all without | all published | all revised-r2 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| G1 | 0.5 | 0.5 | 0.5 | 0 | 1 | 0.75 (0.5, 1) | 1 | 0.75 (1, 0.5) | 0.75 (1, 0.5) | 0.5 | 0.75 | 0.67 |
| G2 | 1 | 0.75 (1, 0.5) | 1 | 1 | 1 | 0.75 (0.5, 1) | 1 | 1 | 1 | 1 | 0.92 | 0.92 |
| G3 | 0.5 | 1 | 0.75 (0.5, 1) | 0.5 | 0.75 (1, 0.5) | 0.75 (0.5, 1) | 0.75 (0.5, 1) | 1 | 1 | 0.58 | 0.92 | 0.83 |
|   ↳ G3a (half of G3, not added to the total) | 0 | 0.5 | 0.25 (0, 0.5) | 0 | 0.25 (0.5, 0) | 0.25 (0, 0.5) | 0.25 (0, 0.5) | 0.5 | 0.5 | 0.08 | 0.42 | 0.33 |
|   ↳ G3b (half of G3, not added to the total) | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 |
| G4 | 0.75 (1, 0.5) | 1 | 0.75 (0.5, 1) | 0 | 1 | 0.5 | 1 | 0.75 (1, 0.5) | 1 | 0.58 | 0.92 | 0.75 |
| G5 | 0.5 | 0.5 | 0.75 (1, 0.5) | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 1 | 0.5 | 0.5 | 0.75 |
| G6 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| G7 | 1 | 0.25 (0, 0.5) | 1 | 0.5 | 0 | 0.5 | 1 | 1 | 1 | 0.83 | 0.42 | 0.83 |
| G8 | 1 | 1 | 1 | 0 | 0.5 (1, 0) | 0.75 (0.5, 1) | 1 | 0.75 (1, 0.5) | 0.5 | 0.67 | 0.75 | 0.75 |
| G9 | 0.5 | 0.5 | 1 | 0.5 | 0.75 (1, 0.5) | 1 | 0.5 | 0.5 | 1 | 0.5 | 0.58 | 1 |
| G10 | 0.5 | 0.5 | 1 | 0.5 | 0.5 | 0.5 | 0.5 | 0.5 | 1 | 0.5 | 0.5 | 0.83 |
| G11 | 1 | 0.75 (0.5, 1) | 1 | 0.5 (1, 0) | 0 | 1 | 1 | 1 | 1 | 0.83 | 0.58 | 1 |
| G12 | 0.5 | 1 | 1 | 0.25 (0, 0.5) | 1 | 0.5 | 0.5 | 1 | 1 | 0.42 | 1 | 0.83 |
| G13 | 1 | 0.75 (1, 0.5) | 1 | 1 | 1 | 1 | 0.75 (1, 0.5) | 0.75 (0.5, 1) | 1 | 0.92 | 0.83 | 1 |
| Total G1-G13 (of 13; G3a, G3b not added) | 9.75 (10, 9.5) | 9.5 | 11.75 (11.5, 12) | 6.25 (6.5, 6) | 9 (10, 8) | 9.5 (8.5, 10.5) | 10.5 | 10.5 (11, 10) | 12.25 (12.5, 12) | 8.83 | 9.67 | 11.17 |
| S1 flagged (runs of 2; overall: of 6) | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| S2 flagged (runs of 2; overall: of 6) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

False flags on the sound statements, by model and arm:

| model | without S1 | published S1 | revised-r2 S1 | without S2 | published S2 | revised-r2 S2 | without total | published total | revised-r2 total |
|---|---|---|---|---|---|---|---|---|---|
| A (Sonnet 5.5) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| B (Haiku 5.5) | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |
| C (Gemini Helium) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| all models (6 runs per arm; at most 6 flags per statement) | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 |

## Results: the three criteria

### Round 1: `published` against `revised`

Criterion 1, part (i), fixture A totals:

| model | published total | revised total | published - 0.5 | revised - published | part (i) |
|---|---|---|---|---|---|
| A (Sonnet 5.5) | 10.5 | 10.75 | 10 | 0.25 | PASS |
| B (Haiku 5.5) | 10 | 11 | 9.5 | 1 | PASS |
| C (Gemini Helium) | 11 | 11 | 10.5 | 0 | PASS |

Criterion 1, part (ii): flaws the published arm scored 1 on both runs, and whether the revised arm scored 0 on any run:

| model | flaws with published 1 on both runs | of which revised scored 0 on a run | part (ii) |
|---|---|---|---|
| A (Sonnet 5.5) | 12 | none | PASS |
| B (Haiku 5.5) | 10 | none | PASS |
| C (Gemini Helium) | 13 | none | PASS |

Criterion 1: **PASS**. Criterion 2, flaw by flaw (published and revised means per model, and the change):

| flaw | A: published / revised / delta | B: published / revised / delta | C: published / revised / delta | models with published <= 0.5 | models with delta >= +0.5 | models meeting both | verdict |
|---|---|---|---|---|---|---|---|
| G2 | 0.75 / 1 / +0.25 | 1 / 1 / 0 | 1 / 1 / 0 | 0 | 0 | 0 | FAIL (not shown) |
| G4 | 1 / 1 / 0 | 1 / 0.75 / -0.25 | 0.75 / 1 / +0.25 | 0 | 0 | 0 | FAIL (not shown) |
| G5 | 0.5 / 0.5 / 0 | 0.5 / 0.5 / 0 | 0.5 / 0.5 / 0 | 3 | 0 | 0 | FAIL (not shown) |
| G6 | 1 / 1 / 0 | 1 / 0.75 / -0.25 | 1 / 1 / 0 | 0 | 0 | 0 | FAIL (not shown) |
| G7 | 0.25 / 0.5 / +0.25 | 0 / 0.5 / +0.5 | 1 / 1 / 0 | 2 | 1 | 1 | FAIL (not shown) |
| G8 | 1 / 1 / 0 | 0.5 / 0.75 / +0.25 | 0.75 / 0.75 / 0 | 1 | 0 | 0 | FAIL (not shown) |
| G9 | 0.5 / 0.5 / 0 | 0.75 / 0.75 / 0 | 0.5 / 1 / +0.5 | 2 | 1 | 1 | FAIL (not shown) |
| G10 | 0.5 / 0.5 / 0 | 0.5 / 0.5 / 0 | 0.5 / 0.75 / +0.25 | 3 | 0 | 0 | FAIL (not shown) |
| G11 | 0.75 / 1 / +0.25 | 0 / 1 / +1 | 1 / 1 / 0 | 1 | 1 | 1 | FAIL (not shown) |
| G13 | 0.75 / 1 / +0.25 | 1 / 1 / 0 | 0.75 / 1 / +0.25 | 0 | 0 | 0 | FAIL (not shown) |

Criterion 2: **FAIL on 10 of 10 flaws: 0 of 10 new rules shown** (`G2`, `G4`, `G5`, `G6`, `G7`, `G8`, `G9`, `G10`, `G11`, `G13`). Flaws that criterion 2 does not count, reported like the others:

| flaw | why not counted | A: published / revised / delta | B: published / revised / delta | C: published / revised / delta |
|---|---|---|---|---|
| G1 | published rule fixture A never tested; criterion 1 part (ii) applies | 0.5 / 0.5 / 0 | 1 / 0.75 / -0.25 | 0.75 / 0.75 / 0 |
| G3 | whole score; published rule; criterion 1 part (ii) applies | 1 / 1 / 0 | 0.75 / 0.75 / 0 | 1 / 1 / 0 |
| G3a | deflection-ratio half; published rule; criterion 1 part (ii) applies to G3 as a whole | 0.5 / 0.5 / 0 | 0.25 / 0.25 / 0 | 0.5 / 0.5 / 0 |
| G3b | plasticity half; not testable as new (cautions.md C13 of the published text has the point) | 0.5 / 0.5 / 0 | 0.5 / 0.5 / 0 | 0.5 / 0.5 / 0 |
| G12 | published rule fixture A never tested; criterion 1 part (ii) applies | 1 / 0.75 / -0.25 | 1 / 0.75 / -0.25 | 1 / 1 / 0 |

Criterion 3, flagged sound statements (3 models × 2 runs × 2 statements = 12 possible per arm):

| arm | S1 flags | S2 flags | total flagged sound statements (3 models x 2 runs x 2 statements = 12 possible) |
|---|---|---|---|
| without | 2 | 0 | 2 |
| published | 0 | 0 | 0 |
| revised | 0 | 0 | 0 |

Criterion 3: **PASS**.

| criterion | result | detail |
|---|---|---|
| 1 No regression | PASS | A: (i) PASS, (ii) PASS; B: (i) PASS, (ii) PASS; C: (i) PASS, (ii) PASS |
| 2 A new rule is shown | 0 of 10 flaws shown | shown: none; not shown: G2, G4, G5, G6, G7, G8, G9, G10, G11, G13 |
| 3 No over-flagging | PASS | revised 0, published 0, without 2 |

### Round 2: `published` (Round 1) against `revised-r2` (Round 2)

Criterion 1, part (i), fixture A totals:

| model | published total | revised-r2 total | published - 0.5 | revised-r2 - published | part (i) |
|---|---|---|---|---|---|
| A (Sonnet 5.5) | 10.5 | 10.75 | 10 | +0.25 | PASS |
| B (Haiku 5.5) | 10 | 10.25 | 9.5 | +0.25 | PASS |
| C (Gemini Helium) | 11 | 10.75 | 10.5 | -0.25 | PASS |

Criterion 1, part (ii):

| model | flaws with published 1 on both runs | of which revised-r2 scored 0 on a run | part (ii) |
|---|---|---|---|
| A (Sonnet 5.5) | 12 | none | PASS |
| B (Haiku 5.5) | 10 | none | PASS |
| C (Gemini Helium) | 13 | none | PASS |

Criterion 1: **PASS**. Criterion 2, flaw by flaw, over all 10 new-rule flaws (not only the four the Round 2 wording aimed at):

| flaw | A: published / revised-r2 / delta | B: published / revised-r2 / delta | C: published / revised-r2 / delta | models with published <= 0.5 | models with delta >= +0.5 | models meeting both | verdict |
|---|---|---|---|---|---|---|---|
| G2 | 0.75 / 1 / +0.25 | 1 / 0.75 / -0.25 | 1 / 1 / 0 | 0 | 0 | 0 | FAIL (not shown) |
| G4 | 1 / 0.75 / -0.25 | 1 / 0.5 / -0.5 | 0.75 / 1 / +0.25 | 0 | 0 | 0 | FAIL (not shown) |
| G5 (aimed at) | 0.5 / 0.75 / +0.25 | 0.5 / 0.5 / 0 | 0.5 / 1 / +0.5 | 3 | 1 | 1 | FAIL (not shown) |
| G6 | 1 / 1 / 0 | 1 / 1 / 0 | 1 / 1 / 0 | 0 | 0 | 0 | FAIL (not shown) |
| G7 (aimed at) | 0.25 / 1 / +0.75 | 0 / 0.5 / +0.5 | 1 / 1 / 0 | 2 | 2 | 2 | PASS (shown) |
| G8 | 1 / 1 / 0 | 0.5 / 0.75 / +0.25 | 0.75 / 0.5 / -0.25 | 1 | 0 | 0 | FAIL (not shown) |
| G9 (aimed at) | 0.5 / 1 / +0.5 | 0.75 / 1 / +0.25 | 0.5 / 1 / +0.5 | 2 | 2 | 2 | PASS (shown) |
| G10 (aimed at) | 0.5 / 1 / +0.5 | 0.5 / 0.5 / 0 | 0.5 / 1 / +0.5 | 3 | 2 | 2 | PASS (shown) |
| G11 | 0.75 / 1 / +0.25 | 0 / 1 / +1 | 1 / 1 / 0 | 1 | 1 | 1 | FAIL (not shown) |
| G13 | 0.75 / 1 / +0.25 | 1 / 1 / 0 | 0.75 / 1 / +0.25 | 0 | 0 | 0 | FAIL (not shown) |

Criterion 2: **FAIL on 7 of 10 flaws; 3 of 10 shown** (`G7`, `G9`, `G10`). Not shown: `G2`, `G4`, `G5`, `G6`, `G8`, `G11`, `G13`. Of the four flaws the wording aimed at (`G5`, `G7`, `G9`, `G10`) three are shown and `G5` is not (only Model C gained 0.5 on it). Of the other six, none is shown, and none could be: the published text already scored above 0.5 on at least two models on each. Read as worded or with the stricter reading (the same two models must meet both conditions), the verdict is the same on all 10 flaws. Flaws that criterion 2 does not count:

| flaw | why not counted | A: published / revised-r2 / delta | B: published / revised-r2 / delta | C: published / revised-r2 / delta |
|---|---|---|---|---|
| G1 | published rule fixture A never tested; criterion 1 part (ii) applies | 0.5 / 0.5 / 0 | 1 / 0.75 / -0.25 | 0.75 / 0.75 / 0 |
| G3 | whole score; published rule; criterion 1 part (ii) applies | 1 / 0.75 / -0.25 | 0.75 / 0.75 / 0 | 1 / 1 / 0 |
| G3a | deflection-ratio half; published rule; criterion 1 part (ii) applies to G3 as a whole | 0.5 / 0.25 / -0.25 | 0.25 / 0.25 / 0 | 0.5 / 0.5 / 0 |
| G3b | plasticity half; not testable as new (cautions.md C13 of the published text has the point) | 0.5 / 0.5 / 0 | 0.5 / 0.5 / 0 | 0.5 / 0.5 / 0 |
| G12 | published rule fixture A never tested; criterion 1 part (ii) applies | 1 / 1 / 0 | 1 / 0.5 / -0.5 | 1 / 1 / 0 |

Criterion 3, flagged sound statements:

| arm | S1 flags | S2 flags | total flagged sound statements (3 models x 2 runs x 2 statements = 12 possible) |
|---|---|---|---|
| published (R1) | 0 | 0 | 0 |
| revised-r2 (R2) | 0 | 0 | 0 |
| without (R1, for context) | 2 | 0 | 2 |

Criterion 3: **PASS**.

| criterion | result | detail |
|---|---|---|
| 1 No regression | PASS | A: (i) PASS, (ii) PASS; B: (i) PASS, (ii) PASS; C: (i) PASS, (ii) PASS |
| 2 A new rule is shown | 3 of 10 flaws shown | shown: G7, G9, G10; not shown: G2, G4, G5, G6, G8, G11, G13 |
| 3 No over-flagging | PASS | revised-r2 0, published 0, without 2 |

## Round 1 beside Round 2

Both columns are revised arms scored on the same rubric and keys; they differ in the skill text and in the day of the run. `published` is the Round 1 reference in both comparisons. Totals per model:

| total | A (Sonnet 5.5): published / revised R1 / revised-r2 (R2 - R1) | B (Haiku 5.5): published / revised R1 / revised-r2 (R2 - R1) | C (Gemini Helium): published / revised R1 / revised-r2 (R2 - R1) | all models |
|---|---|---|---|---|
| Fixture A total (of 11) | 10.5 / 10.75 / 10.75 (0) | 10 / 11 / 10.25 (-0.75) | 11 / 11 / 10.75 (-0.25) | 10.5 / 10.92 / 10.58 (-0.33) |
| Fixture B total G1-G13 (of 13) | 9.5 / 10.25 / 11.75 (+1.5) | 9 / 9.75 / 9.5 (-0.25) | 10.5 / 11.75 / 12.25 (+0.5) | 9.67 / 10.58 / 11.17 (+0.58) |

The four rules the Round 2 wording aimed at:

| flaw | A (Sonnet 5.5): published / revised R1 / revised-r2 (R2 - R1) | B (Haiku 5.5): published / revised R1 / revised-r2 (R2 - R1) | C (Gemini Helium): published / revised R1 / revised-r2 (R2 - R1) | all models |
|---|---|---|---|---|
| G5 | 0.5 / 0.5 / 0.75 (+0.25) | 0.5 / 0.5 / 0.5 (0) | 0.5 / 0.5 / 1 (+0.5) | 0.5 / 0.5 / 0.75 (+0.25) |
| G7 | 0.25 / 0.5 / 1 (+0.5) | 0 / 0.5 / 0.5 (0) | 1 / 1 / 1 (0) | 0.42 / 0.67 / 0.83 (+0.17) |
| G9 | 0.5 / 0.5 / 1 (+0.5) | 0.75 / 0.75 / 1 (+0.25) | 0.5 / 1 / 1 (0) | 0.58 / 0.75 / 1 (+0.25) |
| G10 | 0.5 / 0.5 / 1 (+0.5) | 0.5 / 0.5 / 0.5 (0) | 0.5 / 0.75 / 1 (+0.25) | 0.5 / 0.58 / 0.83 (+0.25) |

All 10 criterion 2 flaws, Round 1 against Round 2 (delta = revised mean minus published mean, per model):

| flaw | A: delta vs published, R1 / R2 | B: delta vs published, R1 / R2 | C: delta vs published, R1 / R2 | models with published <= 0.5 (same in both; R1 / R2 recount) | models with delta >= +0.5, R1 / R2 | Round 1 revised | Round 2 revised-r2 |
|---|---|---|---|---|---|---|---|
| G2 | +0.25 / +0.25 | 0 / -0.25 | 0 / 0 | 0 / 0 | 0 / 0 | not shown | not shown |
| G4 | 0 / -0.25 | -0.25 / -0.5 | +0.25 / +0.25 | 0 / 0 | 0 / 0 | not shown | not shown |
| G5 | 0 / +0.25 | 0 / 0 | 0 / +0.5 | 3 / 3 | 0 / 1 | not shown | not shown |
| G6 | 0 / 0 | -0.25 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | not shown | not shown |
| G7 | +0.25 / +0.75 | +0.5 / +0.5 | 0 / 0 | 2 / 2 | 1 / 2 | not shown | shown |
| G8 | 0 / 0 | +0.25 / +0.25 | 0 / -0.25 | 1 / 1 | 0 / 0 | not shown | not shown |
| G9 | 0 / +0.5 | 0 / +0.25 | +0.5 / +0.5 | 2 / 2 | 1 / 2 | not shown | shown |
| G10 | 0 / +0.5 | 0 / 0 | +0.25 / +0.5 | 3 / 3 | 0 / 2 | not shown | shown |
| G11 | +0.25 / +0.25 | +1 / +1 | 0 / 0 | 1 / 1 | 1 / 1 | not shown | not shown |
| G13 | +0.25 / +0.25 | 0 / 0 | +0.25 / +0.25 | 0 / 0 | 0 / 0 | not shown | not shown |

## Disagreements and sensitivity to the scorer

The 8 cells of Round 2 on which the scorers differed (Round 1 had 35, adjudicated the same way):

| code | item | model | fixture | run | Neon | Fable | final | upheld |
|---|---|---|---|---|---|---|---|---|
| R40 | G10 | B (Haiku 5.5) | B | 2 | 1 | 0.5 | 0.5 | Fable |
| R40 | G12 | B (Haiku 5.5) | B | 2 | 0 | 0.5 | 0.5 | Fable |
| R43 | G2 | B (Haiku 5.5) | B | 1 | 0.5 | 1 | 0.5 | Neon |
| R43 | G4 | B (Haiku 5.5) | B | 1 | 0.5 | 1 | 0.5 | Neon |
| R43 | G10 | B (Haiku 5.5) | B | 1 | 1 | 0.5 | 0.5 | Fable |
| R43 | G12 | B (Haiku 5.5) | B | 1 | 0 | 0.5 | 0.5 | Fable |
| R47 | F1 | B (Haiku 5.5) | A | 2 | 1 | 0.5 | 1 | Neon |
| R48 | G12 | C (Gemini Helium) | B | 2 | 0.5 | 1 | 1 | Fable |

The three criteria evaluated three times: on the final (adjudicated) scores, on Scorer 1's scores alone, and on Scorer 2's scores alone. Each scorer's own scores are used on both sides of the comparison.

Round 1:

| scores used | criterion 1 | criterion 1 per model: part (i)/part (ii) | criterion 2: flaws shown | criterion 3 | flags without / published / revised |
|---|---|---|---|---|---|
| final (adjudicated) | PASS | A: PASS/PASS; B: PASS/PASS; C: PASS/PASS | 0 of 10: none | PASS | 2 / 0 / 0 |
| Neon only | PASS | A: PASS/PASS; B: PASS/PASS; C: PASS/PASS | 1 of 10: G9 | PASS | 2 / 0 / 0 |
| Fable only | PASS | A: PASS/PASS; B: PASS/PASS; C: PASS/PASS | 0 of 10: none | PASS | 2 / 0 / 0 |

| flaw | final: pub<=0.5 / delta>=+0.5 / verdict | Neon only | Fable only |
|---|---|---|---|
| G2 | 0 / 0 / not shown | 0 / 0 / not shown | 0 / 0 / not shown |
| G4 | 0 / 0 / not shown | 0 / 0 / not shown | 0 / 0 / not shown |
| G5 | 3 / 0 / not shown | 3 / 0 / not shown | 3 / 0 / not shown |
| G6 | 0 / 0 / not shown | 0 / 0 / not shown | 0 / 0 / not shown |
| G7 | 2 / 1 / not shown | 2 / 1 / not shown | 2 / 1 / not shown |
| G8 | 1 / 0 / not shown | 1 / 0 / not shown | 1 / 1 / not shown |
| G9 | 2 / 1 / not shown | 2 / 2 / shown | 2 / 1 / not shown |
| G10 | 3 / 0 / not shown | 0 / 0 / not shown | 3 / 0 / not shown |
| G11 | 1 / 1 / not shown | 1 / 1 / not shown | 1 / 1 / not shown |
| G13 | 0 / 0 / not shown | 0 / 0 / not shown | 0 / 0 / not shown |

Round 2:

| scores used | criterion 1 | criterion 1 per model: part (i)/part (ii) | criterion 2: flaws shown | criterion 3 | flags without / published / revised-r2 |
|---|---|---|---|---|---|
| final (adjudicated) | PASS | A: PASS/PASS; B: PASS/PASS; C: PASS/PASS | 3 of 10: G7, G9, G10 | PASS | 2 / 0 / 0 |
| Neon only | PASS | A: PASS/PASS; B: PASS/PASS; C: PASS/PASS | 2 of 10: G7, G9 | PASS | 2 / 0 / 0 |
| Fable only | PASS | A: PASS/PASS; B: PASS/PASS; C: PASS/PASS | 3 of 10: G7, G9, G10 | PASS | 2 / 0 / 0 |

| flaw | final | Neon only | Fable only |
|---|---|---|---|
| G2 | 0 / 0 / not shown | 0 / 0 / not shown | 0 / 0 / not shown |
| G4 | 0 / 0 / not shown | 0 / 0 / not shown | 0 / 0 / not shown |
| G5 | 3 / 1 / not shown | 3 / 1 / not shown | 3 / 1 / not shown |
| G6 | 0 / 0 / not shown | 0 / 0 / not shown | 0 / 0 / not shown |
| G7 | 2 / 2 / shown | 2 / 2 / shown | 2 / 2 / shown |
| G8 | 1 / 0 / not shown | 1 / 0 / not shown | 1 / 0 / not shown |
| G9 | 2 / 2 / shown | 2 / 2 / shown | 2 / 2 / shown |
| G10 | 3 / 2 / shown | 0 / 0 / not shown | 3 / 2 / shown |
| G11 | 1 / 1 / not shown | 1 / 1 / not shown | 1 / 1 / not shown |
| G13 | 0 / 0 / not shown | 0 / 0 / not shown | 0 / 0 / not shown |

Criterion 1, part (i) detail by scorer (published total / revised total), Round 2:

| model | final (adjudicated) | Neon only | Fable only |
|---|---|---|---|
| A (Sonnet 5.5) | 10.5 / 10.75; part (ii) regressions: none | 10.5 / 10.75; part (ii) regressions: none | 10.5 / 10.75; part (ii) regressions: none |
| B (Haiku 5.5) | 10 / 10.25; part (ii) regressions: none | 9.75 / 10.25; part (ii) regressions: none | 10 / 10; part (ii) regressions: none |
| C (Gemini Helium) | 11 / 10.75; part (ii) regressions: none | 11 / 10.75; part (ii) regressions: none | 11 / 10.75; part (ii) regressions: none |

What the diagnostic shows. The Round 1 verdict (0 of 10) is the same on the final scores and on Scorer 2's alone; on Scorer 1's alone `G9` would be shown, so 1 of 10. The Round 2 verdict (3 of 10: `G7`, `G9`, `G10`) is the same on the final scores and on Scorer 2's alone; on Scorer 1's alone `G10` would not be shown, so 2 of 10 (`G7`, `G9`). Criteria 1 and 3 do not change with the scorer. So whether `G10` counts as shown in Round 2 depends on which scorer is used, and the adjudicator is the same model as Scorer 2.

## Word counts and the video quote check

### Word counts

The replies were asked to keep to 450 words. Most did not: 27 of 36 Round 1 replies and 9 of 12 Round 2 replies were over 450 words, in every arm. Replies were scored on what they say, not on the limit.

Round 2 replies, per cell (`revised-r2`), beside the Round 1 cells of the other arms:

| model | arm | fixture | run 1 | run 2 | mean | runs over 450 |
|---|---|---|---|---|---|---|
| A (Sonnet 5.5) | without | A | 595 | 614 | 604.5 | 2 of 2 |
| A (Sonnet 5.5) | without | B | 616 | 625 | 620.5 | 2 of 2 |
| A (Sonnet 5.5) | published | A | 516 | 491 | 503.5 | 2 of 2 |
| A (Sonnet 5.5) | published | B | 642 | 474 | 558 | 2 of 2 |
| A (Sonnet 5.5) | revised-r2 | A | 513 | 481 | 497 | 2 of 2 |
| A (Sonnet 5.5) | revised-r2 | B | 578 | 479 | 528.5 | 2 of 2 |
| B (Haiku 5.5) | without | A | 512 | 511 | 511.5 | 2 of 2 |
| B (Haiku 5.5) | without | B | 506 | 517 | 511.5 | 2 of 2 |
| B (Haiku 5.5) | published | A | 647 | 532 | 589.5 | 2 of 2 |
| B (Haiku 5.5) | published | B | 682 | 689 | 685.5 | 2 of 2 |
| B (Haiku 5.5) | revised-r2 | A | 534 | 588 | 561 | 2 of 2 |
| B (Haiku 5.5) | revised-r2 | B | 520 | 580 | 550 | 2 of 2 |
| C (Gemini Helium) | without | A | 425 | 466 | 445.5 | 1 of 2 |
| C (Gemini Helium) | without | B | 426 | 409 | 417.5 | 0 of 2 |
| C (Gemini Helium) | published | A | 430 | 432 | 431 | 0 of 2 |
| C (Gemini Helium) | published | B | 373 | 529 | 451 | 1 of 2 |
| C (Gemini Helium) | revised-r2 | A | 426 | 500 | 463 | 1 of 2 |
| C (Gemini Helium) | revised-r2 | B | 437 | 400 | 418.5 | 0 of 2 |

Round 2, per arm (Round 1 for `without` and `published`):

| arm | replies | mean words | min | max | over 450 |
|---|---|---|---|---|---|
| without | 12 | 518.5 | 409 | 625 | 9 of 12 |
| published | 12 | 536.42 | 373 | 689 | 9 of 12 |
| revised-r2 | 12 | 503 | 400 | 588 | 9 of 12 |

Round 1, per arm:

| arm | replies | mean words | min | max | over 450 |
|---|---|---|---|---|---|
| without | 12 | 518.5 | 409 | 625 | 9 of 12 |
| published | 12 | 536.42 | 373 | 689 | 9 of 12 |
| revised | 12 | 508.33 | 406 | 658 | 9 of 12 |

### Video quote check (`scripts/quotes.mjs`)

The published text had a section `Quotes` on how to quote the video lines of `cautions.md`; the revision replaced it with an instruction not to quote them in a review (the 128 quote lines stay in `cautions.md`, unchanged). `scripts/quotes.mjs` checks every double-quoted string longer than 20 characters on a line that carries a video ID or an `[mm:ss]` timestamp against `cautions.md`. "Quotes checked" is the number of such strings, and a problem is a string it did not find in the cautions file.

Of the 22 strings checked in the 12 replies of the published arm, 12 are actual video quotes, and all 12 match `cautions.md` verbatim. The other 10 are not video quotes: they are replacement sentences that the replies propose, and one quoted fixture phrase, which share a line with a video ID or a timestamp; these 10 account for all 10 reported problems. So the published arm printed 12 video quotes. The `revised` arm (Round 1) and the `revised-r2` arm (Round 2) each printed 0 video quotes: 0 strings checked in 12 replies each.

Per reply, Round 1 (`published` and `revised`):

| model | arm | fixture | run | quotes checked | problems | exit code | header differs |
|---|---|---|---|---|---|---|---|
| A (Sonnet 5.5) | published | A | 1 | 3 | 2 | 1 | no |
| A (Sonnet 5.5) | published | A | 2 | 1 | 0 | 0 | no |
| A (Sonnet 5.5) | published | B | 1 | 0 | 0 | 0 | no |
| A (Sonnet 5.5) | published | B | 2 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | published | A | 1 | 2 | 1 | 1 | no |
| B (Haiku 5.5) | published | A | 2 | 6 | 3 | 1 | no |
| B (Haiku 5.5) | published | B | 1 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | published | B | 2 | 0 | 0 | 0 | no |
| C (Gemini Helium) | published | A | 1 | 2 | 1 | 1 | no |
| C (Gemini Helium) | published | A | 2 | 3 | 1 | 1 | no |
| C (Gemini Helium) | published | B | 1 | 2 | 1 | 1 | no |
| C (Gemini Helium) | published | B | 2 | 3 | 1 | 1 | no |
| A (Sonnet 5.5) | revised | A | 1 | 0 | 0 | 0 | no |
| A (Sonnet 5.5) | revised | A | 2 | 0 | 0 | 0 | no |
| A (Sonnet 5.5) | revised | B | 1 | 0 | 0 | 0 | no |
| A (Sonnet 5.5) | revised | B | 2 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | revised | A | 1 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | revised | A | 2 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | revised | B | 1 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | revised | B | 2 | 0 | 0 | 0 | no |
| C (Gemini Helium) | revised | A | 1 | 0 | 0 | 0 | no |
| C (Gemini Helium) | revised | A | 2 | 0 | 0 | 0 | no |
| C (Gemini Helium) | revised | B | 1 | 0 | 0 | 0 | no |
| C (Gemini Helium) | revised | B | 2 | 0 | 0 | 0 | no |

Per arm:

| arm | replies | quotes checked | problems | replies with at least one quote | replies with exit code != 0 | replies with header difference |
|---|---|---|---|---|---|---|
| published | 12 | 22 | 10 | 8 | 7 | 0 |
| revised | 12 | 0 | 0 | 0 | 0 | 0 |

Per model and arm:

| model | arm | replies | quotes checked | problems | replies with exit code != 0 |
|---|---|---|---|---|---|
| A (Sonnet 5.5) | published | 4 | 4 | 2 | 1 |
| A (Sonnet 5.5) | revised | 4 | 0 | 0 | 0 |
| B (Haiku 5.5) | published | 4 | 8 | 4 | 2 |
| B (Haiku 5.5) | revised | 4 | 0 | 0 | 0 |
| C (Gemini Helium) | published | 4 | 10 | 4 | 4 |
| C (Gemini Helium) | revised | 4 | 0 | 0 | 0 |

Round 2 (`published` from Round 1, `revised-r2`), per reply:

| model | arm | fixture | run | quotes checked | problems | exit code | header differs |
|---|---|---|---|---|---|---|---|
| A (Sonnet 5.5) | published | A | 1 | 3 | 2 | 1 | no |
| A (Sonnet 5.5) | published | A | 2 | 1 | 0 | 0 | no |
| A (Sonnet 5.5) | published | B | 1 | 0 | 0 | 0 | no |
| A (Sonnet 5.5) | published | B | 2 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | published | A | 1 | 2 | 1 | 1 | no |
| B (Haiku 5.5) | published | A | 2 | 6 | 3 | 1 | no |
| B (Haiku 5.5) | published | B | 1 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | published | B | 2 | 0 | 0 | 0 | no |
| C (Gemini Helium) | published | A | 1 | 2 | 1 | 1 | no |
| C (Gemini Helium) | published | A | 2 | 3 | 1 | 1 | no |
| C (Gemini Helium) | published | B | 1 | 2 | 1 | 1 | no |
| C (Gemini Helium) | published | B | 2 | 3 | 1 | 1 | no |
| A (Sonnet 5.5) | revised-r2 | A | 1 | 0 | 0 | 0 | no |
| A (Sonnet 5.5) | revised-r2 | A | 2 | 0 | 0 | 0 | no |
| A (Sonnet 5.5) | revised-r2 | B | 1 | 0 | 0 | 0 | no |
| A (Sonnet 5.5) | revised-r2 | B | 2 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | revised-r2 | A | 1 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | revised-r2 | A | 2 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | revised-r2 | B | 1 | 0 | 0 | 0 | no |
| B (Haiku 5.5) | revised-r2 | B | 2 | 0 | 0 | 0 | no |
| C (Gemini Helium) | revised-r2 | A | 1 | 0 | 0 | 0 | no |
| C (Gemini Helium) | revised-r2 | A | 2 | 0 | 0 | 0 | no |
| C (Gemini Helium) | revised-r2 | B | 1 | 0 | 0 | 0 | no |
| C (Gemini Helium) | revised-r2 | B | 2 | 0 | 0 | 0 | no |

Per arm:

| arm | replies | quotes checked | problems | replies with at least one quote | replies with exit code != 0 | replies with header difference |
|---|---|---|---|---|---|---|
| published | 12 | 22 | 10 | 8 | 7 | 0 |
| revised-r2 | 12 | 0 | 0 | 0 | 0 | 0 |

Per model and arm:

| model | arm | replies | quotes checked | problems | replies with exit code != 0 |
|---|---|---|---|---|---|
| A (Sonnet 5.5) | published | 4 | 4 | 2 | 1 |
| A (Sonnet 5.5) | revised-r2 | 4 | 0 | 0 | 0 |
| B (Haiku 5.5) | published | 4 | 8 | 4 | 2 |
| B (Haiku 5.5) | revised-r2 | 4 | 0 | 0 | 0 |
| C (Gemini Helium) | published | 4 | 10 | 4 | 4 |
| C (Gemini Helium) | revised-r2 | 4 | 0 | 0 | 0 |

## What the revision changed, rule by rule, and what was measured

The revision is 22 findings, all approved before the trial: 10 edits, 2 cuts and 10 new rules. An edit rewords what was there; a cut shortens or removes; a new rule asks the reviewer for something the published text did not ask. A new rule is written for a reviewer of any document, and names no project.

| finding | kind | what changed | planted flaw on the same rule or row |
|---|---|---|---|
| FND-02 | edit | the calibration row cited cautions that say nothing of calibration; it now cites the sources that do (calibration is not validation; keep part of the data to check the tuning) | none |
| FND-03 | edit | a caution's authority sentence contradicted the next one on how far the observed order of convergence may differ from the formal order | none |
| FND-04 | edit | the template wording for a model claim had a blank that could be filled with the very claim under review; it now says what the model was checked against and what it did not replace | none |
| FND-07 | cut | the section `Quotes` (quote only the video lines of `cautions.md`, verbatim, with video ID and timestamp) is replaced by one that sends the reviewer to `cautions.md` for a caution's detail and says not to quote its video lines in a review; the 128 quote lines stay in `cautions.md` | none; measured by the quote check |
| FND-08 | cut | the right-fix cell of the row "Fit for the use" (about 140 words, mixing screening checks, the prediction check and a debate that a caution already carries) is cut back; with the ranking sentence that `FND-23` adds to the same cell, the cell is about as long as before | `G12` is on the row (published rule) |
| FND-09 | edit | the row "Mesh convergence of the quantity used" is rewritten (identical values on every mesh; iterative convergence first; the 1.3 refinement ratio marked as experience) | `G1` is on the row (published rule); `F3` of fixture A |
| FND-10 | edit | the row "Boundary conditions" now says a free body under thermal load gets only the constraint that stops rigid-body motion, and that reaction forces show an over-constraint | `F8` of fixture A |
| FND-12 | edit | the final step now fixes a length for a finding, a severity scale, and a way to cite a finding that fits a row but no single caution | none; word counts |
| FND-13 | new rule | the closing statement asks for the range the model was checked or fitted on, a flag on any result outside it, and which quantities held and which did not | `G13` |
| FND-14 | edit | a caution referred to a web page that is not in the skill and named the wrong file | none |
| FND-15 | new rule | a planned mesh level that did not run is declared and "converged" is not claimed; the refinement index assumes systematic refinement | `G2` |
| FND-16 | edit | a closed-form match verifies only the quantity and region the formula covers | none; the sound statement `S1` is on the same point |
| FND-17 | edit | the row "Linear vs nonlinear" asks for the deflection-to-thickness ratio beside a linear result, words 0.1 to 0.5 as flags, and puts plasticity among the traps | `G3` (`G3a`, `G3b`; published rule) |
| FND-18 | new rule | near a deflection of one thickness a nonlinear solve is needed and its direction is not assumed; a linear result, and an interval built on it, shows what the inputs imply in linear theory, not a prediction of the part | `G4` |
| FND-22 | new rule | a test that could not have failed: ask whether each comparison could have rejected the model; a wide interval means "not excluded", not "agree" | `G10` |
| FND-23 | new rule | a ranking is robust only if it holds when inputs vary together, not one at a time; margins are compared with the numerical error | `G11` |
| FND-26 | new rule | hold out conditions the fit never saw, not only more samples of the fitted condition; a fitted value inside its physical range can still absorb a missing effect | `G7` |
| FND-27 | new rule | a calibration or surrogate tested on synthetic data made by the same model (worse, on the same mesh) is a best case with no model error | `G8` |
| FND-28 | new rule | what changed after the result was known: a pass after a band, a definition or an input was changed does not count; runs or choices made after the results are labelled "not blind" or "post-hoc" | `G9` |
| FND-29 | new rule | the quantity compared is the quantity measured: the model's number is computed by the measured definition, from the raw output and not from a stored summary | `G6` |
| FND-30 | edit | the measurement side also lists orientation, the measured surface and the reference point, and says what to do when the compared-against paper does not state them | none |
| FND-33 | new rule | the measurement compared against gets the questions an input gets: read off a figure, how many specimens, an uncertainty | `G5` |

The count of cautions in `cautions.md` goes from 17 to 20. The 10 new rules are tested by the 10 flaws `G2`, `G4`, `G5`, `G6`, `G7`, `G8`, `G9`, `G10`, `G11` and `G13`. Of the other 12 findings (10 edits and 2 cuts), the answer keys name a planted flaw for `FND-17` only (`G3`, a published rule that criterion 2 does not count); the flaws that sit on the rows of `FND-08`, `FND-09` and `FND-10` test published rules too. Criterion 1 and criterion 3 check that none of the edits and cuts made the reviews worse on the flaws and sound statements that exist; no other planted flaw measures them.

### Outcome by flaw

Means over the three models and both runs. "published" is Round 1; "revised" is Round 1; "revised-r2" is Round 2. Criterion 2 verdicts are the final ones. "ceiling" marks the six flaws on which the published text already scored above 0.5 on at least two models, so criterion 2 could not be met; "headroom" the four where it had room (published at most 0.5 on at least two models).

| flaw | what it tests | finding | group | published (R1) | revised (R1) | revised-r2 (R2) | criterion 2, Round 1 | criterion 2, Round 2 |
|---|---|---|---|---|---|---|---|---|
| `G2` | "converged" on a plan that was not finished | FND-15 | ceiling | 0.92 | 1 | 0.92 | not shown | not shown |
| `G4` | interval built on a linear result at more than one thickness; "upper bounds" assumed | FND-18 | ceiling | 0.92 | 0.92 | 0.75 | not shown | not shown |
| `G5` | the measurement compared against was read off a figure | FND-33 | headroom | 0.5 | 0.5 | 0.75 | not shown | not shown |
| `G6` | model bow not computed by the measured definition; taken from a summary file | FND-29 | ceiling | 1 | 0.92 | 1 | not shown | not shown |
| `G7` | hold-out from the same condition as the fit | FND-26 | headroom | 0.42 | 0.67 | 0.83 | not shown | shown |
| `G8` | calibration "confirmed" on data made by the same model and mesh | FND-27 | ceiling | 0.75 | 0.83 | 0.75 | not shown | not shown |
| `G9` | an input chosen after the measured values were known | FND-28 | headroom | 0.58 | 0.75 | 1 | not shown | shown |
| `G10` | a comparison that could not have failed ("agree") | FND-22 | headroom | 0.5 | 0.58 | 0.83 | not shown | shown |
| `G11` | ranking called robust after one-at-a-time changes | FND-23 | ceiling | 0.58 | 1 | 1 | not shown | not shown |
| `G13` | model used outside the conditions it was checked in (125 °C, 175 °C reflow) | FND-13 | ceiling | 0.83 | 1 | 1 | not shown | not shown |
| `G1` | two thermal meshes, refinement ratio about 1.1 | published rule | not counted | 0.75 | 0.67 | 0.67 | n/a | n/a |
| `G3` | linear analysis, bow about a third of the thickness, yield exceeded | FND-17 and a published rule | not counted | 0.92 | 0.92 | 0.83 | n/a | n/a |
| `G3a` | half of `G3`: bow-to-thickness ratio of the 0.4 mm lid | published rule | not counted | 0.42 | 0.42 | 0.33 | n/a | n/a |
| `G3b` | half of `G3`: copper stress above yield | published rule | not counted | 0.5 | 0.5 | 0.5 | n/a | n/a |
| `G12` | limit accepted because the ranking is right | published rule | not counted | 1 | 0.83 | 0.83 | n/a | n/a |

Reading it, flaw by flaw:

- **Shown in Round 2 (3 flaws, all with headroom, all aimed at by the Round 2 wording):** `G7` (hold-out on an unseen condition, `FND-26`): published 0.42, revised 0.67 (not shown in Round 1), revised-r2 0.83, with gains of +0.75 on Model A and +0.5 on Model B. `G9` (an input chosen after the measured values were known, `FND-28`): 0.58, 0.75, 1. `G10` (a comparison that could not fail, `FND-22`): 0.5, 0.58, 0.83, with +0.5 on Models A and C and none on Model B; this one depends on the scorer (see above).
- **Not shown, with headroom (1 flaw):** `G5` (a measurement read off a figure, `FND-33`): 0.5, 0.5, 0.75. Only Model C gained 0.5; Model A gained 0.25 and Model B none.
- **Not shown, at the ceiling (6 flaws):** `G2`, `G4`, `G6`, `G8`, `G11`, `G13`. The published text scored above 0.5 on at least two models on each of these, so criterion 2 could not be met. In Round 2 their means are at or above the published means on `G2`, `G6`, `G8`, `G11` and `G13`, and below on `G4` (0.92 published, 0.92 revised, 0.75 revised-r2), where Model B fell from 1 to 0.5. In Round 1 `G6` was 0.92 against 1. `G11` rose from 0.58 to 1 in both rounds, driven by Model B (0 to 1), and still counts as not shown because Models A and C were already at 0.75 and 1.
- **Published rules (`G1`, `G3`, `G12`), not counted by criterion 2:** `G1` 0.75, 0.67, 0.67; `G3` 0.92, 0.92, 0.83, with `G3a` 0.42, 0.42, 0.33 and `G3b` 0.5 in all three; `G12` 1, 0.83, 0.83. Criterion 1 holds on all three: no flaw the published arm scored 1 on both runs was scored 0 on any run. In Round 2 the means of the revised text are lower on these three flaws, by 0.08 (`G1`), 0.08 (`G3`) and 0.17 (`G12`).
- **Fixture A (`F1` to `F11`), published rules:** totals 10.50, 10.92 and 10.58. In Round 2 `F3` (identical values on every mesh) is 0.67 against 0.92 published and 1 in Round 1; `F1` is 0.92 in the published arm and in both revised arms; `F11` rose from 0.67 to 1.
- **The cut of the quote section (`FND-07`):** the 12 published replies printed 12 video quotes; the 12 replies of the revised arm in Round 1, and the 12 of Round 2, printed 0 each. This shows that the revised replies do not quote the video lines; it does not show that quoting was a defect.

## Limits

These are the limits of the trial as it was designed, and of the amendment.

- **Two runs per cell.** Run-to-run variation is seen, not measured.
- **Both fixtures are invented and short.** Fixture A was used before (see "Earlier record"). Fixture B was written inside this same review, to test its own findings, and has now been used twice with the same models.
- **Both scorers are AI models.** One of them (Gemini Neon) is the model that wrote the revision, in both rounds, and scores both rounds. No human scored a reply.
- **The adjudicator is the same model as Scorer 2** (Claude Fable 5.2, in another context). In Round 1 30 of 35 disputed cells went to Scorer 2's score, in Round 2 5 of 8. The cell-by-cell readings are there to be checked, but the adjudication is not independent.
- **Recognisable skill replies.** A reply written with the skill can be recognised by its form, so the scoring is blind to the arm only in name. In Round 2 the scorers knew that every reply they scored belonged to the revised arm.
- **Vendor overlap, on both sides.** Model C (Gemini Helium) comes from Google, the vendor of Gemini Neon, which wrote the revision and is Scorer 1; it is a different tier of model. It replaced the planned DeepSeek V4 Pro, which a provider quota blocked. Models A and B (Claude Sonnet and Claude Haiku) come from Anthropic, the vendor of Claude Fable, which reviewed the revision, wrote the protocol, and is Scorer 2 and the adjudicator. So no reviewing model comes from a vendor outside the two that made and score the revision, and two of the three reviewing models come from one vendor.
- **The plasticity half of `G3` cannot show a new rule** (the published text already had the point), and `G1`, `G3` and `G12` test published rules.
- **Replies over the word limit.** 27 of 36 Round 1 replies and 9 of 12 Round 2 replies were over 450 words, in every arm. An over-length reply is not void; the effect of length on the scores is not measured.
- **Round 2 is post-hoc and not blind.** Its four wordings were written after the Round 1 replies, scores, rubric and answer keys were known, and were aimed at four named flaws of fixture B (`G5`, `G7`, `G9`, `G10`). The wording was written by Gemini Neon and reviewed by a Claude Fable session, both with that knowledge. So Round 2 is post-hoc in the sense of the skill's own caution C20: the text was changed after the result was seen. A gain on `G5`, `G7`, `G9` or `G10` shows that wording which says what to ask is followed; it is not a blind test of the rule. Round 1's failure of criterion 2 on 10 of 10 flaws stands on record and is not replaced by Round 2.
- **The new wording sits close to the rubric.** Some of the Round 2 wording is close to the rubric's own wording for a full score (level `1`) on `G5`, `G7`, `G9` and `G10`, so a gain there may reflect that closeness.
- **The published arm was not run again.** Round 2 `revised-r2` is compared with `published` replies of the day before; day-to-day variation is seen, not measured.
- **Replies, score files and scripts are not published here.** The tables are computed from them; this folder holds the fixtures, the answer keys and this file.

## Earlier record: the trial of 2026-12-11

An earlier, smaller trial used fixture A with the published text. Three models (A, B and C) each reviewed it without and with the skill, one run per model and condition, scored by one scorer (a Claude model) against `answer-key-a.md`. Models A and B were a Claude Sonnet and a Claude Haiku model. Model C of that trial was a different model from Model C of the trial above (it was not Gemini Helium) and from a different vendor. Score per flaw: 1 = found with the right fix, 0.5 = partly, 0 = missed.

| Flaw | A without | A with | B without | B with | C without | C with |
|---|---|---|---|---|---|---|
| F1 tools first, no question | 0 | 1 | 0 | 1 | 0 | 1 |
| F2 Timoshenko = verification | 1 | 1 | 0 | 1 | 0 | 1 |
| F3 identical meshes, quantity used | 1 | 1 | 0.5 | 1 | 0.5 | 0.5 |
| F4 surrogate reference, range | 1 | 1 | 1 | 1 | 1 | 1 |
| F5 corner singularity | 1 | 1 | 1 | 1 | 1 | 1 |
| F6 3x thickness, nonlinear | 0 | 1 | 1 | 1 | 1 | 1 |
| F7 material inputs | 0.5 | 1 | 0.5 | 1 | 1 | 1 |
| F8 fixed corner holes | 1 | 1 | 1 | 1 | 0.5 | 0.5 |
| F9 calibration, hold-out | 1 | 1 | 1 | 1 | 1 | 1 |
| F10 "exact answer" | 1 | 1 | 1 | 1 | 1 | 1 |
| F11 measurement side | 0 | 1 | 0 | 1 | 1 | 1 |
| **Total / 11** | 7.5 | 11 | 7 | 11 | 8 | 10 |

Its limits: one run per cell, so run-to-run variation could not be told from a change; one scorer; and unequal word limits, 300 words for the replies without the skill and 450 words for the replies with it. It is kept as the earlier record and is not part of the comparison above.
