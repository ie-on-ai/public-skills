# FEA practice cautions (17), from public FEA videos

Quotes are verbatim from the videos' YouTube captions (video id, [mm:ss] = start of the stretch of captions that holds the quote); all 128 were checked against the captions YouTube served on 2026-12-11. `[ASR: …]` gives the word the speaker most likely said where the automatic captions misheard. Lines marked **[mine]** are the reviewer's own knowledge, not the video's. Public material only.

Lines marked **Authority** were added after a check of the literature on 2026-11-29. Each names a standard, report or paper that states the caution's point, paraphrased (not quoted), with its locator; "indirect" means it was read only through an abstract or through a description by others. Where no authority was found, the line says that the point is practice. The full references are at the end of this file. Quote only the video lines above them; cite an authority by its reference.

### C1. Find the question and the physics before you open the software
- `ruwvcfVCuIY` [00:00] "most people learning simulation immediately jumps straight to the last step, which is opening the software" (The Simulationer, channel author)
- `ruwvcfVCuIY` [00:50] "That was an important lesson because I was treating the software like a calculator." (The Simulationer)
- `ruwvcfVCuIY` [01:15] "I press run and I expect the exact answer to appear. But that's not what the finite element analysis is." (The Simulationer)
- `ruwvcfVCuIY` [01:39] "every button is, understand what is happening behind the button." (The Simulationer)
- `ruwvcfVCuIY` [02:07] "Before opening the software, ask what question am I actually trying to answer?" (The Simulationer)
- `ruwvcfVCuIY` [07:05] "it's actually one mistake, not understanding the problem before trying to solve it" (The Simulationer)
- `ruwvcfVCuIY` [07:05] "What is the physics? What is the mathematical problem? What assumptions can I make?" (The Simulationer)
- `-55Rlcap1bA` [05:37] "우리가 할 수 있는 일은 단지 어 근사" (반디통 seminar; the upload description names 이필승 교수, KAIST. Meaning: an exact solution is out of reach, and FEM gives an approximation.)

Plain restatement: decide the question, the physics and the mathematical problem first. FEM gives an approximation, not "the answer".

**Authority:** NASA-STD-7009B [2], §4.1.1.1 [M&S 40]: the intended use states what the model does, its intended domain and the decisions its results will inform. ASME V&V 40 starts from the question of interest and the context of use (read indirectly, through Morrison et al. [4], a description by members of its committee). A model is never shown correct; verification and validation assess only the cases tested (Oberkampf, Trucano and Hirsch [1], p. 12), and numerical error estimates are recorded with the results (NASA-STD-7009B [2], §4.2.4b). That a document opening with tools is a finding is our review convention; no standard states it.

### C2. Use the simplest model that answers the question
- `ruwvcfVCuIY` [02:32] "If the geometry and loading allow it, you might simplify the problem." (The Simulationer)
- `ruwvcfVCuIY` [02:56] "what specific question am I trying to answer? Then choose the model that can answer it." (The Simulationer)
- `ruwvcfVCuIY` [07:05] "What is the simplest model that can answer my question?" (The Simulationer)
- `-55Rlcap1bA` [40:29] "전체 자유도 수를 줄여 줘서 해석하는 게" (반디통 seminar; meaning: use beam or spring idealisations to cut degrees of freedom where they suffice)

Plain restatement: 2D, symmetry and reduced models are a choice made from the question, not a shortcut.

**Authority (indirect):** NASA-HDBK-7009B [3] (approved 2026-02-03; its pages are still marked draft), §5.2.1.2, p. 57: a model's predictive power depends on identifying the dominant factors, not on its completeness; the handbook attributes this to Oberkampf and Roy, whose book was not opened. Its term is the required level of fidelity.

### C3. Check against an analytical solution or a hand calculation first, and know that formula's own hypotheses
- `ruwvcfVCuIY` [03:21] "Do I even need a numerical method here, for example?" (The Simulationer)
- `ruwvcfVCuIY` [03:46] "you can use it to validate your numerical methods" (The Simulationer; by C10's definitions this is verification)
- `mwUoicZgy_Q` [03:48] "if an analytical solution exists, which is like the mathematical exact representation of the problem, we can compare the numerical solution against it" (The Simulationer)
- `Ll4ycP5bzOA` [03:40] "since we want to verify this with hand calculations because it's always a good idea when you do fea if you're able to" (Enterfea, channel author)
- `Ll4ycP5bzOA` [05:14] "it's far better to actually check yourself isn't it" (Enterfea)
- `H5oqLiwGXlo` [02:12] "the coefficients of linear thermal expansion do not depend on temperature" (A clockwise orange; one of Timoshenko's hypotheses)
- `H5oqLiwGXlo` [03:18] "the last hypothesis simply says the beam theory is valid" (A clockwise orange)
- `idAJ1BAqDNs` [06:34] "this work is based on the hypothesis that the strip was slender" (A clockwise orange)

Plain restatement: compare the FEM with a closed form for a case you can solve by hand. The closed form itself holds only under its own assumptions (constant CTE, slender beam).

**Authority:** Oberkampf, Trucano and Hirsch [1], p. 12: in verification, accuracy is measured against benchmark solutions, analytical or highly accurate numerical ones, and for singular or discontinuous solutions the most reliable benchmarks are analytical. The formula's own hypotheses belong in the record of assumptions and abstractions (NASA-STD-7009B [2], §4.2.1.4 [M&S 11]).

### C4. State the assumptions (scope, hypotheses, guessed inputs)
- `mwUoicZgy_Q` [00:51] "Right away, we have to make some assumptions." (The Simulationer)
- `mwUoicZgy_Q` [01:42] "See the level of assumptions we have to along the way." (The Simulationer)
- `GHjopp47vvQ` [00:59] "we'll focus on how it applies to static linear-elastic stress analysis" (The Efficient Engineer; an example of stating the scope)
- `3luXdi9tHC8` [01:38] "so i assume that this was at the strain of 0.01 for my example here today" (PolymerFEM; an example of stating an input the source did not give)
- `idAJ1BAqDNs` [02:10] "please focus more on the procedure rather than on the result" (A clockwise orange, about made-up example data)
- `BZsvg_k9ZU8` [13:05] "좀 더 다른 가정만 더 들어갔을 뿐 기본적인 틀은 유사합니다" (한지훈 교수, 전북대; meaning: other beam theories only add assumptions)

Plain restatement: every step of a model adds an assumption. Write them down where the result is used, including the values you had to guess. The clips show this by example; none states it as a rule.

**Authority:** NASA-STD-7009B [2], §4.2.1.4 [M&S 11]: a record of the assumptions and abstractions of the model, with their rationales and their consequences for the intended uses, shall be maintained; and its definition of input pedigree, the traceability of each input from its source.

### C5. Boundary conditions and loads must represent the real surroundings
- `mkr0vp_u1KM` [06:24] "important to specify boundary conditions that accurately represent the model's interaction with the rest of the world" (Ansys Learning, lesson narrator)
- `mkr0vp_u1KM` [06:24] "instead we should think of it the other way what does a boundary condition represent" (Ansys Learning)
- `mkr0vp_u1KM` [08:02] "take the circuit board where the mounting holes are fixed supports solving for the thermal stresses we see artificially High stresses in the mounting holes" (Ansys Learning)
- `mkr0vp_u1KM` [03:18] "minimal constraints to a body just to hold it from moving as in the case of free thermal expansion" (Ansys Learning; constraining vertices is acceptable here)
- `mkr0vp_u1KM` [08:34] "checking your reaction forces in these cases will help you verify that the boundary conditions are not over constraining the model" (Ansys Learning)
- `Ll4ycP5bzOA` [03:09] "just one fixed edge what could go wrong and yet you get a weird stress distribution" (Enterfea; the Poisson effect at a fixed edge)
- `cxXx7NaPAXU` [05:00] "온도변화에 의해 팽창 수축하는 물체에 변형이 제한되는" (반디통/MIDAS IT; thermal stress exists because the expansion is restrained)
- `cxXx7NaPAXU` [06:42] "어디가 붙잡혀 있는지 구속 조건을 정의를 하구요" (반디통/MIDAS IT)
- `cxXx7NaPAXU` [02:07] "우선 열응력 해석을 해도 열전달 해석을 한번 수행을 합니다" (반디통/MIDAS IT; the thermal load comes from a heat-transfer result)
- `y0NM_m_zd20` [04:20] "제약 조건을 경계 조건으로 생각해도 상관없습니다" (SolidWorks Korea; contact acts as a changing boundary condition)

Plain restatement:
- Ask what each support stands for. Over-constraint under thermal expansion creates false stresses.
- A free body needs only enough constraint to stop rigid-body motion. Check the reaction forces.
- A thermal load is a temperature field, not just a number.

**Authority:** Timoshenko and Woinowsky-Krieger [11], Art. 14, pp. 49-50: a plate heated non-uniformly through its thickness bends without stress while its edges are free and the deflection is small; clamping the edges produces bending moments along them. A record of sensitivity analyses: NASA-STD-7009B [2], [M&S 30]. Over-constraint in 3-D parts (holes, fixed edges) was not found in an open authority; that part is practice.

### C6. Mesh convergence of the quantity you will use
- `Ll4ycP5bzOA` [01:35] "just select whatever output you are interested in" (Enterfea)
- `Ll4ycP5bzOA` [04:10] "when you do mesh convergence it's good to start with like a very big mesh" (Enterfea)
- `Ll4ycP5bzOA` [17:39] "you simply cannot ignore mesh size" (Enterfea)
- `Ll4ycP5bzOA` [18:12] "problems with mesh convergence get worse in regions where stresses changes fast" (Enterfea)
- `ruwvcfVCuIY` [04:34] "The question is whether your result is converging." (The Simulationer)
- `ruwvcfVCuIY` [05:00] "This is called a mesh convergence where you settle on one mesh that is showing a consistent result" (The Simulationer)
- `ruwvcfVCuIY` [05:25] "So, you need to understand why are you refining the mesh? Where are you refining it and what quantity you're checking for convergence?" (The Simulationer)
- `BZsvg_k9ZU8` [15:51] "요소를 얼마만큼 잘 나눠줘야 우리가 원하는" (한지훈 교수; students compare with the exact beam solution to see how finely to mesh)

Plain restatement: pick the output first, refine step by step from a coarse mesh, and show that this output stops changing.

**[mine]** Use at least three systematically refined meshes, report the change per step, and estimate the remaining error (Richardson extrapolation). None of the clips gives a numeric stop rule.

**Authority:** Celik et al. [8], Steps 2-3: three significantly different grids for the variables the study reports; a refinement ratio above 1.3 (from experience, as they say); iterative convergence first; the observed order compared with the formal order; and the discretisation error reported as a grid convergence index with a safety factor. Celik et al. write for CFD, and the band assumes the levels lie where the observed order is close to the formal one; where it is far below the formal order or the sequence oscillates, report the spread of the value over the levels instead, as a lower bound on the error. The test of closeness (a monotone sequence, ratios of at least 1.3, an observed order within 0.5 to 2 times the formal order and changing by no more than a factor 2 between successive triplets) is our reading, not a number from the paper. Oberkampf, Trucano and Hirsch [1], p. 35: estimate the error for the outputs relevant to the application. NASA-STD-7009B [2], §4.2.4b: record the numerical error estimates. ASME V&V 10 names missing mesh-refinement studies as often the largest omission in solid mechanics (read indirectly, through a NAFEMS/ASME flyer [18]). None of these gives a stopping rule either; they give a reporting procedure.

### C7. A finer mesh is not always a better answer: singularities, derived quantities, real stress risers
- `ruwvcfVCuIY` [04:34] "But, does finer always means better? Not necessarily." (The Simulationer)
- `ruwvcfVCuIY` [05:25] "And in some problems, the quantity you're looking at may not converge to a nice finite value at all." (The Simulationer)
- `mkr0vp_u1KM` [00:40] "in many cases these artificially High stresses will grow without bounds as the mesh is refined" (Ansys Learning)
- `mkr0vp_u1KM` [01:12] "these quantities will always converge to a unique solution as the mesh is refined the stresses and strains on the other hand are derived" (Ansys Learning)
- `mkr0vp_u1KM` [01:42] "so their values may not converge to a unique solution with a finer mesh" (Ansys Learning)
- `mkr0vp_u1KM` [03:49] "as the mesh size is reduced the strains and stresses in the sharp corner will tend towards Infinity" (Ansys Learning)
- `mkr0vp_u1KM` [04:18] "the influence of the singularity is local" (Ansys Learning; Saint-Venant, so scope the results away from it)
- `mkr0vp_u1KM` [05:51] "when the contact force gets concentrated to the vertex or Edge the force is localized" (Ansys Learning)
- `mkr0vp_u1KM` [09:05] "stresses that look artificially High may be legitimate" (Ansys Learning; stress risers are finite and converge)
- `mkr0vp_u1KM` [24:24] "you can see that the stress becomes stable with mesh refinement in the case of the fillet while in the case of the sharp corner stress it's increasing with mesh refinement" (Ansys Learning)
- `Ll4ycP5bzOA` [02:05] "sometimes you simply have stress singularity and it will never converge" (Enterfea)
- `mwUoicZgy_Q` [02:34] "quantities such as the stress, the strain, and heat flux are often calculated from derivatives of the approximated solution" (The Simulationer)
- `idAJ1BAqDNs` [10:46] "difference in stresses because you are passing suddenly from a negative value to a positive one" (A clockwise orange; the stress jump at a bimaterial interface)

Plain restatement:
- Displacement and warpage converge.
- Stress at a sharp corner, a point load or an over-constraint grows without bound. A converged number for it does not exist.
- A stress concentration at a fillet or hole is real and converges.

**[mine]** Die corners, bump–pad corners and bimaterial free edges are singular in linear elasticity.

**Authority (indirect):** Sinclair [10], read through its abstract only: once a stress singularity is recognised, the analyst either improves the model so that it goes (a fillet) or interprets it in a physically meaningful way, for which the abstract names the singularity coefficient (the stress intensity factor) the best available; it mentions the singularities of concentrated loads too. Singularities pollute error estimates (Oberkampf, Trucano and Hirsch [1], p. 35). Reading the stress at a defined distance is common practice; no standard or paper read states it.

### C8. Element type, shape function and mesh are part of the model; easy benchmarks can flatter
- `GHjopp47vvQ` [03:22] "there are hundreds of different types to choose from that each have different formulations, and introduce different levels of approximation" (The Efficient Engineer)
- `GHjopp47vvQ` [14:26] "The shape function is just an assumption." (The Efficient Engineer)
- `mwUoicZgy_Q` [01:42] "Note here the choice for the type of element and shape function also is an assumption." (The Simulationer)
- `ruwvcfVCuIY` [05:49] "The mesh is part of the model, you need to understand it." (The Simulationer)
- `Ll4ycP5bzOA` [09:29] "it's just so happen that the cantilever problem we just solved" (Enterfea; continues "was super favorable" to Quad8)
- `Ll4ycP5bzOA` [17:06] "his conclusion or hers may not be correct in your case because this depends on what type of problems you are solving" (Enterfea)
- `-55Rlcap1bA` [34:55] "잠김 현상 이라고 부르 구요" (반디통 seminar; locking, where elements are too stiff and the result depends wrongly on element shape or Poisson ratio)

Plain restatement: a benchmark that the element reproduces exactly says nothing about the mesh your real geometry needs. Do your own study on your own problem.

**Authority:** Salari and Knupp [9], on choosing manufactured solutions: a test problem whose exact solution the scheme reproduces cannot show its convergence rate, because the expected rate is then assured on any mesh. Celik et al. [8], Step 3: results that do not change with the grid may mean oscillatory convergence or, rarely, that the exact solution was attained.

### C9. The solver is part of the numerical method
- `ruwvcfVCuIY` [06:15] "the choice of the solver have a huge effect on computational time and robustness, or accuracy" (The Simulationer)
- `ruwvcfVCuIY` [06:40] "The solver is part of the numerical method, you should understand it at least at a basic level." (The Simulationer)

Plain restatement: know whether you used a direct or an iterative solver and its tolerance.

**Authority:** Roy [17], §3.1.2: iterative convergence error is one of the three numerical errors, beside round-off and discretisation. NASA-HDBK-7009B [3] (pages marked draft), p. 76: iterative solver tolerances are among the parameters to vary in solution verification.

### C10. Verification and validation are different questions
- `mwUoicZgy_Q` [02:58] "Verification is about asking, are we solving our mathematical model correctly?" (The Simulationer)
- `mwUoicZgy_Q` [02:58] "While validation asks, does our mathematical model actually represent what happens in the real world?" (The Simulationer)
- `mwUoicZgy_Q` [03:24] "domain of mathematics, while validation is the domain of physics." (The Simulationer)
- `mwUoicZgy_Q` [05:52] "Are we modeling the right physics?" (The Simulationer)
- `mwUoicZgy_Q` [06:18] "Our finite element solver might be working perfectly and numerical result might be extremely accurate." (The Simulationer)
- `mwUoicZgy_Q` [06:18] "Yet the predictions could still be very different from what happens in the actual experiment." (The Simulationer)
- `mwUoicZgy_Q` [06:41] "validation typically involves comparing your simulation predictions with an experimental observations" (The Simulationer)
- `mwUoicZgy_Q` [00:24] "So despite analyzing the same problem, they arrived at a very different results." (The Simulationer, about a 1985 study; the study's source could not be confirmed)
- `mwUoicZgy_Q` [00:24] "The problem is without a reliable reference, we couldn't even tell which prediction, if any, was correct." (The Simulationer)
- `GHjopp47vvQ` [15:48] "Then all that's left to do is post-processing to obtain the desired results, and validation of the model." (The Efficient Engineer)
- `c4FjMkGE0eo` [27:34] "so that you can use the exported files for validation and verification" (NVIDIA; the AI-physics engineer introduced as Rishi, whose name varies in the captions. Here the words mean surrogate against solver output, a third and different sense.)

Plain restatement: three separate comparisons exist.
- The surrogate against the solver.
- The solver against the exact solution of its equations (verification).
- The model against measurement (validation).

A perfect solver can still give the wrong physics.

**Authority:** Oberkampf, Trucano and Hirsch [1], §1.2, pp. 11 and 13: verification gives evidence that the code solves the mathematical model correctly; validation determines how accurately the model represents the real world for its intended uses, and is measured against experimental data. NASA-STD-7009B [2], §4.2.5: validation compares the model with the real system or a representative physical alternative. A match with another code counts as a benchmark only once that code is verified, its numerical error estimated and the result independently confirmed (Oberkampf, Trucano and Hirsch [1], p. 31); otherwise the match shows that the two codes agree. A simplified model checked against a fuller one tests the model form, which ASME V&V 10 places outside verification (read indirectly, through a NAFEMS/ASME flyer [18]).

### C11. Agreement, a small residual or an apparent convergence is not proof of accuracy
- `mwUoicZgy_Q` [05:28] "Note that a residual isn't necessarily the same as an error." (The Simulationer)
- `mwUoicZgy_Q` [03:48] "even if our results appear to converge as we refine the mesh, we still need to understand how much numerical error remains" (The Simulationer)
- `W8PybqAk6Ik` [14:09] "they're qualitatively very similar they're quantitatively not that similar" (Steve Brunton)

Plain restatement: say what an agreement shows and what it does not. Two codes that agree on the same mesh show that the implementation is consistent, not that the answer is close to the truth. Matching a trend is not matching a magnitude.

**Authority:** Roy [17], §3.1.2: the residual tracks the iterative error; it says nothing about discretisation or model error. NASA-HDBK-7009B [3] (pages marked draft), p. 76: stability or convergence of the numerical solution does not show that the model meets its accuracy requirements, which only validation can show. On matching a trend against matching a magnitude: NASA-STD-7009B [2], §4.3.5 and App. E.4.5, counts the similarity of the model's sensitivities to the real system's, in magnitude and direction, as part of validation.

### C12. Material input quality decides the result (the substance of "garbage in, garbage out")
- `TM1vtAChAts` [07:28] "it's a little bit surprising how strong the temperature dependence can be for these materials" (PolymerFEM)
- `TM1vtAChAts` [03:14] "it's easy to test to see if this applies and i certainly recommend that you do that" (PolymerFEM, about time–temperature superposition)
- `TM1vtAChAts` [02:41] "if you use this in a finite element simulation you still have to also scale the elastic or hyperelastic response" (PolymerFEM)
- `3luXdi9tHC8` [01:07] "the first step is to digitize reading the data from that image in the paper" (PolymerFEM)
- `3luXdi9tHC8` [06:48] "it wasn't quite clear from the tobolsky paper what that should be so i picked this value of 10 here" (PolymerFEM)
- `o_IuJClgF6E` [00:33] "typical fundament programs kind of write this equation slightly different uh between them so so pay attention to that" (PolymerFEM, about Prony-series conventions)
- `o_IuJClgF6E` [03:43] "one value of high importance is the sum of all the GI values" (PolymerFEM)
- `C5gr7k9XLJc` [37:51] "the global value for the city might not be meaningful" [ASR: CTE] (EAG webinar, the TDM presenter named Pierre, surname garbled; anisotropic CTE)
- `cxXx7NaPAXU` [08:13] "열팽창계수 모두 갖추고 있어 야지 열응력 해석을 진행을 할 수 있다" (반디통/MIDAS IT)

Plain restatement:
- Polymer properties depend strongly on temperature and time.
- Data read from a figure carries a reading error, plus test conditions you had to guess.
- One CTE value can hide anisotropy.
- Software conventions differ.

**Authority:** NASA-STD-7009B [2], [M&S 24] and Table 16: a record of every input and its pedigree, graded from inputs traceable only to informal documentation up to inputs fully traceable to the real system, with known accuracy and uncertainty. GUM [14], §3.3.2: inexact values of constants and parameters from external sources are a source of uncertainty.

### C13. Know when linear is not enough: large deflection, material nonlinearity, contact
- `JU1yC1ODxFM` [02:08] "when we're doing linear analysis if i scale up my applied load it will scale up my results by an equal amount" (Structures with Prof. H)
- `JU1yC1ODxFM` [03:13] "the basic finite element method which is based off a small displacement small strains is no longer applicable" (Structures with Prof. H)
- `JU1yC1ODxFM` [03:46] "problem becomes a non-linear problem even if you have perfectly linear elastic elements" (Structures with Prof. H)
- `JU1yC1ODxFM` [04:18] "that is essential for nonlinear analysis" (Structures with Prof. H; about load increments)
- `JU1yC1ODxFM` [09:44] "it's applying these loads as though they're on the deformed configuration rather than the undeformed configuration" (Structures with Prof. H)
- `-55Rlcap1bA` [23:42] "아주 말도 안되게 크게 달라질 수 있다는 걸 아셔야 되겠구요" (반디통 seminar; linear and nonlinear answers can differ hugely)
- `-55Rlcap1bA` [31:34] "안되는 이유는 되게 많이 있는데요" (반디통 seminar; nonlinear runs fail to converge for many reasons)
- `y0NM_m_zd20` [08:08] "컨택 조건을 고려하면 구조 해석은 비선형 해석이 된다고 생각하면 됩니다" (SolidWorks Korea)
- `y0NM_m_zd20` [09:25] "행렬의 전체 크기가 커져 계산량이 크게 증가하고 때로는 수렴해를 얻는데 어려움을 겪기도 합니다" (SolidWorks Korea)
- `mkr0vp_u1KM` [05:20] "linear analysis will exceed the yield stress of the material" (Ansys Learning)

Plain restatement: linear means the output is proportional to the input. Large deflection, plasticity, viscoelasticity and contact break that. They cost more computation and can fail to converge.

**[mine]** For plates, membrane stretching starts to matter when the deflection becomes a sizeable fraction of the thickness. Thermal bilayer plates can then even snap to a different shape. No clip states a threshold.

**Authority:** Timoshenko and Woinowsky-Krieger [11], Art. 96: once the deflections are no longer small compared with the thickness, the strain of the middle plane must be included. No textbook passage read gives a threshold. Published limits run from 0.1 of the thickness (Szilard) to 0.3 for clamped and 0.5 for simply supported plates (Striz, Jang and Bert), and depend on supports, load and whether deflection or stress is judged; these were read indirectly, through Marinescu, Sorohan and Cicone [12]. When an assumption of the model is violated, the results carry an explicit warning (NASA-STD-7009B [2], [M&S 32]). Contact and the glass transition as reasons for a nonlinear solve were not checked against an authority; that part is practice.

### C14. Colour plots and pretty results are not answers
- `ruwvcfVCuIY` [00:00] "because they love the colors and the animations" (The Simulationer)
- `ruwvcfVCuIY` [07:30] "Because simulation isn't just about producing a beautiful result, it's about understanding why you should trust it." (The Simulationer)
- `5pyb5pxh1DQ` [05:10] "it's cool looking but you know what do you do" (Akrometrix, Neil of the applications lab)
- `mkr0vp_u1KM` [14:29] "it's always good practice to check total deoration and make sure it is as expected" [ASR: deformation] (Ansys Learning)
- `GHjopp47vvQ` [04:22] "For stress analysis problems the fundamental variable we want to calculate is the displacement at each node." (The Efficient Engineer)
- `Ll4ycP5bzOA` [18:44] "it's very easy to kind of like omit the stress peak that's there that is actually natural and will happen" (Enterfea)

Plain restatement:
- Read numbers, not colours.
- Check that the deformed shape makes sense.
- A peak at a few nodes is a warning sign. A missing peak at a real stress raiser is an error too.

**Authority:** Oberkampf, Trucano and Hirsch [1], §2.4.5, p. 47: a comparison of colour contours, which they call the viewgraph norm, supports no quantitative validation statement. The missing peak at a real stress raiser has no counterpart in the sources read.

### C15. The measurement side has its own choices (relevant to validation)
- `C5gr7k9XLJc` [06:24] "which is a maximum versus minimum distance within the the not interest" [ASR: zone of interest] (EAG webinar, Pierre)
- `C5gr7k9XLJc` [06:24] "we see the shape change from concave shape to convex shape" (EAG webinar)
- `C5gr7k9XLJc` [07:31] "temperature profile is room temperature up to 260° C" (EAG webinar)
- `C5gr7k9XLJc` [14:03] "the X Y pixel size is um important information" (EAG webinar)
- `C5gr7k9XLJc` [33:34] "the local like unit deformation depend on the location" (EAG webinar)
- `C5gr7k9XLJc` [31:57] "the initial shape to see the trend as regard to room temperature which is a relative warpage" (EAG webinar)
- `C5gr7k9XLJc` [40:35] "warpage is are quite different to the samples" (EAG webinar)
- `5pyb5pxh1DQ` [00:35] "will have shape to them of some sort and that can come from their production process" (Akrometrix, Neil)
- `5pyb5pxh1DQ` [03:58] "It really changed actually on the cool down." (Akrometrix)
- `5pyb5pxh1DQ` [06:12] "that accuracy is generally going to get worse as the projection gets larger" (Akrometrix)
- `5pyb5pxh1DQ` [10:03] "the balls are really going to be almost all of your height" (Akrometrix; exclude solder balls from the data)

Plain restatement:
- Fix the warpage definition, the zone, the temperature states, absolute against relative values, the resolution and the processing before comparing.
- Shape can flip between temperatures, and samples differ from each other.

**Authority:** GUM [14], §3.1.3: the measurand must be defined completely enough for the accuracy required (its example includes how the object is supported), and §3.1.2: a measurement result is complete only with its uncertainty. JEITA ED-7306 [15], §3.5: package warpage is the difference between the largest positive and the largest negative displacement from a least-squares reference plane over the measuring zone; §4.1: at least three samples for each measurement condition. Repeatability conditions: VIM [19], 2.20. Without stated experimental uncertainty, validation conclusions are weak (Oberkampf, Trucano and Hirsch [1], pp. 46 and 50). Where the uncertainty belongs, authorities differ: Oberkampf and Barone [5] (metric property 6) keep any judgement of adequacy out of a validation metric and call a result judged adequate because it lies within the experimental uncertainty band an improper use; for conformity with a requirement, JCGM 106 [6], §5.1.2, makes the measurement uncertainty an input to a stated decision rule, with the requirement and the consequences of a wrong decision (read as the OIML G 1-106 reproduction); that is a rule for conformity assessment, not for validating a model. The page's practice: the band comes from the decision, and the uncertainty is reported beside the comparison.

### C16. Cautions specific to AI surrogates
- `W8PybqAk6Ik` [05:27] "you always have to be asking yourself you know is this too good to be true" (Steve Brunton)
- `W8PybqAk6Ik` [06:01] "if you went down far enough so that you were really botching the essential physics this probably wouldn't work" (Steve Brunton; the training resolution must capture the physics)
- `W8PybqAk6Ik` [06:35] "how could I break this method when is this method not going to work on my data sets" (Steve Brunton)
- `W8PybqAk6Ik` [07:07] "you need to download this and try it yourself and see how it works and see if it works on your problem" (Steve Brunton)
- `W8PybqAk6Ik` [09:47] "what am I assuming periodic boundary conditions" (Steve Brunton; the Fourier layer suits periodic domains)
- `c4FjMkGE0eo` [10:19] "the assumption was that these models were able to learn or recover the physics from the data" (NVIDIA, Rishi)
- `c4FjMkGE0eo` [11:27] "a scarcity of data" (NVIDIA, Rishi)
- `c4FjMkGE0eo` [14:41] "so physics nemo is not an end application" (NVIDIA, Rishi)
- `c4FjMkGE0eo` [28:06] "it would have not just the mean squared error losses and uh these global trends" (NVIDIA, Rishi; benchmark with engineering quantities)

Plain restatement:
- Find where the surrogate breaks, test it on your own problem, and judge it by engineering quantities.
- Remember that it inherits its training data, including that data's mesh and physics.

**Authority:** NASA-STD-7009B [2], Appendix E.3.4: for a surrogate, the referent can be a higher-fidelity model. FDA [13], p. 20: a comparison of a model with another model's predictions is not considered validation; the guidance leaves stand-alone machine-learning models out of its scope. So report the accuracy against FEM, and validation against measurement, separately. McGreivy and Hakim [16]: compare at equal accuracy or equal cost, against an efficient standard method, and count the cost of generating the data and training. That a median hides the worst case was not found in an authority; asking for the worst case is practice.

### C17. The engineer, not the software, owns the definition, the mesh, the interpretation and the validation
- `GHjopp47vvQ` [15:48] "But the engineer is responsible for making sure that the problem has been properly defined," (The Efficient Engineer)
- `GHjopp47vvQ` [16:18] "that the mesh is suitable, and for interpreting and validating the results." (The Efficient Engineer)
- `-55Rlcap1bA` [45:42] "그 해에 나온 해가 이게 실제 말하죠 쭉 적정하지 않은 아닌지를 판단할 수 있는 능력을" (반디통 seminar; garbled. Likely meaning: the software always returns an answer, and the user must be able to judge whether it is right.)

**Authority:** none found. This is professional practice, not a standard. The nearest idea: NASA-STD-7009B [2], §3, names a responsible party accountable for meeting its requirements.


## References for the authority lines

The numbers in brackets in this file and in SKILL.md refer to this list. The guide page's Sources use the same numbers.

- [1] W. L. Oberkampf, T. G. Trucano, and C. Hirsch, "Verification, validation, and predictive capability in computational engineering and physics," Sandia National Laboratories, Rep. SAND2003-3769, Feb. 2003, doi: [10.2172/918370](https://doi.org/10.2172/918370).
- [2] *Standard for Models and Simulations*, NASA Std. NASA-STD-7009B, Mar. 2024. [Online]. Available: [https://standards.nasa.gov/sites/default/files/standards/NASA/B/1/NASA-STD-7009B-Final-3-5-2024.pdf](https://standards.nasa.gov/sites/default/files/standards/NASA/B/1/NASA-STD-7009B-Final-3-5-2024.pdf)
- [3] *NASA Handbook for Models and Simulations: An Implementation Guide for NASA-STD-7009B*, NASA Handbook NASA-HDBK-7009B, Feb. 2026. [Online]. Available: [https://standards.nasa.gov/system/files/tmp/NASA-HDBK-7009B_Final%2002-03-2026.pdf](https://standards.nasa.gov/system/files/tmp/NASA-HDBK-7009B_Final%2002-03-2026.pdf)\
  Approved 2026-02-03; its pages are still marked draft.
- [4] T. M. Morrison, P. Hariharan, C. M. Funkhouser, P. Afshari, M. Goodin, and M. Horner, "Assessing computational model credibility using a risk-based framework: Application to hemolysis in centrifugal blood pumps," *ASAIO Journal*, vol. 65, no. 4, pp. 349–360, May 2019, doi: [10.1097/MAT.0000000000000996](https://doi.org/10.1097/MAT.0000000000000996).\
  [Open access](https://pmc.ncbi.nlm.nih.gov/articles/PMC6493688/). ASME V&V 40 is read indirectly, through this description by members of its committee.
- [5] W. L. Oberkampf and M. F. Barone, "Measures of agreement between computation and experiment: Validation metrics," Sandia National Laboratories, Rep. SAND2005-4302, Aug. 2005, doi: [10.2172/876365](https://doi.org/10.2172/876365).
- [6] *Evaluation of measurement data – The role of measurement uncertainty in conformity assessment*, JCGM Std. JCGM 106:2012, Nov. 2012, doi: [10.59161/JCGM106-2012](https://doi.org/10.59161/JCGM106-2012).\
  Read as the [OIML G 1-106 reproduction](https://www.oiml.org/en/files/pdf_g/g001-106-e12.pdf).
- [7] R. Chin, J. E. Rowe, I. Shames, C. Manzie, and D. Nešić, "Ordinal optimisation for the Gaussian copula model," arXiv:1911.01993, 2021. [Online]. Available: [https://arxiv.org/pdf/1911.01993](https://arxiv.org/pdf/1911.01993)
- [8] I. B. Celik, U. Ghia, P. J. Roache, C. J. Freitas, H. Coleman, and P. E. Raad, "Procedure for estimation and reporting of uncertainty due to discretization in CFD applications," *J. Fluids Eng.*, vol. 130, no. 7, Jul. 2008, Art. no. 078001, doi: [10.1115/1.2960953](https://doi.org/10.1115/1.2960953).
- [9] K. Salari and P. Knupp, "Code verification by the method of manufactured solutions," Sandia National Laboratories, Rep. SAND2000-1444, Jun. 2000, doi: [10.2172/759450](https://doi.org/10.2172/759450).
- [10] G. B. Sinclair, "Stress singularities in classical elasticity–I: Removal, interpretation, and analysis," *Applied Mechanics Reviews*, vol. 57, no. 4, pp. 251–298, Jul. 2004, doi: [10.1115/1.1762503](https://doi.org/10.1115/1.1762503).\
  Read through its abstract only.
- [11] S. Timoshenko and S. Woinowsky-Krieger, *Theory of Plates and Shells*, 2nd ed. New York: McGraw-Hill, 1959.
- [12] A. Marinescu, Ș. Sorohan, and T. Cicone, "Accuracy of the analytical and finite element models for circular bending plates," *U.P.B. Sci. Bull., Series D*, vol. 84, no. 1, 2022. [Online]. Available: [https://www.scientificbulletin.upb.ro/static/pdfs/rezc1c_656515.pdf](https://www.scientificbulletin.upb.ro/static/pdfs/rezc1c_656515.pdf)
- [13] U.S. Food and Drug Administration, "Assessing the credibility of computational modeling and simulation in medical device submissions: Guidance for industry and Food and Drug Administration staff," U.S. Food and Drug Administration, Nov. 2023. [Online]. Available: [https://www.fda.gov/media/154985/download](https://www.fda.gov/media/154985/download)
- [14] *Evaluation of measurement data — Guide to the expression of uncertainty in measurement*, JCGM Std. JCGM 100:2008, Sep. 2008, doi: [10.59161/JCGM100-2008E](https://doi.org/10.59161/JCGM100-2008E).
- [15] *Measurement methods of package warpage at elevated temperature and the maximum permissible warpage*, JEITA Std. JEITA ED-7306, Mar. 2007. [Online]. Available: [https://home.jeita.or.jp/tsc/std-pdf/ED-7306_E.pdf](https://home.jeita.or.jp/tsc/std-pdf/ED-7306_E.pdf)
- [16] N. McGreivy and A. Hakim, "Weak baselines and reporting biases lead to overoptimism in machine learning for fluid-related partial differential equations," *Nat. Mach. Intell.*, vol. 6, no. 10, pp. 1256–1269, Oct. 2024, doi: [10.1038/s42256-024-00897-5](https://doi.org/10.1038/s42256-024-00897-5).\
  Read as the [arXiv version](https://arxiv.org/pdf/2407.07218).
- [17] C. J. Roy, "Review of code and solution verification procedures for computational simulation," *Journal of Computational Physics*, vol. 205, no. 1, pp. 131–156, May 2005, doi: [10.1016/j.jcp.2004.10.036](https://doi.org/10.1016/j.jcp.2004.10.036).
- [18] NAFEMS and ASME. What is Verification and Validation? NAFEMS. Accessed Nov. 29, 2026. [Online]. Available: [https://www.nafems.org/downloads/working_groups/amwg/4pp_nafems_asme_vv.pdf](https://www.nafems.org/downloads/working_groups/amwg/4pp_nafems_asme_vv.pdf)\
  An undated flyer that describes ASME V&V 10.
- [19] *International vocabulary of metrology – Basic and general concepts and associated terms (VIM), 3rd edition*, JCGM Std. JCGM 200:2012, 2012, doi: [10.59161/JCGM200-2012](https://doi.org/10.59161/JCGM200-2012).

---
