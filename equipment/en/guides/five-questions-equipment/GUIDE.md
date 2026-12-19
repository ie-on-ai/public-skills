---
name: five-questions-equipment
description: "Use when you are handed an equipment, machine or sensor dataset you have never seen and must find out, before any modelling, what it can and cannot answer: which of the five questions about equipment it serves (is it running, is it running right, is it running the same as its peers, does it show in the product, how do we keep it running as usual), what the files really hold, what the collection misses, which events left no record, which meanings were inferred, what one unit of analysis is, and how to read each parameter in its context: the stretches where its setting holds, the steady part, and the ramps and switching set apart."
license: CC-BY-4.0
---

# Five questions for an equipment dataset you've never seen

## Questions to ask

Ask these of the dataset, and of the person who hands it to you, before you fit any model to it.

Start with the five questions asked of equipment. They hold at any plant, and most studies of a machine serve one of them. Find the one your task serves, then hold the dataset against the last column, the data it needs.

| # | Question | What it covers | Data it needs |
|---|---|---|---|
| 1 | **Is it running?** | States and utilization, as SEMI E10 defines them | A state or event log with timestamps, and the planned schedule |
| 2 | **Is it running right?** | Signals against limits, drift and alarms | Sensor readings over time; the run, recipe or step context; the limits, and what kind of limit each one is |
| 3 | **Is it running the same as its peers?** | Chamber against chamber, tool against tool | The same signals from several units under the same conditions |
| 4 | **Does it show in the product?** | Equipment data against yield and quality | Product or lot identity on both the equipment data and the quality data |
| 5 | **How do we keep it running as usual?** | Wear and consumables, spare parts, the right time to replace or replenish, and the advice or action that follows | Run-to-failure or wear history; maintenance and part-change records |

Then ask:

1. **Which of the five does my task serve, and in what narrow form?** "Keep it running" is too wide to test. "Does anything measurable move before failure, and how early?" can be tested.
2. **Does the dataset hold the data that question needs?** If nothing in the files stands behind the last column, no model will answer the question.
3. **What does the machine do, and which signals should move when it wears, drifts or is changed?**
4. **How was the data collected?** The hardware, the sample interval, the file format and the time base.
5. **What do the files really hold?** Units, sessions, hours, samples, records and stated outcomes, counted from the files themselves, not read from the readme.
6. **What does the collection miss?** Flaws the readme admits, records that are absent, and units with no stated outcome.
7. **Which events could move the signals, and is each one recorded?** Setting changes, maintenance, part changes, failures, and steps in the data that no record explains.
8. **Which meanings did I infer rather than read?** State codes, the time base, and empty or placeholder records, each with what it was checked against.
9. **What is one unit of analysis, and does one real instance of it look right?**

## Guide

Start from the machine, not from the data file. Before any statistics, write down what the equipment does, how its data was collected, and what that collection misses. An analysis is only as good as the chain under it: how the machine is connected to the collection, the recipe or settings it ran, the collection itself, and only then the numbers.

Work through these steps in order, and write each answer down before you start the next.

### Step 1: name the question and the data it needs

Pick the one of the five questions that your task serves, and narrow it until it can be tested. Hold the dataset against that question's last column, the data it needs. Write down which parts of the question the dataset can serve and which it cannot, before any statistics.

### Step 2: describe the machine and the collection

Say what the machine does, in plain physics, and which signals should move when it wears, drifts or is changed. Label this as background: expectations from physics are hypotheses, not findings. Then say how the data was collected: the hardware, the sample interval, the file format and the time base.

### Step 3: take the census

Count what the files really hold, for every unit and session: the duration, the samples, the records of each kind and the stated outcome. Check that time never steps backward and that the sample interval is what the readme says. A census often finds what the readme leaves out.

### Step 4: write down what the collection misses

List what the files miss: flaws the readme admits, records that are absent, units with no stated outcome. Leave out the values that a documented flaw makes unreliable, and say that you did.

### Step 5: take the event census

List every kind of event that could move the signals, and say for each whether a record covers it: setting changes, maintenance, part changes, failures and operator actions. Add the traces in the data itself, the steps and jumps that no record explains. A step with no record is a finding, not noise to smooth away.

### Step 6: write down every inferred meaning

Name each meaning you had to infer rather than read: what a state code means, the time base, which records are empty or placeholders. Give each one the basis it rests on, and check it against another signal where you can. Choose a check that could fail. When a recorded code could mean the obvious thing or its opposite, a check against a physical measurement decides.

### Step 7: define the unit of analysis

Choose one unit, such as a run, a cycle, a step or a session. Write its definition in one sentence, say what it is not, and draw one real instance before you count anything. Then check the definition against an independent record, such as an operator's log.

### Step 8: read each parameter in its context

A value means something only inside the context that sets it. For each parameter you use, work in this order:

1. Find the context that sets the parameter, such as a recipe step, a setting, or the state of a gate or a load, and the stretches of time where that context holds. Do not compare values across a change of context.
2. Inside each stretch, find what holds steady: a flat level if there is one, or a steady rate if the parameter is meant to rise or fall.
3. Set the ramps up and down and the moments of switching on or off apart from the steady part, and write down where you cut and why.
4. Only then look for anomalies, by comparing the steady parts.

Then move each cut, one at a time, and check that the answer does not depend on it.

The guide [Reading one equipment signal: activation, ramp-up, steady state, ramp-down](https://ie-on-ai.github.io/en/guides/reading-an-equipment-signal/) sets this step out phase by phase, with its own checks.

### Step 9: write what the dataset can answer

Before any model, write which parts of the question the dataset can answer, which it can only describe, and which it cannot answer at all. If you go on to test hypotheses, fix the decision rules before the first test runs, and record what you had already seen when you wrote them. A pattern on two units is a description, not a warning time.

If you expect to test anything, set part of the data aside before Step 3 reads any values. The guide [Testing a finding on equipment data before you trust it](https://ie-on-ai.github.io/en/guides/testing-an-equipment-finding/) takes the testing from there.

## Checks

Run these on your own write-up before you fit a model:

- It names one of the five questions, in a form narrow enough to test, and the data that question needs.
- It says what the machine does and how the data was collected before it shows any statistic, and it labels the physics background as background.
- The census counts every unit and session from the files: the duration, the samples, the records and the stated outcome, with the time order and the sample interval checked.
- Every flaw the readme admits is listed, and the values it makes unreliable are left out.
- The event census lists every kind of event that could move the signals, recorded or not, and every step in the data that no record explains.
- Every inferred meaning has its basis beside it, and at least one check that could have failed.
- The unit of analysis has a one-sentence definition, a note of what it is not, one drawn instance, and a check against an independent record.
- Each parameter used is read inside its context: the stretches where the context holds, the steady level or rate inside them, and the ramps and switching set apart, with every cut written down and moved once to see whether the answer changes.
- It says what the dataset can answer, what it can only describe and what it cannot answer. Any decision rules were fixed before the first test, with what had been seen noted.

## Limits

Keep these limits in mind when you rely on this guide:

- The five questions are a working frame for equipment, not a standard. SEMI E10 is named only for the states and utilization in question 1.
- The guide tells you what a dataset can and cannot answer before modelling. It does not tell you whether a model fitted afterwards is right; the testing guide linked in Step 9 covers that.
- The worked example and the compressor show the method, not results that carry over to other equipment.
- Moving one cut at a time shows whether a single cut decides the answer. It does not test cuts moved together.
- An inferred meaning stays an inference after its check. The check shows that the meaning fits the data, not that anyone documented it.
- Decision rules written after looking at the data are not blind. Saying what you had seen lets a reader weigh the verdicts; it does not make the rules blind.
