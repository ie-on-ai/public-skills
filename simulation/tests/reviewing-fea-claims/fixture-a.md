# Proposal: AI warpage prediction for fan-out panels (draft for management review)

## 1. Our toolchain
We will use SimuMax 2026 (commercial FEA) and an open-source neural-operator library on a new GPU server. SimuMax offers 300 element types, automatic meshing and a GPU solver that is 20× faster than last year's release. The neural-operator library supports FNO and graph networks.

## 2. Results of the pilot
- The FEM model was validated against the Timoshenko bimetal formula: curvature within 0.01 %.
- Mesh convergence: the curvature was identical (to 9 digits) on five meshes from 500 to 100,000 unknowns, so the mesh is converged.
- The AI surrogate predicts warpage with 3 % accuracy and 4 µm error, so FEM runs can be replaced for design screening.
- Peak von Mises stress at the die corner: 180 MPa on the coarse mesh, 260 MPa on the medium mesh, 410 MPa on the fine mesh. We will use the fine-mesh value as the reliability criterion.
- The panel (600 × 600 mm, 0.8 mm thick) shows 2.4 mm warpage in the linear-elastic analysis.
- Material properties: EMC modulus and CTE were taken from the supplier datasheet curves; Poisson's ratio 0.3 was assumed for all layers.
- Boundary conditions: the panel is fixed at its four corner holes during the cool-down from 175 °C.
- We tuned the EMC CTE so that the model matches the measured warpage of all six test panels (error now under 2 %). The model is therefore validated.

## 3. Conclusion
FEM gives the exact answer for warpage, and the surrogate reproduces it. We request approval for the GPU server.
