# Review Round 2 최종 취합 결론 (기획팀)

기준 시각: 2026-03-01  
문서 상태: 라운드 2 종료 확정 / 최종 사인오프 라운드 입력본

## 1) 최종 판정

- 라운드 2는 **신규 리메디에이션 서브태스크 없이 종료**한다.
- 전 팀(개발/QA/운영/인프라보안/디자인/기획)의 **조건부 승인**을 근거로, 통합 패키지를 **머지 준비 완료**로 판정한다.
- 최종 사인오프 라운드는 즉시 진행 가능하다.
- 남은 우려는 구현 재오픈 없이 잔여 리스크 노트로만 관리한다.

## 2) 팀별 최종 판정 요약

| 팀 | 최종 판정 | 고정 승인조건 | 상태 |
| --- | --- | --- | --- |
| 개발 | 조건부 승인 | 대량 이펙트/코인 구간 성능 임계치 + 음원 증빙 누락 0건 | 완료 |
| QA | 조건부 승인 | 자동 회귀(`npm run verify`) PASS + 성능 임계치(FPS/프레임타임/메모리) 운영 + 음원 증빙 누락 0건 | 완료 |
| 운영 | 조건부 승인 | 실시간 임계치 알림(FPS/프레임타임 포함) + 롤백 런북 + 라이선스 자동 점검 절차 + T+0/T+24h/T+48h 점검 | 완료 |
| 인프라보안 | 조건부 승인 | 라이선스/해시 증빙 + CI/CD 보안 게이트 근거(SAST/SCA/SBOM/서명/이미지 스캔) | 완료 |
| 디자인 | 조건부 승인 | 저해상도/다중 전투 가독성 + 음향 라이선스/믹싱 기준 고정 | 완료 |
| 기획 | 조건부 승인 | 신규 서브태스크 미생성, 잔여 리스크 노트 고정 | 완료 |

### 2-1) 최신 팀장 하이라이트 고정 (라운드 2 종료 시점)

- 개발(아리아): 통합 패키지는 **최종 의사결정 라운드 즉시 진행 가능**, 머지 준비 완료.
- 기획(세이지): **신규 보완 서브태스크 추가 없이** 잔여 리스크 문서 고정 후 최종 의사결정 라운드 전환.
- 디자인(픽셀): UX 일관성 확보 기준으로 최종 사인오프 가능, 다중 전투 시 시인성/볼륨 편차는 잔여 리스크로 고정.
- QA(호크): 핵심 요구사항 반영 승인, 잔여 리스크 `RR-R3-PERF-01`, `RR-R3-LICENSE-01`를 자동 회귀/임계치 모니터링 출시 게이트로 유지.
- 인프라보안(볼트S): 오디오 증빙 + CI `SBOM/license scan` 통과를 배포 게이트로 고정.
- 운영(아틀라스): 운영 관점 배포 준비 완료, 임계치 알림과 라이선스 자동 점검을 운영 고정 항목으로 유지.

## 3) 잔여 리스크 노트 (문서 추적 전용)

| ID | 잔여 리스크 | 영향 | 승인조건(최종 문서 고정) | 책임팀 | 상태 |
| --- | --- | --- | --- | --- | --- |
| RR-R2-PERF-01 | 이펙트·코인 동시 대량 생성 시 성능 저하 가능성 | 전투 체감 저하, 입력/피드백 지연 | FPS/프레임타임/메모리/응답시간 임계치 준수 | 개발, QA, 운영 | Open (Conditional) |
| RR-R2-LICENSE-01 | 무료 음원 라이선스 증빙 누락 가능성 | 릴리스 승인 지연, 규정 리스크 | `sourceUrl`, `usageCondition`, `licenseSpdx`, 보관 위치 누락 0건 | 인프라보안, 개발, 운영 | Open (Conditional) |

- 고정 원칙: 보안/운영/UX/믹싱 항목은 별도 잔여 리스크를 추가하지 않고, 위 2건(`RR-R2-PERF-01`, `RR-R2-LICENSE-01`)의 **출시 게이트**로 통합 추적한다.

### 3-1) 디자인팀 잔여 리스크 고정(라운드 2 최종)

- 디자인 최종 판정: 스킬 누적 레벨 표기, 스킬트리 가독성 개선, 회전 무기 기반 고유 타격 VFX(다중 피격 포함), 중앙 상단 부활 동선, 코인 드랍/흡수, 풀 테마 아레나 연출까지 UX 일관성 확보로 **최종 사인오프 가능**.
- 디자인 잔여 리스크(추가 ID 생성 없음):
  1. 대규모 군집 전투에서 이펙트 중첩에 따른 시인성 저하 가능성
  2. 전투 SFX/BGM 볼륨 밸런스 편차 가능성
- 영향도:
  - 시인성 저하: 타깃 인지 지연, 전투 정보 우선순위 혼선
  - 볼륨 편차: 타격/처치/코인 회수 피드백 우선순위 왜곡, 피로도 증가
- 완화책/출시 게이트(기존 리스크와 통합 추적):
  - `RR-R2-PERF-01`: 저해상도(360~412 폭) 다중 전투 구간에서 `현재/다음 타깃`, `누적 코인` 텍스트 잘림 0건 + 이펙트 중첩 상황 1초 내 식별 가능
  - `RR-R2-LICENSE-01`: `sourceUrl`, `usageCondition`, `licenseSpdx`, `sha256` 누락 0건 + 믹싱 기준(`integrated -18 +/-2 LUFS`, `true peak <= -1.0 dBTP`) 이탈 0건

## 4) 최종 문서 필수 고정 항목

### 4-1. 성능 임계치

| 지표 | Warning | Critical | 승인 기준 |
| --- | --- | --- | --- |
| FPS P50 | `< 45` | `< 30` | Critical 0건 유지 |
| 프레임타임 P95 (`tickP95Ms`) | `> 22ms` | `> 33ms` | Critical 0건 유지 |
| 메모리 증가량 (Heap MB/h) | `> 5.0` | `> 8.0` | Critical 0건 + Warning 지속 15분 미만 |
| coin sync ACK P95 (ms) | `> 250` | `> 400` | 15분 윈도우 기준 P95 <= 250ms |

### 4-2. 무료 음원 라이선스 증빙

- 필수 항목: `sourceUrl`, `usageCondition`, `licenseSpdx`, `sha256`, 보관 위치
- 보관 기준: `docs/audio-assets-spdx-round3.md`, `docs/assets-audio-license-ledger-round3.md`, `security/asset-hash-lock.json`

### 4-3. CI/CD 보안 게이트 근거

- 필수 게이트: `SAST`, `SCA`, `SBOM`, 아티팩트 서명, 이미지 스캔
- 근거 문서: `docs/security-cicd-gate-evidence-round3.md`, `.github/workflows/security-asset-gates.yml`

### 4-4. 운영 통제 조건

- 운영 기준: 실시간 임계치 알림(FPS/프레임타임 포함) + 자동 완화 + 롤백 런북 고정
- 라이선스 자동 점검 고정: CI `.github/workflows/security-asset-gates.yml` + `npm run ops:gate:assets && npm run ops:gate:sbom && npm run ops:gate:license`
- 점검 시점: 배포 당일(T+0), 배포 후 24시간(T+24h), 배포 후 48시간(T+48h)
- 기준 문서: `docs/operations-round3-observability.md`, `docs/ops-runbook-oncall-round1.md`

## 5) 순차 체크리스트 반영 (기획팀)

1. [완료] 라운드 2를 신규 리메디에이션 서브태스크 없이 종료하고, 전 팀 조건부 승인을 근거로 머지 준비 완료 판정
2. [진행 연계] 보완 반영 결과 통합 및 재검토 제출본 작성은 `docs/planning-recheck-submission-round2.md`에서 처리

## 6) 연동 문서

- `docs/planning-recheck-submission-round2.md`
- `docs/planning-recheck-submission-round3-combat-audio-coin.md`
- `docs/risk-register.md`
- `docs/operations-round3-observability.md`
- `docs/audio-assets-spdx-round3.md`
- `docs/assets-audio-license-ledger-round3.md`
- `docs/security-cicd-gate-evidence-round3.md`
