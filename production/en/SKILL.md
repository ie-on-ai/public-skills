---
name: ie-on-ai-production
description: "Use when turning shop-floor planning, scheduling, allocation, or routing problems into math models (LP/MIP, graph, dynamic programming, queueing/simulation, forecasting, stochastic) and checking OR assumptions before coding or trusting a solver."
license: CC-BY-4.0
---

# IE on AI — Production (OR) Skills

Consolidated router for 1 approved IE on AI production guide, bundled under `guides/<slug>/GUIDE.md`. Open only the guide(s) relevant to the current question and follow their checks and limits.

| Guide | When to open | File |
|---|---|---|
| Turning shop-floor problems into math problems | Use when a production problem (what to make, which job on which machine, which route, how much stock) has to be matched to an OR model before it is solved: writing the decision, constraints and objective in plant terms, naming the algorithm type (LP/MIP, graph, DP, queueing and simulation, forecasting, stochastic), saying so when no card fits, starting from a card's public example, checking the answer a second way, and reporting it with its evidence labels and limits. | [guides/which-or-problem/GUIDE.md](guides/which-or-problem/GUIDE.md) |

## Questions each guide answers

### Turning shop-floor problems into math problems

- In this production problem, what is decided, what limits that decision, and what is maximised or minimised?
- Is this problem a product mix under limited capacity, that is, a shape an LP can solve?
- How much more profit does one more hour on the bottleneck machine group bring, and over what range does that value hold?
- What checked the solver's answer, other than the optimal status the solver reports?

- Guide: [guides/which-or-problem/GUIDE.md](guides/which-or-problem/GUIDE.md)
- Supporting files: [guides/which-or-problem/references/dp.md](guides/which-or-problem/references/dp.md), [guides/which-or-problem/references/forecasting.md](guides/which-or-problem/references/forecasting.md), [guides/which-or-problem/references/graph.md](guides/which-or-problem/references/graph.md), [guides/which-or-problem/references/lp-mip.md](guides/which-or-problem/references/lp-mip.md), [guides/which-or-problem/references/queueing-simulation.md](guides/which-or-problem/references/queueing-simulation.md), [guides/which-or-problem/references/stochastic.md](guides/which-or-problem/references/stochastic.md)
- Web: https://ie-on-ai.github.io/en/guides/which-or-problem/

## License

CC-BY-4.0 (see `CONTENT-LICENSE.md`). Area page: https://ie-on-ai.github.io/en/production/
