# QA 회귀 테스트 리포트 (Review Round 1)

기준 시각: 2026-03-01

> 이 문서는 Round 1 당시 회귀 결과 이력입니다. 최신 재검토 결과는 `docs/review-round2-final-signoff.md`를 기준으로 합니다.

## 1) 자동화 실행 범위

- 저장/불러오기 무결성 (세이브 직후 재시작 복원)
- 자동전투 상태전이 경계값 (spawn/kill/death/respawn)
- 레벨업 임계치 경계값 (0/정확히 임계/오버플로)
- 드롭 확률 경계값 (하한/임계/오버플로 보너스)
- 스킬 해금 경계값 (선행노드/포인트/최대레벨 + 스키마 필수 필드)
- 장시간 방치 성능 (2시간 소크: 틱 안정성/메모리 증가)

## 2) 자동화 자산

- 테스트 파일: `qa/game.qa.test.mjs`
- 실행 명령: `node --test qa/game.qa.test.mjs`
- Round 1 기준 결과: 총 8건 중 7건 통과, 1건 실패
- 성능 진단: `avgTickMs=0.0004`, `heapGrowthMb=1.63`

## 3) 경계값 매트릭스 (0/최소/최대/오버플로)

| TC ID | 검증 축 | 경계값 | 결과 | 근거 테스트 |
| --- | --- | --- | --- | --- |
| TC-SAVE-01 | 저장/불러오기 동일성 | 세이브 직후 재시작 | PASS | `save/load integrity` |
| TC-SAVE-02 | 저장 데이터 클램프 | 0/최소/최대/오버플로 | PASS | `save validation clamps ...` |
| TC-COMBAT-01 | 자동전투 상태전이 | spawn/kill/death/respawn | PASS | `auto-combat state transitions` |
| TC-LVL-01 | 레벨업 임계치 | 0/정확히 임계/오버플로 EXP | PASS | `level-up threshold boundaries` |
| TC-DROP-01 | 드롭 확률 | 하한/임계/오버플로 보너스 | PASS (상한 정책 미정) | `drop chance boundaries` |
| TC-SKILL-01 | 스킬 해금 판정 | 선행노드/포인트/최대레벨 | PASS | `skill unlock boundaries` |
| TC-SKILL-02 | 스킬 스키마 필수 필드 | `requiredLevel`, `costGold` 필수 | **FAIL (Critical)** | `[CRITICAL] skill unlock schema ...` |
| TC-SOAK-01 | 장시간 방치 성능 | 2h 소크, 틱/메모리 예산 | PASS | `2-hour idle soak` |

## 4) 실패 항목 (Critical)

1. `TC-SKILL-02` `[CRITICAL] skill unlock schema must include level/currency costs`
   - 원인: 스킬 정의에 `requiredLevel`/`costGold` 미포함
   - 영향: "선행노드/레벨/재화/포인트 차감" 전축 자동화 검증 불가
   - 연결 리스크: `QA-01`, `P-01`

## 5) 잔존 리스크 및 조치

- `QA-01` (Critical): 스킬 스키마 확장 후 자동화 재실행 필수
- `QA-02` (High): 드롭 확률 상한 클램프(권고 0.95) 도입 필요
- `QA-03` (High): 6h/12h 소크 + 인벤토리 누적 정책 검증 필요

## 6) QA 최종 판정

- 현재 판정: **조건부 미승인 유지**
- 승인 전 필수 충족:
  1. Critical 0건
  2. 경계값 자동화 전축 PASS
  3. 회귀 리포트와 `docs/risk-register.md` 동기화 완료

## 7) 연동 문서

- 통합 승인 패키지: `docs/review-round1-integration-package.md`
- 리스크 레지스터: `docs/risk-register.md`

## 8) 라운드2 QA/QC 확정 연동

- 라운드2 최종 판정 기준: `docs/review-round2-final-signoff.md`
- QA 부트 리스크 검증 체크리스트: `docs/qa-boot-risk-verification-checklist-round2.md`
- 잔여 리스크 고정: `RR-BOOT-01` (배포 전 회귀 + 배포 후 24시간 추적)
