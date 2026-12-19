# Claims to avoid, and what to write instead

Use these in part 5 of the output ("What not to claim"). Each line gives the claim as it is often made, the replacement, and the row of SKILL.md it rests on. Verdict names are written exactly as a protocol gives them, for example "not decidable under the protocol", "fit" and "not fit"; never round them up.

| Claim to avoid | Write instead | Row |
|---|---|---|
| The model is validated (when it was compared with a closed form, another code or itself) | Verified against <the closed form or verified benchmark>; not yet compared with measurement | V1 |
| The model is validated (when an input was tuned to every measured case) | Calibrated on <n> cases; no held-out case, so not validated | P2, T1 |
| The mesh is converged (identical results on two meshes) | The result is the same on two meshes; a refinement study of <the reported quantity> over at least three levels is still needed | F1 |
| It ranks correctly (the measured order came out right) | The order of <n> measured cases matched, which chance gives one time in <n!>; the direction and size of the changes are <matched / not yet checked> | S1, S2 |
| If prediction fails, use it for screening instead | Screening needs its own evidence: <rows S1 to S3, present or missing> | S1-S3 |
| Simulation cut our experiments from <N> builds to <n> | The model chose <n> of <N> designs to build; the others were not tested, so no saving in experiments is shown. The surrogate adds or saves <k> model runs against <direct runs on all candidates>. (Never write that it saved builds unless C1 is met.) | C1, S3, R2 |
| The surrogate replaces FEM / is 97 % accurate | The surrogate's error against <its parent model> on <held-out runs> is <median, worst case> over <valid range> | R1 |
| The surrogate saved experiments | The surrogate saved <parent-model runs>; no physical experiment was saved | R2 |
| The model predicts the new schedule / design (outside the data or the measured range) | The model was fitted to <conditions>; the new <schedule / design> lies outside them, so the prediction is an extrapolation | D3, P2 |
| It stays under the limit (with a margin smaller than the model's tested error) | The margin to the limit is <x>; the model's error on held-out cases is <y>; <build and measure / supported> | P1, X1 |
| Agrees with the measurement (at the primary setting only) | Agrees at the primary setting; at <k> of <n> settings of the assumed inputs it does not, so "not decidable under the protocol" | A1 |
| The error is within the measurement's repeatability, so it is acceptable | The error is <e>; the band the decision allows is <b>; the measurement's uncertainty is <u>, reported beside the comparison | P1, X1 |
| Above 0.3 of the thickness a nonlinear solve is needed (stated as a rule) | Our working flag is 0.3 of the thickness; the textbook asks only that deflections be small compared with the thickness, and published limits run from 0.1 to 0.5 | F2 |
| The new design is covered by the model (it lies outside the checked or fitted cases) | The model was checked on <range>; the new <design / material / load / condition> lies outside it, so the result is an extrapolation | E1 |
| The model is exact / gives the answer | An approximation, verified against <reference>, compared with <measurement> for <cases> | V1 |

## References

The numbers in brackets in SKILL.md, classes.md, cases.md and cautions.md refer to this list. The guide page's Sources use the same numbers.

- [1] *Standard for Models and Simulations*, NASA Std. NASA-STD-7009B, Mar. 2024. [Online]. Available: [https://standards.nasa.gov/sites/default/files/standards/NASA/B/1/NASA-STD-7009B-Final-3-5-2024.pdf](https://standards.nasa.gov/sites/default/files/standards/NASA/B/1/NASA-STD-7009B-Final-3-5-2024.pdf)
- [2] T. M. Morrison, P. Hariharan, C. M. Funkhouser, P. Afshari, M. Goodin, and M. Horner, "Assessing computational model credibility using a risk-based framework: Application to hemolysis in centrifugal blood pumps," *ASAIO Journal*, vol. 65, no. 4, pp. 349–360, May 2019, doi: [10.1097/MAT.0000000000000996](https://doi.org/10.1097/MAT.0000000000000996).\
  [Open access](https://pmc.ncbi.nlm.nih.gov/articles/PMC6493688/). ASME V&V 40 is read indirectly, through this description by members of its committee.
- [3] W. L. Oberkampf and M. F. Barone, "Measures of agreement between computation and experiment: Validation metrics," Sandia National Laboratories, Rep. SAND2005-4302, Aug. 2005, doi: [10.2172/876365](https://doi.org/10.2172/876365).
- [4] R. Chin, J. E. Rowe, I. Shames, C. Manzie, and D. Nešić, "Ordinal optimisation for the Gaussian copula model," arXiv:1911.01993, 2021. [Online]. Available: [https://arxiv.org/pdf/1911.01993](https://arxiv.org/pdf/1911.01993)
- [5] A. Rasheed, O. San, and T. Kvamsdal, "Digital twin: Values, challenges and enablers from a modeling perspective," *IEEE Access*, vol. 8, pp. 21 980–22 012, 2020, doi: [10.1109/ACCESS.2020.2970143](https://doi.org/10.1109/ACCESS.2020.2970143).\
  Read as the earlier [arXiv version](https://arxiv.org/pdf/1910.01719), under a shorter title.
- [6] P. Benner, S. Gugercin, and K. Willcox, "A survey of projection-based model reduction methods for parametric dynamical systems," *SIAM Rev.*, vol. 57, no. 4, pp. 483–531, 2015, doi: [10.1137/130932715](https://doi.org/10.1137/130932715).\
  Read as the [authors' copy](https://kiwi.oden.utexas.edu/papers/Parametric-model-reduction-survey-Benner-Gugercin-Willcox.pdf).
- [7] B. Peherstorfer, K. Willcox, and M. Gunzburger, "Survey of multifidelity methods in uncertainty propagation, inference, and optimization," *SIAM Rev.*, vol. 60, no. 3, pp. 550–591, 2018, doi: [10.1137/16M1082469](https://doi.org/10.1137/16M1082469).\
  Read as the [arXiv version](https://arxiv.org/pdf/1806.10761).
- [8] J. Sacks, W. J. Welch, T. J. Mitchell, and H. P. Wynn, "Design and analysis of computer experiments," *Statist. Sci.*, vol. 4, no. 4, pp. 409–423, Nov. 1989, doi: [10.1214/ss/1177012413](https://doi.org/10.1214/ss/1177012413).\
  Read through its abstract only.
- [9] Z. Li *et al.*, "Fourier neural operator for parametric partial differential equations," in *International Conference on Learning Representations (ICLR)*, 2021. [Online]. Available: [https://arxiv.org/abs/2010.08895](https://arxiv.org/abs/2010.08895)\
  Read as the arXiv version.
- [10] N. McGreivy and A. Hakim, "Weak baselines and reporting biases lead to overoptimism in machine learning for fluid-related partial differential equations," *Nat. Mach. Intell.*, vol. 6, no. 10, pp. 1256–1269, Oct. 2024, doi: [10.1038/s42256-024-00897-5](https://doi.org/10.1038/s42256-024-00897-5).\
  Read as the [arXiv version](https://arxiv.org/pdf/2407.07218).
- [11] J. Willard, X. Jia, S. Xu, M. Steinbach, and V. Kumar, "Integrating scientific knowledge with machine learning for engineering and environmental systems," *ACM Comput. Surv.*, vol. 55, no. 4, pp. 1–37, Apr. 2023, doi: [10.1145/3514228](https://doi.org/10.1145/3514228).\
  Read as the [arXiv version](https://arxiv.org/pdf/2003.04919).
- [12] P. Bacher and H. Madsen, "Identifying suitable models for the heat dynamics of buildings," *Energy and Buildings*, vol. 43, no. 7, pp. 1511–1522, Jul. 2011, doi: [10.1016/j.enbuild.2011.02.005](https://doi.org/10.1016/j.enbuild.2011.02.005).\
  Read as the [accepted version](https://backend.orbit.dtu.dk/ws/files/126769045/modelselection09.pdf).
- [13] T. Walter, P. N. Price, and M. D. Sohn, "Uncertainty estimation improves energy measurement and verification procedures," *Applied Energy*, vol. 130, pp. 230–236, Oct. 2014, doi: [10.1016/j.apenergy.2014.05.030](https://doi.org/10.1016/j.apenergy.2014.05.030).\
  Read as the [Berkeley Lab report version](https://www.osti.gov/servlets/purl/1167566).
- [14] U.S. Food and Drug Administration, "Assessing the credibility of computational modeling and simulation in medical device submissions: Guidance for industry and Food and Drug Administration staff," U.S. Food and Drug Administration, Nov. 2023. [Online]. Available: [https://www.fda.gov/media/154985/download](https://www.fda.gov/media/154985/download)
- [15] M. Zhu, H. Zhang, A. Jiao, G. E. Karniadakis, and L. Lu, "Reliable extrapolation of deep neural operators informed by physics or sparse observations," *Computer Methods in Applied Mechanics and Engineering*, vol. 412, Jul. 2023, Art. no. 116064, doi: [10.1016/j.cma.2023.116064](https://doi.org/10.1016/j.cma.2023.116064).\
  Read as the [arXiv version](https://arxiv.org/pdf/2212.06347).
- [16] R. J. Hyndman and G. Athanasopoulos, *Forecasting: Principles and Practice*, 3rd ed. OTexts, 2021. [Online]. Available: [https://otexts.com/fpp3/simple-methods.html](https://otexts.com/fpp3/simple-methods.html)\
  The section on simple forecasting methods.
- [17] O. Ghattas and K. Willcox, "Learning physics-based models from data: Perspectives from inverse problems and model reduction," *Acta Numerica*, vol. 30, pp. 445–554, May 2021, doi: [10.1017/S0962492921000064](https://doi.org/10.1017/S0962492921000064).
- [18] M. B. Giles and N. A. Pierce, "An introduction to the adjoint approach to design," *Flow, Turbulence and Combustion*, vol. 65, no. 3-4, pp. 393–415, Dec. 2000, doi: [10.1023/A:1011430410075](https://doi.org/10.1023/A:1011430410075).
- [19] M. C. Kennedy and A. O'Hagan, "Bayesian calibration of computer models," *Journal of the Royal Statistical Society Series B: Statistical Methodology*, vol. 63, no. 3, pp. 425–464, Sep. 2001, doi: [10.1111/1467-9868.00294](https://doi.org/10.1111/1467-9868.00294).\
  Read on its summary page.
- [20] J. Brynjarsdóttir and A. O'Hagan, "Learning about physical parameters: The importance of model discrepancy," *Inverse Problems*, vol. 30, no. 11, Nov. 2014, Art. no. 114007, doi: [10.1088/0266-5611/30/11/114007](https://doi.org/10.1088/0266-5611/30/11/114007).\
  Read as the [authors' preprint](https://tonyohagan.co.uk/academic/pdf/simmach.pdf).
- [21] A. C. Atkinson, A. N. Donev, and R. D. Tobias, *Optimum Experimental Designs, with SAS*. Oxford University Press, 2007, doi: [10.1093/oso/9780199296590.001.0001](https://doi.org/10.1093/oso/9780199296590.001.0001).\
  Only the publisher's description and contents were read.
- [22] A. Raue *et al.*, "Structural and practical identifiability analysis of partially observed dynamical models by exploiting the profile likelihood," *Bioinformatics*, vol. 25, no. 15, pp. 1923–1929, Aug. 2009, doi: [10.1093/bioinformatics/btp358](https://doi.org/10.1093/bioinformatics/btp358).\
  Read through its abstract only.
- [23] Y.-C. Ho, C. G. Cassandras, C.-H. Chen, and L. Dai, "Ordinal optimisation and simulation," *Journal of the Operational Research Society*, vol. 51, no. 4, pp. 490–500, Apr. 2000, doi: [10.1057/palgrave.jors.2600906](https://doi.org/10.1057/palgrave.jors.2600906).\
  Read through its abstract only.
- [24] J. Xu, S. Zhang, E. Huang, C.-H. Chen, L. H. Lee, and N. Celik, "MO²TOS: Multi-fidelity optimization with ordinal transformation and optimal sampling," *Asia Pac. J. Oper. Res.*, vol. 33, no. 3, Jun. 2016, Art. no. 1650017, doi: [10.1142/S0217595916500172](https://doi.org/10.1142/S0217595916500172).\
  Read through its abstract only.
- [25] *NASA Handbook for Models and Simulations: An Implementation Guide for NASA-STD-7009B*, NASA Handbook NASA-HDBK-7009B, Feb. 2026. [Online]. Available: [https://standards.nasa.gov/system/files/tmp/NASA-HDBK-7009B_Final%2002-03-2026.pdf](https://standards.nasa.gov/system/files/tmp/NASA-HDBK-7009B_Final%2002-03-2026.pdf)\
  Approved 2026-02-03; its pages are still marked draft.
- [26] W. L. Oberkampf, T. G. Trucano, and C. Hirsch, "Verification, validation, and predictive capability in computational engineering and physics," Sandia National Laboratories, Rep. SAND2003-3769, Feb. 2003, doi: [10.2172/918370](https://doi.org/10.2172/918370).
- [27] I. B. Celik, U. Ghia, P. J. Roache, C. J. Freitas, H. Coleman, and P. E. Raad, "Procedure for estimation and reporting of uncertainty due to discretization in CFD applications," *J. Fluids Eng.*, vol. 130, no. 7, Jul. 2008, Art. no. 078001, doi: [10.1115/1.2960953](https://doi.org/10.1115/1.2960953).
- [28] *Evaluation of measurement data — Guide to the expression of uncertainty in measurement*, JCGM Std. JCGM 100:2008, Sep. 2008, doi: [10.59161/JCGM100-2008E](https://doi.org/10.59161/JCGM100-2008E).
- [29] *Evaluation of measurement data – The role of measurement uncertainty in conformity assessment*, JCGM Std. JCGM 106:2012, Nov. 2012, doi: [10.59161/JCGM106-2012](https://doi.org/10.59161/JCGM106-2012).\
  Read as the [OIML G 1-106 reproduction](https://www.oiml.org/en/files/pdf_g/g001-106-e12.pdf).
- [30] J. Bergstra and Y. Bengio, "Random search for hyper-parameter optimization," *Journal of Machine Learning Research*, vol. 13, no. 10, pp. 281–305, 2012. [Online]. Available: [https://jmlr.org/papers/volume13/bergstra12a/bergstra12a.pdf](https://jmlr.org/papers/volume13/bergstra12a/bergstra12a.pdf)
- [31] A. Wirgin, "The inverse crime," arXiv:math-ph/0401050, Jan. 2004. [Online]. Available: [https://arxiv.org/abs/math-ph/0401050](https://arxiv.org/abs/math-ph/0401050)
- [32] W. R. B. Lionheart, "EIT reconstruction algorithms: Pitfalls, challenges and recent developments," *Physiol. Meas.*, vol. 25, no. 1, pp. 125–142, Feb. 2004, doi: [10.1088/0967-3334/25/1/021](https://doi.org/10.1088/0967-3334/25/1/021).\
  Read as the [arXiv version](https://arxiv.org/pdf/physics/0310151).
- [33] *Measurement methods of package warpage at elevated temperature and the maximum permissible warpage*, JEITA Std. JEITA ED-7306, Mar. 2007. [Online]. Available: [https://home.jeita.or.jp/tsc/std-pdf/ED-7306_E.pdf](https://home.jeita.or.jp/tsc/std-pdf/ED-7306_E.pdf)
- [34] C. Chen, M. Su, R. Ma, Y. Zhou, J. Li, and L. Cao, "Investigation of warpage for multi-die fan-out wafer-level packaging process," *Materials*, vol. 15, no. 5, Mar. 2022, Art. no. 1683, doi: [10.3390/ma15051683](https://doi.org/10.3390/ma15051683).\
  CC BY 4.0. Only its measured values and stated inputs are used.
- [35] A. Saltelli *et al.*, "Why so many published sensitivity analyses are false: A systematic review of sensitivity analysis practices," *Environmental Modelling & Software*, vol. 114, pp. 29–39, Apr. 2019, doi: [10.1016/j.envsoft.2019.01.012](https://doi.org/10.1016/j.envsoft.2019.01.012).\
  Read as the [arXiv preprint](https://arxiv.org/pdf/1711.11359).
- [36] K. Salari and P. Knupp, "Code verification by the method of manufactured solutions," Sandia National Laboratories, Rep. SAND2000-1444, Jun. 2000, doi: [10.2172/759450](https://doi.org/10.2172/759450).\
  Cited in the skill files only.
- [37] S. Timoshenko and S. Woinowsky-Krieger, *Theory of Plates and Shells*, 2nd ed. New York: McGraw-Hill, 1959.\
  Cited in the skill files only.
- [38] A. Marinescu, Ș. Sorohan, and T. Cicone, "Accuracy of the analytical and finite element models for circular bending plates," *U.P.B. Sci. Bull., Series D*, vol. 84, no. 1, 2022. [Online]. Available: [https://www.scientificbulletin.upb.ro/static/pdfs/rezc1c_656515.pdf](https://www.scientificbulletin.upb.ro/static/pdfs/rezc1c_656515.pdf)\
  The published limits of Szilard and of Striz, Jang and Bert are read indirectly, through this paper. Cited in the skill files only.
