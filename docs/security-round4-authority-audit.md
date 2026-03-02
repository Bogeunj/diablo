# 인프라보안팀 Round4 서버 권위/감사 로그 정책

기준 시각: 2026-03-02

## 1) 서버 권위 판정 범위 (필수)

- 자동전투 다중 타격 판정: `authorityMode=server`
- 코인 드랍/리클레임 판정: `authorityMode=server`
- 클라이언트는 판정 요청만 수행, 결정값은 서버 서명/ID로 검증

## 2) 스폰 RNG 시드 감사 저장 (위변조 방지)

- 서버가 RNG 시드와 스트림 ID를 발급/관리
- 모든 스폰 배치 단위로 감사 로그 기록
- 감사 로그 해시 체인 필드 필수

필수 이벤트:
- `evt_spawn_seed_audit`
- 필수 payload: `rngSeed`, `rngStreamId`, `spawnBatchId`, `serverAuthority`, `auditHash`, `prevAuditHash`

## 3) 보상(코인) 이벤트 감사 저장 (위변조 방지)

- 코인 드랍/리클레임 판정은 서버 권위
- 드랍/리클레임 이벤트는 감사 해시 체인 필수

필수 이벤트:
- `evt_coin_drop`, `evt_coin_reclaim`
- 필수 payload: `coinValue`, `fieldCoinValue`, `fieldCoinCount`, `serverAuthority`, `decisionId`, `auditHash`, `prevAuditHash`

## 4) 권위 상태 감사 이벤트

- 서버 권위 전환/정책 변경 시 감사 로그 필수

필수 이벤트:
- `evt_authority_state`
- 필수 payload: `domain`, `authorityMode`, `serverDecisionId`, `auditHash`, `prevAuditHash`

## 5) 서명 번들 + 체크섬 검증

- 사운드/UI/밸런스 리소스는 서명 번들로 고정
- CI/CD에서 서명 검증 및 체크섬 불일치 차단

연동 파일:
- `security/signed-bundle-manifest.json`
- `security/signed-bundle-public.pem`
- `scripts/ops/verify_signed_bundle.mjs`
- `.github/workflows/security-asset-gates.yml`
