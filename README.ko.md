# public-skills

IE on AI 분야별 스킬의 원본을 쓰고 관리하는 저장소이다. ie-on-ai.github.io는 이 저장소의 태그된 릴리스 파일을 그대로 제공한다.

English: [README.md](README.md)

## 분야별 스킬이란

분야별 스킬은 AI 에이전트가 스킬로 불러오는 폴더 하나이다. 최상위 `SKILL.md`는 라우터 역할을 한다. 한 공학 분야의 가이드 목록을 담고 있으며, 질문에 맞는 가이드가 어느 것인지 에이전트에게 알려 준다. 가이드는 `guides/` 아래에 보조 파일과 함께 들어 있어, 에이전트는 필요한 가이드만 읽는다.

분야는 세 가지이며 각각 영어판과 한국어판이 있다. 빌드된 폴더와 zip의 이름은 `ie-on-ai-<area>`이다. 분야별 zip과 개별 가이드는 <https://ie-on-ai.github.io/ko/skills/>에서 내려받을 수 있다.

## 분야

| 분야 | 폴더 | 가이드 수 |
| --- | --- | --- |
| 시뮬레이션 | `simulation` | 6 |
| 설비 | `equipment` | 3 |
| 생산 | `production` | 1 |

가이드별 목록과 검토 상태는 [README.md](README.md)의 Guides 표에 있다. `reviewing-fea-claims`, `choosing-a-simulation-approach`, `which-or-problem`은 영어판만 있으며, 한국어 폴더에도 같은 영어 파일이 들어 있다.

## 설치

분야별 zip은 <https://ie-on-ai.github.io/ko/skills/>에서 내려받거나, 이 저장소에서 `npm run build`로 같은 zip을 만들 수 있다(`dist/<lang>/`에 생성된다). 아래 명령은 시뮬레이션 zip을 예로 들었으며 나머지 두 분야도 방법이 같다.

**claude.ai (웹·데스크톱).** 설정(Settings)의 기능(Capabilities) 또는 스킬(Skills) 메뉴에서 분야별 `.zip`을 압축을 풀지 않은 채 그대로 올린다. zip마다 최상위 `SKILL.md`는 하나뿐이다.

**Claude Code.** 모든 프로젝트에서 쓰려면 홈 폴더의 `.claude/skills/`에, 한 저장소에서만 쓰려면 그 저장소의 `.claude/skills/`에 압축을 푼다. `ie-on-ai-<area>/` 폴더 구조는 그대로 둔다.

```sh
unzip ie-on-ai-simulation.zip -d "$HOME/.claude/skills"
```

**Codex CLI · OpenCode.** 여러 저장소에서 개인 공통으로 쓰려면 홈 폴더의 `.agents/skills/`에, 한 저장소에서만 쓰려면 그 저장소의 `.agents/skills/`에 압축을 푼다.

```sh
unzip ie-on-ai-simulation.zip -d "$HOME/.agents/skills"
```

**Antigravity.** 작업공간의 `.agents/skills/`에 압축을 풀거나, 로컬 스킬 폴더에 푼 뒤 홈 폴더의 `.gemini/config/skills.json`에 그 경로를 등록한다.

```sh
unzip ie-on-ai-simulation.zip -d .agents/skills
```

영어판과 한국어판 zip은 폴더 이름이 같으므로 스킬 폴더 하나에는 한 언어만 설치한다. 갱신할 때는 zip을 다시 내려받아 기존 `ie-on-ai-<area>/` 폴더 위에 압축을 푼다.

## 검증 방법

가이드의 시험은 지어낸 문서 하나를 여러 모델에 주고, 가이드가 있을 때와 없을 때의 답변을 정답표에 맞춰 채점하는 방식이다. 시험 기록에는 가이드를 쓴 모델, 시험을 돌린 모델, 채점한 모델을 모두 적고, 통과한 항목과 함께 실패한 항목도 적는다.

지금까지 이 저장소에 시험 기록이 있는 가이드는 `reviewing-fea-claims` 하나이다. 기록은 [simulation/tests/reviewing-fea-claims/RESULTS.md](simulation/tests/reviewing-fea-claims/RESULTS.md)에 있고, 시험 문서와 정답표도 같은 폴더에 있다. 이 시험에서 개정본은 기존 성능을 떨어뜨리지 않았고 과잉 지적도 없었으나, "새 규칙의 효과가 드러난다"는 기준은 두 차례 모두 충족하지 못했다. 수치와 한계는 기록에 있다. 나머지 가이드 9편은 공개된 그대로이며 이 저장소에서는 아직 검토하지 않았다.

`npm run check`는 시험 기록에 적힌 해시를 가이드 파일과 대조한다. 따라서 가이드를 바꾸면 기록도 함께 갱신해야 한다.

## 구조

```
<area>/<lang>/SKILL.md                      분야별 스킬(라우터)
<area>/<lang>/guides/<guide>/GUIDE.md       가이드 한 편(프런트매터 포함)
<area>/<lang>/guides/<guide>/<companion>.md  가이드가 가리키는 보조 파일
<area>/tests/<guide>/   가이드 시험의 문서, 정답표, 결과표
CONTENT-LICENSE.md                          본문 라이선스
LICENSE                                     스크립트와 테스트의 라이선스
CONTRIBUTING.md                             변경 제안 방법
README.md                                   이 문서의 영어판
hashes.json                                 빌드가 쓰는 모든 파일의 sha256
scripts/, test/                             빌드와 그 테스트
```

`<area>`는 `production`, `simulation`, `equipment` 중 하나이고 `<lang>`은 `en` 또는 `ko`이다. 분야 폴더의 파일은 모두 Markdown이다.

## 명령

```sh
npm install
npm run check
npm test
npm run build
```

`npm run build`는 사이트가 제공하는 파일 트리를 `dist/`에 쓴다. `hashes.json`에는 그 안의 모든 파일의 sha256이 적혀 있으며, 현재 커밋의 빌드 결과가 이와 다르면 테스트가 실패한다.

## 기여

[CONTRIBUTING.md](CONTRIBUTING.md)를 참고한다. 공개된 스킬을 바꾸려면 변경 내용(diff), `CHANGELOG.md` 한 줄, 시험 기록이 필요하다.

## 라이선스

라이선스는 두 가지이다.

- **본문: CC BY 4.0.** 스킬, 가이드, 시험 기록에는 [CONTENT-LICENSE.md](CONTENT-LICENSE.md)가 적용된다. 그 파일의 "this site"는 ie-on-ai.github.io를 가리킨다. 같은 파일이 그 사이트의 분야별 zip에 들어가므로 여기서도 문구를 바꾸지 않고 둔다.
- **스크립트와 테스트: MIT.** `scripts/`와 `test/`의 코드에는 [LICENSE](LICENSE)가 적용된다.
