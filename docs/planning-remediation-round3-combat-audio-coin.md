# 기획 보완 실행안 (Round 3 v2: 레벨 격차 · 음향 · 공격 이펙트 · 코인/동기화)

기준 시각: 2026-03-01  
문서 상태: 개발팀 보류 해소용 실행 기준선 (Planning)

## 0) 리뷰 재개 잠금 원칙 (기획 확정)

- 본 라운드는 전 항목 보완 완료 전까지 리뷰를 재개하지 않는다.
- 아래 `R3-*` 차단 항목 중 하나라도 `Open (Blocking)`이면 통합 재검토 제출을 진행하지 않는다.
- 기획팀의 완료 기준은 "요구사항/우선순위/증빙 형식/책임/기한" 고정이며, 구현 승인 기준은 별도 증빙으로 판정한다.

## 1) 미해결 검토 항목 즉시 반영 범위

- 저레벨 처치 불가/사망 루프 해소: 레벨 격차 보정 + 부활 완충 + 성장 루프 복구
- 스킬트리 누적 레벨 표기/사용성 개선: 선행 포함 누적 Lv 표기 + 탐색/판단 UX 개선
- 완전 무료 오픈소스 음향: 라이선스 증빙(SPDX/출처/사용조건) + 이벤트 연동
- 스킬트리 단계별 유니크 공격 이펙트: 동적 교체 + 고유성 가이드 + 성능 가드
- 적 처치 코인 드랍/사망 시 코인 회수/누적 코인 처리: 서버 기준 실시간 동기화 + `레벨 보정/코인 흐름` 사용자 UI 비노출
- 운영/보안/QA 승인 조건: 공통 로그 스키마, 대시보드/알림, CI 게이트, 감사로그/이상탐지, 런북

## 2) 검토 항목 -> 요구사항 ID 매핑

| 팀 | 요구사항 ID | 보완 내용 | 승인 판정 기준 |
| --- | --- | --- | --- |
| 개발 | `R3-BAL-*`, `R3-ST-*`, `R3-COIN-*`, `R3-FX-*`, `R3-SYNC-*` | 저레벨 최소 처치, 스킬트리 누적 Lv 계산/표시, 스킬별 유니크 이펙트, 코인 루프 + 서버 동기화 | 10분 자동전투 성장 루프 복구 + 스킬트리 누적 표기 정합 + 동기화 오차 허용치 이내 |
| 디자인 | `R3-HUD-*`, `R3-ST-UX-*`, `R3-FX-*`, `R3-COIN-UX-*` | 보정/코인흐름 사용자 UI 비노출, 스킬트리 정보구조 재배치, 스킬 단계별 실루엣/색/피드백 차별화, 부활 직후 가속 피드백과 코인 드랍/회수 연출 | 모바일(360x800) 가독성 + 비노출 + 스킬트리 탐색성 검증 PASS |
| QA | `R3-QA-*` | 부활 반복/장시간 방치 재현, 음향 중복재생 오류, 이펙트 성능 회귀, 코인 동기화 검증 | 자동화/수동 체크리스트 PASS, Critical 0건 |
| 운영 | `R3-OPS-*` | 공통 이벤트 스키마, 실시간 지표/알림, 원격설정/즉시 롤백, 런북 | 대시보드 지표 수집 성공률 99%+ 및 임계치 알림 동작 |
| 보안 | `R3-SEC-*` | SPDX/출처/해시 고정, 무결성/악성 스캔 CI 게이트, 성능·용량 예산 검증 | 릴리스 파이프라인 게이트 전부 PASS |

## 3) 즉시 수정 대상 (CRITICAL/HIGH 우선)

| ID | 우선순위 | 현재 문제 | 즉시 조치 |
| --- | --- | --- | --- |
| `R3-BAL-01` | High | 적 레벨 산식 과상승으로 저레벨 사망 루프 | 플레이어 기준 클램프 + 사망 연속 완충(피티) |
| `R3-BAL-02` | High | 부활 직후 재사망 반복 | 중앙 상단 부활 고정 + 8초 부활 보호 + 부활 직후 이동 가속(보정 수치 UI 비노출) |
| `R3-ST-01` | High | 스킬트리 노드 레벨이 선행 포함 누적값으로 표기되지 않음 | 선행 노드 포함 `누적 Lv current/max` 계산/표시 강제 |
| `R3-ST-02` | High | 스킬트리 정보구조가 비직관적(진행 맥락/가독성 부족) | 트리별 진행 요약 + 요구조건 칩 + 현재/다음 투자 포커스 UI 재배치 |
| `R3-COIN-01` | High | 즉시 적립 구조로 드랍/회수 루프 부재 | 코인 엔티티 분리 + 사망 시 `soul_reclaim` 강제 |
| `R3-FX-01` | High | 스킬별 이펙트 체감 부족 | 스킬 단계별 유니크 VFX/SFX 동적 매핑 |
| `R3-SYNC-01` | High | 코인 동기화/보정 상태 노출로 UX 혼선 + 조작 리스크 | 서버 권위(Authoritative) 코인 원장 + 실시간 동기화 + 사용자 UI 비노출 |
| `R3-SEC-01` | Critical | 무료 자산 공급망 검증 절차 부재 | SPDX/해시/무결성/악성 스캔 CI 필수 게이트 |
| `R3-OPS-01` | High | 운영 관측 지표/알림 미고정 | 공통 이벤트 스키마 + 실시간 대시보드/임계치 알림 |

## 4) 전투 밸런스/성장 루프 규격 (`R3-BAL-*`)

### 4-1. 적 레벨 스케일

```text
waveTerm = floor(wave * 0.28)
playerTerm = floor(level * 0.72)
deathRelief = min(deathStreak * 2, 6)
rawEnemyLevel = waveTerm + playerTerm - deathRelief

enemyLevelMin = max(1, level - 2)
enemyLevelMax = level + 4 + floor(wave / 25)
enemyLevel = clamp(rawEnemyLevel, enemyLevelMin, enemyLevelMax)
```

- 몬스터 스탯:
  - `hp = floor((82 + enemyLevel * 26) * hpMult)`
  - `damage = floor(6 + enemyLevel * 1.35)`
  - `attackInterval = clamp(1.45 - enemyLevel * 0.007, 0.9, 1.45)`

### 4-2. 사망 루프 완충

- 상태값:
  - `deathStreak`
  - `respawnGraceTimer`
- 규칙:
  1. 사망 시 `deathStreak += 1`, `respawnGraceTimer = 8.0`
  2. 부활 위치는 항상 아레나 중앙 상단(`x = arenaWidth * 0.5`, `y = arenaHeight * 0.18`)으로 고정
  3. 보호 중: 받는 피해 `-15%`, 주는 피해 `+20%`, 이동속도 `+25%`(초기 2.5초), 이후 보호 종료까지 `+10%`
  4. 첫 처치 성공 시 `deathStreak = max(0, deathStreak - 2)`
  5. `deathStreak >= 3` 구간은 EXP `+20%` (레벨업 1회 시 해제)

### 4-3. 보정 로직 비노출 규격 (`R3-HUD-01`)

- 원칙:
  - 레벨 보정 상태(`ASSISTED/NORMAL`)와 보정 계수는 사용자 HUD/툴팁에 노출하지 않는다.
  - 보정 계산은 서버 권한 경계에서 처리하고, 클라이언트는 최종 결과치(피해/경험치/속도)만 적용한다.
- 사용자 피드백:
  - 허용: `부활 보호 파동`, `부활 직후 가속 잔상`, `피격/처치 반응` 같은 전투 연출.
  - 금지: 보정 상태명, 보정 수치, 성장 유도 라벨, 코인 동기화 상태 라벨.

### 4-4. 진행 보장 KPI

- L1~L5, 10분 방치 기준:
  - 영구 사망 루프 0회
  - 최소 1개 스킬 해금 상태 도달
  - `killCount >= deathCount * 0.75`

### 4-5. 스킬트리 누적 레벨/UX 규격 (`R3-ST-*`)

- 누적 레벨 계산식:
  - `cumulativeCurrent = ownLevel + sum(upstream learned levels)`
  - `cumulativeMax = ownMax + sum(upstream max levels)`
  - 예시: 선행 `5/5` 달성 후 후속 노드 `3/3`이면 노출은 `누적 Lv 8/8`으로 표기
- 노드 표기 규칙:
  - 1행: `누적 Lv x/y`(항상 선행 포함)
  - 2행: `노드 Lv a/b`(자기 노드 전용)
  - 3행: 요구조건 칩(`요구 레벨`, `SP`, `Gold`, 선행 노드 조건)
- UX 재배치 규칙:
  - 트리 요약 바(트리별 진행률/활성 노드 수) 상단 고정
  - 현재 투자 추천 노드 1개 강조(글로우/외곽선), 나머지 후보는 보조 강조
  - 모바일 폭(360~412)에서 텍스트 잘림/겹침 0건, 탭 2회 이내로 투자 가능
  - 연결선 대비를 강화해 `선행 -> 후속` 진행 방향을 즉시 파악 가능해야 함

## 5) 스킬 단계별 유니크 공격 이펙트 (`R3-FX-*`)

| 스킬 ID | 트리거 | VFX 실루엣/색 | SFX 키 | 단계 증가 반영 |
| --- | --- | --- | --- | --- |
| `precise_strike` | 치명타 | 백색 십자 플래시 | `sfx_crit_ping` | 강도/지속 증가 |
| `twin_slash` | 기본 공격 | 청백 이중 아크 | `sfx_slash_dual` | 잔상 길이 증가 |
| `murder_focus` | 명중 | 암적색 임팩트 링 | `sfx_hit_heavy` | 파티클 수 증가 |
| `shadow_dance` | 회피 성공 | 청보라 분신 잔상 | `sfx_dodge_soft` | 분신 개수 증가 |
| `venom_edge` | 중독 부여 | 녹색 독 파열 | `sfx_poison_pop` | 반경 증가 |
| `executioner` | 체력 30% 이하 타격 | 적색 절단선 | `sfx_execute_cut` | 선 두께 증가 |
| `ambush` | 치명타 | 흑색 스파이크 | `sfx_ambush_stab` | 스파이크 개수 증가 |
| `blood_harvest` | 코인/아이템 흡수 | 적갈색 와류 | `sfx_harvest_pull` | 흡수 반경 표시 강화 |
| `killer_instinct` | 전투 상시 | 황적 박동 링 | `sfx_instinct_pulse` | 박동 주기 단축 |
| `phantom_rush` | 처치 후 버프 | 전방 돌진 잔광 | `sfx_rush_trigger` | 궤적 길이 증가 |

- 동적 매핑 규칙:
  - `skillStage` 기준으로 `fxKey = <skillId>_s<stage>`
  - 스킬 단계 상승 시 다음 타격부터 새 `fxKey` 즉시 적용
  - 공격 판정은 회전 검 궤적에 닿은 대상 전원에 동시 적용(단일 타겟 제한 금지)
  - 스킬트리별(암살/그림자/독살/광폭/수확) 블레이드 색/궤적/히트 리액션을 분리
- 저사양(FX low):
  - 파티클 수 `-40% ~ -60%`
  - 핵심 실루엣(아크/링/절단선)은 유지

## 6) 음향 소싱/연동/표기 규격 (`R3-AUD-*`, `R3-SEC-*`)

### 6-1. 소스 후보 (완전 무료 우선)

1. Kenney - Impact Sounds (CC0): https://kenney.nl/assets/impact-sounds
2. Kenney - RPG Audio (CC0): https://kenney.nl/assets/rpg-audio
3. Kenney - Interface Sounds (CC0): https://kenney.nl/assets/interface-sounds
4. Lentikula - Basic Spell Impacts (CC0): https://lentikula.itch.io/freecc0-basic-spell-impacts-sfx
5. CC0 기준 문서: https://creativecommons.org/publicdomain/zero/1.0/deed

### 6-2. 이벤트 연동 최소 세트

- `combat_hit`, `combat_crit`, `enemy_die`, `coin_drop`, `coin_reclaim`, `level_up`, `skill_unlock`
- 중복재생 보호:
  - 동일 키 80ms 이내 재트리거는 1회로 합치기
  - 동시 재생 채널 상한 `8`

### 6-3. UI 필수 항목

- 옵션: `Master`, `SFX`, `Mute`
- 라이선스 표기:
  - 설정 패널 하단에 `Audio Licenses (CC0)` 링크 제공
  - 파일/출처/SPDX 식별자 표를 노출

### 6-4. 자산 인벤토리 명세

- 파일: `docs/assets-audio-license-ledger-round3.md` (신규 작성 대상)
- 필수 컬럼:
  - `assetId`, `sourceUrl`, `licenseSpdx`, `usageCondition`, `downloadedAt`, `sha256`

## 7) 코인 드랍/사망 회수/누적 코인 + 서버 동기화 (`R3-COIN-*`, `R3-SYNC-*`)

### 7-1. 드랍/회수 루프

- 처치 시 즉시 골드 적립 금지, 코인 엔티티 생성 후 픽업 시 적립
- 코인 엔티티 필드:
  - `coinId`, `x`, `y`, `vx`, `vy`, `value`, `bornAt`, `ttl`
- 사망 시 `soul_reclaim` 타임라인:
  1. 필드 코인 전체 자석화(0.0s)
  2. 금색 궤적 + 원형 파동(0.0~1.2s)
  3. 회수 완료 후 합산 적립/플로팅 텍스트(<=1.2s)

### 7-2. 서버 권위 동기화

- 원장 기준:
  - 서버가 `goldBalance`, `pendingCoinValue`, `coinEvents[]`의 단일 소스
- 클라이언트 규칙:
  - 드랍/회수는 즉시 연출 가능하나 최종 수치는 서버 ACK 반영
  - 2초 이상 ACK 지연 시 사용자 HUD에는 표시하지 않고 내부 telemetry에만 `syncing` 상태 기록
- 충돌 처리:
  - 서버 수치 우선 적용
  - 로컬 예측치와 차이가 있으면 `coin_reconcile` 이벤트로 보정 로그 기록

### 7-3. 사용자 노출 최소 표시

- 사용자 HUD:
  - `누적 코인` (`goldBalance`)만 표시
- 내부 전용 상태(비노출):
  - `필드 코인` (`pendingCoinValue`)
  - `동기화 상태` (`synced | syncing | degraded`)

## 8) 공통 이벤트 로그 스키마/대시보드/알림 (`R3-OPS-*`)

### 8-1. 공통 이벤트 스키마 v2

- 필수 필드:
  - `ts`, `sessionId`, `playerIdHash`, `eventName`, `schemaVersion`, `buildVersion`, `severity`, `payload`
- 핵심 이벤트:
  - `evt_balance_adjust_applied`
  - `evt_respawn_grace_start`
  - `evt_skill_fx_triggered`
  - `evt_sfx_played`
  - `evt_coin_drop`
  - `evt_coin_reclaim`
  - `evt_coin_reconcile`

### 8-2. 운영 대시보드 지표

| 지표 | 정의 | Warning | Critical |
| --- | --- | --- | --- |
| 저레벨 처치율 | `L1~L5 kill / encounter` | < 35% (15분) | < 20% (10분) |
| 부활 후 생존시간 | respawn 후 생존 sec P50 | < 18s | < 10s |
| 스킬 단계별 FX 호출 성공률 | `fx_trigger_ok / fx_trigger_all` | < 98.5% | < 97.0% |
| 코인 수급 오차율 | `abs(server-local)/server` | > 0.5% | > 1.0% |
| 사운드 중복재생 오류율 | dedupe 실패율 | > 0.8% | > 1.5% |
| FPS P50 | 렌더링 성능 | < 45 | < 30 |

### 8-3. 임계치 초과 자동 조치

1. `Critical` 5분 지속: 원격설정으로 FX 품질 `low` 강제
2. 코인 오차 `Critical`: 드랍 빈도 보정 비활성 + 감사로그 상세 모드
3. 저레벨 처치율 `Critical`: 밸런스 보정 계수(`deathReliefCap`) 상향

## 9) 보안/공급망/CI 게이트 (`R3-SEC-*`)

### 9-1. 필수 증빙

- SPDX 식별자, 출처 URL, 사용조건, 다운로드 날짜
- 파일 SHA-256 고정(`hash-lock`)
- 자산 무결성 검증 로그
- 악성 파일 스캔 결과(엔진/시그니처 버전 포함)

### 9-2. CI 필수 게이트 순서

1. `license_manifest_check` (SPDX/출처 누락 시 실패)
2. `asset_hash_verify` (해시 불일치 시 실패)
3. `asset_malware_scan` (감염 의심 시 실패)
4. `perf_budget_check` (FPS/CPU/메모리 기준 이탈 시 실패)
5. `bundle_budget_check` (번들 증가 허용치 초과 시 실패)
6. `coin_audit_schema_check` (감사로그 스키마 불일치 시 실패)

### 9-3. 감사로그/이상탐지

- 감사로그 이벤트:
  - `audit_coin_drop`, `audit_coin_reclaim`, `audit_coin_adjust`
- 이상탐지 룰:
  - 5분 창에서 `coin_adjust` 빈도 급증(평균 대비 3배)
  - 동일 세션의 회수 실패율 10% 초과
- 이상탐지 발생 시:
  - 카나리 전환 중단
  - 이전 안정 빌드 즉시 롤백 후보로 승격

## 10) 원격설정/카나리/즉시 롤백 (`R3-OPS-ROLLBACK-*`)

- 원격설정 키:
  - `balance.deathReliefCap`
  - `fx.qualityMode`
  - `coin.dropMultiplier`
  - `sfx.enableDedup`
- 카나리:
  - 10% -> 30% -> 100% 단계 승격
  - 각 단계 30분 관측 후 승격
- 즉시 롤백 조건:
  - 코인 오차율 Critical 10분 이상
  - 부활 후 생존시간 Critical 10분 이상
  - 악성 스캔/무결성 실패 1건 이상

## 11) QA 인수 기준 (`R3-QA-*`)

### 11-1. 자동화 필수

- `AC-R3-BAL-01`: 600초 시뮬레이션에서 `killCount > deathCount`
- `AC-R3-BAL-02`: 적 레벨 P95 <= `playerLevel + 4`
- `AC-R3-AUD-01`: 이벤트별 SFX 재생 성공률 >= 99%
- `AC-R3-AUD-02`: 동일 SFX 중복재생 dedupe 실패율 < 1%
- `AC-R3-ST-01`: 누적 레벨 표시가 선행 포함 계산식과 100% 일치
- `AC-R3-ST-02`: 스킬트리 상호작용에서 잘못된 잠금/해금 상태 표기 0건
- `AC-R3-FX-01`: 스킬 10종 `fxKey` 단계 전환 성공률 99%+
- `AC-R3-COIN-01`: 드랍 코인 합계 == 처치 보상
- `AC-R3-COIN-02`: 사망 후 1.5초 내 필드 코인 100% 회수
- `AC-R3-SYNC-01`: 서버/클라 코인 오차율 <= 0.5%
- `AC-R3-SAVE-01`: 저장/복구 후 `goldBalance`, `coins[]`, `deathStreak` 동일

### 11-2. 수동 필수

- 부활 반복(최소 20회) 중 성장 루프 단절 없음
- 장시간 방치(2h/6h)에서 FPS/메모리 회귀 기준 충족
- 모바일 360x800/390x844에서 HUD 가독성 확인 + `레벨 보정/코인 흐름/동기화` 상태 라벨 비노출 검증
- 모바일 360x800/390x844에서 스킬트리 누적 Lv 표기/포커스 이동/투자 완료 경로가 2탭 이내로 동작하는지 검증
- 코인 드랍 -> 사망 회수 -> 누적 반영까지 연출과 수치 일치 확인

## 12) 팀별 제출 산출물/완료 기준

| 팀 | 필수 산출물 | 완료 기준 |
| --- | --- | --- |
| 개발 | 밸런스/스킬트리/코인/동기화/FX 구현 PR + 서버 동기화 명세 + 비노출 처리 증빙 | `R3-BAL-*`, `R3-ST-*`, `R3-COIN-*`, `R3-SYNC-*` 자동화 PASS + UI 비노출 점검 PASS |
| 디자인 | 스킬트리 IA/누적 Lv 표기 가이드 + 스킬별 유니크 이펙트 가이드 + 부활 가속 피드백 가이드 + 비노출 검증 시안 | 스킬 단계 구분성 + 스킬트리 탐색성 + 비노출 UX 테스트 PASS |
| 사운드 | SFX 매핑표 + 옵션 정책 + 라이선스 표기 화면 | `R3-AUD-*` 오류 재현 0건 |
| 보안 | SPDX 원장 + 해시 잠금 + CI 스캔 로그 | `R3-SEC-*` 게이트 100% PASS |
| 운영 | 대시보드 URL + 임계치 알림 정책 + 롤백 런북 | 알림/롤백 모의훈련 1회 PASS |
| QA | 자동화 리포트 + 수동 체크리스트 + 성능 회귀표 | Critical 0, High 0 |

## 13) Definition of Done (승인 전환 조건)

- High/Critical(`R3-BAL-01`, `R3-BAL-02`, `R3-ST-01`, `R3-ST-02`, `R3-COIN-01`, `R3-FX-01`, `R3-SYNC-01`, `R3-SEC-01`, `R3-OPS-01`) 0건
- 저레벨 구간 성장 루프 단절 재현 불가
- 코인 드랍/회수/누적 수치가 서버 기준으로 일치
- 스킬 단계별 VFX/SFX 고유성 + 성능 가드 충족
- 스킬트리 누적 Lv 표기(선행 포함)와 정보구조 UX 기준 충족
- 무료 자산 라이선스/해시/무결성/악성 스캔 증빙 제출 완료
- 운영 대시보드/임계치 알림/원격설정/롤백 런북 동작 증빙 완료

## 14) 순차 실행 체크리스트 1번 처리 결과 (기획팀)

체크리스트 원문: "기획팀 결론 보완 즉시 착수, 전 항목 완료 전 리뷰 재개 금지"

| 항목 ID | 문제 요약 | 수정 요구사항 | 담당자 | 완료기한 (KST, UTC+09:00) | 선행 의존성 | 검증 증빙 | 상태 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `PLN-R3-01` | 기획 기준이 분산되어 팀별 해석 편차 발생 | R3 요구사항/우선순위/게이트/증빙 형식 단일 문서로 고정 | 세이지(기획) | 2026-03-01 23:30 | 없음 | 본 문서 섹션 1~13, `docs/planning-recheck-submission-round3-combat-audio-coin.md` | Done |
| `PLN-R3-02` | 저레벨 처치 불가/사망 루프 지속 | `R3-BAL-01`, `R3-BAL-02`, `R3-HUD-01` 구현 및 회귀 PASS | 아리아(개발), 픽셀(디자인), 호크(QA) | 2026-03-03 18:00 | `PLN-R3-01` | `AC-R3-BAL-*`, 보정/코인흐름 UI 비노출 회귀 로그 | In Progress |
| `PLN-R3-03` | 무료 음향 라이선스/공급망 검증 누락 위험 | `R3-AUD-01`, `R3-SEC-01` 충족, SPDX/해시/악성스캔 CI PASS | 볼트S(보안), 아리아(개발), 아틀라스(운영) | 2026-03-03 18:00 | `PLN-R3-01` | `docs/audio-assets-spdx-round3.md`, `docs/assets-audio-license-ledger-round3.md`, CI 로그 | In Progress |
| `PLN-R3-04` | 스킬 단계별 타격 이펙트 차별성 부족 | `R3-FX-01` 유니크 VFX/SFX 동적 적용 + 성능 가드 충족 | 픽셀(디자인), 아리아(개발), 호크(QA) | 2026-03-04 12:00 | `PLN-R3-01` | `AC-R3-FX-01`, FX 성능 회귀표 | In Progress |
| `PLN-R3-05` | 코인 드랍/사망 회수/동기화 체계 미완성 | `R3-COIN-01`, `R3-SYNC-01` 구현 및 서버 기준 오차 <= 0.5% | 아리아(개발), 아틀라스(운영), 호크(QA) | 2026-03-04 18:00 | `PLN-R3-01` | `AC-R3-COIN-*`, `AC-R3-SYNC-01`, 운영 대시보드 로그 | In Progress |
| `PLN-R3-06` | 실시간 관측/알림/롤백 체계 미완성 | `R3-OPS-01` 승인, 알림/원격설정/롤백 모의훈련 PASS | 아틀라스(운영), 호크(QA), 아리아(개발) | 2026-03-04 18:00 | `PLN-R3-01` | `docs/operations-round3-observability.md`, 런북 실행 로그 | In Progress |

리뷰 재개 조건:

1. `PLN-R3-02`~`PLN-R3-06` 전부 `Done`
2. `R3-*` 차단 리스크 `Open (Blocking)` 0건
3. 팀별 증빙 경로와 수치 기준 불일치 0건
