---
name: reading-an-equipment-signal
description: "Use when reading one signal, sensor trace or parameter from a machine before looking for an anomaly, drift or fault in it: finding the context that sets the signal and the switch into it (activation: a gate, a load state read from motor current, a recipe step, a setting), setting apart the ramp-up after switching on and the ramp-down after switching off, finding what holds steady in between (a flat level, or a steady rate where the signal is meant to rise or fall), comparing only steady parts with steady parts, writing down every cut with its share of the samples, and moving each cut once to see whether the answer changes."
license: CC-BY-4.0
---

# Reading one equipment signal: activation, ramp-up, steady state, ramp-down

## Questions to ask

Ask these of one signal before you look for anything unusual in it.

1. **What sets this signal?** A value means something only inside the state that produces it: a gate on or off, a compressor under load or at rest, a recipe step, a setting.
2. **How do I know which state the machine was in?** If no state log exists, the state has to be read from another signal, and that reading has to be checked.
3. **Which readings were taken while the machine was still starting or stopping?** They belong to the ramp-up and the ramp-down, not to the steady part.
4. **What holds steady in between?** It can be a flat level. Where the signal is meant to rise or fall, it is a steady rate.
5. **Where did I cut, and how much did each cut remove?**
6. **Does the answer survive when one cut is moved?**

## Guide

A signal from a machine is a sequence of phases. The machine is switched into a state (activation), it takes some time to get there (ramp-up), it holds (steady state), and it is switched out again (ramp-down). Most false findings in equipment data come from comparing a value in one phase with a value in another. Work through the phases in this order for each signal you use, and write each cut down as you make it.

### Step 1: activation, the context

Find what sets the signal, and the stretches of time where that context holds. Name the switch into it: a gate signal, a load state, a recipe step, a setting. If the data has no state log, read the state from a signal that follows it, such as the motor current, and check that reading against at least one signal it does not use. Do not compare values across a change of context.

### Step 2: ramp-up

Set apart the readings just after the switch, while the machine spins up, heats or settles. Look at the first readings of many stretches together: where they stop differing from the readings after them is where the ramp-up ends. Write down the cut and how many readings it removes.

### Step 3: steady state

Inside what is left, find what holds steady. If the signal has a flat level, read the level. If the signal is meant to rise or fall, as a tank pressure does while a compressor fills the tank, no level exists, and the steady thing is the rate. Check that it is steady: a straight line should explain most of the movement in most stretches. Read only this part.

Neither idea is new. Identifying steady state in process data on-line [2] and monitoring a batch process along its run [3] are established topics in process control, and those papers are the place to go further. The steps here are a working order for a first reading, not a method from either paper.

### Step 4: ramp-down

Set apart the switching off and what follows it: the run-on without load, the cooling, the samples with the gate off. These readings can be a signal of their own, with their own steady part, but they do not belong in the steady state of Step 3.

### Step 5: only then the anomaly

Compare steady parts with steady parts: one stretch against another, one day against another, one unit against its peers. Look at what the ramps do separately. A ramp that grows longer can be a finding too, but it is a different finding from a steady level that moves.

### Then: every cut, its share, and its sensitivity

List every cut with its reason. Give each kept phase its share of the samples, so a reader can see how much of the record the answer rests on. Then move each cut, one at a time, and check whether the answer changes. A cut that sits close to the values it judges deserves the closest look.

## Checks

Run these on your own reading of a signal:

- The context that sets the signal is named, with the switch into it.
- The state is read from a signal and checked against at least one signal it does not use.
- The ramp-up and the ramp-down each have a written cut, a reason, and the number of readings removed.
- The steady part is stated as a level or as a rate, with a check that it is steady.
- No value is compared across a change of context, and no ramp reading is counted in the steady part.
- Each kept phase has its share of the samples.
- Each cut was moved once, and the write-up says which results changed.

## Limits

Keep these limits in mind when you rely on this guide:

- The five steps are a working order, not a standard.
- Some signals never settle inside a state. For those the steps end at Step 3 with "no steady part found", and that is a result to report.
- Moving one cut at a time shows whether a single cut decides the answer. It does not test cuts moved together.
- A state read from another signal stays an inference after its check.
- The guide reads one signal. It does not say whether a finding on that signal would hold on new data; that needs a test with rules fixed beforehand.
- The worked example shows the method, not a result that carries over to other equipment.
