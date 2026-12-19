# Changelog

One line per change to a published skill.

- 2026-12-19: Imported the three area skills and their 10 guides as published on ie-on-ai.github.io on this day. The files this repository builds are byte-identical to the published ones (`hashes.json`).
- 2026-12-20: `reviewing-fea-claims`, 22 findings: 10 edits (calibration, mesh convergence, boundary conditions, linear against nonlinear, measurement side, wording and the output step, among others), 2 cuts (the long "Fit for the use" cell; the `Quotes` section, so reviews no longer quote the video lines) and 10 new rules (range and extrapolation, unfinished mesh plans, nonlinear direction, a test that could fail, ranking robustness, hold-out on an unseen condition, same-model synthetic data, post-hoc choices, the measured definition, the quality of the measurement compared against); `cautions.md` goes from 17 to 20 cautions. The trial's criterion 2 (a new rule is shown) failed in Round 1 on 10 of 10 flaws and in Round 2 on 7 of 10. trial: `simulation/tests/reviewing-fea-claims/RESULTS.md`.
