# Evidence from our own public cases

Each block shows one class or one evidence row of SKILL.md on a case we ran, with its numbers and the guide that shows it in full. All cases ran on public papers, public data and synthetic values; they were run with an AI assistant. **None of these models is validated.** Numbers are those of the guides, which name their sources.

Guides (on the site, under /en/guides/ and /ko/guides/):
- `checking-a-warpage-model`: Checking a warpage model.
- `cutting-runs-with-simulation`: Using simulation to cut the number of experiments.
- `testing-a-floor-heating-model`: Testing a floor-heating model against a measured house.
- `reviewing-fea-claims`: Reviewing a simulation claim before you trust it.

## V1 and F1: a check that could not fail, and a mesh study that oscillates
- A 2-D bimaterial strip with quadratic elements and the interface on element edges reproduces the closed form on every mesh: the curvature error is 7.6 × 10⁻¹¹ to 2.0 × 10⁻⁸, round-off, not convergence. Controls that have to converge show second and about first order. Identical results on every mesh prove the code, not the mesh. (`checking-a-warpage-model`, worked example Step 1)
- The wafer's plate mesh study oscillates, so it supports no error band; at the reporting mesh the warpage differs from the other levels by at most 0.127 % and 0.108 % (elastic, after moulding and after grinding). (`checking-a-warpage-model`, worked example Step 3)

## F2: simplified-physics model, and the large-deflection question
- After moulding, a linear model of a 300-mm fan-out wafer deflects 1.15 times the wafer's thickness, beyond every published small-deflection limit. A geometrically nonlinear plate gave 20 % less after moulding and 15 % less after grinding.
- The nonlinear plate (the simplified-physics model) was checked against a nonlinear 3-D solid of the same wafer: within 0.36, 0.19 and 0.16 % at the three steps (viscoelastic). That is a model-form check, not validation.
- Against the measurement the model is 0.80, 1.34 and 1.37 times the measured warpage: inside the 25 % rule fixed in advance at the first step and outside it at the other two, so not fit for prediction. The wafer is a single one with no stated uncertainty (row X1). (`checking-a-warpage-model`, worked example Steps 3 to 5)

## S1, S2: order is not enough for screening
- On three measured flip-chip packages the model got the order right while being 1.7 to 1.9 times too high, but the differences were too steep: 20 µm more mould lowered the model's warpage by 13.3 to 13.8 µm against 8.2 µm measured, and 25 µm less die by 12.0 to 13.1 µm against 3.2 µm. It would have ranked the two design changes wrongly. That holds at the paper's input values: with each input given a range (most of them an assumed ±30 %), each measured change falls inside the model's range for it, checked one change at a time, so the data cannot tell the model's physics from inputs the paper leaves open. With three cases the right order also comes by chance one time in six. (`cutting-runs-with-simulation`, "Ranking on three measured packages")
- On a strip with inputs as complete as their source allows, every order and every sign came out right, and screening still failed by one ratio between changes: 1.26 times the measured ratio, where the rule allowed up to 1.19. (`cutting-runs-with-simulation`, the measurement test)

## T1, T2, P2: what a tuned input can hide
- In the flip-chip rebuild, the held-out case failed in both splits with the fitted modulus scale at its +30 % bound (row T1). (`cutting-runs-with-simulation`, ranking table)
- In the calibration twin, an effect left out of the fitting model was taken up by the die-attach temperature: by a median of +1.2 °C at the lower level and +4.8 °C at the higher one; at the lower level the fit still looked good (the residual test flagged 2 of 100). (`cutting-runs-with-simulation`, Lesson 3)
- Rerun with an independent, finer truth mesh, the twin's counts held, but only because the mesh difference was a nearly constant offset (−1.270 µm on average) that the fit took up mostly in one input, the die-attach temperature (−0.39 °C without noise). A pass of this kind does not show that the fitted values are right. (`cutting-runs-with-simulation`, "The same twin with an independent truth")
- At one temperature the mould compound's CTE scale and its cure shrinkage cannot be told apart, whatever the designs; measurements at 25 and 150 °C together separate them. (`cutting-runs-with-simulation`, Lesson 2)

## R1, R2, C1: surrogates and savings
- A Fourier neural-operator surrogate trained on 110 FEM results had a median error of 1.3 µm and a worst case of 34 µm on held-out designs: a median hides the worst case (row R1).
- In the design-search twin the clear gain came from having a surrogate at all; choosing in rounds was not shown to need fewer FEM runs than one batch of the same surrogate. What was saved was FEM analyses, not physical experiments (row R2). (`cutting-runs-with-simulation`, the design-search twin)
- In the calibration twin, measurements chosen by gradients reached the stopping rule at a median of 3, against 6 in random order and 27 for all candidates: fewer than all candidates, which is close to automatic, and not fewer than random order under the rule fixed in advance (row C1). (`cutting-runs-with-simulation`, the calibration twin)

## A1 and a verdict per use: assumed inputs, alone and together
- A floor-heating model tested against a measured house got two verdicts under a protocol hashed in advance: prediction "not decidable under the protocol", because the return temperature's 90th percentile goes past 1.0 K at 4 of its 20 one-at-a-time settings; screening "fit", carried mostly by the measured inputs. (`testing-a-floor-heating-model`, worked example)
- Varied together afterwards (post hoc, not blind), the heat item failed at 2 of 129 settings and the secondary downward-flux item passed at one; screening survived, and the downward flux stayed low at every setting. Each use kept its own verdict. (`testing-a-floor-heating-model`, Step 3 in practice)

## D2: a naive baseline
- A baseline that sets the return temperature to the measured supply minus a constant 3.86 K fails the heat, return-temperature and day-order items (Spearman 0.65 against 0.80) and passes both setpoint steps. The steps therefore say little about the model's physics; the return temperature is where the model adds something. (`testing-a-floor-heating-model`, Step 4 in practice)

## X1 and P1: the measurement side
- The strip's measurements are one specimen per curve with no uncertainty given; the wafer measurement is a single wafer; the panel paper states no sample count. None reaches the three samples per condition that JEITA ED-7306 [33] asks for package warpage. (`cutting-runs-with-simulation` and `checking-a-warpage-model`, Limits)
- The floor model's measured heat channel reads below zero when no water flows: those readings sum to −14.6 kWh, 7.9 % of the measured heat, and part of the total's agreement is this offset. (`testing-a-floor-heating-model`, Step 5 in practice)
