# Round 3 CI/CD 보안 게이트 통과 근거

기준 시각: 2026-03-01  
문서 목적: 최종 의사결정 라운드 조건부 승인 항목 중 보안팀 요구사항(`SAST/SCA/SBOM/서명/이미지 스캔`)의 근거 경로와 승인 조건을 단일 문서로 고정한다.

## 1) 현행 구현 게이트 (저장소 내 확인 가능)

| 게이트 | 구현 근거 | 통과 기준 |
| --- | --- | --- |
| 통합 릴리스 회귀 게이트 | `.github/workflows/security-asset-gates.yml` + `npm run verify` | Build/Typecheck/Test PASS |
| 운영 릴리스 계약 검증 | `.github/workflows/security-asset-gates.yml` + `node scripts/ops/verify_release_contract_round3.mjs` | Round4 공격 이슈 `R4-ATK-01~07` 계약 위반 0건(위반 시 배포 차단) |
| 라이선스 매니페스트 검증 | `.github/workflows/security-asset-gates.yml` + `node scripts/ops/verify_audio_manifest.mjs` | `licenseSpdx/sourceUrl/usageCondition` 누락 0건 |
| 자산 해시 잠금 검증 | `.github/workflows/security-asset-gates.yml` + `node scripts/ops/verify_asset_hash_lock.mjs` | 해시 불일치 0건 |
| 이벤트 스키마 검증 | `.github/workflows/security-asset-gates.yml` + `node scripts/ops/verify_event_schema.mjs` | 감사로그 스키마 불일치 0건 |
| 용량 예산 검증 | `.github/workflows/security-asset-gates.yml` + `node scripts/ops/check_size_budgets.mjs` | 예산 초과 0건 |
| 부하테스트 게이트 | `.github/workflows/security-asset-gates.yml` + `node scripts/ops/verify_load_test_gate.mjs` | 처리 지연/이벤트 폭주/중복 지급 기준 위반 0건 |
| `SCA` 정책 게이트 | `.github/workflows/security-asset-gates.yml` + `npm audit --audit-level=high --omit=dev` | `high/critical` 취약점 0건 |
| `SBOM` 드리프트 게이트 | `.github/workflows/security-asset-gates.yml` + `node scripts/ops/generate_sbom.mjs --check` | `security/sbom-cyclonedx-round3.json` 드리프트 0건 |
| 악성 파일 스캔 | `.github/workflows/security-asset-gates.yml` + `clamscan` | 감염 파일 0건 |

### 1-1) CI 통과 증빙 체크포인트 (최종 사인오프 패키지 첨부)

- 라이선스 매니페스트/해시 검증: GitHub Actions `security-asset-gates` 실행 로그 및 아티팩트
- SBOM 드리프트 검증: `security/sbom-cyclonedx-round3.json` + CI 로그(`generate_sbom.mjs --check`)
- SCA 정책 게이트: `npm audit --audit-level=high --omit=dev` 실행 로그
- 악성 스캔: `clamscan` 로그(워크플로 output)
- 부하테스트 게이트: `ops/loadtest/loadtest-report.json` + CI 로그(`verify_load_test_gate.mjs`)

## 2) 최종 사인오프 잔여 게이트 (조건부 승인 추적)

| 게이트 | 필수 증빙 아티팩트(최종 제출본 첨부) | 승인 조건 |
| --- | --- | --- |
| `SAST` 고도화 | 정적분석 리포트(`SARIF` 또는 동등 형식) | Critical/High 취약점 0건 (`ops` baseline scan 외 추가 증빙) |
| 아티팩트 서명 | 릴리스 산출물 서명 결과 및 검증 로그 | 서명 검증 실패 0건 |
| 이미지 스캔 | 컨테이너 이미지 취약점 스캔 리포트 | 정책 차단 등급 0건 |

## 3) 승인 판정 규칙

1. 1장(현행 구현 게이트) 항목은 릴리스 후보마다 CI PASS가 필수다.
2. 2장(최종 사인오프 필수 게이트) 항목은 최종 의사결정 라운드 문서 패키지에 증빙이 모두 첨부되어야 한다.
3. 2장 항목 중 누락 또는 정책 위반이 1건이라도 있으면 `RR-R3-SECGATE-01`을 `Open (Blocking)`으로 승격한다.

## 4) 연동 문서

- `docs/planning-recheck-submission-round3-combat-audio-coin.md`
- `docs/risk-register.md`
- `.github/workflows/security-asset-gates.yml`
- `security/sbom-cyclonedx-round3.json`
