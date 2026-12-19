---
name: testing-an-equipment-finding
description: "Use when a pattern, model, monitor or alarm rule found in equipment, machine or process data is about to be trusted, reported or deployed: setting part of the data aside before the first look (by time, by unit or at random) and saying what a verdict on it stands for, rehearsing the test on the known part with the same functions, its controls and a yardstick built from few repeats included, scoring plain rivals by the same rule, writing and committing each hypothesis with its deciding number and its lines for supported, rejected and cannot tell before the held-back data is opened, counting false alerts beside hits, counting the units the machine stopped or rejected both ways, labelling anything looked at after a verdict as described after the tests, having one independent reviewer rerun the case, and rebuilding every number from the raw data."
license: CC-BY-4.0
---

# Testing a finding on equipment data before you trust it: hold back, rehearse, fix the rules

## Questions to ask

Ask these before you report a finding from equipment data, or build an alarm on it.

1. **Which data judged the finding, and had I seen it?** A pattern found and judged on the same data has not been tested.
2. **What was set aside, and how?** By time, by unit or at random, and what a verdict on it can stand for: the same units later, new units, or a new machine.
3. **What decides?** One number per hypothesis, with its lines for supported, rejected and cannot tell, written before the test.
4. **What is the plainest method that could do the same job?** Score it by the same rule.
5. **How many false alerts come with the hits?**
6. **What did I look at after the verdicts?** It is a description, not a test.
7. **Who checked it without being told the answer?**

## Guide

The guide [Five questions for an equipment dataset you've never seen](https://ie-on-ai.github.io/en/guides/five-questions-equipment/) ends where a dataset has been read and a question chosen. This guide starts there. Its order matters more than any single step: what is fixed before the data is opened can be trusted afterwards, and what is decided after cannot.

Three of its ideas are standard. Judging a model on data that was not used to fit it is textbook material [3]. Fixing the analysis plan before the outcomes are seen is known as preregistration [4]. And information that reaches a model from the data that later judges it, known as leakage, is a documented cause of results that do not hold up [5].

### Step 1: hold data back before the first look

Set part of the data aside before you read any value in it. Split by time if the finding has to hold later, by unit if it has to hold on new units, at random only if neither matters. Of the held-back part, read only its shape: rows, dates, columns. Write down what a verdict on it can stand for. Check two traps: the held-back part can overlap the known part, and a file listing can carry the outcome, as when file names hold labels or a run count equals a unit's life. Where the design allows, hold back whole days or batches: a held-back part drawn from the same days or batches as the known part shares their conditions, so agreement between the two is partly by construction. If it must share them, the verdict says so.

### Step 2: rehearse on the known part

Cut the known part the way the test will cut the whole, and run the judged numbers with the same functions the test will use. The rehearsal shows how much each number moves by chance and by choice, which is what you need to set a line. Where a rule must pick one of several equal choices, such as a seed, rehearse all of them.

Rehearse the control as well. A reading chosen because the change should not reach it can still move with it; if it does on the known part, it cannot tell the change from the day, and the write-up reports it beside the verdicts it was meant to guard. When the yardstick is built from a few repeats, such as a handful of reference runs or healthy units, rehearse it with each repeat left out in turn: a spread from few repeats is itself uncertain, and the line has to hold with any one of them gone.

### Step 3: score plain rivals of the same shape

For every method, score the plainest method that could do the same job, by the same rule and on the same samples: the last value carried forward, the recent rate, a limit on each signal, the typical path of sister units. A model earns credit only for what it adds over that rival.

### Step 4: write and commit the rules before the test

For each hypothesis write a prediction, the one number that decides it, the lines for supported, rejected and cannot tell, and the smallest sample that can decide. State what has been opened and what has been seen. The person who owns the question agrees, and the rules are committed, so the history shows the order. Verdicts are written to files by the test script, not typed. A badly built rule gives "cannot tell" and a new hypothesis, never a moved line.

### Step 5: measure honestly

Fit once on the known part and judge once on the held-back part. Give every number its spread. Count false alerts beside hits, per machine or per quiet day where that is the unit. Showing a failure while it happens is not warning of it, and a risk is not a date.

Where the machine stops, rejects or sorts the units it works on, find out what its limit acts on. A measure the limit acts on agrees with the stop by construction, and a measure that exists only on the units let through is read on survivors. Judge each verdict both ways, with the stopped units left out and with them counted at the worst value, and say whether it holds both ways.

### Step 6: label what you looked at afterwards

Anything examined after a verdict goes into separate, labelled work: "described after the tests". It can explain a result and suggest the next hypothesis. It does not change a rule or a verdict.

### Step 7: one independent review

A reviewer who is given the case but not its conclusions reruns it and recomputes the key numbers another way. The reviewer looks for claims beyond the tests, unfair rivals and stated causes. With few units, the review gives each unit's number and the verdict with each unit left out. Apply the findings and record them.

### Step 8: close

Every number in the write-up comes from a file the scripts wrote. Rebuild the case from the raw data and confirm that the files come out the same.

## Checks

Run these on your own test before you report it:

- The held-back part was set aside before any value in it was read, and the write-up says how it was split and what a verdict on it stands for.
- The rehearsal used the same functions as the test and shows how much each judged number moves.
- Each control was rehearsed against the change on the known part, and the write-up reports it beside the verdicts it guards.
- A yardstick built from a few repeats was rehearsed with each repeat left out in turn.
- Each method has a plain rival scored by the same rule on the same samples.
- Each hypothesis has one deciding number and its lines for supported, rejected and cannot tell, committed before the held-back part was opened.
- The write-up says what had been seen when the rules were written.
- Every number has its spread, and false alerts are counted beside hits.
- Units the machine stopped, rejected or sorted out were counted both ways, and the write-up says whether each verdict holds both ways.
- Everything looked at after a verdict is labelled, and no rule or verdict changed.
- One reviewer reran the case without its conclusions, and the write-up says what the review changed.
- Every number comes from a file, and the case rebuilds from the raw data.

## Limits

Keep these limits in mind when you rely on this guide:

- The eight steps are a working method, not a standard. References [3] to [5] are further reading on three of its ideas; nothing here is taken from them.
- A held-back part can be used once. After its verdicts are read, anything further on it is a description.
- Rules written after a rehearsal are not blind to the known part. Saying what had been seen lets a reader weigh the verdicts.
- "Cannot tell" is a result. It says the data could not decide at the lines that were set, not that the effect is absent.
- A split by time tests the same units later. It says nothing about new units or another machine.
- Counting stopped units both ways bounds a verdict; it does not recover what the stopped units would have measured.
- The worked examples show the method, not results that carry over to other equipment.
