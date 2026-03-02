# 방치형 디아블로 프로토타입

순수 HTML/CSS/JS로 만든 웹 프로토타입입니다.

## 실행

정적 파일 서버로 실행하면 됩니다.

```bash
python3 -m http.server 5173
```

브라우저에서 `http://localhost:5173` 접속.

검증:

```bash
npm run verify
```

## 포함 기능

- 자동 사냥(플레이어가 몬스터를 자동으로 추적/공격)
- 경험치/레벨업/스킬 포인트
- 암살 스킬트리(선행 스킬 의존성 포함)
- 회전 무기 접촉 범위 내 다중 몬스터 동시 타격
- 히트/처치/드랍/레벨업 전투 주스 + 저사양 자동 FX 다운시프트
- 레벨 격차 보정 + 사망 연속 완충(부활 보호 버프)
- 스킬트리 단계별 고유 공격 이펙트/사운드
- 코인 드랍/자석 회수/사망 시 소울 회수 + 누적 코인 HUD
- 몬스터 처치 시 단검 드랍, 근접 시 자석 흡수 습득
- 단검 인벤토리/자동 합성
- 로컬 자동 저장/복구(`localStorage`)

## 검토/운영 문서

- Round2 최종 의사결정: `docs/review-round2-final-signoff.md`
- Round4 공격 이슈 재검토 제출본: `docs/planning-recheck-submission-round4-attack-issue.md`
- Round4 최종 의사결정 사인오프: `docs/review-round4-final-signoff.md`
- Round3 음향 SPDX/해시 인벤토리: `docs/audio-assets-spdx-round3.md`
- Round4 디자인/QA 연계 증빙: `docs/design-qa-capture-round4-attack-issue.md`
- Round2 기획 재검토 제출본: `docs/planning-recheck-submission-round2.md`
- 게임 Juice 보완 실행계획(R1): `docs/planning-game-juice-remediation-round1.md`
- 게임 Juice 재검토 제출본(R1): `docs/planning-game-juice-recheck-submission-round1.md`
- Round1 통합 승인 패키지: `docs/review-round1-integration-package.md`
- QA 회귀 리포트: `docs/qa-regression-round1.md`
- 디자인 보완 증적: `docs/design-review-round1.md`
- 운영 보완 증적: `docs/operations-review-round1.md`
- 운영 런북/온콜 인수인계: `docs/ops-runbook-oncall-round1.md`
- Round3 운영 관측/대시보드/알림 패키지: `docs/operations-round3-observability.md`
- 기획 즉시조치 실행계획: `docs/planning-remediation-round1.md`
- 기획 누락/충돌 매트릭스: `docs/planning-gap-matrix-round1.md`
- 통합 리스크 레지스터: `docs/risk-register.md`

## 운영 자동화

```bash
node scripts/ops/ops_round3_monitor.mjs --input ./tmp/events.ndjson --window-min 15
npm run ops:gate:release
```
