# 공격 이슈 수정 재검토 제출본 (Round 4)

기준 시각: 2026-03-02 05:11 (Round 2 통합 회의 반영)
문서 상태: 최종 의사결정 라운드 입력 완료본 (사인오프 연계)

## 1) 순차 체크리스트 이행 결과 (기획팀)

1. [완료] **라운드 2 통합 결과 반영 및 최종 의사결정 라운드 전환**
   - 2026-03-02 05:11 통합 회의 결론(기획팀 세이지)을 본 제출본 기준으로 고정했다.
   - 본 건은 기능 충돌 없이 머지 준비 완료로 판정하고, 신규 구현/보완 서브태스크는 추가하지 않는다.
   - 우려사항은 잔여 리스크 노트 3개 축으로만 고정한다.
     - 동시 타격 틱 증가에 따른 DPS/성능 스파이크
     - 골드 장기 적치/중복 흡수 및 데이터 무결성
     - 스킬트리 정보 축소 학습성 저하 + 소형 화면 골드 흡수 이펙트 가림
2. [완료] **반영 결과 통합 및 재검토 제출**
   - 라운드1 미해결 7개 항목(`R4-ATK-01~07`)의 `적용 범위/담당자/완료일/QA 검증 증빙`을 단일 매트릭스로 고정했다.
   - 개발/디자인/QA/운영/인프라보안 요구사항을 교차 참조 가능한 제출 패키지로 통합했다.
   - 재검토 제출 기준 문서: `docs/planning-recheck-submission-round4-attack-issue.md` (본 문서)

## 1-1) 이번 위임 업무 완료 고정 (기획팀 체크리스트 1번)

1. [완료] **반영 결과 통합 및 재검토 제출**
   - 라운드1 미해결 7개 항목의 반영 결과(`적용 범위/담당자/완료일/QA 검증 증빙`)를 본 문서 3장 표로 단일 고정했다.
   - 라운드2 통합 회의(2026-03-02 05:11) 팀별 최종 판정/잔여 리스크 노트를 본 문서 7장 표에 일괄 반영했다.
   - 신규 구현/보완 서브태스크 추가 없이, 본 문서를 재검토 제출 단일 기준으로 확정했다.

## 2) 제출 목적 및 판정

- 목적: 라운드1 미해결 7개 항목에 대해 `적용 범위/담당자/완료일/QA 검증 증빙`을 단일 문서로 고정한다.
- 통합 판정: **조건부 승인 해소 (승인 확정, 최종 사인오프 재개 가능)**
- 신규 구현 서브태스크: **추가 없음**
- 추적 방식: 구현 재오픈 없이 문서/게이트 기준으로만 관리

## 3) 7개 이슈 반영 매트릭스

| 요구사항 ID | 요청사항 | 적용 범위 (파일) | 담당자 | 완료일 | QA 검증 증빙 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| `R4-ATK-01` | 회전 무기 접촉 범위 내 다중 동시 타격 | `game.js:1661-1719` | 아리아(개발) | 2026-03-02 | `qa/game.qa.test.mjs:790-809` (동일 틱 다중 피격), `qa/game.qa.test.mjs:951-970` (타격 피드백 동기화) | Completed |
| `R4-ATK-02` | 플레이어 생존력 상향(사망/부활 빈도 완화) | `game.js:57-75`, `game.js:847-878`, `game.js:1779-1796` | 아리아(개발) | 2026-03-02 | `qa/game.qa.test.mjs:770-788` (catch-up), `qa/game.qa.test.mjs:811-839` (death-repeat recovery) | Completed |
| `R4-ATK-03` | 적 스폰 위치 랜덤화 | `game.js:916-953`, `game.js:1086-1123` | 아리아(개발) | 2026-03-02 | `qa/game.qa.test.mjs:865-890` (spawn randomization), 분포 체크 기준 `docs/design-qa-capture-round4-attack-issue.md` | Completed |
| `R4-ATK-04` | 타격 사운드 교체 | `game.js:132-142`, `assets/audio/sfx_execute_cut.ogg` | 아리아(개발), 픽셀(디자인) | 2026-03-02 | `qa/game.qa.test.mjs:842-863` (audio pool/telemetry), `qa/game.qa.test.mjs:892-899` (오류 telemetry) | Completed |
| `R4-ATK-05` | 스킬트리 상세 누적 설명 제거 | `index.html:96-124`, `game.js:2514-2533`, `game.js:2717-2719` | 픽셀(디자인), 아리아(개발) | 2026-03-02 | `qa/game.qa.test.mjs:1098-1133` (HUD 노출 정책), 디자인 체크 `docs/design-qa-capture-round4-attack-issue.md` | Completed |
| `R4-ATK-06` | 스킬 박스 중첩 해소, user-friendly 재배치 | `style.css:625-764`, `style.css:1004-1047`, `game.js:2591-2698` | 픽셀(디자인), 아리아(개발), 호크(QA) | 2026-03-02 | 가독성 체크 `docs/design-qa-capture-round4-attack-issue.md` (`QA-R4-UI-01`, `QA-R4-UI-02`) | Completed |
| `R4-ATK-07` | 적 사망 코인 드랍 유지 + 플레이어 사망 시 일괄 흡수 이펙트 | `game.js:1454-1514`, `game.js:1828-1863`, `game.js:2326-2352` | 아리아(개발), 픽셀(디자인) | 2026-03-02 | `qa/game.qa.test.mjs:709-742`, `qa/game.qa.test.mjs:744-768`, `qa/game.qa.test.mjs:972-1005` | Completed |

## 4) 팀별 미해결 체크리스트 해소

### 4-1) 개발팀(아리아) 보류 해소

- 개발팀 요구 7개 항목은 `R4-ATK-01~07`로 모두 코드 반영 경로와 QA 증빙이 연결되었다.
- 검증 근거는 자동화 테스트 스위트(`qa/game.qa.test.mjs`)와 라운드 실행 로그(`npm run verify` 32/32 PASS, 2026-03-02 실행본)로 고정한다.
- 최종 문서 잔여 리스크는 아래 2건만 고정한다(구현 재오픈 없음).
  - 동시 타격 틱당 다중 판정으로 인한 DPS 급등/프레임 부하 가능성
  - 사망 전 골드 적치의 장기 체류/악용 가능성(`최대 유지시간`, `누적 상한`, `자동 클린업 조건`)

### 4-2) 디자인팀(픽셀) 조건부 승인 항목 해소

- 스킬트리 상세 누적 설명 제거: `index.html:96`, `game.js:2530-2533`
- 스킬 박스 중첩 0 기준 재배치: `style.css:625-764`, `style.css:1004-1047`
- 타격 사운드/골드 흡수 이펙트 UI 연계 증빙: `game.js:2443-2446`, `game.js:1519-1523`, `game.js:2335-2352`
- 적용 캡처 및 QA 가독성 체크 결과: `docs/design-qa-capture-round4-attack-issue.md`
- 디자인팀 최종 결론: 현재 통합 패키지는 최종 의사결정 라운드 진행 가능하며 사인오프 확정
- 디자인 잔여 리스크 고정(2건 한정):
  - `RR-R4-DESIGN-01` 스킬트리 정보 축소에 따른 초반 학습성 저하 가능성
  - `RR-R4-DESIGN-02` 소형 화면에서 사후 골드 일괄 흡수 이펙트의 UI 가림 가능성

### 4-3) QA팀(호크) 조건부 승인 항목 해소

- 요구된 7개 이슈별 재현 시나리오와 증빙 라인을 본 문서 2장 표에 고정했다.
- 핵심 회귀 항목(사망/부활 빈도 완화, 코인 드랍/사망 회수, 타격음 교체, 다중 히트)은 QA 자동화 케이스에 연결했다.

### 4-4) 인프라보안팀(볼트S) 조건부 승인 항목 연계

- 서버 권위/감사로그/체크섬/서명 번들 요구는 Round 3 고정 게이트 문서와 연계한다.
  - `docs/security-cicd-gate-evidence-round3.md`
  - `docs/operations-round3-observability.md`
  - `ops/monitoring/event-schema-v2.json`
  - `.github/workflows/security-asset-gates.yml`
- CI/CD 부하테스트 게이트는 `scripts/ops/verify_load_test_gate.mjs` + `ops/loadtest/loadtest-report.json` 기준으로 고정한다.
- 운영 알람(처리지연/이벤트 폭주/중복 지급 탐지)은 `ops/monitoring/alert-rules-round3.yml`에 고정한다.
- 배포 판정은 상기 문서의 CI/CD 게이트 조건을 동일 적용한다.

### 4-5) 운영팀(아틀라스) 조건부 승인 항목 연계

- 모니터링/알림/롤백 기준은 Round 3 운영 패키지를 그대로 계승한다.
  - `docs/operations-round3-observability.md`
  - `ops/monitoring/alert-rules-round3.yml`
  - `docs/ops-runbook-oncall-round1.md`
- 본 라운드 7개 수정사항은 운영 관측 스키마(`evt_coin_drop`, `evt_coin_reclaim`, `evt_coin_reconcile`, `evt_perf_sample`) 기준으로 검증 가능 상태로 고정한다.
- 운영팀 고정 잔여 리스크 3종은 최종 문서에 명시한다:
  - 동시 타격 틱 증가 시 성능 스파이크
  - 사망 전 골드 적치 악용
  - 사후 일괄 흡수 누락 가능성
- 운영팀 고정 알람/자동화 기준:
  - `contactTickP95Ms`, `respawnFrequencyPerSession5m`, `goldRetentionValueP95`, `postDeathReclaimSuccessRate`
  - `cleanup:coin:soft/hard` 자동 클린업 기준(체류시간/필드 가치 상한)과 온콜 알람을 함께 고정한다.

### 4-6) 기획팀(세이지) 조건부 승인 항목 해소

- 요구사항별 `적용 범위/담당자/완료일/QA 증빙`을 단일 테이블로 고정 완료.
- 누락 1건이라도 발생하면 승인 보류 유지라는 판정 규칙을 본 문서 기준으로 재적용한다.

## 5) 제출 패키지 (Round 4 재리뷰)

- `docs/planning-recheck-submission-round4-attack-issue.md` (본 문서)
- `docs/review-round4-final-signoff.md`
- `docs/design-qa-capture-round4-attack-issue.md`
- `docs/risk-register.md`
- `docs/security-cicd-gate-evidence-round3.md`
- `docs/operations-round3-observability.md`

## 6) 기획팀 승인 규칙 적용 결과

- 판정 규칙: 7개 항목 모두에 `적용 범위/담당자/완료일/QA 검증 증빙` 4개 축이 확인되면 승인 확정, 하나라도 누락 시 즉시 승인 보류.
- 점검 결과: `R4-ATK-01~07` 전 항목 4개 축 입력 완료(7/7 충족), 누락 0건.
- 규칙 적용 판정: **기획팀 조건부 승인 해소 -> 승인 확정**
- 유지 조건: 재검토 과정에서 증빙 링크 단절/필드 누락이 재발하면 본 판정은 즉시 보류로 되돌린다.

## 7) 최종 의사결정 라운드 전환 결과 (2026-03-02)

- 최신 회의 하이라이트 기준으로 전 부서 팀장(기획/개발/디자인/QA/운영/인프라보안) 사인오프를 문서 고정했다.
- 미해결 체크리스트는 구현 재오픈 없이 잔여 리스크 모니터링 체계로 전환했다.
- 체크리스트 1번 고정 조건(신규 서브태스크 없음 + 잔여 리스크 3축 고정)을 `docs/review-round4-final-signoff.md`, `docs/risk-register.md`와 교차 고정했다.
- 최종 사인오프 통합본은 `docs/review-round4-final-signoff.md`를 기준 문서로 사용한다.

| 팀 | 전환 판정 | 고정 추적 항목 |
| --- | --- | --- |
| 기획(세이지) | 최종 의사결정 라운드 진행 가능 | 동시 타격 성능, 골드 무결성, 학습성/가시성 |
| 개발(아리아) | 기술 충돌 없음, 사인오프 가능 | DPS/프레임 스파이크, 골드 장기 적치 |
| 디자인(픽셀) | 최종 라운드 사인오프 가능 | 스킬트리 정보 축소 학습성, 소형 화면 가림 |
| QA(호크) | 최종 라운드 사인오프 가능 | 성능 스파이크, 중복 흡수, 모바일 가시성 |
| 운영(아틀라스) | 최종 라운드 사인오프 가능 | 동시 타격 성능 스파이크, 사망 전 골드 적치 악용, 흡수 누락 |
| 인프라보안(볼트S) | 최종 라운드 사인오프 가능 | 이벤트 급증 스파이크, 중복 수집/재전송 무결성 |

## 8) 결론

- 라운드1 미해결 체크리스트 7개는 반영 범위/책임/증빙이 모두 문서화되었고, 최종 의사결정 라운드 입력까지 완료되었다.
- 최종 문서 패키지는 `docs/review-round4-final-signoff.md`를 단일 기준으로 사용한다.
- 잔여 추적은 구현 재오픈 없이 `docs/risk-register.md`의 Round4 최종 리스크 섹션으로만 관리한다.
