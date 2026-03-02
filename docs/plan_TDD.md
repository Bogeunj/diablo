# TDD 운영 계획 (Round 5)

기준 시각: 2026-03-02  
문서 상태: Active

## 1) 목적

- 전투/드랍/레벨/스킬/저장 복구 로직을 테스트 기반 명세로 고정한다.
- 구현보다 테스트를 먼저 작성하는 Red -> Green -> Refactor 루프를 팀 기본으로 운영한다.
- `make test`(= `mypy + ruff + pytest`)와 `make verify`를 공통 품질 게이트로 사용해 회귀를 줄인다.

## 2) 적용 범위

- 테스트 엔트리: `tests/**` (내부적으로 `qa/game.qa.test.mjs` 브릿지 호출)
- 기본 검증: `make test`
- 빠른 검증: `make test-fast`
- 커버리지 검증: `make test-cov`
- 전체 검증: `make verify`
- 릴리즈 게이트: `make gate-release`
- 출력 플러그인: `pytest-sugar`, `pytest-cov`

## 3) 표준 루프

### 3-1) RED

1. 실패 테스트를 먼저 추가한다.
2. `make test`를 실행해 실패를 확인한다.
3. 실패 메시지가 요구사항과 직접 연결되는지 확인한다.

### 3-2) GREEN

1. 테스트를 통과시키는 최소 구현만 반영한다.
2. `make test`를 다시 실행한다.
3. 신규 테스트 포함 전체 통과를 확인한다.

### 3-3) REFACTOR

1. 중복 제거/구조 정리만 수행한다.
2. `make typecheck`, `make lint`, `make test`, `make verify`를 순서대로 실행한다.
3. 동작 변화가 없음을 확인한다.

## 4) 가드레일

- 실패 테스트를 `skip` 처리하거나 assertion을 약화해 통과시키지 않는다.
- 버그 수정은 재현 테스트를 먼저 추가한 뒤 구현한다.
- 테스트 명세 변경이 없는 PR에서 테스트 완화는 금지한다.

## 5) PR 제출 기준

- RED 실행 근거(실패 로그)가 있다.
- GREEN 실행 근거(통과 로그)가 있다.
- 최종 `make verify` 결과가 있다.
- 필요한 경우 `make gate-release` 실행 결과를 첨부한다.

## 6) 실행 명령 요약

```text
make setup-venv
make install
make help
make test
make test-fast
make test-cov
make test-module_skill
make test-integration_coin
make test-one TEST=tests/economy/test_coin_flow.py::test_coin_flow_cases[coin_flow_sync]
make test-k K='coin_flow'
make verify
make gate-release
```
