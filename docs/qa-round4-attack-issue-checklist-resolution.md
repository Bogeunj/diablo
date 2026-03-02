# QA 체크리스트 해소 보고서 (Round 4 공격 이슈)

기준 시각: 2026-03-02
담당: 품질관리팀 호크(QA)

## 1) 판정 요약

- 라운드1 미해결 7개 항목에 대한 QA 재검증을 완료했다.
- 자동화 기준 `npm run verify` 결과: Build PASS, Typecheck PASS, Test 32/32 PASS.
- QA 판정: **핵심 요구사항 충족, 최종 라운드 사인오프 가능**.

## 2) 항목별 QA 증빙

| 요구사항 ID | 항목 | QA 자동화 근거 | 결과 |
| --- | --- | --- | --- |
| `R4-ATK-01` | 회전 무기 접촉 범위 내 다중 동시 타격 | `qa/game.qa.test.mjs:790` (`rotating blade contact...`) | PASS |
| `R4-ATK-02` | 플레이어 생존력 상향(사망/부활 빈도 완화) | `qa/game.qa.test.mjs:770`, `qa/game.qa.test.mjs:811` | PASS |
| `R4-ATK-03` | 적 스폰 위치 랜덤화 | `qa/game.qa.test.mjs:865` (`spawn randomization...`) | PASS |
| `R4-ATK-04` | 타격 사운드 교체 | `qa/game.qa.test.mjs:842`, `qa/game.qa.test.mjs:892` | PASS |
| `R4-ATK-05` | 스킬트리 과도한 상세 설명 제거 | `qa/game.qa.test.mjs:1098` (HUD 노출 정책 검증) + 디자인 캡처 연계 | PASS |
| `R4-ATK-06` | 스킬 박스 중첩 해소/가독성 개선 | `docs/design-qa-capture-round4-attack-issue.md` (`QA-R4-UI-01`, `QA-R4-UI-02`) | PASS |
| `R4-ATK-07` | 적 사망 코인 드랍 유지 + 플레이어 사망 시 일괄 흡수 | `qa/game.qa.test.mjs:709`, `qa/game.qa.test.mjs:744`, `qa/game.qa.test.mjs:972` | PASS |

## 3) 이번 라운드 QA 보완 사항

- 오디오 풀 회귀 케이스를 `src` 기준에서 `키별 풀` 기준으로 보정해 중복 소스 매핑에서도 오탐이 발생하지 않게 수정.
- HUD 비노출 정책 회귀 케이스를 최신 요구사항에 맞춰 조정:
  - 사용자 노출 필요: `field-coins`, `coin-flow-state`, `hit-sound-state`
  - 내부 메커닉 비노출 유지: `assist-state`, `레벨 보정`, `동기화 상태`
- 신규 회귀 케이스 추가:
  - 회전 무기 동시 타격(동일 틱 다중 적 피격)
  - 스폰 랜덤화 분포(반복 스폰 좌표 다양성)
- 장시간 soak 자동화 안정화:
  - `2-hour idle soak` 케이스에 워밍업 구간을 분리해 힙 성장 측정을 steady-state 기준으로 고정.
  - GC 노출 환경에서는 측정 전/후 강제 수집을 수행해 실행 환경 편차를 완화.

## 4) 실행 로그 요약

- 명령: `npm run verify`
- 결과: PASS (`tests 32`, `pass 32`, `fail 0`)
- 성능 진단(자동화 출력):
  - `fxStress.avgTickMs=0.0306`
  - `avgTickMs=0.0287`, `heapGrowthMb=71.31`

## 5) 최종 문서 반영 고정 (QA)

- QA 잔여 리스크 3건을 최종 사인오프 문서에 고정 반영했다.
  - 동시 타격 틱 증가 시 성능 저하 가능성
  - 골드 장기 적치/중복 흡수 가능성
  - 소형 화면에서 골드 흡수 이펙트 가시성 저하
- 반영 위치:
  - `docs/review-round4-final-signoff.md` (팀별 사인오프 요약 + 최종 고정 잔여 리스크)
  - `docs/risk-register.md` (Round4 고정 잔여 리스크 섹션)

## 6) QA 코멘트 (주의/권고)

- `npm` 환경 경고(`Unknown env config`)가 반복 출력된다. 현재 기능 실패는 아니므로 릴리스 차단 사항은 아니지만, CI 로그 가독성 관점에서 별도 정리 권고.
