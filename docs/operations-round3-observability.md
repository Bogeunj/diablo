# Operations Round3 Observability Package

Timestamp: 2026-03-02

## Scope (R3-OPS-01)

This package closes the operations-side blocking gap for Round 3 by defining:

1. A shared event schema for combat balance, audio, FX, and coin drop/reclaim/reconcile.
2. A live dashboard spec for gameplay KPIs plus performance thresholds (`FPS/프레임타임/메모리/응답시간`).
3. Threshold alerts for warning/critical states and automatic mitigation actions.
4. An automation script that computes KPIs and alert status from NDJSON event logs.

## Deliverables

- Common schema v2: `ops/monitoring/event-schema-v2.json`
- Dashboard spec: `ops/monitoring/dashboard-spec-round3.json`
- Alert policy: `ops/monitoring/alert-rules-round3.yml`
- Automation checker: `scripts/ops/ops_round3_monitor.mjs`

## Shared Event Schema Contract

Required envelope fields:

- `ts`, `sessionId`, `playerIdHash`, `eventName`, `schemaVersion`, `buildVersion`, `severity`, `payload`

Canonical event names:

- `evt_balance_adjust_applied`
- `evt_respawn_grace_start`
- `evt_skill_fx_triggered`
- `evt_sfx_played`
- `evt_coin_drop`
- `evt_coin_reclaim`
- `evt_coin_reconcile`
- `evt_perf_sample`

## KPI/Alert Coverage

| KPI | Query Basis | Warning | Critical |
| --- | --- | --- | --- |
| Low-level kill rate (L1-L5) | `sum(lowLevelKills)/sum(lowLevelEncounters)` | `< 35% / 15m` | `< 20% / 10m` |
| Respawn survival P50 | `percentile(survivalSeconds, 50)` | `< 18s` | `< 10s` |
| Skill-stage FX success rate | `ok / all` | `< 98.5%` | `< 97%` |
| Coin drift rate | `avg(driftRate)` | `> 0.5%` | `> 1.0%` |
| SFX dedupe error rate | `dedupeFailed / dedupeEligible` | `> 0.8%` | `> 1.5%` |
| FPS P50 | `percentile(fpsP50, 50)` | `< 45` | `< 30` |
| Frame time P95 (ms) | `percentile(tickP95Ms, 95)` | `> 22ms` | `> 33ms` |
| Contact tick P95 (ms) | `percentile(contactTickP95Ms, 95)` | `> 12ms` | `> 18ms` |
| Heap growth MB/h | `avg(heapMbHourGrowth)` | `> 5.0 MB/h` | `> 8.0 MB/h` |
| Coin sync ACK P95 | `percentile(ackP95Ms, 95)` | `> 250ms` | `> 400ms` |
| Respawn frequency/session (5m) | `max(respawn events per session in 5m)` | `>= 4` | `>= 6` |
| Gold retention value P95 | `percentile(fieldCoinValue, 95)` | `> 600` | `> 900` |
| Post-death reclaim success rate | `reclaimSuccess / reclaimRequested` | `< 98%` | `< 95%` |
| Event processing lag P95 (ms) | `percentile(eventProcessingLagMs, 95)` | `> 200ms` | `> 350ms` |
| Event burst rate/min | `max(events per min)` | `> 1200` | `> 1800` |
| Duplicate reward rate | `duplicateRewards / rewardDecisions` | `> 0.1%` | `> 0.3%` |

Additional guard rails:

- Infinite death loop detector (respawn spikes per session in 5m)
- Coin mismatch burst detector (`driftRate > 1%` count in 5m)
- Field-gold retention spike detector (`fieldCoinValue` P95)
- Post-death reclaim omission detector (`reclaimSuccessRate < 95%`)
- Event processing lag detector (`eventProcessingLagP95Ms > 350ms`)
- Event burst surge detector (`eventBurstRatePerMin > 1800`)
- Duplicate reward detector (`duplicateRewardRate > 0.3%`)

## Automatic Mitigation Rules

Critical actions (from alert policy):

- Force `fx.qualityMode=low` on FPS/frame-time/FX failures.
- Force `fx.qualityMode=low` and page oncall on heap growth critical.
- Raise `balance.deathReliefCap` on low-level kill-rate collapse or death-loop spikes.
- Degrade multi-hit processing budget and page oncall on `contactTickP95Ms` critical.
- Raise `balance.deathReliefCap` on respawn-frequency critical.
- Disable coin drop multiplier and enable detailed coin audit on coin drift critical.
- Disable coin drop multiplier, enable detailed coin audit, and page oncall on coin ACK latency critical.
- Run `cleanup:coin:soft` on gold-retention/reclaim-success warning.
- Run `cleanup:coin:hard` + detailed audit + pager on gold-retention/reclaim-success critical.
- Enforce dedupe and page oncall on severe SFX dedupe failures.
- Page oncall and enable event audit detail on processing lag critical.
- Page oncall and enable event audit detail on event burst critical.
- Enable coin audit detail and reclaim vacuum on duplicate reward critical.

## How to Run

Use an NDJSON log where each line is either canonical schema v2 events or bridge events.

```bash
node scripts/ops/ops_round3_monitor.mjs --input ./tmp/events.ndjson --window-min 15
```

Optional flags:

- `--no-fail-on-critical`: always exit 0, report only

Exit code behavior:

- `0`: no critical alerts
- `2`: one or more critical rules triggered

## Release Gate Execution (Ops)

Round3 운영팀 릴리스 게이트 단일 실행 명령:

```bash
npm run ops:gate:release
```

포함 단계:

1. `npm run verify` (기능/회귀 테스트)
2. `node scripts/ops/verify_release_contract_round3.mjs` (Round4 공격 이슈 `R4-ATK-01~07` 운영 계약 검증)
3. 자산/라이선스/이벤트 스키마/용량 예산 게이트
4. `node scripts/ops/generate_sbom.mjs --check` (SBOM 드리프트 검증)
5. `npm audit --audit-level=high --omit=dev` (SCA 정책 게이트)
6. `node scripts/ops/verify_load_test_gate.mjs` (부하테스트 게이트)

## Round4 Deployment Lock (R4-OPS-01)

- 운영팀 배포 차단 정책: 아래 7개 항목이 모두 계약 검증에 통과하지 않으면 배포를 차단한다.
- 검증 스크립트: `scripts/ops/verify_release_contract_round3.mjs`
- 실행 경로: `npm run ops:gate:contract` 또는 `npm run ops:gate:release`

| 요구사항 ID | 운영 게이트 기준 | 차단 근거 |
| --- | --- | --- |
| `R4-ATK-01` | 회전 무기 접촉 범위 내 다중 동시 타격 유지 | `game.js` 시그니처 + `qa/game.qa.test.mjs` 케이스 필수 |
| `R4-ATK-02` | 생존력 상향(사망/부활 빈도 완화) 유지 | 생존/부활 튜닝 시그니처 + QA 회귀 필수 |
| `R4-ATK-03` | 적 스폰 위치 랜덤화 유지 | 랜덤 스폰 로직 시그니처 + 분포 QA 케이스 필수 |
| `R4-ATK-04` | 타격 사운드 교체 상태 유지 | HIT 사운드 매핑 + 오디오 QA 케이스 필수 |
| `R4-ATK-05` | 스킬트리 과도한 상세 설명 제거 상태 유지 | 누적 Lv/상세 설명 회귀 금지 + 디자인/QA 증빙 필수 |
| `R4-ATK-06` | 스킬 박스 중첩 해소/가독성 개선 유지 | 레이아웃 가드 CSS + 디자인/QA 캡처 체크포인트 필수 |
| `R4-ATK-07` | 코인 드랍 유지 + 사망 시 일괄 흡수 이펙트 유지 | 코인 드랍/회수 로직 + HUD/QA 케이스 필수 |

- 운영팀 판정 규칙:
  - 항목 중 1건이라도 실패 시 `ops:gate:contract`는 non-zero로 종료되어 배포를 중단한다.
  - 7개 항목 모두 통과한 경우에만 다음 보안/자산/라이선스 게이트로 진행한다.

## Round4 Ops Residual Risks + Cleanup Baseline (Atlas Signoff Lock)

고정 잔여 리스크(운영팀):

1. 동시 타격 틱 증가 시 성능 스파이크
2. 사망 전 골드 적치 악용(장기 체류/과적치)
3. 사후 일괄 흡수 누락

고정 모니터링 알람 지표(운영팀 요구 7종):

| 지표 | Warning | Critical | 운영 액션 |
| --- | --- | --- | --- |
| 동시판정 처리시간 (`contactTickP95Ms`) | `> 12ms` | `> 18ms` | multi-hit budget 완화 + 온콜 페이징 |
| 부활 빈도 (`respawnFrequencyPerSession5m`) | `>= 4` | `>= 6` | `deathReliefCap` 상향 + 온콜 페이징 |
| 골드 체류량 (`goldRetentionValueP95`) | `> 600` | `> 900` | `cleanup:coin:soft/hard` + 코인 감사로그 |
| 흡수 성공률 (`postDeathReclaimSuccessRate`) | `< 98%` | `< 95%` | `cleanup:coin:soft/hard` + reclaim 진공 모드 + 온콜 페이징 |
| 처리 지연 (`eventProcessingLagP95Ms`) | `> 200ms` | `> 350ms` | 이벤트 감사 상세 모드 + 온콜 페이징 |
| 이벤트 폭주 (`eventBurstRatePerMin`) | `> 1200` | `> 1800` | 이벤트 감사 상세 모드 + 온콜 페이징 |
| 중복 지급 탐지율 (`duplicateRewardRate`) | `> 0.1%` | `> 0.3%` | 코인 감사 상세 모드 + reclaim 진공 모드 + 온콜 페이징 |

자동 클린업 기준(운영 고정):

- `cleanup:coin:soft`: `goldRetentionValueP95 > 600` 또는 `postDeathReclaimSuccessRate < 98%`가 15분 창에서 발생 시 활성화  
  - 15초 주기로 stale 코인 정리
  - 코인 최대 체류시간 `90s` 초과 엔티티 우선 회수
  - 세션별 필드 코인 가치 상한 `1200` 초과 시 추가 드랍 지연
- `cleanup:coin:hard`: `goldRetentionValueP95 > 900` 또는 `postDeathReclaimSuccessRate < 95%` 또는 `respawnFrequencyPerSession5m >= 6` 발생 시 활성화  
  - 5초 주기로 전장 stale 코인 강제 정리
  - 코인 최대 체류시간 `45s`, 필드 코인 가치 상한 `800`으로 임시 강등
  - `evt_coin_drop/evt_coin_reclaim/evt_coin_reconcile` 상세 감사 모드 + 중복 회수 탐지 켜기

## Post-Release Fixed Ops Controls

1. 성능 임계치 알림 고정:
   - `FPS P50`: Warning `<45`, Critical `<30`
   - `Frame time P95`: Warning `>22ms`, Critical `>33ms`
   - `Contact tick P95`: Warning `>12ms`, Critical `>18ms`
   - 근거: `ops/monitoring/alert-rules-round3.yml`, `ops/monitoring/dashboard-spec-round3.json`
2. 골드 체류/흡수 운영 제어 고정:
   - `respawnFrequencyPerSession5m >= 4/6`, `goldRetentionValueP95 > 600/900`, `postDeathReclaimSuccessRate < 98/95%` 경보 기준 유지
   - 자동 완화: `cleanup:coin:soft/hard` + 코인 감사 상세 모드 + reclaim 진공 모드
   - 실패 시: 카나리 승격 중단 + 온콜 페이징 + `RR-R4-FINAL-02`, `RR-R4-FINAL-03` 추적 이벤트 기록
3. 라이선스 자동 점검 절차 고정:
   - CI 자동 게이트: `.github/workflows/security-asset-gates.yml` (PR/Push/수동 실행)
   - 출시 후 고정 점검(T+0/T+24h/T+48h): `npm run ops:gate:assets && npm run ops:gate:sbom && npm run ops:gate:license`
   - 실패 시: 카나리 승격 중단 + 온콜 페이징 + `RR-R3-LICENSE-01` 추적 이벤트 기록

## Round3 Blocking Status (Operations)

- `R3-OPS-01`: Operations gate implemented and CI-wired
- 배포 파이프라인은 `.github/workflows/security-asset-gates.yml`에서 동일 기준으로 강제됨
- `R4-OPS-01`: Round4 공격 이슈 7개 항목(`R4-ATK-01~07`) 배포 차단 게이트 적용 완료 (`ops:gate:contract`, 2026-03-02 PASS)
