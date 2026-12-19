---
name: cutting-runs-with-simulation
description: "Use when planning, reviewing or reporting a calibration or a design search that uses simulation (FEM, a surrogate or an emulator) to need fewer physical experiments, builds or FEM runs: listing the unknowns and the precision a decision needs, checking whether the candidate experiments can separate the unknowns (rank, conditioning, gradients), choosing the next experiment, setting a stopping rule and its comparators before the first run, holding a case out, checking whether a fit has absorbed missing physics, checking a model's ranking on measured cases before using it to screen designs, or judging a claim that a method needs fewer experiments or runs."
license: CC-BY-4.0
---

# Fewer warpage experiments in advanced packaging: what simulation can save, and what to doubt

## Questions to ask

Ask these before you plan a calibration or a design search that is meant to need fewer experiments or fewer FEM runs, and again before you believe a claim that one did.

1. **What decision will the result serve, and is the use screening or prediction?** Screening ranks designs to decide which to build or test. Prediction holds a value against a specification, a limit or a customer report. Screening needs the order right, and the changes between cases right in direction and size; prediction needs the values themselves, to the accuracy the decision sets.
2. **Which inputs are unknown, and how precisely does the decision need each one?** Write a range with its source and a tolerance for every unknown. A tolerance that the middle of the range already meets does not test that unknown.
3. **Can the candidate experiments separate the unknowns?** If two unknowns move every candidate result in the same proportion, no number of such candidates tells them apart. A different kind of experiment, such as one at another temperature, may.
4. **When do I stop?** Name the rule, for example every unknown within its tolerance and a held-out case predicted within its tolerance, and write it down before the first run.
5. **Fewer than what?** A count means something only beside the counts of its comparators: all candidates, random order, and the strongest simple alternative, such as one batch from the same model.
6. **Which case is held out, and was it kept out of every choice and every fit?**
7. **What could the fit be absorbing?** An effect the model lacks can hide in a fitted input and leave the fit looking good.
8. **Has the model ranked measured cases correctly?** Before any screening use, check the order of cases that were measured against what chance would give, and the direction and size of the changes between them.
9. **What was saved: physical experiments, or simulation runs?** Count each in its own unit.

## Guide

Simulation can cut experimental work in two ways. In a **calibration**, it fits the inputs nobody knows, such as a material constant or a process temperature, from as few measurements as possible. In a **design search**, it finds a design that meets a target with as few runs of an expensive model as possible. Either way the saving holds only if three things hold with it: the measurements chosen can tell the unknowns apart, the count is compared with what a team would otherwise do, and the fit has not hidden a fault of the model in its inputs. New to these guides? [Choosing a simulation approach](https://ie-on-ai.github.io/en/guides/choosing-a-simulation-approach/) helps you pick a model class for a question and says what it must show first.

Keep two words apart throughout. A check against a closed form, or of the same equations on a finer mesh, is **verification**: it shows that the model was solved correctly. A match with another solver counts as verification only if that solver's result is itself verified; otherwise it shows that the two codes agree [9]. Only a comparison with measurement is **validation**: it shows how well the model stands for the real part. A demonstration in which the model's own output plays the measurement is what the inverse-problems literature calls the inverse crime [10]: a first, basic test of a procedure [11], which shows whether the procedure recovers the truth when the model is exactly right. It checks the procedure, not the model.

### Step 1: write down the unknowns and the precision the decision needs

List every input the model needs and does not know. Give each one a range with its source, a tolerance set by the decision the result will serve, and a note of whether the middle of the range already meets that tolerance. An unknown that starts inside its tolerance does not bind: a stopping count then says nothing about it, and the report must not call it calibrated. Name the use, screening or prediction, because it sets the tolerances. Setting acceptance criteria from the intended use is what NASA-STD-7009B [12] asks; the rule about an unknown that starts inside its tolerance is ours.

### Step 2: check that the candidates can separate the unknowns

Before any measurement, compute how each candidate result moves with each unknown. An adjoint solve gives one result's sensitivity to every unknown at a cost that does not grow with their number [13]. Stack the sensitivities of all candidates in one matrix and look at its rank and its condition number. The condition number grows as the effects of different unknowns on the results become nearly alike; a large value means the data can barely tell them apart. Raue et al. [14] (read through its abstract) name the two cases below structural and practical non-identifiability; computing the rank and the condition number of the stacked sensitivities is our way of finding them before any measurement.

- If the rank is below the number of unknowns, some combination of them cannot be identified from these candidates, and more candidates of the same kind will not change that. Look for a different kind of measurement that separates them, such as a second temperature or another geometry, and report the pair as a finding.
- If the sensitivities of two unknowns are nearly parallel, they limit how precisely either can be known even with every candidate measured. Write that limit down; a tolerance tighter than it cannot be met. In systems-biology models, for one field, many parameters stay poorly constrained even with large amounts of ideal data [15].

### Step 3: fix the stopping rule and the comparators before the first comparison run

Write the stopping rule, the comparators and the meaning of "fewer" before any strategy runs. That is prospective pre-specification, which FDA [16] expects of adaptive clinical trials and Nosek et al. [17] recommend for research in general as preregistration. Fixing the file with a date and a hash is our way of doing it; unlike an independent registry, it is self-reported. Count until the rule holds and keeps holding; the second half of that is our addition. Compare with:

- **all candidates**, which a team would run without a plan. Beating it is close to automatic once any stopping rule exists, so it is never the result to lead with (our observation);
- **random order under the same stopping rule**, which separates the effect of stopping from the effect of choosing. Random search is the natural baseline for an adaptive method [18];
- **the strongest simple alternative**, such as one batch from the same model, which separates the effect of having a model from the effect of choosing in rounds. Comparisons with weak baselines, or at unequal cost, overstate a method's gain [19].

Define "fewer" with the spread, not the median alone: for example, a median at most 0.7 times the comparator's and interquartile ranges (the middle half of the repeats) that do not overlap. That definition is ours, one example of a criterion fixed in advance. Declare anything that ran before the rule was fixed, and never change the rule after a comparison run. Nosek et al. [17] allow a later change as a documented deviation, which weakens the test; ours is stricter by choice.

### Step 4: choose the next experiment by what it adds

At each step, take the current estimate and choose the candidate that adds the most information about the unknowns, for example the one that most increases the determinant of the information matrix (a D-optimal choice [20]). D-optimality depends on the model assumed [21]: for a nonlinear model, the sensitivities at the current estimate give its local form, and the choice inherits any error in the model's form. The first choice depends only on the starting values, not on data, so before any measurement it tells you which build and which condition to prepare first. Run the same stopping rule in random order beside it: only that comparison shows what the choosing added.

### Step 5: hold a case out

Keep at least one design out of every choice and every fit, and make its prediction part of the stopping rule. Data used for calibration must be kept separate from data used to test the model [22]. A held-out design tests a trend the fit did not see: it is where an error the fit has taken up can show, the more so the further it lies from the fitted cases [23]. A hand-picked case is not a random split, so say why it is representative (Arlot and Celisse [24], on cross-validation).

### Step 6: check what the fit may have absorbed

A calibration with no term for model error puts that error into the fitted inputs, and the bias does not shrink with more data [23], [25]. An effect the model lacks, and that moves every result by about the same amount, can hide in any input that also acts as an offset. A discrepancy term is no cure on its own: it is confounded with the inputs unless prior knowledge separates them [23]. Check for it in three ways:

- Keep measurements beyond the stop, so that a residual test has degrees of freedom, and name an estimate of the noise that does not come from the model, from replicates or a known measurement uncertainty; a lack-of-fit test needs both [21]. A strategy that stops when the measurements are no more than the unknowns has no data left to notice a misfit.
- Compare each fitted value with an independent source and with its physical range [22], and report any value at a bound of its search range (our practice).
- Ask which missing effect would look like a shift of which input, and test that one on purpose. That is our rule; the nearest established check plots residuals against candidate omitted variables [21].

### Step 7: before any screening use, check the ranking on measured cases

Take cases where both the model and a measurement exist. Check the order of the cases against what chance would give: in ordinal optimisation, a selection by order is judged against a blind pick [26]. Check also the changes between cases, in direction and in size: NASA-STD-7009B [12] counts the similarity of the model's sensitivities to the real system's, in magnitude and direction, as part of validation. That covers the sign of each change, the ratio of the largest to the smallest value or change, and whether the model ranks the effects of different design changes as the measurement does, and the bands for each item are ours. A model that orders three designs correctly can still rate two changes as equally strong where the measurement finds one much the stronger. A constant factor on every value leaves the order unchanged, so a model whose values are off by a near-constant factor can still rank designs; that is arithmetic, and it holds only while the factor varies little against the gaps between designs. A model that orders measured cases no better than chance cannot rank, however well it was verified. Getting every order and sign right is not enough either: a ratio between changes can still miss, so judge the order, the signs and the ratios item by item, and give the screening verdict separately from the prediction verdict. Fix the rule for this check before the comparison when you can, and say so when you could not. A calibration with a held-out case, fixed in advance, is a trend test too. Its held-out prediction is the part that tests the model; the fit itself is calibration evidence, which FDA [22] calls weaker than validation evidence. Report its verdict beside any reading made after the data were seen, and give it the greater weight: a prediction for data the fit did not use is worth more than a reading made after seeing them [17].

Report every saving with its comparators beside it, in its own unit: FEM analyses, surrogate evaluations or physical experiments. For a surrogate, count the cost of making its training data and of training it [19].

## Checks

Run these on your own plan or report before you send it:

- Every unknown has a range with its source and a tolerance set by the decision, and the use is named: screening or prediction.
- Any tolerance the middle of its range already meets is named, and the count is not read as calibrating that unknown.
- The rank and conditioning of the candidates' sensitivities were computed before the first measurement, and any pair the candidates cannot separate (structural) or can barely separate (practical) is reported, with the kind of measurement that would separate it.
- The stopping rule, the comparators and the meaning of "fewer" were fixed, with a date and a hash, before the first comparison run, and anything that ran before is declared.
- Every count sits beside its comparators' counts, with medians, spreads and how many repeats did not reach the target. "Fewer than all candidates" is not offered as the result.
- At least one case was held out of every choice and every fit, separate from the calibration data.
- Measurements beyond the stop remain to test the misfit, with a noise estimate that does not come from the model, or the report says that its residual test had no degrees of freedom.
- Every fitted value was compared with an independent source and its physical range, and any value at a bound of its search range is reported.
- Before any screening use, the order was checked on measured cases against chance, and the direction and size of the changes against the measured ones, and any held-out verdict fixed in advance is reported beside them.
- Every saving names its unit: FEM analyses, surrogate evaluations or physical experiments, and a surrogate's saving counts the cost of its training data.
- Results from a twin are labelled as a first test with the same model (the inverse crime), and say whether truth and fit share the mesh; "verified" is used for closed forms and verified benchmarks, and "validated" only for agreement with measurement.
- For each intended use, the report states what was verified, what was validated against which measurement, and what was not validated [12].

## Limits

Keep these limits in mind when you rely on this guide:

- A twin is the best case: truth and model share the physics, and in both twins here the mesh too, the case Lionheart [11] advises against for any claim beyond a first test. The calibration twin's rerun took its truth from a finer, non-nested mesh, but from the same code and model form. Apart from the one effect added on purpose in the calibration twin's second protocol, there was no model error, and real data will be harder.
- The calibration twin has one true point and one noise level in its verdict; the design-search twin has one design family and no measurement noise. They were repeated 100 and 15 times. Other true values, noise levels or families may give other counts.
- Both twins use linear-elastic, small-deflection solves on meshes that are not converged. Truth and fit share them, so discretisation error does not enter the counts as a model error; for the calibration twin the counts held when the truth came from a finer mesh not nested in the plane, itself not converged, but that difference was a nearly constant offset the fit took up; for the design-search twin it was not tested, and no absolute value carries over.
- The rule for "fewer" is ours, one choice. Another rule fixed in advance could give another verdict.
- No physical experiment was saved anywhere on this page. The design-search twin saved FEM analyses; the calibration twin counted synthetic measurements.
- The order and ratio readings were made after the data had been seen, on three packages with few cases each. Of the verdicts fixed in advance, the trend tests are the held-out cases: two fail and one passes. The agreement rules for the values, fixed for the wafer and the panel, both fail.
- No model here is validated for prediction or for screening. None of the package models reproduced its measured values. The strip, with inputs as complete as its source allows, came within 10 % at 11 of 14 points and got every order and sign right, but missed both rules fixed in advance, by three points and by one ratio. The one trend test that passed used a fitted input on a linear solve outside its small-deflection range.
- The strip's prediction rule widened the 10 % band by the uncertainty of reading the plots. Authorities differ on whether measurement uncertainty belongs in a band. Oberkampf and Barone [30] keep any judgement of adequacy out of a validation metric, and count a result judged adequate because it lies within the experimental uncertainty band as an improper use; JCGM 106 [31] makes the measurement uncertainty an input to a stated decision rule, with the requirement and the consequences of a wrong decision; that is a rule for conformity assessment, not for validating a model. Our practice: the band comes from the decision, and the uncertainty is reported beside the comparison. The protocol was hashed with the widened band, and the verdicts stand as scored under it.
- The 10 % and 25 % bands of these protocols were choices, not derived from what a decision can tolerate, which is where Oberkampf and Barone [30] say a band should come from.
- The strip is the only real-data test with inputs as complete as their source allows, and a strip is not a package. Its measurements are one specimen per curve: the thesis states the resolution of each measuring method but no scatter between specimens. That is below the three samples per condition that JEITA ED-7306 [1] asks for package warpage.
