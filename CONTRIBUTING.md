# Contributing

Corrections, questions and new material are welcome.

## Before a change

Open an issue first and say what you want to change and why. A short issue saves a pull request that cannot be merged.

## Changing a published skill

The files under `simulation/`, `production/` and `equipment/` are published: readers and their agents already use them. A change to a published skill needs three things in the same pull request:

1. **A diff** of the skill text, in both languages where the guide has both.
2. **A `CHANGELOG.md` line** that says what changed.
3. **A trial record** in `<area>/tests/<guide>/`: the fixtures, the answer keys and a `RESULTS.md` that reports the outcome, including what failed. `simulation/tests/reviewing-fea-claims/` is the example to follow.

A change to the build or its tests (`scripts/`, `test/`) needs no trial record.

## Checks

```sh
npm install
npm run check
npm test
```

Both must pass. `git config core.hooksPath .githooks` runs them before each commit. The same commands run on every push and pull request (`.github/workflows/check.yml`).

## Licenses

Text you contribute (skills, guides, trial records) is licensed under CC BY 4.0, as `CONTENT-LICENSE.md` describes. Code you contribute (`scripts/`, `test/`) is licensed under the MIT License in `LICENSE`. Contribute only material you have the right to license this way, and mark quoted material as quoted.

## AI assistance

The skills and scripts here are written with AI assistance and reviewed by the maintainer, who is accountable for them. Each trial record names the models that wrote, ran and scored it. Contributions may use AI tools; the contributor answers for the result. Commits carry no AI co-author trailers.
