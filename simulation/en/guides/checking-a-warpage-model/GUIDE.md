---
name: checking-a-warpage-model
description: "Use when running, receiving, reviewing or reporting a warpage, curvature or deflection simulation (FEM, plate or 3-D solid, linear or geometrically nonlinear, elastic or viscoelastic) of a strip, wafer, panel or package, before its numbers are trusted: checking the solve against a closed form on the reported quantity over a mesh series (and spotting an exactly representable case that cannot show convergence), refining the production model's own mesh for the reported quantity, checking gradients against exact derivatives and finite differences and their cost, deciding whether a linear solve is enough from the deflection-to-thickness ratio, stating which supports and orientations are assumed, checking a simplified model (plate) against a fuller one (3-D solid) by a rule fixed in advance, and only then comparing with measurement; or when a document calls such a model \"validated\", \"converged\" or \"exact\"."
license: CC-BY-4.0
---

# Checking a warpage simulation in advanced packaging: fan-out wafer and panel models, before they meet measurement

## Questions to ask

Ask these of a warpage result, or of the person who hands it to you, in this order. Each answer is worth something only if the ones before it hold.

1. **Has the solver been checked against a closed form, on the quantity it reports?** Name the closed form, the quantity (curvature, warpage, a corner value) and the meshes. A check on a different quantity does not count.
2. **Could that check have failed?** If the elements reproduce the closed-form solution exactly, the error sits at round-off on every mesh and says nothing about how a real case converges. Ask for a control that has to converge, and for its observed order, and then for a refinement of the production model itself on the reported quantity.
3. **If the model returns gradients, were they checked against exact derivatives or finite differences, and what did they cost?**
4. **How large is the deflection against the thickness?** Once it is no longer small, a linear solve can be wrong by large factors. Ask whether a geometrically nonlinear solve was run.
5. **Which supports, orientation and gravity does the result assume, and where do they come from?** If the measurement report does not state them, every support case is an assumption, and should be labelled as one.
6. **Was the simplified model (a plate, a strip, a homogenised layer) checked against a fuller model of the same part, by a rule fixed before the comparison?**
7. **Only then: does the model agree with the measurement, under a rule fixed in advance, at every measured value?** One matching value among many is not agreement.
8. **Which of these checks are verification, and which is validation?** A closed form verifies, and so does another solver whose own result is verified; a 3-D solid checks the model form. Only a measurement validates.

## Guide

A warpage number from a simulation answers several questions at once, and each needs its own check. Verify first: the NASA handbook calls it advantageous to verify before validating, because validating an unverified model assumes that it works as designed (NASA-HDBK-7009B [6], whose pages are still marked draft). That holds for any simulation. The finer order below, five checks for one warpage model, each assuming the ones before it, is our practice:

| Check | Question it answers | Kind |
|---|---|---|
| 1. Closed form over a mesh series | Is the equation solved right? | Verification of the code |
| 2. Gradients against exact derivatives and finite differences | Are the sensitivities right, and what do they cost? | Verification of the code |
| 3. Linear against geometrically nonlinear, and the supports | Is the physics of the deformation adequate at this size? | Model form: assumptions to check |
| 4. Simplified model against a fuller model of the same part | Is the simplification adequate? | Model-form check against a higher-fidelity model |
| 5. Model against measurement | Does the model stand for the real part? | Validation |

The [guide to reviewing a simulation claim](https://ie-on-ai.github.io/en/guides/reviewing-fea-claims/) gives the wider review and the cautions behind it. This guide is the order of checks for one warpage model. If the model is later used to need fewer experiments, the [guide on cutting experiments with simulation](https://ie-on-ai.github.io/en/guides/cutting-runs-with-simulation/) takes over from Step 5. New to these guides? [Choosing a simulation approach](https://ie-on-ai.github.io/en/guides/choosing-a-simulation-approach/) helps you pick a model class for a question and says what it must show first.

### Step 1: check the solve against a closed form, on the reported quantity, over a mesh series

For any simulation, check the code against a benchmark with a known answer, an analytical solution where one exists, and estimate the error on the output the application uses [7]. For a warpage model, pick a case with a closed form that is close to your problem, such as a bimaterial strip under a temperature change. Two mesh levels give an observed order against a closed form [8]; use at least three, the convention for an error estimate [9], and report the error of the quantity you will use, not of a quantity that is easier to converge.

Then ask whether the test could have failed. With quadratic elements and a layer interface on element edges, the closed-form solution of a bimaterial strip lies inside the element space: every mesh reproduces it, the error is round-off, and it rises slowly as the mesh grows. A test whose exact solution the scheme reproduces cannot show its convergence rate [8]. That shows the code solves its equations; it does not show how a real case converges. The [review guide](https://ie-on-ai.github.io/en/guides/reviewing-fea-claims/) lists this trap under its convergence cautions (C6, C8 and C11). So add a control that has to converge, such as lower-order elements or an interface that cuts through elements, and report its observed order. A real package, with interfaces off element edges and corners, is in the control's situation, not the exact one. The control shows that the code converges when it has to, but not at what rate your model converges. So refine the production model itself, following the procedure Celik et al. [9] give for CFD, applied here to FEM: check iterative convergence first, use at least three systematically refined meshes with a refinement ratio above about 1.3, compare the observed order with the method's formal order, and report an error band with a safety factor, not only the change per level. That band assumes the levels lie where the observed order is close to the formal one. Our test for it is a monotone sequence, ratios of at least 1.3, an observed order between 0.5 and 2 times the formal order, and an observed order that changes by no more than a factor 2 between successive triplets of levels; that test is our reading of Celik et al., not a number from the paper. Where it fails, because the observed order is far below the formal one or the sequence oscillates, do not compute the band. Give the spread of the reported value over the levels instead, and say that it is a lower bound on the error while the sequence has not reached its asymptote.

### Step 2: check the gradients and their cost

If the model returns gradients (for calibration, sensitivity or design), check them against exact derivatives where a closed form exists, and against central finite differences at more than one step size; two is our minimum. A large step carries truncation error and a small one round-off, so a single step can mislead [10]. Time both methods over the mesh series and with the number of parameters you will actually use. The adjoint's cost does not grow with the number of parameters: it is a small multiple of one forward solve, plus storage [10], [11]. Central finite differences cost two forward solves per parameter.

Remember that the gradient is the derivative of the discrete model, discretisation error included [11]. It equals the exact derivative only when the discrete model reproduces the exact solution.

### Step 3: decide whether a linear solve is enough, and state the supports

Compute the deflection over the thickness for every result. The linear plate solution assumes deflections small compared with the thickness [12], and theory gives no single number for small: published limits run from 0.1 to 0.5 of the thickness, depending on the supports, the load and whether deflection or stress is judged [13]. The campaigns below flag any ratio above 0.3; that is our working threshold, not a limit from theory. Above it, a plate stiffens as it bends and can turn into a cylinder-like shape, so run a geometrically nonlinear solve and report how much it changes the answer. A result that breaks an assumption of its model carries a warning that says so [14].

Then deal with the supports. A measured part lies on something, in some orientation, under its own weight. If the measurement report does not say how, run the plausible supports and orientations, label every one as assumed, and report the spread they cause; NASA-STD-7009B [14] asks for a record of the assumptions and of every sensitivity analysis. Do not choose one because it happens to land near the measurement: that would be a calibration, and would have to be recorded as one.

### Step 4: check the simplified model against a fuller model of the same part

A plate, a strip or a homogenised layer is a modelling choice, an abstraction assumed not to affect the intended use significantly [6]. Check it against a fuller model of the same part and the same inputs, such as a 3-D solid with the same nonlinearity, by a rule fixed before the comparison (for example, agreement within 1 % at every step). Report the mesh error of the fuller model beside each ratio, and mark any decision that its mesh error could flip as not robust; these two steps are our practice. This is a model-form check against a higher-fidelity model, not verification of the solve. In ASME V&V 10 the adequacy of a model's form is a question for validation (read indirectly, through a NAFEMS and ASME flyer [15]), and comparing two models answers it only relative to the fuller one. It says nothing about whether either model matches the real part.

### Step 5: only then, compare with measurement

Fix the agreement rule before the comparison, for example within 25 % of the measured value at every measured step. Fixing rules in advance is pre-specification (Nosek et al. [16] on preregistration); the campaigns below did it by recording a protocol's hash and date, which is our way of doing it and, unlike an independent registry, is self-reported. The band should come from what the decision can tolerate. Authorities differ on where the measurement's uncertainty belongs. Oberkampf and Barone [17] keep any judgement of adequacy out of a validation metric, and count a result judged adequate because it lies within the experimental uncertainty band as an improper use; JCGM 106 [18] makes the measurement uncertainty an input to a stated decision rule, with the requirement and the consequences of a wrong decision; that is a rule for conformity assessment, not for validating a model. Our practice: report the measurement's uncertainty beside the error, and do not widen the band by it.

State what the measurement report gives: the definition of the warpage, the support, the orientation, the temperature, the number of samples and the uncertainty. The measured quantity has to be defined before a number can be compared with it [19]. For package warpage at elevated temperature, JEITA ED-7306 [1] defines it against a least-squares reference plane over the measuring zone and asks for at least three samples per condition; a comparison with one specimen falls below that. Compare every measured value, not the one that fits, and report the largest error beside the average [17]. That agreement means the rule holds at every measured value is our rule. A single value that agrees while the others do not is a coincidence until shown otherwise: the more values are compared, the likelier one match by chance, the point Nosek et al. [16] make for statistical tests. If no case agrees, that is the result. Do not tune inputs to make it agree and then call the model validated: calibration is not validation [20].

## Checks

Run these on a warpage result before you send it or rely on it:

- A closed-form check names the quantity it checked, and that quantity is the one reported.
- If the closed-form solution lies inside the element space, the report says so and adds a control that has to converge, with its observed order.
- The reported quantity was refined on the production model itself, after iterative convergence, over at least three systematically refined levels (refinement ratio above about 1.3), with the observed order stated and either an error band [9] or, where the observed order is far from the formal one or the sequence oscillates, the spread over the levels.
- Gradients were checked against exact derivatives or finite differences with more than one step, and their cost was measured for the number of parameters in use.
- The deflection-to-thickness ratio is stated for every result, above our flag of 0.3 a geometrically nonlinear solve was run, and 0.3 is not presented as a limit from theory.
- Every support, orientation and gravity case is labelled as stated in the measurement report or as assumed, and the spread over the assumed cases is reported.
- A simplified model was checked against a fuller model of the same part by a rule fixed in advance, with the fuller model's mesh error and any non-robust decision named, and the check is called a model-form check.
- The comparison with measurement used a rule fixed in advance, covered every measured value, reported the largest error, stated the measurement's definition, sample count and uncertainty, and named any single matching value as a coincidence when the others fail.
- "Verified" is used for closed forms and for other solvers whose own results are verified, "model-form check" for a fuller model, and "validated" only for agreement with measurement.
- For its intended use, the report states what was verified, what was validated against which measurement, and what was not validated [14].

## Limits

Keep these limits in mind when you rely on this guide:

- The strip of Steps 1 and 2 is 2-D, two layers, linear elastic, under a uniform temperature change, with illustrative values. It checks the code, not a package.
- The wafer and panel models carry their own assumptions. Both leave out cure shrinkage and copper plasticity. The wafer model also homogenises its dies, relaxes with a constant Poisson's ratio, and assumes some stress-free temperatures that the paper does not give.
- Every support, orientation and gravity case is assumed; neither paper describes how its parts were supported when measured.
- The plate was checked against a nonlinear 3-D solid for the wafer only. The solid represents only modes symmetric about both of its symmetry planes.
- The wafer measurement is a single wafer; the panel paper states no sample count; neither states an uncertainty. A measurement result is complete only with its uncertainty [19], so a difference smaller than the unknown repeatability cannot be judged, and both comparisons fall below the three samples per condition that JEITA ED-7306 [1] asks for package warpage.
- The 25 % band and the 1 % rule were choices fixed in the protocols, not derived from what a decision can tolerate, which is where Oberkampf and Barone [17] say a band should come from.
- A mesh-error report on the stored studies, after Celik et al. [9], finds that none of the wafer and panel mesh studies supports an error band, apart from three values in two studies at the solver's round-off floor (the panel on a flat table, RDL side up, and the wafer solid before the dies are added): the observed order is far below the formal one, or the sequence oscillates. For the wafer's plate and solid the page gives the spread over the levels instead, a lower bound on the error while a sequence has not reached its asymptote; it gives no mesh numbers for the panel. The test of Step 1, with an observed order within 0.5 to 2 times the formal order, is our reading of Celik et al., not a number from the paper.
- Nothing on this page is validated. The order of the five checks is our practice; the NASA handbook (a draft) says only that verifying before validating is advantageous. It says when a comparison with measurement means something; it does not make one pass.
