---
name: ie-on-ai-equipment
description: "Use when inspecting an unfamiliar equipment sensor dataset, separating signal phases (activation, ramp-up, steady state, ramp-down), or testing an equipment finding with hold-back, rehearsal, and controls before reporting it."
license: CC-BY-4.0
---

# IE on AI — Equipment Data Skills

Consolidated router for 3 approved IE on AI equipment guides, bundled under `guides/<slug>/GUIDE.md`. Open only the guide(s) relevant to the current question and follow their checks and limits.

| Guide | When to open | File |
|---|---|---|
| Five questions for an equipment dataset you've never seen | Use when you are handed an equipment, machine or sensor dataset you have never seen and must find out, before any modelling, what it can and cannot answer: which of the five questions about equipment it serves (is it running, is it running right, is it running the same as its peers, does it show in the product, how do we keep it running as usual), what the files really hold, what the collection misses, which events left no record, which meanings were inferred, what one unit of analysis is, and how to read each parameter in its context: the stretches where its setting holds, the steady part, and the ramps and switching set apart. | [guides/five-questions-equipment/GUIDE.md](guides/five-questions-equipment/GUIDE.md) |
| Reading one equipment signal: activation, ramp-up, steady state, ramp-down | Use when reading one signal, sensor trace or parameter from a machine before looking for an anomaly, drift or fault in it: finding the context that sets the signal and the switch into it (activation: a gate, a load state read from motor current, a recipe step, a setting), setting apart the ramp-up after switching on and the ramp-down after switching off, finding what holds steady in between (a flat level, or a steady rate where the signal is meant to rise or fall), comparing only steady parts with steady parts, writing down every cut with its share of the samples, and moving each cut once to see whether the answer changes. | [guides/reading-an-equipment-signal/GUIDE.md](guides/reading-an-equipment-signal/GUIDE.md) |
| Testing a finding on equipment data before you trust it: hold back, rehearse, fix the rules | Use when a pattern, model, monitor or alarm rule found in equipment, machine or process data is about to be trusted, reported or deployed: setting part of the data aside before the first look (by time, by unit or at random) and saying what a verdict on it stands for, rehearsing the test on the known part with the same functions, its controls and a yardstick built from few repeats included, scoring plain rivals by the same rule, writing and committing each hypothesis with its deciding number and its lines for supported, rejected and cannot tell before the held-back data is opened, counting false alerts beside hits, counting the units the machine stopped or rejected both ways, labelling anything looked at after a verdict as described after the tests, having one independent reviewer rerun the case, and rebuilding every number from the raw data. | [guides/testing-an-equipment-finding/GUIDE.md](guides/testing-an-equipment-finding/GUIDE.md) |

## Questions each guide answers

### Five questions for an equipment dataset you've never seen

- Which of the five questions about equipment can this dataset answer, and which can it not?
- What does the machine do, how was its data collected, and what does the collection miss?
- What do the files really hold, unit by unit, and which events that moved the machine left no record?
- Which meanings in the data did I infer rather than read, and what was each one checked against?

- Guide: [guides/five-questions-equipment/GUIDE.md](guides/five-questions-equipment/GUIDE.md)
- Web: https://ie-on-ai.github.io/en/guides/five-questions-equipment/

### Reading one equipment signal: activation, ramp-up, steady state, ramp-down

- What switches the machine into the state where this signal means something, and how do I read that state from the data?
- Which readings belong to the ramp-up and the ramp-down, and where exactly did I cut them off?
- What holds steady inside the state, a level or a rate, and is that the only thing I compare?
- Does the answer change when one cut is moved?

- Guide: [guides/reading-an-equipment-signal/GUIDE.md](guides/reading-an-equipment-signal/GUIDE.md)
- Web: https://ie-on-ai.github.io/en/guides/reading-an-equipment-signal/

### Testing a finding on equipment data before you trust it: hold back, rehearse, fix the rules

- Which part of the data did I set aside before looking, and what can a verdict on it stand for?
- What is the deciding number for each hypothesis, and where are its lines for supported, rejected and cannot tell?
- Which plain rival was scored by the same rule, and does the method beat it?
- What had I already seen when I wrote the rules, and what did an independent review change?

- Guide: [guides/testing-an-equipment-finding/GUIDE.md](guides/testing-an-equipment-finding/GUIDE.md)
- Web: https://ie-on-ai.github.io/en/guides/testing-an-equipment-finding/

## License

CC-BY-4.0 (see `CONTENT-LICENSE.md`). Area page: https://ie-on-ai.github.io/en/equipment/
