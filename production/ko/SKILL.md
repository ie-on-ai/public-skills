---
name: ie-on-ai-production
description: "생산 계획·스케줄링·배정·경로 문제를 수리 모델(LP/MIP, 그래프, 동적 계획, 대기행렬·시뮬레이션, 예측, 확률 모델)로 정식화하고, 코딩하거나 솔버 결과를 믿기 전에 가정을 점검할 때 사용합니다."
license: CC-BY-4.0
---

# IE on AI — 생산(OR) 스킬

이 스킬은 IE on AI production 분야의 검증된 가이드 1편을 `guides/<slug>/GUIDE.md`로 묶은 통합 라우터입니다. 현재 질문과 관련 있는 가이드 파일만 열어 그 절차와 점검 규칙을 따르세요.

| 가이드 | 언제 여는가 | 파일 |
|---|---|---|
| 생산 현장 문제를 수학 문제로 변환하기 | 생산 문제(무엇을 얼마나 만들지, 어느 작업을 어느 설비에서 할지, 어느 경로로 보낼지, 재고를 얼마나 둘지)를 풀기 전에 어떤 OR 문제인지 가려야 할 때 씁니다. 결정, 제약, 목적을 현장의 말로 적고, 알고리즘 유형(LP/MIP, 그래프, DP, 큐잉과 시뮬레이션, 수요 예측, 확률 모델)을 가리고, 맞는 카드가 없으면 없다고 밝히며, 카드의 공개 예제에서 시작해 다른 방법으로 답을 확인하고, 근거 표시와 한계를 함께 보고하는 과정을 다룹니다. | [guides/which-or-problem/GUIDE.md](guides/which-or-problem/GUIDE.md) |

## 가이드별 확인할 질문

### 생산 현장 문제를 수학 문제로 변환하기

- 이 생산 문제에서 정하는 것은 무엇이며, 무엇이 그 결정을 제한하고, 무엇을 최대화하거나 최소화합니까?
- 이 문제는 한정된 설비 능력 아래의 제품 믹스, 곧 LP로 풀 수 있는 유형입니까?
- 병목 설비군에 한 시간을 더 확보하면 이익이 얼마나 늘어나며, 그 값은 어느 범위까지 유효합니까?
- 풀이기가 최적이라고 표시한 것 외에, 답을 무엇으로 확인했습니까?

- Guide: [guides/which-or-problem/GUIDE.md](guides/which-or-problem/GUIDE.md)
- 보조 파일: [guides/which-or-problem/references/dp.md](guides/which-or-problem/references/dp.md), [guides/which-or-problem/references/forecasting.md](guides/which-or-problem/references/forecasting.md), [guides/which-or-problem/references/graph.md](guides/which-or-problem/references/graph.md), [guides/which-or-problem/references/lp-mip.md](guides/which-or-problem/references/lp-mip.md), [guides/which-or-problem/references/queueing-simulation.md](guides/which-or-problem/references/queueing-simulation.md), [guides/which-or-problem/references/stochastic.md](guides/which-or-problem/references/stochastic.md)
- Web: https://ie-on-ai.github.io/ko/guides/which-or-problem/

## 라이선스

CC-BY-4.0 (`CONTENT-LICENSE.md` 참조). 분야 페이지: https://ie-on-ai.github.io/ko/production/
