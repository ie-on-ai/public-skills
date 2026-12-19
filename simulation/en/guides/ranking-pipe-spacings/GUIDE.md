---
name: ranking-pipe-spacings
description: "Use when ranking design options with a simulation model where no measurement of the options exists, such as floor-heating pipe spacings or layer build-ups, heater or cooling-channel spacings: naming the use as screening (an order between options) and not prediction; tracing every input to an opened source, a source quoted by another work, another study or an assumption with a range; fixing the ranking rule, the robustness rule and the 3-D check before the runs; comparing the margins with the discretisation error; varying the inputs one at a time and together; checking a 2-D order with a 3-D model that has the real pipe path (bends, serpentine against spiral); and stating what a model-only ranking does not show (values against a limit, a measured figure from another specimen, the layout, the bend radius, the pipe length)."
license: CC-BY-4.0
---

# Floor-heating pipe spacing for a Korean standard floor (ondol): ranking with a model, and what it does not show

## Questions to ask

Ask these before you choose between layouts on the strength of a model, and again before you accept a ranking someone else made.

1. **What will the result decide, and which use is that?** Choosing among spacings needs the order between them and the size of the margins: that is screening. Holding a surface temperature or an output against a limit is prediction, and needs the values themselves.
2. **Where does each layer and material value come from?** From a source that was opened, from a source quoted by another work (a standard read only through a paper that quotes it), from another study, or from an assumption. Each assumed value needs a range.
3. **Were the quantities, the ranking rule, the robustness rule and the 3-D check fixed before the first ranking run, and what had been seen by then?**
4. **Are the margins between neighbouring options far larger than the numerical error?**
5. **Does the order hold at every setting of the uncertain inputs, varied one at a time and together?** A ranking that holds only at the primary setting rests on one choice among many plausible ones.
6. **Does a 3-D model with the pipe's real path keep the order, and what does it show that a 2-D section cannot?**
7. **Is the order the one geometry already foresees, and what does the model add to it?**
8. **What does the ranking not show?** A ranking made with a model alone, with no measurement of the floor, gives model values; a measured figure from another specimen is context, not a check.

## Guide

A floor-heating layout is often a choice between a few options, such as pipe spacings. A model can order them before anything is built. That is a screening use (see [Choosing a simulation approach](https://ie-on-ai.github.io/en/guides/choosing-a-simulation-approach/)): it needs the order and the margins, not the values. When no measurement of the options exists, a ranking shows what the model says and how firmly it says it, not how a real floor behaves. This page shows how to make such a ranking as strong as a model alone can make it, and how to state what it leaves open. The [floor deep dive](https://ie-on-ai.github.io/en/guides/testing-a-floor-heating-model/) tests the same kind of model against a measured house; this page uses it where nothing was measured.

### Step 1: name the use: an order between options, not values

Write down the decision and the quantities that will rank the options before you run anything. For pipe spacings these are the upward heat output per area of floor and the evenness of the floor-surface temperature. The values the model gives on the way, a surface temperature or an output, are model values: they serve the ranking and are not a prediction to hold against a limit. If the decision also needs a value against a limit, that is a second use with its own evidence; Step 1 of the [entry guide](https://ie-on-ai.github.io/en/guides/choosing-a-simulation-approach/) says what it needs.

### Step 2: trace every input to its source, with a range

List each layer and material value with where it came from:

- an opened source, with its page and table;
- a source quoted by another work: a standard read only through a paper that quotes it is secondary, and the page should say that the standard itself was not opened;
- another study's values, with that study's own sources;
- an assumption, with a range from a source or a stated physical reason.

Assumed values, and values measured on a different material, are the weakest part of the model. Say which they are, and give each a range wide enough to cover what is not known.

### Step 3: fix the rules before the first ranking run

Write a protocol that fixes the quantities and their exact definitions, the ranking order, the rule for a top pick, the robustness rule, and the 3-D check with its agreement bands. Hash it before the first ranking run, and list what had been seen before the hash. When geometry already foresees the order, as it does here (closer pipes give more heat and a flatter surface), say so in advance: the run then tests how large the margins are and whether any input in its range overturns them. Why fixing the rules first matters is set out in Step 1 of the [floor deep dive](https://ie-on-ai.github.io/en/guides/testing-a-floor-heating-model/).

### Step 4: compare the margins with the numerical error

Verify the code and the mesh first, with closed-form solutions, energy balances and a mesh study, and estimate the discretisation error of each ranking quantity, for example with the grid convergence index (GCI) of Celik et al. [2]. A margin between neighbouring options that is not far above that error is no margin. Verification shows that the equations are solved correctly; it does not show that they describe the floor.

### Step 5: vary the uncertain inputs, one at a time and together

Rank the options again with every input at each end of its range, one input at a time. Our rule: the ranking holds only if both full orders are the same at the primary setting and at every one-at-a-time setting; otherwise it is not decidable under the protocol, and the report names the setting that changes each pair, and by how much. Varying one input at a time misses interactions between inputs [3], so also run joint settings, such as a space-filling sample over all the ranges and the corners of the inputs that matter most, and report them as counts beside the verdict. Screening needs the order at each setting, not the values: one option's value at one setting may lie below its neighbour's value at another setting while the order at every setting holds.

### Step 6: check the 2-D order in 3-D, with the pipe's real path

A 2-D section of one pipe pitch has no heat flow along the pipe, no bends and no layout. Check the order with a 3-D model on the top pick and on a low-ranked option, with agreement bands fixed in advance. Then add what the section cannot have: a bend at the radius the spacing forces, and the layout, a serpentine or a spiral, in which neighbouring pipes carry water at different temperatures. Whatever the 3-D model shows that the ranking does not contain is a finding in its own right; report it beside the verdict, not inside it.

### Step 7: say what the ranking does not show

State plainly: exploration, model only, not validated. The absolute values are model values. A measured figure from another specimen, with another size, control or flow, is context and not a comparison: say how the specimens differ, and do not explain the gap away. Name what the decision may weigh that the ranking leaves out: the pipe length per area of floor, the heat lost downward, and the tightest bend the pipe allows.

## Checks

Run these on your own ranking before you report it:

- The use is named as screening, an order between options, and each ranking quantity has an exact definition.
- Every input has its source, whether opened, quoted through another work, taken from another study or assumed, and a range; a standard read only through a paper is named as not opened.
- The protocol, with the ranking rule, the top-pick rule, the robustness rule and the 3-D bands, was hashed before the first ranking run, with the list of what had been seen.
- The margins between neighbours are reported beside the discretisation error of each ranking quantity.
- The order was checked at the primary setting and at every one-at-a-time setting, and the joint settings are reported as counts beside the verdict.
- The ranking per area is shown beside the same quantity per metre of pipe, or beside whatever the decision counts as cost, and any reversal is stated.
- A 3-D check with bands fixed in advance ran on the top pick and on a low-ranked option, and what the 3-D model shows beyond the 2-D ranking, such as bends and layout, is reported as a finding and kept out of the verdict.
- Any amendment was hashed before its runs, with what was known and which rules changed after which results.
- A measured figure from another specimen is labelled context, the differences between the specimens are listed, and no gap is explained away.
- The report says exploration, model only, not validated, and treats the absolute values as model values.
- Licence and attribution are given for every input taken from licensed data, on the figures as well.

## Limits

Keep these limits in mind when you rely on this guide:

- Model only; nothing here is validated. No measurement of this floor exists.
- The notice was not opened: the layers are Cho et al.'s quotation and are minima.
- The cushion's conductivity is assumed. The concrete's is the Annex 71 house's concrete value, taken through part A for a slab of the same material class, and its range is assumed. The foamed concrete's range comes from one paper, at densities above the value taken. The surface resistances come from part A, which takes them from ISO 6946 and EN 1264-2 without opening either standard: cited, not opened. The pipe-side resistance is part A's calculation.
- Steady state, bare mortar with no floor covering, one room temperature, and one circuit shape in 2-D, a counterflow pair. A covering would shift every number and may change the evenness.
- The pipe-side resistance is held at one value for every spacing and flow, and varied in its range alone, although it changes with the flow per pipe and the bore.
- The 3-D strip has no bends. The U-bend model has mirror planes in place of real neighbours, one bend radius of half the pitch, a cut end, and a fall of water temperature along the pipe steeper than a room's.
- The 3-D strip's mesh error estimate for the output is not supported, since the error is not monotone, though the difference between the 3-D levels is below 0.7 %. The U-bend's estimate for the spread at 100 mm is not supported either.
- The pipe lengths for 100 and 150 mm follow from the assumed area per circuit, not from a source.
- The ranking is per area of floor with equal flow per area; per metre of pipe it reverses.
- Cho et al.'s measured spread of 12.6 K at 200 mm is far above the model's 5.85 K, and this is not resolved.
