---
name: ie-on-ai-simulation
description: "Use when choosing a simulation approach, checking FEA/FEM warpage or stress claims, validating thermal or floor-heating models against measurement, ranking designs, or cutting physical experiments with a calibrated model."
license: CC-BY-4.0
---

# IE on AI — Simulation & FEA Skills

Consolidated router for 6 approved IE on AI simulation guides, bundled under `guides/<slug>/GUIDE.md`. Open only the guide(s) relevant to the current question and follow their checks and limits.

| Guide | When to open | File |
|---|---|---|
| Checking a warpage simulation in advanced packaging: fan-out wafer and panel models, before they meet measurement | Use when running, receiving, reviewing or reporting a warpage, curvature or deflection simulation (FEM, plate or 3-D solid, linear or geometrically nonlinear, elastic or viscoelastic) of a strip, wafer, panel or package, before its numbers are trusted: checking the solve against a closed form on the reported quantity over a mesh series (and spotting an exactly representable case that cannot show convergence), refining the production model's own mesh for the reported quantity, checking gradients against exact derivatives and finite differences and their cost, deciding whether a linear solve is enough from the deflection-to-thickness ratio, stating which supports and orientations are assumed, checking a simplified model (plate) against a fuller one (3-D solid) by a rule fixed in advance, and only then comparing with measurement; or when a document calls such a model "validated", "converged" or "exact". | [guides/checking-a-warpage-model/GUIDE.md](guides/checking-a-warpage-model/GUIDE.md) |
| Choosing a simulation approach for a manufacturing or design question: which math model, and what it must show first | Use when someone plans, proposes, reviews or reports the use of a simulation or model for an engineering decision; when the choice is between finite element method (FEM) or another field model, a simplified or reduced model, a surrogate, emulator or neural operator, a hybrid or grey-box model, or a data-driven or machine-learning model; when a model is used to rank designs and pick what to build or test, or to predict a value against a limit, a specification or a budget; when someone claims that simulation cut experiments or builds; or when someone asks whether to simulate or to measure. | [guides/choosing-a-simulation-approach/GUIDE.md](guides/choosing-a-simulation-approach/GUIDE.md) |
| Fewer warpage experiments in advanced packaging: what simulation can save, and what to doubt | Use when planning, reviewing or reporting a calibration or a design search that uses simulation (FEM, a surrogate or an emulator) to need fewer physical experiments, builds or FEM runs: listing the unknowns and the precision a decision needs, checking whether the candidate experiments can separate the unknowns (rank, conditioning, gradients), choosing the next experiment, setting a stopping rule and its comparators before the first run, holding a case out, checking whether a fit has absorbed missing physics, checking a model's ranking on measured cases before using it to screen designs, or judging a claim that a method needs fewer experiments or runs. | [guides/cutting-runs-with-simulation/GUIDE.md](guides/cutting-runs-with-simulation/GUIDE.md) |
| Floor-heating pipe spacing for a Korean standard floor (ondol): ranking with a model, and what it does not show | Use when ranking design options with a simulation model where no measurement of the options exists, such as floor-heating pipe spacings or layer build-ups, heater or cooling-channel spacings: naming the use as screening (an order between options) and not prediction; tracing every input to an opened source, a source quoted by another work, another study or an assumption with a range; fixing the ranking rule, the robustness rule and the 3-D check before the runs; comparing the margins with the discretisation error; varying the inputs one at a time and together; checking a 2-D order with a 3-D model that has the real pipe path (bends, serpentine against spiral); and stating what a model-only ranking does not show (values against a limit, a measured figure from another specimen, the layout, the bend radius, the pipe length). | [guides/ranking-pipe-spacings/GUIDE.md](guides/ranking-pipe-spacings/GUIDE.md) |
| Before you trust a simulation result: reviewing warpage and stress reports | Use when reviewing, writing or approving a deck, report, card or reply that states finite element (FEA/FEM), structural or thermal simulation, warpage or stress results, or surrogate/AI-model accuracy (PhysicsNeMo, neural operators); or when a document calls a simulation "validated", "converged", "exact" or "정답", or compares tools such as ANSYS, Abaqus or Warp. | [guides/reviewing-fea-claims/GUIDE.md](guides/reviewing-fea-claims/GUIDE.md) |
| Testing a house floor-heating simulation against measured data: fixing the comparison rules first | Use when testing a building, HVAC, heating or process model (a floor-heating circuit, a slab, a room, a heat exchanger) against measured data from a test house or a plant: fixing the comparison before reading outcomes (periods chosen from input channels, items and bands with their basis, assumed inputs with ranges from a source or a physical reason, a robustness rule, a calibration named in advance as secondary, a naive baseline, a design check, a hash, a list of what was seen), giving separate verdicts for prediction and screening, reading "not decidable under the protocol", scoring a baseline on the same items, looking behind a total that agrees, reading a failing secondary item, keeping calibration out of the verdict, or handling a mismatch between the code and the hashed protocol. | [guides/testing-a-floor-heating-model/GUIDE.md](guides/testing-a-floor-heating-model/GUIDE.md) |

## Questions each guide answers

### Checking a warpage simulation in advanced packaging: fan-out wafer and panel models, before they meet measurement

- Has the solver been checked against a closed form, on the quantity it reports, in a case that could have shown a convergence failure?
- Are the gradients right, and what do they cost against finite differences?
- Is a linear solve enough at this deflection, and which supports were assumed?
- Was the simplified model checked against a fuller model of the same part?
- Only after all that, does the model agree with the measurement, under a rule fixed in advance?

- Guide: [guides/checking-a-warpage-model/GUIDE.md](guides/checking-a-warpage-model/GUIDE.md)
- Web: https://ie-on-ai.github.io/en/guides/checking-a-warpage-model/

### Choosing a simulation approach for a manufacturing or design question: which math model, and what it must show first

- What decision will the result serve, and is it used to rank options or to hold a value against a limit?
- Which model class can answer the question, and what must exist before it can work?
- What evidence does that use need, and in what order?
- Can simulation cut experiments here, and against what is the saving counted?
- When is a measurement the cheaper or the only answer?

- Guide: [guides/choosing-a-simulation-approach/GUIDE.md](guides/choosing-a-simulation-approach/GUIDE.md)
- Supporting files: [guides/choosing-a-simulation-approach/cases.md](guides/choosing-a-simulation-approach/cases.md), [guides/choosing-a-simulation-approach/cautions.md](guides/choosing-a-simulation-approach/cautions.md), [guides/choosing-a-simulation-approach/classes.md](guides/choosing-a-simulation-approach/classes.md)
- Web: https://ie-on-ai.github.io/en/guides/choosing-a-simulation-approach/

### Fewer warpage experiments in advanced packaging: what simulation can save, and what to doubt

- Which unknowns must the experiments pin down, how precisely, and can the candidate experiments separate them at all?
- When do I stop, and what is the count of experiments or runs compared against?
- What could a fit be absorbing that the model lacks, and would I notice?
- Before I screen designs with a model, has it ranked measured cases correctly?

- Guide: [guides/cutting-runs-with-simulation/GUIDE.md](guides/cutting-runs-with-simulation/GUIDE.md)
- Web: https://ie-on-ai.github.io/en/guides/cutting-runs-with-simulation/

### Floor-heating pipe spacing for a Korean standard floor (ondol): ranking with a model, and what it does not show

- What will the result decide, and is that a ranking of options or a value held against a limit?
- Where does each layer and material value come from, and which values were assumed?
- Are the margins between the options far larger than the numerical error?
- Does the order hold at every setting of the uncertain inputs, varied one at a time and together?
- Does a 3-D model with the pipe's real path keep the order, and what does it show that a 2-D section cannot?
- What does a ranking made with a model alone not show?

- Guide: [guides/ranking-pipe-spacings/GUIDE.md](guides/ranking-pipe-spacings/GUIDE.md)
- Web: https://ie-on-ai.github.io/en/guides/ranking-pipe-spacings/

### Before you trust a simulation result: reviewing warpage and stress reports

- What was this simulation result checked against, its own equations or a measurement?
- Has the number I am asked to use stopped changing as the mesh was refined, and can it stop at all?
- Which assumptions does the result rest on, and are they written beside it?
- When an AI surrogate reports its accuracy, accurate against what, and on which cases?

- Guide: [guides/reviewing-fea-claims/GUIDE.md](guides/reviewing-fea-claims/GUIDE.md)
- Supporting files: [guides/reviewing-fea-claims/cautions.md](guides/reviewing-fea-claims/cautions.md)
- Web: https://ie-on-ai.github.io/en/guides/reviewing-fea-claims/

### Testing a house floor-heating simulation against measured data: fixing the comparison rules first

- Were the periods, items, bands and assumed-input ranges fixed before any measured outcome was read, and what had been seen?
- Which use is being judged, prediction or screening, and what does each verdict say?
- Does each item hold at every plausible setting of the assumed inputs, or only at the primary one?
- What does the model add over a naive baseline that uses the same measured inputs?
- Does a total that agrees hide errors that cancel, and which part of the model is weakest?

- Guide: [guides/testing-a-floor-heating-model/GUIDE.md](guides/testing-a-floor-heating-model/GUIDE.md)
- Web: https://ie-on-ai.github.io/en/guides/testing-a-floor-heating-model/

## License

CC-BY-4.0 (see `CONTENT-LICENSE.md`). Area page: https://ie-on-ai.github.io/en/simulation/
