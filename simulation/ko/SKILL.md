---
name: ie-on-ai-simulation
description: "시뮬레이션 기법을 고르거나, FEA/FEM warpage·응력 주장, 열·온돌 해석 모델의 실측 검증, 설계 순위 비교, 보정 모델로 실험 횟수를 줄이는 판단을 점검할 때 사용합니다."
license: CC-BY-4.0
---

# IE on AI — 시뮬레이션·FEA 스킬

이 스킬은 IE on AI simulation 분야의 검증된 가이드 6편을 `guides/<slug>/GUIDE.md`로 묶은 통합 라우터입니다. 현재 질문과 관련 있는 가이드 파일만 열어 그 절차와 점검 규칙을 따르세요.

| 가이드 | 언제 여는가 | 파일 |
|---|---|---|
| NVIDIA Warp를 활용한 warpage 시뮬레이션 예제: 팬아웃 웨이퍼·패널 모델을 측정과 비교하기 전에 | 코드의 결과를 해석해와 대조했습니까? 보고하는 바로 그 값으로, 수렴 실패가 드러날 수 있는 사례에서 대조했습니까? | [guides/checking-a-warpage-model/GUIDE.md](guides/checking-a-warpage-model/GUIDE.md) |
| 제조·설계 문제에 맞는 시뮬레이션 방법 고르기: 어떤 수학 모델을 쓰고 먼저 무엇을 보여야 하는가 | 결과로 어떤 결정을 내리며, 결과를 선택지의 순위를 매기는 데 씁니까, 값을 한계와 대조하는 데 씁니까? | [guides/choosing-a-simulation-approach/GUIDE.md](guides/choosing-a-simulation-approach/GUIDE.md) |
| 첨단 패키징의 warpage 실험 수 줄이기: 시뮬레이션으로 줄일 수 있는 것과 의심할 것 | 실험으로 확정해야 할 미지수는 무엇이며, 얼마나 정밀해야 하고, 후보 실험으로 그 미지수들을 가려낼 수 있습니까? | [guides/cutting-runs-with-simulation/GUIDE.md](guides/cutting-runs-with-simulation/GUIDE.md) |
| 표준바닥구조(온돌)의 바닥 난방 배관 간격 순위: 모델 탐색 결과와 그 한계 | 결과로 무엇을 결정합니까? 선택지의 순위입니까, 한계와 대조할 값입니까? | [guides/ranking-pipe-spacings/GUIDE.md](guides/ranking-pipe-spacings/GUIDE.md) |
| 시뮬레이션 계산 결과를 믿기 전에: warpage·응력 보고서를 검토하는 법 | Use when reviewing, writing or approving a deck, report, card or reply that states finite element (FEA/FEM), structural or thermal simulation, warpage or stress results, or surrogate/AI-model accuracy (PhysicsNeMo, neural operators); or when a document calls a simulation "validated", "converged", "exact" or "정답", or compares tools such as ANSYS, Abaqus or Warp. | [guides/reviewing-fea-claims/GUIDE.md](guides/reviewing-fea-claims/GUIDE.md) |
| 주택 바닥 난방 시뮬레이션을 실측 데이터와 대조하기: 비교 규칙을 먼저 고정하는 방법 | 측정 결과를 하나라도 읽기 전에 기간, 항목, 기준, 가정한 입력값의 범위를 고정했으며, 그때까지 무엇을 보았습니까? | [guides/testing-a-floor-heating-model/GUIDE.md](guides/testing-a-floor-heating-model/GUIDE.md) |

## 가이드별 확인할 질문

### NVIDIA Warp를 활용한 warpage 시뮬레이션 예제: 팬아웃 웨이퍼·패널 모델을 측정과 비교하기 전에

- 코드의 결과를 해석해와 대조했습니까? 보고하는 바로 그 값으로, 수렴 실패가 드러날 수 있는 사례에서 대조했습니까?
- 기울기(민감도)는 맞으며, 유한 차분과 비교해 계산 비용은 얼마입니까?
- 이 처짐에서 선형 해석으로 충분합니까? 어떤 지지 조건을 가정했습니까?
- 단순화한 모델을 같은 부품의 더 완전한 모델과 대조했습니까?
- 이 모든 점검을 마친 뒤, 미리 정한 기준으로 모델이 측정값과 일치합니까?

- Guide: [guides/checking-a-warpage-model/GUIDE.md](guides/checking-a-warpage-model/GUIDE.md)
- Web: https://ie-on-ai.github.io/ko/guides/checking-a-warpage-model/

### 제조·설계 문제에 맞는 시뮬레이션 방법 고르기: 어떤 수학 모델을 쓰고 먼저 무엇을 보여야 하는가

- 결과로 어떤 결정을 내리며, 결과를 선택지의 순위를 매기는 데 씁니까, 값을 한계와 대조하는 데 씁니까?
- 어떤 모델 종류가 이 질문에 답할 수 있으며, 그 모델이 동작하려면 먼저 무엇이 있어야 합니까?
- 그 용도에는 어떤 근거가 어떤 순서로 필요합니까?
- 여기서 시뮬레이션으로 실험을 줄일 수 있으며, 그 절감은 무엇과 비교해 셉니까?
- 측정이 더 싸거나 유일한 답인 때는 언제입니까?

- Guide: [guides/choosing-a-simulation-approach/GUIDE.md](guides/choosing-a-simulation-approach/GUIDE.md)
- 보조 파일: [guides/choosing-a-simulation-approach/cases.md](guides/choosing-a-simulation-approach/cases.md), [guides/choosing-a-simulation-approach/cautions.md](guides/choosing-a-simulation-approach/cautions.md), [guides/choosing-a-simulation-approach/classes.md](guides/choosing-a-simulation-approach/classes.md)
- Web: https://ie-on-ai.github.io/ko/guides/choosing-a-simulation-approach/

### 첨단 패키징의 warpage 실험 수 줄이기: 시뮬레이션으로 줄일 수 있는 것과 의심할 것

- 실험으로 확정해야 할 미지수는 무엇이며, 얼마나 정밀해야 하고, 후보 실험으로 그 미지수들을 가려낼 수 있습니까?
- 언제 멈추며, 실험 횟수나 해석 횟수를 무엇과 비교합니까?
- 모델에 없는 효과가 보정한 입력값 속에 숨어 있을 수 있습니까? 숨어 있다면 알아챌 수 있습니까?
- 모델로 설계를 선별하기 전에, 측정된 사례의 순위를 모델이 바르게 매겼습니까?

- Guide: [guides/cutting-runs-with-simulation/GUIDE.md](guides/cutting-runs-with-simulation/GUIDE.md)
- Web: https://ie-on-ai.github.io/ko/guides/cutting-runs-with-simulation/

### 표준바닥구조(온돌)의 바닥 난방 배관 간격 순위: 모델 탐색 결과와 그 한계

- 결과로 무엇을 결정합니까? 선택지의 순위입니까, 한계와 대조할 값입니까?
- 각 층과 재료의 값은 어디에서 왔으며, 어떤 값을 가정했습니까?
- 선택지 사이의 차이가 수치 오차보다 충분히 큽니까?
- 불확실한 입력값을 하나씩 바꾸었을 때와 함께 바꾸었을 때, 모든 설정에서 순서가 유지됩니까?
- 배관의 실제 경로를 넣은 3차원 모델에서도 순서가 유지됩니까? 2차원 단면이 보여 줄 수 없는 무엇을 보여 줍니까?
- 모델만으로 매긴 순위는 무엇을 보여 주지 못합니까?

- Guide: [guides/ranking-pipe-spacings/GUIDE.md](guides/ranking-pipe-spacings/GUIDE.md)
- Web: https://ie-on-ai.github.io/ko/guides/ranking-pipe-spacings/

### 시뮬레이션 계산 결과를 믿기 전에: warpage·응력 보고서를 검토하는 법

- 이 시뮬레이션 결과는 무엇과 대조했습니까? 모델 방정식의 해입니까, 실측입니까?
- 판단에 쓸 숫자가 mesh를 세분화해도 더 변하지 않습니까? 애초에 수렴할 수 있는 값입니까?
- 이 결과는 어떤 가정에 기대고 있으며, 그 가정이 결과 옆에 적혀 있습니까?
- AI 대리 모델이 정확도를 내세울 때, 무엇을 기준으로 어떤 사례에서 계산한 정확도입니까?

- Guide: [guides/reviewing-fea-claims/GUIDE.md](guides/reviewing-fea-claims/GUIDE.md)
- 보조 파일: [guides/reviewing-fea-claims/cautions.md](guides/reviewing-fea-claims/cautions.md)
- Web: https://ie-on-ai.github.io/ko/guides/reviewing-fea-claims/

### 주택 바닥 난방 시뮬레이션을 실측 데이터와 대조하기: 비교 규칙을 먼저 고정하는 방법

- 측정 결과를 하나라도 읽기 전에 기간, 항목, 기준, 가정한 입력값의 범위를 고정했으며, 그때까지 무엇을 보았습니까?
- 어떤 용도를 판정합니까? 예측입니까, 선별입니까? 각 판정은 무엇을 말합니까?
- 각 항목이 가정한 입력값의 있을 법한 모든 설정에서 성립합니까, 아니면 기본 설정에서만 성립합니까?
- 같은 측정 입력을 쓰는 단순 기준 모델과 비교해 모델은 무엇을 더합니까?
- 일치하는 합계 뒤에 서로 상쇄되는 오차가 숨어 있지는 않습니까? 모델에서 가장 약한 부분은 어디입니까?

- Guide: [guides/testing-a-floor-heating-model/GUIDE.md](guides/testing-a-floor-heating-model/GUIDE.md)
- Web: https://ie-on-ai.github.io/ko/guides/testing-a-floor-heating-model/

## 라이선스

CC-BY-4.0 (`CONTENT-LICENSE.md` 참조). 분야 페이지: https://ie-on-ai.github.io/ko/simulation/
