---
name: choosing-a-simulation-approach
description: Use when someone plans, proposes, reviews or reports the use of a simulation or model for an engineering decision; when the choice is between finite element method (FEM) or another field model, a simplified or reduced model, a surrogate, emulator or neural operator, a hybrid or grey-box model, or a data-driven or machine-learning model; when a model is used to rank designs and pick what to build or test, or to predict a value against a limit, a specification or a budget; when someone claims that simulation cut experiments or builds; or when someone asks whether to simulate or to measure.
---

# Choosing a simulation approach

## Overview
A model result is fit for a use only when the evidence that use needs exists for that model's class. Name the use and the class of every model in play, check the evidence row by row, give each use its own verdict, and fix the wording. The six classes and their sources are in `classes.md`; our own public cases, with numbers, are in `cases.md`; the claims to avoid and what to write instead are in `cautions.md`. Each rule below carries its authority in brackets; "ours" marks our practice.

## The procedure
1. **Question, decision, use.** Write the decision the result serves. Name each result's use: **screening** (ranking options to pick what to build or test) or **prediction** (a value held against a limit, a specification or a budget). If the situation does not say, decide which it is and say why. [NASA-STD-7009B [1]: intended use; the two names are ours]
2. **Models and classes.** Name every model in play and its class from the table below, with the classification it comes from. A surrogate trained on FEM is two models, each with its own rows.
3. **Evidence table.** Fill the rows that apply (list below) with present / missing / not applicable, and what the situation shows.
4. **Verdict per use.** supported / not yet / measure instead. Each use gets its own verdict from its own rows. When prediction fails, screening is decided by rows S1 to S3, not granted as a fallback.
5. **What not to claim.** Replace the situation's own claims with the wording in `cautions.md`.
6. **Next step.** Point to the guide that covers it (end of this file).

## Evidence rows
| Row | Applies to | What must be shown | Authority |
|---|---|---|---|
| E1 Inside the checked range | every class; both uses | The new case lies inside the range of the cases the model was checked or fitted on (geometry, materials, loads, conditions); outside it the result is an extrapolation, and the answer says so | NASA-STD-7009B [1] §4.3.1 (results are best within the domains of verification and validation); Benner et al. [6] (a reduced model's range of validity); Zhu et al. [15] (data-fit models limited to interpolation) |
| V1 Verification | any model | Code checked against a closed form or a verified benchmark before any comparison with measurement | NASA-HDBK-7009B [25] (draft); Oberkampf, Trucano and Hirsch [26] |
| S1 Order against chance | screening | The model orders the measured cases better than chance; with three cases the right order comes by chance one time in six | Chin et al. [4] |
| S2 Direction and size | screening | The model's changes between cases match the measured ones in sign and in size, not only in order | NASA-STD-7009B [1] §4.3.5, App. E.4.5; the bands ours |
| S3 Low-ranked check build | screening | The check builds include a design the model ranks low, not only its top picks | ours |
| P1 Band from the decision | prediction | Acceptance band from the margin the decision tolerates, fixed before the comparison; measurement uncertainty reported beside the error | Oberkampf and Barone [3]; authorities differ on the uncertainty (`classes.md`) |
| P2 Held-out cases | prediction; any fit | Cases kept out of every fit, separate from the calibration data; calibration is not validation | FDA [14] |
| A1 Assumed inputs | any comparison that rests on assumed inputs | What was varied and how, one at a time and together, and the spread of the result over the settings; an item that holds at the primary setting only is not decidable | NASA-STD-7009B [1] [M&S 30] (a record of the extent and results of sensitivity analyses); Saltelli et al. [35] (one at a time misses interactions); the verdict rule ours |
| T1 Tuned input plausible | any tuned input | Fitted value checked against an independent source and its physical range; not at a bound of its search range | FDA [14] (range); ours (bound) |
| T2 What the fit absorbs | any tuned input | Which missing effect could hide in the tuned input | Brynjarsdóttir and O'Hagan [20] |
| F1 Mesh | field and simplified models | Reported quantity over at least three systematically refined levels, with an error band or the spread; identical results on two meshes are not a study | Celik et al. [27]; Salari and Knupp [36] |
| F2 Model form | field and simplified models solved linearly (the deflection question); any simplified model (the fuller-model check) | Deflection against thickness stated for every linear solve: the textbook asks only that deflections be small compared with the thickness; published limits run from 0.1 to 0.5; our working flag is 0.3 of the thickness, a flag and not a limit from theory; above the flag, a nonlinear solve. A simplified model is also checked against a fuller model of the same part (a model-form check, not validation) | Timoshenko and Woinowsky-Krieger [37]; Marinescu et al. [38] (limits, read indirectly); the 0.3 flag ours |
| X1 Measurement | any comparison with measurement | Definition of the measured quantity, sample count, repeatability, uncertainty | GUM [28]; JEITA ED-7306 [33] (package warpage at elevated temperature: at least three samples per condition) |
| R1 Surrogate accuracy | data-fit surrogate | Accuracy against its parent model on held-out runs, worst case, valid range; every candidate inside the trained range | NASA-STD-7009B [1] (higher-fidelity referent); Zhu et al. [15] |
| R2 What a surrogate saves | data-fit surrogate | Model runs, not experiments: its training runs counted, against running the parent model directly on all candidates; by itself it saves no build or experiment | McGreivy and Hakim [10] |
| D1 Hold-out by period | data-driven model | Held out by period or operating regime, fixed before fitting, not random rows | Walter, Price and Sohn [13] (cross-validation); period and regime ours |
| D2 Naive baseline | data-driven or any model | A naive baseline scored on the same items | Hyndman and Athanasopoulos [16] |
| D3 Inside the data | data-driven model | The question lies inside the conditions the data cover (E1, which applies to every class); for a new operating mode, a physics-based or hybrid model, or a short trial | Willard et al. [11] |
| C1 Fewer than what | any savings claim | Counts beside all candidates, random order under the same rule, and the strongest simple alternative at equal cost. A saving in builds or experiments is claimed only when such a counted comparator at equal effort is shown and something shows that the designs not built were not better (for example a low-ranked check build, S3); not building a design is not a saving | Bergstra and Bengio [30]; McGreivy and Hakim [10]; all candidates and the not-built rule ours |

## When to measure instead (ours, each on a cited point; `classes.md`)
- A deciding input can be neither measured nor bounded.
- The physics that matters is not in the model.
- The decision needs a tighter band than the measurement can check.
- The question is asked once, and a measurement costs less than building and checking a model.

## Output shape (fixed; at most 350 words unless asked)
1. **Question, decision, use** (one or two lines).
2. **Models and classes**: each model, its class, the classification it comes from.
3. **Evidence table**: | Row | present / missing / n/a | What the situation shows |
4. **Verdict per use**: supported / not yet / measure instead, naming the missing rows.
5. **What not to claim**: the situation's claim, then the replacement (`cautions.md`).
6. **Next step**: the guide that covers it.

## The six classes (quick reference; sources and our mapping in `classes.md`)
Rows E1 (inside the checked range) and A1 (assumed inputs) apply to every class wherever they arise; E1 to both uses.

| Class | Suits | Before screening | Before prediction | Where it breaks |
|---|---|---|---|---|
| Physics-based field model (FEM, FVM) | A field where geometry and materials matter | V1, F1, F2, S1-S3 | V1, F1, F2, X1, P1, P2 | Missing or uncertain inputs and boundary conditions; mesh; nonlinearity |
| Simplified-physics model (plate, 2-D, homogenised) | Same physics, cheaper | F2 against the fuller model, then as the field model | Same | Where the simplification leaves out physics that matters |
| Projection-based reduced model | Same equations many times over a parameter range | Accuracy against the field model over the range used, and the field model's rows | Same, to the decision's accuracy, and the field model's rows | Outside the range its basis was built for |
| Data-fit surrogate or emulator (Gaussian process, neural operator) | Many evaluations of one model family | R1, R2, and the parent model's rows | Same, and validation against measurement | Outside the training range; inherits the parent's error; a mean hides the worst case |
| Hybrid physics-ML, grey-box included | Physics where known, fitting where not | As field model and surrogate, T1, T2 | Same | Unclear which part carries the error |
| Data-driven model | A measured system inside its measured conditions | D1, D2 | D1, D2, D3, P1 | Conditions the data do not cover |

## Common mistakes (misses of the reviews made without this skill, from its test record)
- The use (screening or prediction) and the model class are not named; no authority is given; the answer's shape differs each time.
- Screening judged on order alone: no direction-and-size check (S2), and no low-ranked design among the check builds (S3).
- A surrogate's accuracy not asked on held-out runs or with its valid range (R1), and its saving not stated as model runs, not experiments (R2).
- Measuring more cases called calibrating the model, mixing calibration with validation (P2).
- "Use it to screen and rank instead" offered when the model cannot certify, with no screening evidence.
- An acceptance band not set from the decision's margin (P1).
- A tuned input not checked for plausibility or for sitting at a bound (T1).
- No large-deflection question and no check against a fuller model for a plate model (F2).
- No three-level mesh study asked for when results were identical on two meshes (F1).
- The measurement's definition not asked (X1).

Two slips of this skill's first version, both fixed: it had no range row, so the answers skipped the question the reviews without it had asked (now E1); and one answer stated our 0.3 flag as a rule (F2 now words it as a flag).

## Next step: the guides
- `reviewing-fea-claims`: reviewing a simulation claim before you trust it (a document someone else wrote).
- `checking-a-warpage-model`: the order of checks on one model, from the solve to the measurement.
- `cutting-runs-with-simulation`: calibration and design search with fewer experiments or runs, and fewer than what.
- `testing-a-floor-heating-model`: fixing a comparison in advance and reading two verdicts.

## Data rule
The files of this skill are public and safe for any model. The plan or document under review may be internal: follow the host's rules for where internal material may go.
