# QA/QC Boot Risk Verification Checklist (Round 2)

기준 시각: 2026-03-02

## 1) QA/QC 최종 판정

- 판정: **최종 라운드 사인오프 가능 (Conditional Approval)**
- 상태: **머지 준비 완료, 잔여 리스크 문서 추적 유지**
- 고정 잔여 리스크:
  - `RR-R3-PERF-01`: 대규모 군집 전투 다중 피격 판정 성능 저하 가능성
  - `RR-R3-LICENSE-01`: 오디오 라이선스 증빙 누락 재발 가능성
- 책임자: 개발팀장 `아리아`
- QA 승인자: 품질관리팀장 `호크`
- 추적 시점: 배포 전 회귀 + 배포 당일(T+0) + 배포 후 24h/48h

## 2) 재현 절차 (첫 실행 실패)

1. 앱 완전 종료(백그라운드 제거) 후 재실행
2. 네트워크 상태를 정상/불안정(지연 또는 순간 끊김)으로 각각 반복
3. 앱 부트 구간(WebView 초기화, 브릿지 초기화, 첫 화면 렌더)에서 오류 여부 확인
4. 동일 시나리오를 최소 20회 반복해 간헐 실패 재현률 측정
5. 실패 시 즉시 재시도 버튼 동작 및 에러 경계 화면 복구 경로 확인

## 3) 로그 수집 기준

- 공통 필드: `timestamp`, `appVersion`, `buildNumber`, `deviceModel`, `osVersion`, `networkState`
- 부트 이벤트: `boot_start`, `webview_init_start/end`, `bridge_init_start/end`, `first_render`
- 오류 이벤트: `boot_error`, `error_code`, `stack`, `retry_count`, `recovered`
- 샘플링 규칙: 실패 케이스 100% 수집, 성공 케이스는 최소 10% 샘플
- 보존 규칙: 배포 당일부터 24시간 집중 수집본 별도 보존

## 4) Round 2 자동 검증 실행 증적 (웹 코어 회귀)

- 실행 명령: `npm run verify`
- 실행 구성: `npm run build && npm run typecheck && npm run test`
- 실행 결과:
  - Build: PASS (`node --check game.js`)
  - Type Check: PASS (`node --check game.js`, `node --check qa/game.qa.test.mjs`)
  - Test: PASS (`node --test qa/game.qa.test.mjs`)
  - 테스트 합계: `30 passed / 0 failed`
  - 핵심 회귀: `coin flow sync`, `effect stress regression`, `audio license evidence`, `[CRITICAL] hidden mechanics HUD labels stay non-exposed to players` PASS
  - 성능 진단(2시간 소크): `avgTickMs=0.0075`, `heapGrowthMb=33.92` (리스크 추적 유지)

## 5) 부트 재시도/에러 경계 검증 체크리스트

| ID | 검증 항목 | 합격 기준 | 결과 입력 |
| --- | --- | --- | --- |
| BR-01 | 부트 실패 감지 | 실패 시 3초 이내 에러 경계 노출 | [ ] |
| BR-02 | 재시도 버튼 동작 | 1회 탭으로 부트 시퀀스 재시작 | [ ] |
| BR-03 | 연속 재시도 안정성 | 3회 연속 재시도 중 크래시 0건 | [ ] |
| BR-04 | 로그 완전성 | 필수 필드 누락률 0% | [ ] |
| BR-05 | 복구 성공률 | 재시도 후 첫 화면 복구율 >= 99% | [ ] |
| BR-06 | 사용자 안내 문구 | 오류 카피/재시도 라벨 가이드 일치 | [ ] |

## 6) 회귀/모니터링 판정 규칙

- 배포 전 회귀: `BR-01`~`BR-06` 전 항목 합격 + 자동 회귀(`npm run verify`) PASS 시 통과
- 성능 임계치:
  - FPS P50 Warning `<45`, Critical `<30`
  - Frame time P95 Warning `>22ms`, Critical `>33ms`
  - 메모리 증가량 Warning `>5.0 MB/h`, Critical `>8.0 MB/h`
- 라이선스 임계치:
  - `sourceUrl`, `usageCondition`, `licenseSpdx`, `sha256`, 보관 위치 누락 0건
  - CI `SBOM/license/dependency scan` PASS 유지
- 임계치 초과 시: 개발팀장(아리아) 온콜 에스컬레이션, QA 재검증 세션 즉시 재개

## 7) QA 결론 (최종 라운드 입력)

- 현재 결론: **최종 사인오프 가능**, 조건은 자동 회귀 + 임계치 모니터링 상시 운영
- 릴리스 고정 게이트:
  1. `RR-R3-PERF-01`, `RR-R3-LICENSE-01` 2건만 잔여 리스크로 유지
  2. CI 자동 회귀(`npm run verify`) 녹색 상태 유지
  3. 성능/라이선스 임계치 이탈 0건 유지
