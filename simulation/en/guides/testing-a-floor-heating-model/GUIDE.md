---
name: testing-a-floor-heating-model
description: "Use when testing a building, HVAC, heating or process model (a floor-heating circuit, a slab, a room, a heat exchanger) against measured data from a test house or a plant: fixing the comparison before reading outcomes (periods chosen from input channels, items and bands with their basis, assumed inputs with ranges from a source or a physical reason, a robustness rule, a calibration named in advance as secondary, a naive baseline, a design check, a hash, a list of what was seen), giving separate verdicts for prediction and screening, reading \"not decidable under the protocol\", scoring a baseline on the same items, looking behind a total that agrees, reading a failing secondary item, keeping calibration out of the verdict, or handling a mismatch between the code and the hashed protocol."
license: CC-BY-4.0
---

# Testing a house floor-heating simulation against measured data: fixing the comparison rules first

## Questions to ask

Ask these before you compare a building, heating or process model with measured data, and again before you believe a comparison someone else made.

1. **Were the comparison periods chosen from input channels only, and were the items, bands, assumed-input ranges and rules fixed, with a hash, before any measured outcome was read?**
2. **What had been seen before the hash?** A comparison can be blind to the measured outcomes and still not blind to the model's own behaviour. Ask for the list.
3. **Which use is being judged?** Prediction needs the values; screening needs the order and the response to changes. Ask for a verdict on each, under its own items.
4. **Does each item hold at every plausible setting of the assumed inputs, or only at the one chosen as primary, and were the inputs varied one at a time or together?** Each range should come from a source or a stated physical reason.
5. **What does a naive baseline score on the same items?** If a baseline that knows only the measured inputs passes an item, that item says little about the model.
6. **Does a total that agrees hide errors that cancel?** Look at the days or conditions behind it.
7. **Which secondary item fails, and what does it point to?**
8. **Was any calibration named in advance, kept out of the verdict, and inside its physical range?**
9. **If the code and the hashed protocol disagree, which one decided, and was the correction reported?**

## Guide

A measured house gives you inputs (supply temperature, flow, air temperatures) and outcomes (delivered heat, return temperature, heat flux). The comparison means something only if you fix how it will be judged before you read the outcomes, and then report what the rules say, including the verdicts that are neither pass nor fail. This page adds the building case to the other simulation guides: the [review guide](https://ie-on-ai.github.io/en/guides/reviewing-fea-claims/) for verification and validation, and the [guide on cutting experiments with simulation](https://ie-on-ai.github.io/en/guides/cutting-runs-with-simulation/) for prediction against screening. New to these guides? [Choosing a simulation approach](https://ie-on-ai.github.io/en/guides/choosing-a-simulation-approach/) helps you pick a model class for a question and says what it must show first.

### Step 1: fix the comparison before reading any outcome

Write a protocol before the first comparison run. Fixing the analysis before the outcomes are seen is pre-specification, the idea of preregistration [4]; hashing the file and recording its date is our way of fixing it, and unlike an independent registry it is self-reported. It should hold:

- **the periods**, chosen from input channels only, with a check period for verification and calibration, and a separate comparison period. Annex 71 itself ran a blind phase, with the measured outcomes withheld, before an open one (Kersken and Strachan [1], the modelling specification); a check period and a separate comparison period are the split-sample form of the same idea [4];
- **the items and their bands**, each band set from what the decision using the result can tolerate, with the sensors' uncertainty reported beside the comparison (our practice; authorities differ on where the uncertainty belongs, see Limits);
- **every assumed input**, with a primary value and a range taken from a source or a stated physical reason, as narrow as that reason allows; the Annex 71 specification [1] lists such inputs for sensitivity studies;
- **the robustness rule** (Step 3), **the calibration** named in advance as secondary (Step 7) and **a naive baseline** (Step 4);
- **a design check**: run the model alone over the check period at every setting, and see whether each item can agree at all under the rule (our practice, a dry run on inputs only);
- **what was seen before the hash**. Say exactly what the comparison is blind to. In a rigorous validation, the measured quantity is what should be withheld from the modellers [5], and once full blinding is lost, what was and was not known in advance has to be reported [4]. If you have run the model on the check period, it is blind to the measured outcomes, not to the model's own behaviour.

### Step 2: ask two questions and give two verdicts

Fit for prediction asks whether the model gives the values: the delivered heat, the return temperature. Fit for screening asks whether it gives the order of days and the response to a change, such as a setpoint step. Comparing the direction and size of the model's response with the measured one rests on NASA-STD-7009B [6], which counts the similarity of the model's sensitivities to the real system's, in magnitude and direction, as part of validation. Judging the order of days belongs with ordering against chance [7]. The bands, a ratio of 0.70 to 1.40 for each step and, for the order of days, a Spearman correlation of at least 0.80, are ours. Give each its own items and its own verdict, and keep any secondary item out of both. The accuracy each use needs follows from the decision it serves [5]; the split into prediction and screening is ours. Use the protocol's verdict names exactly, including "not decidable under the protocol".

### Step 3: apply a robustness rule

An item agrees only if it holds at the primary setting and at each one-at-a-time setting of the assumed inputs, each varied alone to both ends of its range. It disagrees only if it fails at all of them. Otherwise it is not decidable under the protocol. This is the honest verdict when the answer depends on inputs nobody measured: a pass at the primary setting alone would rest on a choice. Multiverse and specification-curve analyses reach the same kind of conclusion, that a result which depends on choices nobody can settle is uncertain [8], [9], but they run every combination of the choices. Varying one input at a time misses interactions between inputs and leaves most of the input space unexplored [10]. So "agrees" here means "holds at each one-at-a-time setting", which does not show that it holds with several inputs at their extremes together; "disagrees" rests on the same settings and has the same limit: an item that fails at every one-at-a-time setting may still pass with several inputs at their extremes together. The worked example shows both happening when the inputs were later varied together. NASA-STD-7009B [6] asks for a record of the extent and results of sensitivity analyses; turning their spread into a verdict is our rule. It has a cost: when the band is narrow against the spread of the settings, a model with a small bias ends not decidable. The design check of Step 1 tells you this before the comparison; say so in advance.

### Step 4: score a naive baseline on the same items

Build the simplest predictor that uses the same measured inputs, for example a constant temperature drop fitted on the check period, and score it on every item. Forecasters do the same with benchmark methods: a new method is worth considering only if it beats the simple ones [11]. An item the baseline passes says little about the model's physics. The items the baseline fails and the model passes are what the model adds.

### Step 5: look behind a total that agrees

A total over two weeks can agree because under-prediction on some days cancels over-prediction on others. Look at the days, grouped by the condition that drives them (demand, flow), and report the pattern as a description made after the data were seen. Report the errors by condition and as the average and the largest absolute error, not only as a signed total [5]. Check too what the measured channel reads where the model must read zero, such as at no flow: an offset there enters every total. That check is our practice.

### Step 6: read the failing secondary item as the next thing to fix

A secondary item that fails at every setting points at the part of the model, or of the measurement, to examine first. List the candidate causes, and say that they are untested. The secondary tier is our convention; the nearest standard rule is the explicit warning NASA-STD-7009B [6] asks for when an acceptance criterion is not met.

### Step 7: keep calibration out of the verdict

Fit at most the one input named in advance, on the check period, and report whether it lands inside its physical range. Then evaluate the comparison period at that value and report the result beside the verdict, never as the verdict. Calibrated is not validated [12]. FDA accepts calibration evidence as weaker support, provided the calibration data are kept separate from the validation data; keeping it out of the verdict altogether is our stricter choice.

### Step 8: when the code and the hashed protocol disagree, the protocol decides

If you find after the runs that the code implemented a rule differently from the protocol's text, recompute every affected item under the protocol's definition, report both values and the effect on the verdict, and keep the original outputs. Do not quietly replace the code's numbers. The rule is ours; it treats the correction as a documented deviation, as Nosek et al. [4] ask of any change after the data are seen.

## Checks

Run these on your own comparison before you report it:

- The periods were chosen from input channels only, and the protocol was fixed, with its hash and date, before the first comparison run.
- Every item has a band set from what its decision can tolerate, with the sensors' uncertainty reported beside it, and every assumed input a range with its source or physical reason.
- The list of what was seen before the hash is in the report, and the comparison is called blind only to what it was blind to.
- Prediction and screening have separate items and separate verdicts, and secondary items are in neither.
- Every item was evaluated at every setting, the report says whether the settings varied the inputs one at a time or together, and, if one at a time, what joint settings changed, and the verdict names follow the protocol, including "not decidable under the protocol".
- A naive baseline using the same measured inputs was scored on every item, and the report says which items it passes.
- Any total that agrees is shown with its day-by-day or condition-by-condition pattern, labelled post hoc, and with the average and the largest absolute error.
- Before scoring against it, the measured channel was checked where the model must read zero (no flow, no load), and any offset there is reported.
- A failing secondary item is reported with its candidate causes, marked untested.
- Any calibration was named in advance, fitted on the check period, kept separate from the comparison data, reported against its physical range and kept out of the verdict.
- Any mismatch found between the code and the protocol is reported, recomputed under the protocol, and its effect on the verdict stated.
- For each use, the report states what was verified, what was validated against which measurement, and what was not validated [6].
- The data's licence and attribution are given wherever the data or charts made from it appear.

## Limits

Keep these limits in mind when you rely on this guide:

- One house, one room, one winter month, with the heat pump's supply curve as given, is one case.
- The discretisation error band of the worked example adds three studies that each varied one parameter from a baseline other than the primary settings; that the parts add and carry over is assumed, not tested.
- The model is a 2-D section of one pipe pitch; no 3-D check was run. The three circuits are assumed equal in length; C3's return temperature is 0.5 to 0.8 K off the others, which an unequal length could explain (post hoc, untested).
- S2 depends largely on the measured flow and supply, which the model takes as inputs: a baseline that knows only those passes it. S1 does not: the baseline fails it.
- With the circuits off, the published calculated power reads below 0, where the model and the baseline give 0: about −111 W for the living room between 03:10 and 06:00, when all three flows are zero. It enters the measured step changes, and the zero-flow readings sum to −14.6 kWh, 7.9 % of the measured 185.35 kWh (post hoc; Step 5).
- The rule's headroom is narrow, so a model with a small bias ends not decidable. A wider band fixed in advance might have given another verdict, and would have tested less.
- The hashed protocol based its bands partly on the sensors' uncertainty. Authorities differ on where the measurement's uncertainty belongs. Oberkampf and Barone [5] keep any judgement of adequacy out of a validation metric, and count a result judged adequate because it lies within the experimental uncertainty band as an improper use; JCGM 106 [14] makes the measurement uncertainty an input to a stated decision rule, with the requirement and the consequences of a wrong decision; that is a rule for conformity assessment, not for validating a model. Our practice now sets a band from what the decision can tolerate and reports the uncertainty beside the comparison. The verdicts stand as scored under the protocol. The band values, the Spearman threshold among them, are our choices; no standard gives them.
- The robustness rule varied one input at a time. Varied together afterwards, post hoc and not blind, the heat item failed at 2 of 129 settings and the secondary flux item passed at one (Saltelli et al. [10] describe this limit). The verdicts of record are the protocol's.
- Nothing here is validated. The prediction verdict is not decidable, and the downward heat flux is wrong by about 40 %.
