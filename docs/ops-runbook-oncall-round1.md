# 운영 런북 + 온콜 인수인계 (Round 1 최신본)

## 1) 장애 대응 런북

### SEV 분류

- `SEV-1`: 플레이 불가(무한 로딩/세이브 손상 대량 발생)
- `SEV-2`: 핵심 기능 저하(심각한 FPS 저하, 저장 실패 간헐 지속)
- `SEV-3`: 우회 가능한 이슈(오프라인 안내 오동작, 경고 알람 과다)

### 표준 대응 절차

1. 감지: 오류코드/알람 임계치 초과 확인
2. 분류: 영향 범위(전체/일부), 재현성, 세이브 손상 여부 판단
3. 완화: 재시도/안전모드/롤백 중 최단 복구 경로 적용
4. 공지: 상태 페이지/내부 채널에 15분 간격 업데이트
5. 사후: 원인 분석(RCA), 재발 방지 액션 등록

### 시나리오별 즉시 액션

- `E_SAVE_ATOMIC_WRITE_FAIL`
  - 재시도 1회 -> 실패 시 읽기전용 모드
  - `lastKnownGood` 복원 가능 여부 확인
- `E_LOAD_CORRUPTED_DATA`
  - 손상 세이브 격리 후 정상 스냅샷 복원
  - 동일 기기 재발 시 장애 티켓 자동 승격(SEV-2)
- `E_PERF_TICK_SPIKE` 또는 `E_MEMORY_GROWTH_LEAK`
  - 샘플링 주기 10초 고정, 로그 버퍼 절반 축소
  - 인벤토리 자동정리 정책 강제 실행

### 복구 완료 기준 (Exit Criteria)

- 30분 연속 Critical 알람 0건
- 저장/불러오기 성공률 99.9% 이상
- 틱 지연 P95 <= 50ms 회복

## 2) 온콜 인수인계 최신본

### 교대 전 체크리스트

- 현재 오픈 인시던트 목록/SEV/담당자 확인
- 최근 24시간 알람 추세(FPS/메모리/틱) 확인
- 세이브 오류 코드 발생량(`E_SAVE_*`) 확인
- 롤백 가능 스냅샷 유효성 확인
- 미해결 리스크 레지스터 OP 항목 확인

### 교대 메시지 템플릿

```
[ONCALL HANDOVER]
- Shift: <UTC time range>
- Open Incidents: <none | IDs>
- Top Alerts: <metric + level + started_at>
- Save Health: <success rate / error count>
- Actions Taken: <rollback, safe mode, retry policy>
- Next Watch Items: <risk IDs>
```

### 에스컬레이션 규칙

- SEV-1 즉시: 운영팀장 + 개발팀장 동시 호출
- SEV-2 30분 지속: 운영팀장 호출, QA 참조 요청
- 동일 오류코드 3회 반복: Jira/이슈 자동 생성 후 근무 교대 시 필수 인계

## 3) 운영 문서 동기화 규칙

- 문서 버전 태그: `ops-doc-version`를 주간 단위로 갱신
- 갱신 트리거: 임계치 변경, 오류코드 추가, 롤백 절차 수정, 온콜 체계 변경
- 동기화 대상: `docs/operations-review-round1.md`, `docs/risk-register.md`, QA 회귀 리포트

## 4) RR-BOOT-01 운영 추적 플레이북 (Round 2 고정)

### 모니터링 지표/자동 알림 임계치

| 지표 | Warning | Critical | 알림 채널 |
| --- | --- | --- | --- |
| 첫 실행 부트 실패율(15분 이동창) | >= 2.0% 10분 지속 | >= 5.0% 5분 지속 | 온콜 Pager + 운영 채널 |
| 재시도 후 미복구율(15분 이동창) | >= 0.8% | >= 2.0% | 온콜 Pager + QA 참조 |
| `boot_error` 이벤트 급증(분당) | >= 20건 | >= 50건 | 운영 채널 + 자동 티켓 |

### 로그 보존 정책

- 집중 관측 구간: 배포 당일(T+0)부터 48시간(T+48h)
- 실패 케이스: 원본 로그 100% 수집, 핫 스토리지 30일 보존
- 성공 샘플: 10% 샘플 수집, 핫 스토리지 7일 + 콜드 스토리지 30일
- 필수 키: `sessionId`, `buildVersion`, `networkState`, `bootPhase`, `errorCode`, `retryCount`, `recovered`

### 온콜 대응 절차 (RR-BOOT-01 전용)

1. Warning 임계치 초과: 15분 내 운영팀 1차 분석, 개발팀 `아리아` 공유
2. Critical 임계치 초과: 즉시 SEV-2 발령, 부트 재시도/에러 경계 동작 확인 체크리스트 실행
3. 30분 내 미완화: 운영팀장 `아틀라스` 에스컬레이션 + QA 재검증 세션 동시 개시
4. 종료 기준: 30분 연속 임계치 정상화 + 미복구율 0.5% 미만

### 추적 시점 고정

- T+0: 배포 직후 2시간 집중 모니터링
- T+24h: 실패율/복구율/오류코드 패턴 중간 점검
- T+48h: 잔여 리스크 유지/종결 여부 운영 판정

## 5) Round 3 운영 관측/알림 실행 절차 (R3-OPS-01)

### 기준 산출물

- 이벤트 스키마: `ops/monitoring/event-schema-v2.json`
- 대시보드 스펙: `ops/monitoring/dashboard-spec-round3.json`
- 임계치 규칙: `ops/monitoring/alert-rules-round3.yml`
- 자동 계산기: `scripts/ops/ops_round3_monitor.mjs`

### 점검 루틴

1. NDJSON 로그 추출(15분 창)
2. `node scripts/ops/ops_round3_monitor.mjs --input <log-file> --window-min 15` 실행
3. `criticalRules` 확인 후 즉시 완화 정책 적용
4. 30분 안정화(critical=0) 확인 후 상태 복구

### Round 3 성능 임계치 (운영 승인 고정)

| 지표 | Warning | Critical |
| --- | --- | --- |
| FPS P50 | `< 45` | `< 30` |
| 프레임타임 P95 (`tickP95Ms`) | `> 22ms` | `> 33ms` |
| 메모리 증가량 (`heapMbHourGrowth`) | `> 5.0 MB/h` | `> 8.0 MB/h` |
| 응답시간 (`coin sync ACK P95`) | `> 250ms` | `> 400ms` |

### Round 4 운영 고정 임계치 (최종 사인오프 기준)

| 지표 | Warning | Critical |
| --- | --- | --- |
| 동시판정 처리시간 (`contactTickP95Ms`) | `> 12ms` | `> 18ms` |
| 부활 빈도 (`respawnFrequencyPerSession5m`) | `>= 4` | `>= 6` |
| 골드 체류량 (`goldRetentionValueP95`) | `> 600` | `> 900` |
| 사후 흡수 성공률 (`postDeathReclaimSuccessRate`) | `< 98%` | `< 95%` |

### Round 4 자동 클린업 실행 기준 (운영 고정)

1. `cleanup:coin:soft` 트리거:
   - `goldRetentionValueP95 > 600` 또는 `postDeathReclaimSuccessRate < 98%` Warning 발생
   - 조치: 15초 주기 stale 코인 정리 + 체류시간 90초 초과 코인 우선 정리 + 세션별 필드 가치 상한 1200 적용
2. `cleanup:coin:hard` 트리거:
   - `goldRetentionValueP95 > 900` 또는 `postDeathReclaimSuccessRate < 95%` 또는 `respawnFrequencyPerSession5m >= 6` Critical 발생
   - 조치: 5초 주기 강제 정리 + 체류시간 상한 45초/필드 가치 상한 800 임시 강등 + 코인 감사 상세 모드/중복 흡수 탐지 활성화
3. 종료 조건:
   - 30분 연속 Critical 0건 + `postDeathReclaimSuccessRate >= 98%` + `goldRetentionValueP95 <= 600`
   - 종료 후 `RR-R4-FINAL-02`, `RR-R4-FINAL-03` 추적 로그 업데이트

### Round 3 라이선스 자동 점검 절차 (운영 승인 고정)

1. CI 고정 게이트: `.github/workflows/security-asset-gates.yml`가 PR/Push에서 항상 통과 상태인지 확인한다.
2. 출시 후 고정 점검(T+0/T+24h/T+48h):
   - `npm run ops:gate:assets`
   - `npm run ops:gate:sbom`
   - `npm run ops:gate:license`
3. 실패 대응: 카나리 승격 중단 -> 온콜 페이징 -> `RR-R3-LICENSE-01`로 티켓/증적 업데이트.

### Round 3 즉시 완화 맵

- 저레벨 처치율/사망 루프 Critical: `balance.deathReliefCap` 상향
- FX 성공률/FPS/프레임타임 Critical: `fx.qualityMode=low` 강제
- 동시판정 처리시간 Critical: `combat.multiHitBudget` 완화 + 온콜 페이징
- 부활 빈도 Critical: `balance.deathReliefCap` 상향 + 온콜 페이징
- 메모리 증가량 Critical: `fx.qualityMode=low` + 샘플링/로그 버퍼 축소 + 온콜 페이징
- 코인 오차 Critical: `coin.dropMultiplier=0` + 코인 감사로그 상세 모드
- 코인 응답시간 Critical: `coin.dropMultiplier=0` + 코인 감사로그 상세 모드 + 카나리 승격 중단
- 골드 체류량/흡수 성공률 Warning: `cleanup:coin:soft` 실행
- 골드 체류량/흡수 성공률 Critical: `cleanup:coin:hard` + 코인 감사로그 상세 모드 + 카나리 승격 중단
- 사운드 중복 Critical: `sfx.enableDedup=true` 강제 + 온콜 페이징
