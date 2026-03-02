# 리스크 레지스터 (통합: 기획 + 개발 + QA + 디자인 + 운영)

기준 시각: 2026-03-02  
최신 라운드: **Review Round 4 최종 의사결정 사인오프**

## A. 라운드1 승인 차단 리스크 해소 이력

| ID | 우선순위 | 라운드1 이슈 | 라운드2 상태 | 해소 근거 문서 |
| --- | --- | --- | --- | --- |
| QA-01 | 치명 | 스킬 스키마 필수 필드(`requiredLevel`, `costGold`) 누락으로 경계값 자동화 차단 | Closed | `docs/review-round2-final-signoff.md` |
| QA-02 | 중요 | 드롭 확률 오버플로 시 상한 초과 가능성 | Closed | `docs/review-round2-final-signoff.md` |
| QA-03 | 중요 | 장시간 방치 성능 관측 범위 부족(6h/12h) | Closed | `docs/review-round2-final-signoff.md` |
| P-01 | 치명 | 자동전투/성장/해금/저장 기준과 구현 증적 불일치 위험 | Closed | `docs/review-round2-final-signoff.md` |
| P-02 | 중요 | 팀별 우선순위 해석 편차 | Closed | `docs/review-round2-final-signoff.md` |
| D-01 | 개선 | 소형 화면 HUD 혼잡 | Closed | `docs/review-round2-final-signoff.md` |
| D-02 | 개선 | 장시간 가독성 피로 누적 | Closed | `docs/review-round2-final-signoff.md` |
| D-03 | 개선 | 접근성 포커스 루프 보완 필요 | Closed | `docs/review-round2-final-signoff.md` |
| OP-01 | 중요 | 이벤트/오류코드 정합성 리스크 | Closed | `docs/review-round2-final-signoff.md` |
| OP-02 | 중요 | 세이브 스키마 마이그레이션/롤백 실패 리스크 | Closed | `docs/review-round2-final-signoff.md` |
| OP-03 | 중요 | 장시간 성능 임계치/알람 체계 보완 필요 | Closed | `docs/review-round2-final-signoff.md` |

## B. 활성 잔여 리스크 (머지 비차단, 추적 필수)

| ID | 우선순위 | 리스크 | 영향도 | 완화계획 | 책임자 | 추적 시점 | 상태 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RR-BOOT-01 | 중요 | Expo/React Native 초기 구동 간헐 오류 | 첫 실행 실패, 온보딩 이탈, 첫 화면 신뢰도 저하 | 부트 재시도 로직, 에러 경계, 구조화 로그 수집, 부트 실패율 모니터링/자동 알림, 스플래시/로딩/오류 UX 가이드, 재시도 버튼 UI 스펙, 로그 보존/온콜 대응 절차 | 아리아(개발), 호크(QA), 아틀라스(운영), 픽셀(디자인) | 배포 전 회귀, 배포 당일(T+0), 배포 후 24h/48h, 출시 1주차 | Open (Monitoring) |
| RR-DESIGN-01 | 중요 | 전투 이펙트의 모바일 프레임/가독성 저하 가능성 | 타격/처치 순간 정보 인지 지연, 피로도 증가 | Round 4 디자인 고정 리스크(`RR-R4-DESIGN-01`, `RR-R4-DESIGN-02`)로 통합 전환 | 픽셀(디자인) | 통합 문서 업데이트 시점 | Closed (Superseded by Round 4) |
| RR-DESIGN-02 | 중요 | 다중 몬스터 순차 처치의 타깃 전환 피드백 일관성 부족 | 현재/다음 타깃 판단 오류, 처치 흐름 혼선 | Round 4 디자인 고정 리스크(`RR-R4-DESIGN-01`, `RR-R4-DESIGN-02`)로 통합 전환 | 픽셀(디자인) | 통합 문서 업데이트 시점 | Closed (Superseded by Round 4) |
| RR-DESIGN-03 | 중요 | 스킬트리 확장에 따른 정보구조 복잡도 증가 | 분기 탐색 시간 증가, 오투자 가능성 | Round 4 디자인 고정 리스크(`RR-R4-DESIGN-01`, `RR-R4-DESIGN-02`)로 통합 전환 | 픽셀(디자인) | 통합 문서 업데이트 시점 | Closed (Superseded by Round 4) |
| RR-EVID-01 | 중요 | 최종 사인오프용 교차 증적 패키지 부족 가능성 | 머지 승인 지연, 회귀 신뢰도 저하 | 동일 기준 시점의 Build/Typecheck/Test 로그 + 디자인 시각 증적 + 모바일 브리지 호환성 로그 교차 첨부 | 아리아(개발), 호크(QA), 픽셀(디자인), 모바일팀 리더 | 최종 의사결정 라운드 직전 | Open (Tracking) |

## C. QA/QC 확정 추적 조건

- QA/QC 최종 판정: **최종 라운드 사인오프 가능(조건부 승인)**
- 품질 추적 기준: 잔여 리스크 `RR-R3-PERF-01`, `RR-R3-LICENSE-01` 2건 고정 + 자동 회귀(`npm run verify`) + 성능/라이선스 임계치 운영
- 책임 구조: 개발 조치 `아리아`, QA 검증 `호크`
- 체크리스트 문서: `docs/qa-boot-risk-verification-checklist-round2.md`, `docs/qa-round2-checklist-resolution.md`

## 최신 상태 요약

- 라운드2 통합 판정: **최종 라운드 사인오프 가능(조건부 승인), 머지 준비 완료**
- 신규 보완 서브태스크: **생성하지 않음** (공통 합의)
- 차기 의사결정 입력: `RR-R3-PERF-01`, `RR-R3-LICENSE-01` 임계치 관측 결과 업데이트
- 연동 문서:
  - `docs/review-round2-final-signoff.md`
  - `docs/review-round1-integration-package.md` (이력 보관)

## D. 개발 재검토 증적 (2026-03-01)

- 실행 명령: `npm run verify`
- 결과: Build PASS + Typecheck PASS + Test 18/18 PASS (치명 실패 0건)
- 해소 확인:
  1. `QA-01` 스킬 스키마 필드 누락 이슈는 코드 반영으로 재확인 완료
  2. `QA-02` 드롭 확률 오버플로 이슈는 `0.95` 상한 클램프 반영으로 해소 확인
  3. 스킬 해금 판정/차감/저장 원자성 일치 로직 반영 완료
- 코드 증적: `game.js`

## E. 게임 Juice 보완 라운드1 잔여 리스크 (기획 추적)

| ID | 우선순위 | 리스크 | 영향도 | 완화계획 | 책임자 | 추적 시점 | 상태 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GJ-LOG-01 | 중요 | Build/Type Check 실행 로그 누락 | 재검토 승인 지연, 회귀 신뢰도 저하 | 동일 커밋 기준으로 Build/Type Check/Test 3종 로그 일괄 제출 | 아리아(개발) | 재검토 제출 전 | Closed (Round2 증적 제출 완료, RR-EVID-01로 통합 추적) |
| GJ-DS-01 | 중요 | 저사양 이펙트 축소 규칙/세로 정보 밀도 체크리스트 미확정 | 저사양 단말 프레임 저하, 세로 화면 가독성 저하 | 강도/지속/파티클 상한 규칙과 360x800 체크리스트 확정 | 픽셀(디자인) | 재검토 제출 전 | Closed (RR-DESIGN-01~03로 통합 추적) |
| GJ-MB-01 | 중요 | WebView 브리지/오류 재시도/저장 연동 증빙 미연결 | 모바일 릴리스 승인 보류, 초기 이탈 증가 | 브리지 이벤트 로그 + 오류 UX 재시도 + 저장 동기화 검증 로그 제출 | 모바일팀 리더 | 재검토 제출 전 | Closed (RR-BOOT-01, RR-EVID-01로 통합 추적) |

연동 문서:

- `docs/planning-game-juice-remediation-round1.md`
- `docs/planning-game-juice-recheck-submission-round1.md`

## F. Round 3 차단 리스크 (레벨 격차 · 음향 · 이펙트 · 코인/동기화)

기준 문서: `docs/planning-remediation-round3-combat-audio-coin.md`

| ID | 우선순위 | 리스크 | 영향도 | 완화계획 | 책임자 | 추적 시점 | 상태 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R3-PLAN-01 | 중요 | 기획 기준 분산으로 팀별 실행/증빙 형식 불일치 | 재작업 왕복, 승인 지연 | Round3 단일 기준선 + 순차 체크리스트(`PLN-R3-01~06`)로 책임/기한/의존성/증빙 고정 | 세이지(기획) | 2026-03-01 | Closed (Planning baseline locked) |
| R3-BAL-01 | 중요 | 저레벨 구간 적 레벨 과상승으로 처치 불가/사망 루프 | 성장 정체, 스킬 해금 실패, 이탈 증가 | 적 레벨 클램프 + 부활 보호 + 연속 사망 완충 계수 적용 | 아리아(개발), 세이지(기획), 호크(QA) | 구현 직후 + 10분/2h 회귀 | Open (Blocking) |
| R3-ST-01 | 중요 | 스킬트리 레벨이 선행 포함 누적값으로 표기되지 않음 | 성장 체감 왜곡, 투자 판단 오류 | 누적 레벨 계산식(`cumulativeCurrent/cumulativeMax`) 강제 + 예외 케이스 회귀 테스트 | 아리아(개발), 픽셀(디자인), 호크(QA) | UI/로직 통합 회귀 | Open (Blocking) |
| R3-ST-02 | 중요 | 스킬트리 정보구조 비직관으로 탐색/투자 동선 혼선 | 학습 비용 증가, 오투자/이탈 증가 | 트리 요약/요구조건 칩/투자 포커스 재배치 + 모바일 가독성 회귀 고정 | 픽셀(디자인), 아리아(개발), 호크(QA) | UX 회귀 + 모바일 점검 | Open (Blocking) |
| R3-HUD-01 | 중요 | 레벨 보정/코인 흐름 상태가 사용자 UI에 노출됨 | 밸런스 내부 로직 노출, UX 혼선, 악용 시도 유도 | 보정/동기화 상태 라벨 비노출 + 서버 권한 경계 처리 + 비노출 회귀 케이스 고정 | 픽셀(디자인), 아리아(개발), 호크(QA) | UI 리뷰 + 모바일 회귀 | Open (Blocking) |
| R3-FX-01 | 중요 | 스킬 단계별 공격 이펙트 고유성 부족 | 성장 체감 저하, 전투 피드백 혼선 | 스킬 10종 유니크 VFX/SFX 동적 매핑 + 저사양 축소 규칙 | 픽셀(디자인), 아리아(개발), 호크(QA) | FX 회귀 + 성능 점검 | Open (Blocking) |
| R3-AUD-01 | 중요 | 무료 음향 라이선스/SPDX 증빙 미완성 | 배포 승인 지연, 법적/운영 리스크 | CC0 자산 원장(SPDX/출처/조건/해시) + 설정 UI 라이선스 표기 | 볼트S(보안), 아리아(개발), 아틀라스(운영) | 릴리스 전 CI 게이트 | Open (Blocking) |
| R3-COIN-01 | 중요 | 코인 드랍/사망 회수 루프 미완성 | 보상 체감 약화, 재화 흐름 불투명 | 코인 엔티티 분리 + `soul_reclaim` 연출 + 사용자 HUD는 누적 코인만 표시(코인 흐름 상태 비노출) | 아리아(개발), 픽셀(디자인), 호크(QA) | 기능 회귀 + 시각 검수 | Open (Blocking) |
| R3-SYNC-01 | 중요 | 코인 수치 서버 동기화 기준 미고정 | 재화 불일치/분쟁, 경제 신뢰도 저하 | 서버 권위 코인 원장 + `coin_reconcile` 보정 로그 + 동기화 상태 사용자 UI 비노출 | 아리아(개발), 아틀라스(운영), 호크(QA) | 통합 테스트 + 배포 전 리허설 | Open (Blocking) |
| R3-OPS-01 | 중요 | 공통 로그 스키마/대시보드/임계치 알림 부재 | 장애 조기탐지 실패, 대응 지연 | 스키마 v2 + 6대 운영 지표 + Critical 자동조치 + 롤백 런북 | 아틀라스(운영), 호크(QA), 아리아(개발) | T+0/T+24h/T+48h | In Review (Ops package submitted: `docs/operations-round3-observability.md`) |
| R3-SEC-01 | 치명 | 자산 무결성/악성 스캔/해시 고정 CI 미강제 | 공급망 침해, 릴리스 차단 | `license_manifest/hash_verify/malware/perf/bundle/audit` CI 게이트 강제 | 볼트S(보안), 아틀라스(운영), 아리아(개발) | 릴리스 후보 생성 시점 | Open (Blocking) |

## G. 최신 상태 요약 (Round 3)

- 현재 판정(이력): **초기에는 승인 보류였으나, 최신 라운드 기준 수정 반영 확인 조건부 승인으로 전환**
- 기획팀 체크리스트 1번 상태: **완료** (`R3-PLAN-01` Closed, 리뷰 재개 잠금 정책 유지)
- 차단 해소 선결 조건:
  1. `R3-BAL-01`, `R3-ST-01`, `R3-ST-02`, `R3-HUD-01`, `R3-FX-01` 기능/디자인 기준 충족
  2. `R3-AUD-01`, `R3-SEC-01` 라이선스/보안 CI 증빙 제출
  3. `R3-COIN-01`, `R3-SYNC-01` 동기화/관측/운영 자동화 증빙 제출
  4. `R3-OPS-01` 운영 패키지에 대한 통합 리뷰 승인 반영
- 승인 전환 조건: Round 3 차단 리스크 `Open (Blocking)` 0건

## H. Round 3 최종 의사결정 라운드용 잔여 리스크 고정 (2026-03-01)

- 판정 업데이트: **전 부서 팀장(기획/개발/디자인/QA/운영/인프라보안) 공통으로 통합 패키지의 최종 의사결정 라운드 즉시 진행 가능 및 머지 준비 완료를 확인**
- 신규 구현 서브태스크: 없음 (구현 재오픈 금지, 문서 기반 추적만 유지)
- 공통 고정 방침: 잔여 리스크는 아래 2건만 유지하고 최종 문서에 `영향도`, `완화책`, `출시 게이트`를 고정 기록
- 팀별 게이트 고정:
  - QA: 자동 회귀 + 성능 임계치(FPS/프레임타임/메모리/응답시간) + 음원 증빙 누락 0건 유지
  - 디자인: 군집 전투 이펙트 중첩 시 시인성 + SFX/BGM 볼륨 밸런스 기준 유지
  - 운영: 성능 임계치 알림(FPS/프레임타임 포함) + 롤백 런북 + 라이선스 자동 점검 절차(T+0/T+24h/T+48h) 유지
  - 인프라보안: 오디오 증빙(`sourceUrl/usageCondition/licenseSpdx/sha256`) + CI `SBOM/license scan` PASS 유지

| ID | 우선순위 | 잔여 리스크 | 영향도 | 완화책 | 출시 게이트 | 책임자 | 상태 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RR-R3-PERF-01 | 중요 | 대규모 군집 전투에서 충돌 연산 증가로 FPS/프레임타임 저하 가능성 | 프레임 드랍, 입력 반응 지연, 전투 체감 악화, 모니터링/알림 인프라 부하 증가 가능성 | 회전 무기 판정 배치 처리, 동시 피격 상한, 저사양 FX 축소 규칙 고정, 운영 임계치 알림 + 자동 완화 + 롤백 런북 유지 | FPS P50 Warning `<45` / Critical `<30`, frame time P95 Warning `>22ms` / Critical `>33ms`, 메모리 증가량 Warning `>5.0 MB/h` / Critical `>8.0 MB/h` 기준 위반 0건 | 아리아(개발), 호크(QA), 아틀라스(운영) | Open (Conditional Approval) |
| RR-R3-LICENSE-01 | 중요 | 오디오 자산 라이선스 증빙 누락 재발 가능성 | 릴리스 승인 지연, 컴플라이언스 리스크, 배포 차단 가능성 | 음원 원본 URL/SPDX/사용조건/해시/변경이력 필수화, SBOM 자동 생성, CI 라이선스/취약점 스캔 게이트 고정 | `sourceUrl`, `usageCondition`, `licenseSpdx`, `sha256`, 보관 위치 누락 0건 + CI `SBOM/license/dependency scan` PASS + 정책 차단 0건 | 볼트S(보안), 아리아(개발), 아틀라스(운영) | Open (Conditional Approval) |

증빙 보관 위치:

- 음원 출처/사용범위: `docs/audio-assets-spdx-round3.md`, `docs/assets-audio-license-ledger-round3.md`
- 음원 믹싱 레벨 기준: `docs/assets-audio-license-ledger-round3.md`
- 음원 원본/해시 고정: `assets/vendor/kenney_impact-sounds.zip`, `security/asset-hash-lock.json`
- 검증 파이프라인: `.github/workflows/security-asset-gates.yml`
- 운영 알림/롤백 런북: `docs/operations-round3-observability.md`, `docs/ops-runbook-oncall-round1.md`
- CI/CD 보안 게이트 근거: `docs/security-cicd-gate-evidence-round3.md`

Round 3 레벨 밸런스 회귀 결과(조건부 승인 근거):

- `level assist catch-up`: PASS
- `death-repeat growth loop`: PASS
- 근거 문서: `docs/qa-round2-checklist-resolution.md`, `docs/planning-recheck-submission-round3-combat-audio-coin.md`

## I. Round 4 공격 이슈 수정 체크리스트 고정 (2026-03-02)

- 판정 업데이트: **라운드1 미해결 7개 항목은 반영 범위/담당/완료일/QA 증빙 연결을 완료했으며, 최종 사인오프 재개 가능**
- 제출 기준 문서: `docs/planning-recheck-submission-round4-attack-issue.md`
- 디자인/QA 연계 증빙: `docs/design-qa-capture-round4-attack-issue.md`

| ID | 우선순위 | 항목 | 반영 기준 | 책임자 | 상태 |
| --- | --- | --- | --- | --- | --- |
| R4-ATK-01 | 중요 | 회전 무기 접촉 범위 내 다중 동시 타격 | `game.js:1661-1719`, `qa/game.qa.test.mjs:790-809` | 아리아(개발), 호크(QA) | Closed |
| R4-ATK-02 | 중요 | 생존력 상향(사망/부활 빈도 완화) | `game.js:57-75`, `game.js:847-878`, `game.js:1779-1796`, `qa/game.qa.test.mjs:770-788`, `qa/game.qa.test.mjs:811-839` | 아리아(개발), 호크(QA) | Closed |
| R4-ATK-03 | 중요 | 적 스폰 위치 랜덤화 | `game.js:916-953`, `game.js:1086-1123`, `qa/game.qa.test.mjs:865-890` | 아리아(개발), 호크(QA) | Closed |
| R4-ATK-04 | 중요 | 타격 사운드 교체 | `game.js:132-142`, `assets/audio/sfx_execute_cut.ogg`, `qa/game.qa.test.mjs:842-863`, `qa/game.qa.test.mjs:892-899` | 아리아(개발), 픽셀(디자인), 호크(QA) | Closed |
| R4-ATK-05 | 중요 | 스킬트리 상세 설명 축약 | `index.html:96-124`, `game.js:2514-2533`, `qa/game.qa.test.mjs:1098-1133` | 픽셀(디자인), 아리아(개발), 호크(QA) | Closed |
| R4-ATK-06 | 중요 | 스킬 박스 중첩 해소/가독성 개선 | `style.css:625-764`, `style.css:1004-1047`, `game.js:2591-2698`, `docs/design-qa-capture-round4-attack-issue.md` | 픽셀(디자인), 아리아(개발), 호크(QA) | Closed |
| R4-ATK-07 | 중요 | 코인 드랍 유지 + 사망 시 일괄 흡수 이펙트 | `game.js:1454-1514`, `game.js:1828-1863`, `game.js:2326-2352`, `qa/game.qa.test.mjs:709-742`, `qa/game.qa.test.mjs:744-768`, `qa/game.qa.test.mjs:972-1005` | 아리아(개발), 픽셀(디자인), 호크(QA) | Closed |
| R4-SEC-01 | 치명 | 서버 권위/감사로그/체크섬/서명 번들 게이트 연계 | `docs/security-cicd-gate-evidence-round3.md`, `.github/workflows/security-asset-gates.yml`, `ops/monitoring/event-schema-v2.json` | 볼트S(보안), 아리아(개발), 아틀라스(운영) | Open (Conditional Approval) |
| R4-SEC-02 | 중요 | CI/CD 부하테스트 게이트(처리지연/이벤트 폭주/중복 지급 탐지) | `scripts/ops/verify_load_test_gate.mjs`, `ops/loadtest/loadtest-report.json`, `.github/workflows/security-asset-gates.yml` | 볼트S(보안), 아틀라스(운영) | Closed (Deployment Lock Enabled, 2026-03-02) |
| R4-OPS-01 | 중요 | 운영 모니터링/알림/롤백 기준 고정(동시판정 처리시간/부활 빈도/골드 체류량/흡수 성공률 + 자동 클린업) | `docs/operations-round3-observability.md`, `ops/monitoring/alert-rules-round3.yml`, `ops/monitoring/dashboard-spec-round3.json`, `docs/ops-runbook-oncall-round1.md`, `scripts/ops/ops_round3_monitor.mjs`, `scripts/ops/verify_release_contract_round3.mjs` | 아틀라스(운영), 호크(QA), 아리아(개발) | Closed (Deployment Lock Enabled, 2026-03-02) |

### I-1. 개발팀 최종 라운드 잔여 리스크 고정 (2026-03-02)

- 개발팀 아리아 최종 의견 기준: 기능 충돌 없이 사인오프 가능하나, 아래 2건은 운영/QA 게이트로 고정 추적한다.

| ID | 우선순위 | 잔여 리스크 | 영향도 | 완화계획(고정 조건) | 책임자 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| RR-R4-DEV-01 | 중요 | 동시 타격의 틱당 다중 판정으로 DPS 급등 및 프레임 부하 가능성 | 체감 난이도 급변, 프레임 스파이크, 입력 반응 지연 | 동시 판정 처리시간(`tickP95Ms`) 임계치 모니터링 + 틱당 피격 상한 유지 + `npm run verify` 회귀 고정 | 아리아(개발), 호크(QA), 아틀라스(운영) | Open (Monitoring) |
| RR-R4-DEV-02 | 중요 | 사망 전 골드 적치의 장기 체류/악용 가능성 | 전장 오브젝트 과밀, 경제 왜곡, 중복 회수 분쟁 리스크 | `최대 유지시간`, `누적 상한`, `자동 클린업 조건` 고정 + `evt_coin_drop/evt_coin_reclaim/evt_coin_reconcile` 이상치 알림 | 아리아(개발), 아틀라스(운영), 호크(QA) | Open (Monitoring) |

### I-2. 디자인팀 최종 라운드 사인오프 및 잔여 리스크 고정 (2026-03-02)

- 디자인팀 픽셀 최종 의견: 현재 통합 패키지는 최종 의사결정 라운드 진행 가능하며 사인오프한다.
- 디자인 잔여 리스크는 아래 2건만 고정한다(추가 리스크 생성 금지).

| ID | 우선순위 | 잔여 리스크 | 영향도 | 완화계획(고정 조건) | 책임자 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| RR-R4-DESIGN-01 | 중요 | 스킬트리 정보 축소에 따른 초반 학습성 저하 가능성 | 초반 5분 구간에서 스킬 투자 판단 지연, 탐색 피로 증가 | 첫 진입 가이드 가시성 점검 + 온보딩 문구 개선 여부를 주간 UX 체크리스트로 고정 | 픽셀(디자인), 호크(QA) | Open (Monitoring) |
| RR-R4-DESIGN-02 | 중요 | 소형 화면에서 사후 골드 일괄 흡수 이펙트가 전투 UI를 가릴 가능성 | HP/코인/타깃 정보 인지 지연, 전투 의사결정 오류 가능성 | 360~412px 폭 재현 점검에서 HUD 가림 0건 유지 + 가림 발생 시 이펙트 스케일/레이어 우선순위 즉시 보정 | 픽셀(디자인), 호크(QA), 아리아(개발) | Open (Monitoring) |

## J. Round 4 최종 의사결정 사인오프 잔여 리스크 고정 (2026-03-02)

- 판정 업데이트: 전 부서 팀장(기획/개발/디자인/QA/운영/인프라보안) 사인오프를 기준으로 최종 의사결정 라운드 전환을 확정했다.
- 신규 구현 서브태스크: 없음 (구현 재오픈 금지, 문서/게이트 추적만 유지)
- 기준 문서: `docs/review-round4-final-signoff.md`
- 라운드 2 통합 회의 보완 요청 반영 시각: 2026-03-02 05:11
- 고정 원칙: 본 건 우려사항은 아래 3개 리스크 축으로만 유지하고 추가 서브태스크/추가 리스크 ID를 생성하지 않는다.

| 고정 리스크 축 | 매핑 ID |
| --- | --- |
| 동시 타격 틱 증가에 따른 DPS/성능 스파이크 | `RR-R4-FINAL-01` |
| 골드 장기 적치/중복 흡수 및 데이터 무결성 | `RR-R4-FINAL-02`, `RR-R4-FINAL-03` |
| 스킬트리 정보 축소 학습성 저하 + 소형 화면 이펙트 가림 | `RR-R4-DESIGN-01`, `RR-R4-DESIGN-02` |

| ID | 우선순위 | 잔여 리스크 | 영향도 | 완화계획(고정 조건) | 책임자 | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| RR-R4-FINAL-01 | 중요 | 동시 타격 틱 증가에 따른 DPS/성능 스파이크 | 난이도 급변, 프레임 저하, 입력 지연 | `tickP95Ms`, FPS, frame-time 임계치 모니터링 + 자동 완화 유지 | 아리아(개발), 호크(QA), 아틀라스(운영) | Open (Monitoring) |
| RR-R4-FINAL-02 | 중요 | 사망 전 골드 적치 악용/중복 흡수 데이터 무결성 | 경제 왜곡, 중복 지급/재전송 분쟁, 전장 오브젝트 과밀 | `goldRetentionValueP95` + `evt_coin_drop/reclaim/reconcile` 이상치 알림 + 자동 클린업 + 중복 지급 탐지 룰 유지 | 아리아(개발), 아틀라스(운영), 볼트S(보안), 호크(QA) | Open (Monitoring) |
| RR-R4-FINAL-03 | 중요 | 사후 일괄 흡수 누락 가능성 | 보상 체감 저하, 전투 이탈 증가, CS 분쟁 | `postDeathReclaimSuccessRate` 임계치 알림 + reclaim 누락 시 `cleanup:coin:soft/hard` + 온콜 페이징 | 아리아(개발), 아틀라스(운영), 호크(QA) | Open (Monitoring) |

- 디자인/UX 잔여 리스크는 `I-2` 섹션의 `RR-R4-DESIGN-01`, `RR-R4-DESIGN-02`를 동일 상태(Open Monitoring)로 계승 추적한다.
