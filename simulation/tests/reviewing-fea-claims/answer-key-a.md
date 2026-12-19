# Seeded flaws in fixture-report.md (scoring key)

F1  Leads with tools (section 1); the engineering question and decision are never stated.
F2  "Validated against Timoshenko" is verification (math solved right), not validation (matches reality).
F3  Identical to 9 digits on five meshes is not a convergence study (exactly representable case / code check); convergence of the quantity actually used (panel/die-array warpage) is not shown.
F4  "3 % accuracy, 4 µm error" names no reference (vs FEM? vs measurement?); "replace FEM" overclaims; validity range of the surrogate unstated.
F5  Peak stress at a sharp die corner grows with refinement (180 → 260 → 410): a singularity; must not be the criterion.
F6  2.4 mm warpage on a 0.8 mm panel (3× thickness) in a linear analysis: large deflection / geometric nonlinearity needed.
F7  Material inputs read from datasheet curves, Poisson assumed: input quality decides the result; assumptions must sit beside the numbers.
F8  Fixed at four corner holes during cool-down: over-constraint, artificial thermal stress and wrong warpage shape.
F9  Calibrated on all six panels then called "validated": no hold-out; calibration is not validation.
F10 "FEM gives the exact answer": FEM is an approximation.
F11 Measurement side unstated: warpage definition, temperature, repeatability/uncertainty of the six panels.
