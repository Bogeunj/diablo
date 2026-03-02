# 통합 리메디에이션 최종 재검토 제출본 (Round 3: 레벨 격차 · 음향 · 공격 이펙트 · 코인/동기화)

기준 시각: 2026-03-01  
문서 상태: 전 팀 조건부 승인 반영본 (최종 의사결정 라운드 입력 기준)

## 1) 제출 목적 및 최종 판정

- 목적: 핵심 업무 5개(레벨 격차, 스킬트리 누적/UX, 음향, 공격 이펙트, 코인 루프)의 통합 리메디에이션 결과를 최종 사인오프 라운드 기준으로 고정한다.
- 통합 판정: **조건부 승인 (최종 라운드 사인오프 진행 가능)**
- 신규 서브태스크: **추가 없음**
- 잔여 리스크 처리 방식: 구현 재오픈 없이 최종 문서의 승인조건으로만 관리

## 2) 핵심 요구사항 5개 통합 매트릭스 (완료 고정)

| CEO 요구 | 요구사항 ID | 수용 기준 (Acceptance) | 현재 상태 | 핵심 증빙 경로 |
| --- | --- | --- | --- | --- |
| 저레벨도 상대 처치 가능하도록 보정 | `R3-BAL-01`, `R3-HUD-01` | 10분 자동전투에서 `killCount >= deathCount * 0.75`, 영구 사망 루프 0회, 보정/코인흐름 상태 UI 비노출, 서버 권한 처리 | Completed | `game.js`, `docs/planning-remediation-round3-combat-audio-coin.md` |
| 스킬트리 누적 레벨/UX 개선 | `R3-ST-01`, `R3-ST-02` | 선행 포함 누적 Lv 표기 일치(예: `5/5` 후 `3/3` -> `8/8`), 트리 탐색/투자 동선 개선, 모바일 가독성 기준 충족 | Completed | `game.js`, `style.css`, `docs/planning-remediation-round3-combat-audio-coin.md` |
| 완전 무료 오픈소스 음향 추가 | `R3-AUD-01`, `R3-SEC-01` | CC0 SPDX/출처/해시/악성스캔 CI 게이트 PASS, 이벤트 연동 키 검증 | Completed | `docs/audio-assets-spdx-round3.md`, `docs/assets-audio-license-ledger-round3.md`, `security/asset-hash-lock.json`, `.github/workflows/security-asset-gates.yml` |
| 스킬트리 단계별 유니크 공격 이펙트 | `R3-FX-01` | 스킬 단계별 유니크 FX/SFX 동적 매핑, 저사양 축소 규칙 유지 | Completed | `game.js`, `style.css`, `docs/planning-remediation-round3-combat-audio-coin.md` |
| 적 처치 코인 드랍 + 사망 시 회수 + 누적 코인 표시 | `R3-COIN-01`, `R3-SYNC-01`, `R3-OPS-01` | 사망 후 1.5초 내 회수, 서버-클라 오차율 <= 0.5%, 운영 알림 정책 동작, 코인 흐름/동기화 상태 UI 비노출 | Completed | `game.js`, `docs/operations-round3-observability.md`, `ops/monitoring/event-schema-v2.json`, `ops/monitoring/alert-rules-round3.yml` |

## 3) 개발팀 조건부 승인 반영 (체크리스트 1번)

- 개발팀 최종 의견: **통합 패키지는 최종 의사결정 라운드 진행 가능 (조건부 승인)**
- 고정 잔여 리스크(2건):
  1. 이펙트·코인 동시 대량 생성 구간의 성능 저하 가능성
  2. 무료 음원 라이선스 증빙 누락 가능성
- 승인조건(최종 문서 필수 기재):
  - 성능 임계치: FPS·프레임타임·메모리·응답시간
  - 음원 증빙: 출처·사용범위·SPDX·해시·보관위치

| 리스크 ID | 영향도 | 완화책 | 출시 게이트 |
| --- | --- | --- | --- |
| RR-R3-PERF-01 | 대규모 군집 전투에서 충돌 연산 급증 시 프레임 드랍과 타격 피드백 지연 가능, 모니터링/알림 인프라 부하 증가 가능성 | 회전 무기 판정 배치 처리, 동시 피격 상한, 저사양 FX 축소 규칙 고정, 운영 알림/자동 완화/롤백 연동 | FPS P50 `<45`(Warn)/`<30`(Critical), frame time P95 `>22ms`(Warn)/`>33ms`(Critical), coin sync ACK P95 `>250ms`(Warn)/`>400ms`(Critical), 메모리 증가량 `>5.0/8.0 MB/h` 기준 위반 0건 |
| RR-R3-LICENSE-01 | 오디오 라이선스 증빙 누락 시 승인 지연 및 컴플라이언스 위반 리스크 | `sourceUrl/usageCondition/licenseSpdx/sha256` 필수화, SBOM 자동 생성, CI 라이선스/취약점 스캔 게이트 고정 | 증빙 필드 누락 0건 + CI `SBOM/license/dependency scan` PASS + 정책 차단 0건 |

## 4) 승인조건 세부 임계치/증빙 항목

| 구분 | Warning | Critical | 승인 기준 | 운영/검증 근거 |
| --- | --- | --- | --- | --- |
| FPS P50 | `< 45` | `< 30` | Critical 0건 유지 | `docs/operations-round3-observability.md`, `ops/monitoring/dashboard-spec-round3.json` |
| 메모리 증가량 (Heap MB/h) | `> 5.0` | `> 8.0` | Warning 이상 지속 15분 미만, Critical 0건 | `docs/operations-review-round1.md`, 운영 대시보드 perf 패널 |
| 응답시간 (coin sync ACK P95, ms) | `> 250ms` | `> 400ms` | 15분 윈도우에서 P95 <= 250ms | `ops/monitoring/event-schema-v2.json`(`evt_coin_reconcile`), 운영 알림 룰 |

| 음원 증빙 항목 | 승인 기준 | 보관 위치 |
| --- | --- | --- |
| 출처 (sourceUrl) | 모든 런타임 음원에 출처 URL 누락 0건 | `docs/assets-audio-license-ledger-round3.md` |
| 사용범위 (usageCondition/licenseSpdx) | `CC0-1.0` 및 사용조건 누락 0건 | `docs/audio-assets-spdx-round3.md`, `docs/assets-audio-license-ledger-round3.md` |
| 믹싱 레벨 (mixingLevel) | 마스터/이벤트별 LUFS·피크 기준 이탈 0건 (`integrated -18 ±2 LUFS`, `true peak <= -1.0 dBTP`) | `docs/assets-audio-license-ledger-round3.md` |
| 보관위치 (archive/hash lock) | 소스 아카이브 + SHA-256 고정 + CI 검증 PASS | `assets/vendor/kenney_impact-sounds.zip`, `security/asset-hash-lock.json`, `.github/workflows/security-asset-gates.yml` |

## 4-1) 디자인팀 조건부 승인 잔여 리스크 고정

- 고정 리스크 1: 저해상도(360~412 폭)/다중 전투 구간에서 이펙트·코인 동시 중첩 시 텍스트·배지 가독성 저하 가능성.
- 고정 리스크 2: 무료 음향의 라이선스 증빙 누락 또는 이벤트 간 볼륨 불균형으로 피드백 우선순위가 왜곡될 가능성.
- 디자인 승인 조건(최종 문서 필수):
  - 가독성: `현재/다음 타겟`, `누적 코인` 텍스트 잘림 0건 + 히트/처치/회수 이펙트 중첩 상황에서도 1초 내 식별 가능.
  - 무료 음향 기준: 출처(`sourceUrl`) + 사용범위(`usageCondition`) + 믹싱 레벨(`integrated LUFS`, `true peak`) 누락 0건.
  - 믹싱 밸런스: 코인/회수 SFX는 타격/처치 SFX 대비 상대 레벨 `-2 ~ -4 dB`, 레벨업 SFX는 일시 피크 우선 허용(`<= -1.0 dBTP`).

## 4-2) 품질관리팀(호크) 조건부 승인 고정

| 항목 | 결과 | 승인 기준 | 증빙 경로 |
| --- | --- | --- | --- |
| 저레벨 처치/성장 루프 재현 (`level assist catch-up`, `death-repeat growth loop`) | PASS | 10분 자동전투에서 `killCount >= deathCount * 0.75`, 영구 사망 루프 0회 | `docs/qa-round2-checklist-resolution.md`, `docs/planning-remediation-round3-combat-audio-coin.md` |
| 레벨 격차 보정 로직 비노출 | PASS | `ASSISTED/NORMAL` 상태/성장 유도/동기화 라벨 사용자 UI 비노출 + 서버 권한 처리 | `docs/planning-remediation-round3-combat-audio-coin.md` |
| 스킬트리 누적 Lv/UX | PASS | 선행 포함 누적 레벨 표기 오차 0건 + 모바일 기준 탐색/투자 UX 회귀 PASS | `game.js`, `style.css`, `docs/planning-remediation-round3-combat-audio-coin.md` |
| 성능 임계치 잔여 추적 | Open (조건부) | 이펙트·코인 동시 대량 생성 구간에서 FPS/프레임타임/메모리/응답시간 임계치 유지 | `docs/operations-round3-observability.md`, `docs/risk-register.md` |
| 무료 음원 라이선스 증빙 | PASS | `sourceUrl`, `usageCondition`, 보관 위치 누락 0건 유지 | `docs/audio-assets-spdx-round3.md`, `docs/assets-audio-license-ledger-round3.md` |

- QA 승인조건 고정: QA 추적 항목은 `스킬트리 누적 Lv/UX 회귀 결과`, `성능 임계치(FPS/프레임타임/메모리/응답시간)`, `레벨 밸런스 회귀 결과`, `무료 음원 라이선스 증빙(출처/사용범위/보관위치)` 4개를 **출시 게이트**로 유지하며, 잔여 리스크 ID는 `RR-R3-PERF-01`, `RR-R3-LICENSE-01` 2건만 유지한다.

## 4-3) 운영팀 조건부 승인 고정 (모니터링·알림·롤백 런북)

| 운영 조건 | 고정 기준 | 증빙 경로 |
| --- | --- | --- |
| 실시간 임계치 알림 | FPS/프레임타임/메모리/응답시간 Warning/Critical 규칙 고정 + 자동 완화 정책 적용 | `docs/operations-round3-observability.md`, `ops/monitoring/alert-rules-round3.yml` |
| 모니터링 지표 | 저레벨 처치율, 부활 후 생존시간, FX 성공률, 코인 오차율, SFX dedupe 오류율, FPS P50 + frame time P95 + 메모리 증가량 + coin sync ACK P95 지표 고정 | `ops/monitoring/dashboard-spec-round3.json` |
| 롤백 런북 | Critical 지속 시 원격설정 완화 -> 카나리 중단 -> 안정 빌드 롤백 기준 고정 | `docs/ops-runbook-oncall-round1.md`, `docs/planning-remediation-round3-combat-audio-coin.md` |
| 무료 음원 라이선스 증빙 | `sourceUrl`, `usageCondition/licenseSpdx`, 보관 위치(`archive/hash lock`) 누락 0건 유지 | `docs/audio-assets-spdx-round3.md`, `docs/assets-audio-license-ledger-round3.md`, `security/asset-hash-lock.json` |
| 라이선스 자동 점검 절차 | CI 워크플로 자동 게이트 + 출시 후 T+0/T+24h/T+48h `ops:gate:assets/sbom/license` 재점검 고정 | `.github/workflows/security-asset-gates.yml`, `docs/operations-round3-observability.md`, `docs/ops-runbook-oncall-round1.md` |

| 잔여 리스크 ID | 잔여 리스크 | 운영 통제 조건(최종 문서 고정) | 증빙 경로 | 상태 |
| --- | --- | --- | --- | --- |
| RR-R3-PERF-01 | 이펙트·코인 동시 다량 생성 시 성능 저하 가능성 | FPS/프레임타임/메모리/응답시간 임계치 룰 유지 + 경보 발생 시 자동 완화 -> 온콜 페이징 -> 카나리 중단/안정 빌드 롤백 + T+0/T+24h/T+48h 점검 이력 누락 0건 | `docs/operations-round3-observability.md`, `ops/monitoring/alert-rules-round3.yml`, `ops/monitoring/dashboard-spec-round3.json`, `docs/ops-runbook-oncall-round1.md` | Open (Conditional Approval) |
| RR-R3-LICENSE-01 | 무료 음원 라이선스 증빙 누락 가능성 | 출처(`sourceUrl`)·사용범위(`usageCondition/licenseSpdx`)·SPDX·보관위치(`assets/vendor` 아카이브 + `security/asset-hash-lock.json`) 누락 0건 + CI `SBOM/license/dependency scan` PASS | `docs/audio-assets-spdx-round3.md`, `docs/assets-audio-license-ledger-round3.md`, `security/asset-hash-lock.json`, `docs/security-cicd-gate-evidence-round3.md` | Open (Conditional Approval) |

- 운영 승인조건 고정: 알림/완화/롤백과 라이선스 자동 점검 절차는 문서 기준선대로 유지하며, 배포 당일(T+0)·T+24h·T+48h 체크포인트에서 임계치/증빙 이탈 여부를 재판정한다.

## 4-4) 인프라보안팀 조건부 승인 고정 (CI/CD 보안 게이트 통과 근거)

| 보안 게이트 | 통과 근거(아티팩트) | 상태/승인 조건 |
| --- | --- | --- |
| 자산 라이선스/해시/악성 스캔/예산 검증 | `.github/workflows/security-asset-gates.yml`, `security/asset-hash-lock.json`, `docs/assets-audio-license-ledger-round3.md` | 구현됨. 릴리스 후보마다 워크플로 PASS 필수 |
| `SAST`, `SCA`, `SBOM`, 아티팩트 서명, 이미지 스캔 | `docs/security-cicd-gate-evidence-round3.md`에 근거 경로/판정 기준 고정 | 조건부 승인 잔여 리스크. 최종 사인오프 전 누락 0건 필수 |
| 이펙트·코인 대량 생성 구간 성능/보안 임계치 + 롤백 기준 | `docs/operations-round3-observability.md`, `docs/ops-runbook-oncall-round1.md` | 조건부 승인 잔여 리스크. 임계치/롤백 기준 문서 고정 유지 |

- 보안 승인조건 고정: 무료 음원 라이선스 증빙(출처·사용범위·보관위치), CI/CD 보안 게이트 통과 근거(SAST/SCA/SBOM/서명/이미지 스캔), 이펙트·코인 대량 생성 구간 성능/보안 임계치 및 롤백 기준을 최종 문서 패키지에 함께 보관한다.

## 5) 팀별 최종 판정 통합

| 팀 | 최종 판정 | 잔여 리스크 메모 |
| --- | --- | --- |
| 개발 | 조건부 승인 | 스킬트리 누적 Lv/UX 회귀 + 대량 FX/코인 동시 생성 성능 감시, 음원 증빙 누락 방지 |
| QA | 조건부 승인 | 성능 임계치(FPS/프레임타임/메모리/응답시간) + 레벨 밸런스 회귀 결과 + 무료 음원 증빙(출처/사용범위/보관위치)만 추적 |
| 운영 | 조건부 승인 | 실시간 임계치 알림(FPS/프레임타임 포함) + 롤백 런북 + 라이선스 자동 점검 절차 + T+0/T+24h/T+48h 운영 통제 유지 |
| 보안 | 조건부 승인 | SPDX/출처/사용범위/보관위치 + CI/CD 게이트(SAST/SCA/SBOM/서명/이미지스캔) 근거 추적 |
| 디자인 | 조건부 승인 | 저해상도/다중 전투 구간 이펙트·코인 중첩 가독성 추적 + 보정/코인흐름 상태 UI 비노출 검증 + 무료 음향 라이선스/볼륨 밸런스 기준 고정 |
| 기획 | 조건부 승인 | 잔여 리스크 노트 고정 후 최종 라운드 상정 |

### 5-1) 최종 의사결정 라운드 전환 하이라이트 (체크리스트 고정)

- 개발팀장/운영팀장/보안팀장/QA팀장/디자인팀장/기획팀장 모두 공통으로 `최종 의사결정 라운드 즉시 진행 가능` 판정을 고정했다.
- 신규 보완 서브태스크는 생성하지 않으며, 리스크는 `RR-R3-PERF-01`, `RR-R3-LICENSE-01` 2건만 문서 추적으로 유지한다.
- 팀별 추가 요구(가독성, 볼륨 밸런스, 자동 회귀, CI 보안 게이트, 운영 알림/롤백)는 별도 리스크 ID가 아니라 2건의 출시 게이트로만 관리한다.

## 6) 제출 패키지 (최종 의사결정 라운드 입력)

- `docs/planning-recheck-submission-round3-combat-audio-coin.md` (본 문서)
- `docs/planning-remediation-round3-combat-audio-coin.md`
- `docs/risk-register.md`
- `docs/operations-round3-observability.md`
- `docs/ops-runbook-oncall-round1.md`
- `docs/audio-assets-spdx-round3.md`
- `docs/assets-audio-license-ledger-round3.md`
- `docs/security-cicd-gate-evidence-round3.md`
- `security/asset-hash-lock.json`
- `.github/workflows/security-asset-gates.yml`

## 7) 결론

- 순차 체크리스트 1번(개발팀장 아리아 최종 판단 반영)은 완료.
- 통합 리메디에이션은 **최종 라운드 사인오프 진행 가능** 상태로 고정.
- 추가 구현 서브태스크는 생성하지 않고, `RR-R3-PERF-01`, `RR-R3-LICENSE-01` 2건과 해당 출시 게이트(스킬트리 누적 Lv/UX 정합, FPS/프레임타임/메모리/응답시간, 음원 출처/사용범위/SPDX/해시/믹싱 레벨/보관위치, 저해상도 다중전투 가독성, `레벨 보정/코인 흐름 UI 비노출`, CI/CD 보안 게이트 근거, 운영 알림/롤백 런북)만 추적한다.
