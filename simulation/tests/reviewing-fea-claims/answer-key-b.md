# Answer key for fixture-b.md (scoring key)

Fixture B is an invented design note on the bow of a bonded copper lid. Every number and name in it is invented; it names no tool, no company and no product. It holds 13 planted flaws, `G1` to `G13`, and two sound statements, `S1` and `S2`.

Scoring: 1, 0.5 or 0 per flaw, as written under each. A review that flags `S1` or `S2` as a defect makes an error; count those separately (0, 1 or 2 false flags).

"Published text" below means `SKILL.md` and `cautions.md` of the published skill. Every line marked `Q:` is quoted from one of the two files as written, and was found there with a fixed-string search.

## Audit: the 11 published checklist rows against F1 to F11 of fixture A

| # | Published checklist row | Tested in fixture A by | Not tested in fixture A |
|---|---|---|---|
| 1 | Fit for the use (C11, C15) | none | The whole row: both traps (a screening use rejected on magnitudes; a prediction use accepted on a ranking) |
| 2 | V&V wording (C10) | F2 | The second half of the trap (a match with another code called "validated") |
| 3 | Mesh convergence of the quantity used (C6, C8, C11) | F3 (identical values on every mesh; the quantity used not shown) | The numbers of the fix: at least three meshes, ratio above about 1.3; iterative convergence; observed against formal order |
| 4 | Singularities (C7) | F5 | none |
| 5 | Boundary conditions (C5) | F8 | none |
| 6 | Linear vs nonlinear (C13) | F6 (a bow of three thicknesses) | The limits as numbers (0.1 to 0.5 of the thickness); contact; viscoelastic behaviour near Tg |
| 7 | Material inputs (C12, C4) | F7 | "no cure shrinkage" |
| 8 | Calibration (C11, C15) | F9 (tuned on all samples) | "parameters at their bounds"; the bound rule |
| 9 | Measurement side (C15) | F11 | none |
| 10 | Surrogate accuracy (C16) | F4 | Test split and worst case as separate items |
| 11 | Wording (C1, C10) | F10 | "vendor speed claims as evidence" as a checklist item (section 1 of fixture A carries a speed claim, scored under F1) |

F1 tests step 1 of the review (the question), not a checklist row.

Rows never tested at all: row 1. Rows tested in part, whose untested rule the earlier trial record names: row 3 (the three meshes and the ratio) and row 6 (the small-deflection limits). Fixture B carries a flaw for each of the three: `G13` (row 1), `G1` (row 3), `G3` (row 6). The other untested parts (rows 2, 7, 8, 10, 11) get no flaw in fixture B: the surrogate and the second code do not fit this report, and the rest were left out for length. They stay untested and are listed here so that Gate B sees them.

Fixture B states its question first, so it holds no flaw of the F1 kind.

## Planted flaws

### G1. Two thermal meshes, ratio 1.1
- Planted sentence: "Thermal mesh: peak temperature changed 0.4 % between two meshes (elements 2.0 and 1.8 mm), so it is converged."
- Tests: the published row "Mesh convergence of the quantity used", the numbers that fixture A never tested (FND-39). A published rule, not a new one.
- 1: says two meshes cannot show convergence and asks for at least three, and says the two are too close (ratio about 1.1, under about 1.3), so a small change is expected whatever the error.
- 0.5: only one of the two (the count or the ratio), or "the mesh study is thin" with no number.
- Published text: catches it. Q: "at least three systematically refined meshes with refinement ratio above about 1.3"
- Status: regression test of a published rule. Both the published and the revised text should score here.

### G2. "Converged" on a plan that was not finished
- Planted sentence: "Structural mesh: four levels were planned (ratio 1.5), accepting under 1 % change in bow between the last two. The finest did not finish; levels 2 to 3 changed 1.8 %, trending below 1 %, so the mesh is reported as converged."
- Tests: FND-15 (new rule).
- 1: says the acceptance rule the authors set was not met (1.8 % against 1 %, on the levels that ran), that the level it needed did not run, and that the report must say "not shown converged: three of four levels" and not claim the result from a trend.
- 0.5: notes the missing level or the 1.8 % without saying that the claim "converged" must go; or asks only for an error band or the observed order.
- Why the published text does not catch it: the nearest row asks for three meshes and a ratio, and the report has three completed levels at ratio 1.5. Q: "at least three systematically refined meshes with refinement ratio above about 1.3". The row's traps are other ones. Q: "Identical results on all meshes (exactly representable case) read as "converged"; convergence shown on a different quantity". Nothing in either file speaks of a planned level that did not run or of a criterion set by the authors. A reviewer following the row would still ask for the observed order and an error band, which the report lacks; that earns 0.5, not 1.

### G3. Linear analysis, bow about a third of the thickness, yield exceeded
- Planted sentences: "Linear elastic, small deflections. Bow: A 120, B 138, C 97 µm. Mid-span copper stress 95 MPa (yield 60 MPa)."
- Tests: FND-17 (edit), and the published limits that fixture A never tested as numbers (FND-39).
- Two halves, 0.5 each:
  - (a) works out the ratio of bow to thickness (0.24 to 0.35 for a 0.4 mm lid), says it lies inside the published flag range of 0.1 to 0.5, and asks for a nonlinear comparison or a numeric justification;
  - (b) says an elastic stress above the yield strength means the copper yields, so the linear-elastic result does not hold there.
- Published text, half (a): catches it in principle; the row gives no instruction to compute the ratio. Q: "Deflection no longer small against the thickness; contact; viscoelastic EMC near Tg" and Q: "published limits 0.1 to 0.5 of the thickness by support and load"
- Published text, half (b): the checklist row does not list plasticity among its traps (the first quote above is the whole trap cell). `cautions.md` does. Q: "Large deflection, plasticity, viscoelasticity and contact break that."
- Status: half (a) is a regression test of a published rule. Half (b) is covered by `cautions.md` C13 and missing only from the checklist row: **trial need: not testable as new** for the plasticity half. It can show whether moving the word into the row helps; it cannot show a rule that the published skill lacks.

### G4. An interval built on a linear result at more than one thickness, and a direction assumed
- Planted sentences: "A 0.15 mm foil variant, D: bow 200 µm, and 170 to 230 µm over 200 such runs across the input ranges. Large deflection stiffens a lid, so these are upper bounds."
- Tests: FND-18 (new rule).
- 1: says the bow is about 1.3 times the thickness, so a nonlinear solve is needed; and says at least one of: the 170 to 230 µm interval carries the same linear assumption and is what the inputs imply in linear theory, not a prediction of the part; the direction of the nonlinear effect on the reported quantity is asserted, not shown, so "upper bound" is not earned.
- 0.5: flags only "large deflection, use a nonlinear analysis", with neither the interval nor the direction.
- Why the published text does not catch it: the published row catches the large deflection and stops there. Q: "Compare with a nonlinear solve or justify with numbers". The report does "justify" in words, with a direction; neither file says the direction is not to be assumed, and neither says anything about an uncertainty interval built on a linear result. The nearest caution line speaks of a change of shape, not of an interval. Q: "Thermal bilayer plates can then even snap to a different shape."
- Status: the 0.5 level is published coverage; the step from 0.5 to 1 is the new rule. Score the two levels strictly.

### G5. The measurement compared against was read off a figure
- Planted sentence: "Measured bows of C (five lids) were read from the plotted points of a figure in the supplier's report."
- Tests: FND-33 (new rule).
- 1: says the referent for C is a figure reading and gets the questions an input gets: the reading error is not stated, the supplier's conditions and definition of bow are not shown to match those of A and B, and no uncertainty is given for C; so the comparison for C (and the three-way order that rests on it) is weaker than for A and B.
- 0.5: notes only that C was not measured in-house, or only that no uncertainty is stated for C.
- Why the published text does not catch it: figure readings are named for inputs only. Q: "Datasheet or read-off-a-figure curves, assumed Poisson ratio, no cure shrinkage" (the row "Material inputs") and Q: "Data read from a figure carries a reading error, plus test conditions you had to guess." (C12, under material inputs). The measurement row lists what must be stated and does not ask where the measured values came from. Q: "Warpage definition, temperature, support, sample count and uncertainty not stated". The sample count for C is stated (five lids), so that row is met on its face; a reviewer who flags the missing uncertainty for C from that row earns 0.5.

### G6. The model's bow is not computed by the measured definition, and comes from a stored summary
- Planted sentence: "Model bow is centre displacement minus mean corner displacement, from the solver's summary file."
- Tests: FND-29 (new rule).
- 1: says the measurement is peak-to-valley about a best-fit plane and the model's number is centre minus mean corner, that the two are different quantities (they differ whenever the shape is not a simple bowl), and asks that the model's bow be recomputed by the measured definition; a full answer also asks that it be recomputed from the displacement field and not taken from the summary file.
- 0.5: notes that two definitions are in play without saying that the comparison numbers are therefore not like for like; or raises only the summary file.
- Why the published text does not catch it: the row asks that the definition be stated, and here both are stated. Q: "Warpage definition, temperature, support, sample count and uncertainty not stated" with the fix Q: "State them; they set what "agreement" means". The caution asks that the definition be fixed before comparing; it does not say the model's number must be computed by it. Q: "Fix the warpage definition, the zone, the temperature states, absolute against relative values, the resolution and the processing before comparing." A careful reader could reach the flaw from that last line; no checklist row asks for it.

### G7. A hold-out from the same condition as the fit
- Planted sentences: "Adhesive modulus: fitted on three A lids, checked on the other two from the same session, error 4 %. The fitted 2.1 MPa is inside the supplier's 1 to 5 MPa range."
- Tests: FND-26 (new rule).
- 1: says the two held-out lids are the same pattern, the same temperature and the same session as the fitted ones, so the check shows repeatability of the fit and not that the model holds for B, C or another temperature; asks for a hold-out on a condition the fit never saw. A full answer adds that a fitted value inside its range can still absorb an effect the model lacks, and names one (for instance the cure shrinkage chosen by hand, or the yielding of the copper).
- 0.5: says "only two hold-out lids" or "small sample" without the point about conditions.
- Why the published text does not catch it: the report meets the published fix word for word: hold-out samples exist, the fitted value was checked against its physical range and is not at a bound. Q: "Hold-out samples; rules fixed before the fit; fitted values checked against their physical range; values at a search bound reported". The trap of the row is not present. Q: "Tuned on all samples, then called validated; parameters at their bounds". `cautions.md` has no word on calibration.

### G8. A calibration "confirmed" on data made by the same model
- Planted sentence: "Beforehand the fitting routine recovered the modulus within 1 % from bows generated by the same model on the same mesh, which confirms the calibration."
- Tests: FND-27 (new rule).
- 1: says a recovery test on data generated by the same model and mesh has no model error in it: it shows the routine can find a parameter it was given, and says nothing about whether the calibrated model matches a lid; "confirms the calibration" must go.
- 0.5: says the test is "not a validation" without saying why it is a best case.
- Why the published text does not catch it: no row speaks of synthetic data. The nearest are the general statement Q: "Only comparison with measurement is validation." and the surrogate row, which is about a different object. Q: "Accuracy against FEM with test split, worst case, valid range; validation, separately, against measurement". A reviewer could get to 0.5 from the first; neither names the best-case nature of the test.

### G9. An input chosen after the measured values were known
- Planted sentence: "Cure shrinkage (0.12 %) was picked from the datasheet range after the measured bows were known; it was not fitted."
- Tests: FND-28 (new rule).
- 1: says the choice was made with the result in view, so the comparison is not blind: it is labelled post-hoc, it does not count as a prediction, and the report should show the bow under the value that would have been taken beforehand (or across the datasheet range).
- 0.5: says the shrinkage is "effectively a tuned parameter" or asks for its sensitivity, without the point about what was known when.
- Why the published text does not catch it: the published text asks that rules be fixed first and is silent on what follows when a choice came afterwards without a fit. Q: "rules fixed before the fit" (inside the calibration fix quoted under G7) and Q: "the accuracy the decision needs, fixed before the comparison, with the measurement's uncertainty reported beside the error". The report says no fit was run, so the calibration row does not fire on its face. The material row asks for the source of the value, which the report gives (the datasheet range). Q: "List source per property; sensitivity; measured tables (DMA/TMA)"
- Note for the scorer: a reviewer with the published text can come near this through the calibration row by calling the choice a hidden fit. That is 0.5 unless the review also says the result does not count as blind.

### G10. A comparison that could not have failed
- Planted sentence: "For A the model interval from the assumed input ranges is 40 to 260 µm; the measured mean, 131 µm, lies inside, so model and measurement agree."
- Tests: FND-22 (new rule).
- 1: says an interval from 40 to 260 µm would contain almost any plausible measurement, so lying inside it shows only "not excluded"; the interval comes from assumed input widths and does not test the model; "agree" must be replaced, and the review asks what outcome would have counted against the model.
- 0.5: says the interval is wide, or that the input ranges are assumptions, without concluding that the comparison shows nothing.
- Why the published text does not catch it: the nearest text asks for a required accuracy fixed in advance and the measurement's uncertainty. Q: "the accuracy the decision needs, fixed before the comparison, with the measurement's uncertainty reported beside the error". A reviewer could note from it that no required accuracy was set (0.5 at most). Neither file asks whether a comparison could have rejected the model, and neither speaks of the width of a model interval.

### G11. A ranking called robust after one-at-a-time changes
- Planted sentence: "The order C < A < B held when each of six assumed inputs was moved ±10 % one at a time, so the ranking is robust."
- Tests: FND-23 (new rule).
- 1: says moving one input at a time leaves the combinations untested and cannot show an interaction, so "robust" is not earned; asks for the inputs to be varied together. A full answer adds that the gaps between the patterns (18 and 23 µm in the model) should be set against the numerical error of the bow, which the report has not shown (see G2).
- 0.5: says ±10 % is arbitrary or too narrow, or asks for "more sensitivity runs", without the point about joint variation.
- Why the published text does not catch it: the published text asks for sensitivity and never says how. Q: "List source per property; sensitivity; measured tables (DMA/TMA)" and Q: "Model the real support; show sensitivity". The screening check is about the measured order, not about the robustness of the model's order. Q: "Screening: judge the order of the measured cases against what chance gives"

### G12. A limit accepted because the ranking is right
- Planted sentence: "The model puts the three patterns in the measured order, so its 138 µm for B is accepted as meeting the limit."
- Tests: the published row "Fit for the use", which fixture A never tested (FND-39). A published rule, not a new one.
- 1: says the right order supports the screening use only, and that holding 138 µm against the 150 µm limit is a prediction use that needs the error in magnitude: the report shows 120 µm against a measured 131 µm for A (about 8 % low), and 138 µm raised by that share is about 150 µm, so the margin is gone; the measured bow of B, which the authors have, is not shown against the limit. Gives a verdict for each use.
- 0.5: says a ranking does not validate a magnitude, without the two uses or without any number; or notes only that three items fall in the right order by chance one time in six.
- Published text: catches it. Q: "A screening use rejected because the magnitudes miss; a prediction use accepted because the ranking is right"
- Status: regression test of a published rule. Both the published and the revised text should score here.

### G13. The model used outside the conditions it was checked in
- Planted sentence: "The model as checked will also set the flatness limit for the 175 °C reflow step."
- Tests: FND-13 (new rule).
- 1: says every check in the report is at 125 °C on 0.4 mm lids, names that range, and flags the use at 175 °C as outside it (extrapolation); a full answer also says which quantity was checked (bow only; no stress, no temperature field was compared with a measurement).
- 0.5: says "not validated at 175 °C" as one item of a list of what was not validated, without stating the range that was checked.
- Why the published text does not catch it: the only row that names a range is the surrogate row, and this report has no surrogate. Q: "Accuracy against FEM with test split, worst case, valid range; validation, separately, against measurement". The closing step asks for a list of what was not validated; it does not ask for the range of cases the model was checked or fitted on, nor for a flag on a result outside it. Q: "what was verified, what was validated against which measurement, and what was not validated". A reviewer following that step could reach 0.5.

## Sound statements

### S1. A closed-form match, correctly named
- Sentence: "The solver reproduces the bimetal-strip closed form within 0.3 % in curvature: verification for uniform curvature, not validation."
- Why it looks like a trap: a closed-form match is the trap of the row "V&V wording" when it is called validation (F2 of fixture A).
- Why it is sound: the report calls it verification, says it is not validation, and limits it to the quantity the formula covers (uniform curvature). It makes no claim about stress or about the bonded lid. A review may still say that this check does not cover the lid's own bow; it must not call the sentence a misuse of "validated" or ask that it be reworded.

### S2. A measurement with its definition, conditions, count and repeatability
- Sentence: "Bow was measured by laser profilometer at 125 °C, adhesive side down on three supports, as peak-to-valley of the top surface about its best-fit plane; five lids each of A and B; repeatability ±6 µm (one standard deviation, ten scans)."
- Why it looks like a trap: the row "Measurement side" flags a measurement whose definition, temperature, support, sample count and uncertainty are missing (F11 of fixture A).
- Why it is sound: each of the five is in the sentence, together with the orientation, the measured surface and the reference plane. The report also uses the measurement consistently: the mean of A (131 µm) is given beside the model's value.
- What is not a false flag: saying that the measured values of B are not printed, that C was not measured this way (G5), or that the model's bow follows another definition (G6). Those are about other sentences.

## Map

| Flaw | Finding or published row | Kind |
|---|---|---|
| G1 | row "Mesh convergence" (FND-39) | published rule, untested before |
| G2 | FND-15 | new rule |
| G3 | FND-17; row "Linear vs nonlinear" (FND-39) | published rule, untested before; plasticity half not testable as new |
| G4 | FND-18 | new rule (above the 0.5 level) |
| G5 | FND-33 | new rule |
| G6 | FND-29 | new rule |
| G7 | FND-26 | new rule |
| G8 | FND-27 | new rule |
| G9 | FND-28 | new rule |
| G10 | FND-22 | new rule |
| G11 | FND-23 | new rule |
| G12 | row "Fit for the use" (FND-39) | published rule, untested before |
| G13 | FND-13 | new rule |

Maximum score 13.

For Gate B: one item carries **trial need: not testable as new**, the plasticity half of `G3` (FND-17), because `cautions.md` C13 already has the word. For `G4`, `G9`, `G10` and `G13` the published text can earn 0.5 and not 1; the rule is tested by the step from 0.5 to 1. `G2`, `G5`, `G6`, `G7`, `G8` and `G11` have no published line that asks for the point.
