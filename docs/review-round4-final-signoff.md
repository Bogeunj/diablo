# Review Round 4 최종 의사결정 사인오프 (통합본)

기준 시각: 2026-03-02  
문서 상태: 최종 의사결정 라운드 확정 / 팀장 사인오프 완료

## 1) 최종 판정

- Round4 공격 이슈(`R4-ATK-01~07`)는 기능 충돌 없이 통합 완료로 확정한다.
- 전 부서 팀장(기획/개발/디자인/QA/운영/인프라보안) 사인오프를 기준으로 최종 의사결정 라운드를 종료한다.
- 신규 구현 서브태스크는 추가하지 않는다.
- 남은 항목은 구현 재오픈 없이 리스크 레지스터 모니터링으로만 추적한다.
- 2026-03-02 05:11 라운드 2 통합 회의 보완 요청 기준(머지 준비 완료 + 잔여 리스크 노트 고정)을 본 문서에 반영 완료했다.

## 2) 팀별 최종 사인오프 요약

| 팀 | 최종 판정 | 고정 잔여 리스크(요약) | 상태 |
| --- | --- | --- | --- |
| 기획(세이지) | 최종 의사결정 라운드 즉시 전환 가능 | 동시 타격 성능 스파이크, 골드 무결성, UI 학습성/가시성 | Signed-off |
| 개발(아리아) | 요구사항 충족 및 기술 충돌 없음 | 동시 타격 틱 증가 시 DPS/프레임 스파이크, 골드 장기 적치 | Signed-off |
| 디자인(픽셀) | UX 기준 충족, 최종 라운드 진행 가능 | 스킬트리 정보 축소로 인한 초반 학습성 저하, 소형 화면 흡수 이펙트 가림 | Signed-off |
| QA(호크) | 핵심 요구사항 회귀 충족 | 동시 판정 성능 저하, 골드 장기 적치/중복 흡수 가능성, 모바일 가시성 | Signed-off |
| 운영(아틀라스) | 운영 충돌 없음, 배포 준비 상태 | 동시 타격 성능 스파이크, 사망 전 골드 적치 악용, 사후 흡수 누락 가능성 | Signed-off |
| 인프라보안(볼트S) | 보안 기준 충족, 최종 라운드 진행 가능 | 이벤트 급증 시 서버/네트워크 스파이크, 중복 수집/재전송 무결성 | Signed-off |

## 3) 최종 고정 잔여 리스크 (머지 비차단)

| ID | 리스크 | 영향 | 고정 관리 기준 | 책임팀 | 상태 |
| --- | --- | --- | --- | --- | --- |
| `RR-R4-FINAL-01` | 동시 타격 틱 증가에 따른 DPS/성능 스파이크 | 난이도 급변, 프레임 저하, 입력 지연 | `tickP95Ms`, FPS, frame-time 임계치 알림 + 자동 완화 유지 | 개발, QA, 운영 | Open (Monitoring) |
| `RR-R4-FINAL-02` | 사망 전 골드 적치 악용/중복 흡수 데이터 무결성 | 경제 왜곡, 중복 지급 분쟁, 전장 오브젝트 과밀 | `goldRetentionValueP95` + `evt_coin_drop/reclaim/reconcile` 이상치 감시 + 중복 지급 탐지/자동 클린업 | 개발, 운영, 인프라보안, QA | Open (Monitoring) |
| `RR-R4-FINAL-03` | 사후 일괄 흡수 누락 가능성 | 보상 체감 저하, 리텐션 저하, CS 이슈 증가 | `postDeathReclaimSuccessRate` 임계치 알림 + reclaim 누락 시 `cleanup:coin:soft/hard` 자동 실행 | 개발, 운영, QA | Open (Monitoring) |
| `RR-R4-DESIGN-01` | 스킬트리 정보 축소에 따른 초반 학습성 저하 | 초반 이해 비용 상승, 오투자 가능성 | 신규 유저 온보딩 구간 UI 가독성 체크리스트 고정 | 기획, 디자인, QA | Open (Monitoring) |
| `RR-R4-DESIGN-02` | 소형 화면에서 사후 골드 흡수 이펙트 UI 가림 | 전투 정보 인지 지연 | 390x844 기준 HUD 가림률 점검 + 이펙트 우선순위 레이어 점검 | 디자인, QA, 운영 | Open (Monitoring) |

### 3-0) 라운드 2 통합 보완 요청 리스크 축 매핑

| 고정 리스크 축 | 추적 ID |
| --- | --- |
| 동시 타격 틱 증가에 따른 DPS/성능 스파이크 | `RR-R4-FINAL-01` |
| 골드 장기 적치/중복 흡수 및 데이터 무결성 | `RR-R4-FINAL-02`, `RR-R4-FINAL-03` |
| 스킬트리 정보 축소 학습성 저하 + 소형 화면 이펙트 가림 | `RR-R4-DESIGN-01`, `RR-R4-DESIGN-02` |

### 3-1) 운영 고정 알람/자동 클린업 기준 (R4-OPS-01)

| 운영 지표 | Warning | Critical | 고정 자동 조치 |
| --- | --- | --- | --- |
| `contactTickP95Ms` (동시판정 처리시간) | `> 12ms` | `> 18ms` | `combat.multiHitBudget` 완화 + 온콜 페이징 |
| `respawnFrequencyPerSession5m` (부활 빈도) | `>= 4` | `>= 6` | `balance.deathReliefCap` 상향 + 온콜 페이징 |
| `goldRetentionValueP95` (골드 체류량) | `> 600` | `> 900` | `cleanup:coin:soft/hard` + 코인 감사 상세 모드 |
| `postDeathReclaimSuccessRate` (흡수 성공률) | `< 98%` | `< 95%` | `cleanup:coin:soft/hard` + reclaim 진공 모드 + 온콜 페이징 |
| `eventProcessingLagP95Ms` (처리지연) | `> 200ms` | `> 350ms` | 이벤트 감사 상세 모드 + 온콜 페이징 |
| `eventBurstRatePerMin` (이벤트 폭주) | `> 1200` | `> 1800` | 이벤트 감사 상세 모드 + 온콜 페이징 |
| `duplicateRewardRate` (중복 지급 탐지율) | `> 0.1%` | `> 0.3%` | 코인 감사 상세 모드 + reclaim 진공 모드 + 온콜 페이징 |

- 자동 클린업 `soft`: 15초 주기 stale 코인 정리, 코인 체류시간 `90s` 상한, 세션별 필드 가치 `1200` 상한
- 자동 클린업 `hard`: 5초 주기 강제 정리, 코인 체류시간 `45s` 상한, 세션별 필드 가치 `800` 상한, 상세 감사 모드 고정

## 4) 보안/운영 배포 게이트 고정

| 게이트 ID | 기준 | 근거 | 상태 |
| --- | --- | --- | --- |
| `R4-SEC-01` | 서버 권위 판정 + 감사로그 + 서명/체크섬 검증 | `docs/security-round4-authority-audit.md`, `docs/security-cicd-gate-evidence-round3.md` | Signoff (Conditional Monitoring) |
| `R4-SEC-02` | 부하테스트 게이트(처리지연/이벤트 폭주/중복 지급 탐지) | `docs/security-cicd-gate-evidence-round3.md`, `scripts/ops/verify_load_test_gate.mjs`, `ops/loadtest/loadtest-report.json` | Closed (Deployment Lock Enabled) |
| `R4-OPS-01` | 운영 모니터링/알림/롤백 기준 + `contactTickP95Ms/respawnFrequencyPerSession5m/goldRetentionValueP95/postDeathReclaimSuccessRate/eventProcessingLagP95Ms/eventBurstRatePerMin/duplicateRewardRate` 알람 + 자동 클린업 고정 | `docs/operations-round3-observability.md`, `ops/monitoring/alert-rules-round3.yml`, `scripts/ops/ops_round3_monitor.mjs`, `scripts/ops/verify_release_contract_round3.mjs` | Closed (Deployment Lock Enabled) |

## 5) 연동 문서

- `docs/planning-recheck-submission-round4-attack-issue.md`
- `docs/risk-register.md`
- `docs/design-qa-capture-round4-attack-issue.md`
- `docs/qa-round4-attack-issue-checklist-resolution.md`
- `docs/security-round4-authority-audit.md`
- `docs/security-cicd-gate-evidence-round3.md`
- `docs/operations-round3-observability.md`
- `scripts/ops/verify_load_test_gate.mjs`
- `ops/loadtest/loadtest-report.json`
