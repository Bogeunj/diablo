# 운영팀 보완 증적 (Review Round 1)

기준 시각: 2026-03-01

## 1) 운영 승인 조건 매핑

1. 공통 이벤트 로그/오류코드 정의
2. 세이브 스키마 버전/마이그레이션/롤백 절차
3. 장시간 방치 성능 지표(FPS/메모리/틱 지연) 알람 임계치
4. 장애 대응 런북/온콜 인수인계 최신본
5. 통합 문서 + 리스크 레지스터 반영 증적

연동 문서:

- `docs/ops-runbook-oncall-round1.md`
- `docs/risk-register.md`
- `docs/review-round1-integration-package.md`

## 2) 공통 이벤트/오류 표준

### 이벤트 로그 스키마 (v1)

- 필수 필드: `ts`, `sessionId`, `playerIdHash`, `eventName`, `severity`, `buildVersion`, `schemaVersion`, `payload`
- 시각 형식: UTC ISO-8601 (`2026-03-01T07:30:00Z`)
- 개인정보: 원본 `playerId` 저장 금지, 해시값만 저장
- 수집 채널: 클라이언트 버퍼(최대 256개) -> 배치 전송(10초/백그라운드 진입 시)

### 표준 이벤트 코드

| 이벤트 코드 | 설명 | 핵심 payload |
| --- | --- | --- |
| `EVT_COMBAT_TICK` | 자동전투 루프 틱 기록 | `wave`, `enemyCount`, `tickMs` |
| `EVT_LEVEL_UP` | 레벨업 발생 | `fromLevel`, `toLevel`, `expAfter` |
| `EVT_SKILL_UNLOCK` | 스킬 노드 해금 시도/성공 | `nodeId`, `result`, `reason` |
| `EVT_ITEM_DROP` | 드롭 판정 결과 | `itemId`, `rarity`, `dropChance`, `result` |
| `EVT_SAVE_WRITE` | 세이브 쓰기 완료 | `saveVersion`, `bytes`, `durationMs` |
| `EVT_SAVE_LOAD` | 세이브 로드 완료 | `saveVersion`, `migrated`, `durationMs` |
| `EVT_PERF_SAMPLE` | 성능 샘플 수집 | `fps`, `heapMb`, `tickP95Ms` |
| `EVT_NET_STATE` | 네트워크 상태 변화 | `online`, `retryCount` |

### 표준 오류 코드

| 오류 코드 | 심각도 | 의미 | 운영 액션 |
| --- | --- | --- | --- |
| `E_SAVE_SCHEMA_MISMATCH` | high | 저장 버전 미호환/파싱 실패 | 마이그레이션 재시도 후 실패 시 롤백 |
| `E_SAVE_ATOMIC_WRITE_FAIL` | critical | 원자적 저장 실패 | 재시도 1회 후 실패 지속 시 읽기전용 모드 |
| `E_LOAD_CORRUPTED_DATA` | high | 세이브 데이터 손상 | `lastKnownGood` 복원 및 사용자 안내 |
| `E_PERF_FPS_DROP` | medium | FPS 임계치 이탈 | 경고 이벤트 발행 + 샘플링 간격 단축 |
| `E_PERF_TICK_SPIKE` | high | 틱 지연 급증 | 루프 덤프 수집 + 안전모드 |
| `E_MEMORY_GROWTH_LEAK` | high | 장시간 메모리 과증가 | 로그/인벤토리 정리 트리거 |
| `E_NET_OFFLINE_STALL` | medium | 오프라인 장기 지속 | 재시도 백오프 + 안내 UI 유지 |

## 3) 세이브 스키마 운영 정책

### 버전 정책

- 현재 기준: `saveSchemaVersion = 1`
- 호환성: `N` + `N-1` 읽기 지원
- 직렬화 규칙: 숫자 클램프 + 배열 상한 강제

### 마이그레이션 절차

1. 로드 시 버전 확인
2. 구버전(`N-1`) 단계형 변환
3. 무결성 검사(레벨/EXP/인벤토리/스킬포인트/해금노드)
4. 통과 시 신규 버전 원자 재저장
5. 실패 시 `E_SAVE_SCHEMA_MISMATCH` + 롤백 진입

### 롤백 절차

1. `lastKnownGood` 복원
2. 복원 실패 시 안전 부팅(초기값) + 오류 배너
3. `EVT_SAVE_LOAD` + 오류코드 수집 후 운영 알림
4. 동일 오류 3회/세션이면 장애 티켓 자동 생성

## 4) 성능 SLO/알람 임계치 (장시간 방치)

기준 시나리오: 최소 2시간 방치, 5분 집계

| 지표 | 목표(SLO) | 경고(Warning) | 치명(Critical) |
| --- | --- | --- | --- |
| FPS (P50) | >= 55 | < 45가 3분 지속 | < 30가 1분 지속 |
| 메모리 증가량 (Heap MB/h) | <= 3.0 | > 5.0 | > 8.0 |
| 틱 지연 (P95 ms) | <= 33 | > 50가 3분 지속 | > 100가 1분 지속 |

- 알람 채널: 인앱 진단 배너 + 일일 운영 리포트
- 자동 조치: Critical 도달 시 로그 버퍼 축소, 인벤토리 정리, 샘플링 10초 고정

## 5) 교차참조 매트릭스 (운영 검수용)

| 항목 | 운영 문서 근거 | 런북/온콜 근거 | 리스크 ID |
| --- | --- | --- | --- |
| 이벤트 코드 표준화 | 본 문서 2장 | `docs/ops-runbook-oncall-round1.md` 1장 | OP-01 |
| 오류코드 대응 절차 | 본 문서 2장 | `docs/ops-runbook-oncall-round1.md` 1장 | OP-01, OP-02 |
| 세이브 버전/마이그레이션/롤백 | 본 문서 3장 | `docs/ops-runbook-oncall-round1.md` 1장 | OP-02 |
| 장시간 성능 임계치/알람 | 본 문서 4장 | `docs/ops-runbook-oncall-round1.md` 1장, 2장 | OP-03 |

## 6) 운영 승인 상태

- 현재 판단: **조건부 승인 가능**
- 최종 승인 전 확인사항:
  1. `E_SAVE_ATOMIC_WRITE_FAIL` 재현/복구 증적 추가
  2. 6h/12h 소크 기반 임계치 재보정 여부 확정

## 7) 라운드2 최종 판정 반영 (운영)

- 최종 판정: **머지 가능, 최종 라운드 사인오프 준비 완료**
- 잔여 리스크: `RR-BOOT-01` (Expo/React Native 초기 구동 간헐 오류)
- 확정 완화: 부트 실패율 모니터링, 자동 알림 임계치, 로그 보존, 온콜 대응 절차
- 책임자/추적: 운영팀장 `아틀라스`, 배포 당일(T+0) + 배포 후 48시간(T+48h)
- 최신 기준 문서:
  - `docs/review-round2-final-signoff.md`
  - `docs/risk-register.md`
  - `docs/ops-runbook-oncall-round1.md`

## 8) 라운드4 공격 이슈 배포 차단 규칙 반영 (운영)

- 기준 시각: 2026-03-02
- 운영팀 배포 차단 정책: `R4-ATK-01~07` 중 하나라도 검증 실패 시 배포 중단
- 자동화 게이트:
  - `scripts/ops/verify_release_contract_round3.mjs`
  - `npm run ops:gate:contract`
  - `.github/workflows/security-asset-gates.yml`
- 검증 결과:
  - `npm run ops:gate:contract` PASS
  - `npm run ops:gate:release` PASS
- 연동 문서:
  - `docs/planning-recheck-submission-round4-attack-issue.md`
  - `docs/operations-round3-observability.md`
  - `docs/security-cicd-gate-evidence-round3.md`
