# Review Round 1 통합 승인 패키지

기준 시각: 2026-03-01

> 이 문서는 라운드1 심사 이력 문서입니다. 최신 최종 판정은 `docs/review-round2-final-signoff.md`를 기준으로 합니다.

## 1) 목적

- 라운드1 조건부 미승인 상태의 미해결 항목을 팀별 승인 조건 기준으로 단일 문서에 고정한다.
- 기획/개발/디자인/운영/QA 증적 문서를 교차참조해 재검토 왕복을 차단한다.

## 2) 팀별 승인 조건 매핑

| 팀 | 최종 승인 조건 | 증적 문서 | 현재 상태 | 잔존 리스크 |
| --- | --- | --- | --- | --- |
| 기획(세이지) | 자동전투 상태전이 단일화, 성장 수식/클램프 통합, 스킬 해금 조건과 저장 원자성 일치(단위테스트 포함) | `docs/planning-remediation-round1.md`, `docs/planning-gap-matrix-round1.md`, `docs/qa-regression-round1.md` | **부분 충족** (기준선/수용기준 고정 완료, 구현 검증 치명 1건 잔존) | P-01, P-02, QA-01 |
| QA(호크) | 저장/불러오기 무결성 + 자동전투/레벨업/드롭/스킬 해금 경계값 자동화 + 회귀 리포트 | `docs/qa-regression-round1.md` | **조건부 미승인 유지** (8건 중 7건 통과, 치명 1건) | QA-01, QA-02, QA-03 |
| 디자인(픽셀) | 다크 톤 컬러 토큰 일관성, WCAG AA 대비, 모바일 HUD 터치영역/정보위계 보완 | `docs/design-review-round1.md` | **조건부 승인 가능** (증적 반영 완료) | D-01, D-02, D-03 |
| 운영(아틀라스) | 공통 이벤트 로그/오류코드, 세이브 스키마 버전/마이그레이션/롤백, 장시간 방치 성능 임계치, 런북/온콜 최신화 | `docs/operations-review-round1.md`, `docs/ops-runbook-oncall-round1.md` | **조건부 승인 가능** (증적 반영 완료) | OP-01, OP-02, OP-03 |

## 3) 승인 차단 항목 (Critical)

1. `QA-01` 스킬 스키마 누락
   - 현상: `requiredLevel`, `costGold`가 스킬 정의에 미반영.
   - 영향: "선행노드/레벨/재화/포인트 차감" 전축 경계값 자동 검증 불가.
   - 증거: `docs/qa-regression-round1.md` 치명 실패 항목.
2. `DEV-02` 해금 처리-저장 원자성의 구현/검증 불일치 위험
   - 현상: 기획 기준선은 정의됐으나, 실패 시 롤백/오류코드 발행까지 포함한 자동화 증적 부족.
   - 영향: 세이브 직후 재시작 일관성 및 운영 장애 복구 신뢰도 저하.
   - 증거: `docs/planning-gap-matrix-round1.md`, `docs/risk-register.md`.

## 4) 즉시 실행 서브태스크 (CRITICAL/HIGH)

| ID | 우선순위 | 조치 | 오너 | 완료 증적 |
| --- | --- | --- | --- | --- |
| ST-CR-01 | Critical | 스킬 정의 스키마 필수 필드(`requiredLevel`, `costGold`, `costPoint`) 100% 강제 및 기존 노드 매핑 | 개발팀 | 단위테스트 통과 로그 + 스키마 diff |
| ST-CR-02 | Critical | 스킬 해금 성공 프레임의 `gold/skillPoints/skills` 원자 저장 보장, 실패 시 롤백 + 오류코드 발행 | 개발팀 + 운영팀 | 저장 실패 주입 테스트 + 오류코드 이벤트 로그 |
| ST-HI-01 | High | 드롭 확률 상한 클램프(권고 0.95) 적용 및 오버플로 경계값 회귀 | 개발팀 + QA팀 | 경계값 자동화 통과 리포트 |
| ST-HI-02 | High | 6h/12h 장시간 방치 소크 확장 및 알람 임계치 교정 | QA팀 + 운영팀 | 성능 샘플 리포트 + 알람 정책 갱신 |

## 5) 승인 재개 게이트

1. Gate-QA: `node --test qa/game.qa.test.mjs` 치명 0건
2. Gate-Plan: 상태전이/성장식/해금원자성 구현 증적이 `planning-remediation` 기준선과 100% 일치
3. Gate-Ops: 이벤트/오류코드/세이브 운영 정책/런북 교차참조 누락 0건
4. Gate-Design: WCAG AA 대비와 44px 터치 영역 증적 유지 + 잔존 리스크 최신화

## 6) 제출 패키지 (재검토용)

- `docs/review-round1-integration-package.md` (본 문서)
- `docs/planning-remediation-round1.md`
- `docs/planning-gap-matrix-round1.md`
- `docs/qa-regression-round1.md`
- `docs/design-review-round1.md`
- `docs/operations-review-round1.md`
- `docs/ops-runbook-oncall-round1.md`
- `docs/risk-register.md`

## 7) 라운드2 최종 의사결정 연동 메모

- 전 부서 합의 판정: **머지 가능, 최종 사인오프 준비 완료**
- 신규 보완 서브태스크: **추가 없음** (공통 이슈는 잔여 리스크로만 관리)
- 공통 잔여 리스크: `RR-BOOT-01` (`Expo/React Native` 초기 구동 간헐 오류)
- 디자인팀 확정 완화항목:
  1. 스플래시/로딩 상태 가이드
  2. 오류 카피 톤앤매너 기준
  3. 재시도 버튼 UI 스펙(44px+ 터치영역, 상태별 시각 규칙)
- 디자인 책임자/추적: `픽셀` / 배포 전 UX 회귀 + 출시 후 1주차 퍼널
