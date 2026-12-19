---
name: ie-on-ai-equipment
description: "처음 받은 설비 센서 데이터를 파악하거나, 신호 구간(활성화·상승·정상·하강)을 분리하고, 설비 분석 발견을 홀드백·사전 검증·대조군으로 점검한 뒤 보고할 때 사용합니다."
license: CC-BY-4.0
---

# IE on AI — 설비 데이터 스킬

이 스킬은 IE on AI equipment 분야의 검증된 가이드 3편을 `guides/<slug>/GUIDE.md`로 묶은 통합 라우터입니다. 현재 질문과 관련 있는 가이드 파일만 열어 그 절차와 점검 규칙을 따르세요.

| 가이드 | 언제 여는가 | 파일 |
|---|---|---|
| 설비 데이터셋에 대한 다섯 가지 질문 | 처음 보는 설비, 장비 또는 센서 데이터셋을 받아, 모델링 전에 그 데이터셋이 무엇에 답할 수 있고 무엇에 답할 수 없는지 밝혀야 할 때 씁니다. 설비에 대한 다섯 가지 질문(가동 중인가, 제대로 가동하는가, 동종 설비와 똑같이 가동하는가, 제품에 드러나는가, 평소대로 가동을 유지하려면 어떻게 하는가) 가운데 어느 것에 쓸 수 있는지, 파일에 실제로 무엇이 있는지, 수집에서 무엇이 빠졌는지, 어떤 이벤트가 기록을 남기지 않았는지, 어떤 의미를 추정했는지, 분석 단위가 무엇인지, 그리고 파라미터를 운전 조건 안에서 읽는 방법, 곧 설정이 유지된 구간과 안정된 부분을 찾고 과도 구간과 전환을 따로 다루는 방법을 다룹니다. | [guides/five-questions-equipment/GUIDE.md](guides/five-questions-equipment/GUIDE.md) |
| 설비 신호 하나를 읽는 순서: 가동 조건, 기동 구간, 안정 구간, 종료 구간 | 이 신호가 뜻을 갖는 상태로 설비를 바꾸는 것은 무엇이며, 그 상태를 데이터에서 어떻게 판정합니까? | [guides/reading-an-equipment-signal/GUIDE.md](guides/reading-an-equipment-signal/GUIDE.md) |
| 설비 데이터에서 얻은 발견을 믿기 전에 검증하는 순서: 데이터 떼어 두기, 모의 평가, 규칙 고정 | 보기 전에 데이터의 어느 부분을 떼어 두었으며, 그 부분에서 내린 판정은 무엇을 대표합니까? | [guides/testing-an-equipment-finding/GUIDE.md](guides/testing-an-equipment-finding/GUIDE.md) |

## 가이드별 확인할 질문

### 설비 데이터셋에 대한 다섯 가지 질문

- 이 데이터셋은 설비에 대한 다섯 가지 질문 가운데 어느 것에 답할 수 있고, 어느 것에 답할 수 없습니까?
- 이 설비는 무엇을 하며, 데이터는 어떻게 수집했고, 수집에서 무엇이 빠졌습니까?
- 파일에는 개체별로 실제로 무엇이 들어 있으며, 설비에 영향을 준 이벤트 가운데 기록이 남지 않은 것은 무엇입니까?
- 데이터의 의미 가운데 읽은 것이 아니라 추정한 것은 무엇이며, 각각 무엇과 대조했습니까?

- Guide: [guides/five-questions-equipment/GUIDE.md](guides/five-questions-equipment/GUIDE.md)
- Web: https://ie-on-ai.github.io/ko/guides/five-questions-equipment/

### 설비 신호 하나를 읽는 순서: 가동 조건, 기동 구간, 안정 구간, 종료 구간

- 이 신호가 뜻을 갖는 상태로 설비를 바꾸는 것은 무엇이며, 그 상태를 데이터에서 어떻게 판정합니까?
- 어느 측정값이 기동 구간과 종료 구간에 속하며, 정확히 어디에서 잘랐습니까?
- 그 상태 안에서 일정하게 유지되는 것은 수준입니까 변화율입니까, 그리고 그것만 비교했습니까?
- 자른 기준 하나를 바꾸면 결론이 달라집니까?

- Guide: [guides/reading-an-equipment-signal/GUIDE.md](guides/reading-an-equipment-signal/GUIDE.md)
- Web: https://ie-on-ai.github.io/ko/guides/reading-an-equipment-signal/

### 설비 데이터에서 얻은 발견을 믿기 전에 검증하는 순서: 데이터 떼어 두기, 모의 평가, 규칙 고정

- 보기 전에 데이터의 어느 부분을 떼어 두었으며, 그 부분에서 내린 판정은 무엇을 대표합니까?
- 가설마다 결정하는 수치는 무엇이며, 지지·기각·판단 불가의 기준은 어디입니까?
- 어떤 단순한 비교 방법을 같은 규칙으로 평가했으며, 제안한 방법이 그보다 낫습니까?
- 규칙을 쓸 때 이미 본 것은 무엇이며, 독립 검토에서 무엇이 바뀌었습니까?

- Guide: [guides/testing-an-equipment-finding/GUIDE.md](guides/testing-an-equipment-finding/GUIDE.md)
- Web: https://ie-on-ai.github.io/ko/guides/testing-an-equipment-finding/

## 라이선스

CC-BY-4.0 (`CONTENT-LICENSE.md` 참조). 분야 페이지: https://ie-on-ai.github.io/ko/equipment/
