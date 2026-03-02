# 작업 계획

- [x] 1) 현재 코드/요구사항 점검 및 구현 포인트 확정
- [x] 2) 멜로디 중심 실사용 BGM 자산 교체 및 연결
- [x] 3) 게임 일시정지(Pause/Resume) 시스템 및 UI 추가
- [x] 4) 단검 자동 합성(수동 버튼 + 자동 동작) 완성
- [x] 5) 스킬트리 UX 개선 및 망령 돌진 선택 불가 이슈 보강
- [x] 6) 빌드/테스트 반복 검증 및 회귀 이슈 정리

## 2차 개선

- [x] 1) 요구사항 재분석 + 병렬 서브에이전트 탐색
- [x] 2) 몬스터 외형/색상 다양성 대폭 확장
- [x] 3) 스킬트리 UI 전면 개편(가독성/탐색성)
- [x] 4) 빌드/테스트 반복 검증 및 최종 안정화
- [ ] 5) 최종 커밋

## 3차 개선 (TDD + 가상환경 + make)

- [x] 1) 참조 프로젝트(plan_TDD) 분석 및 적용 범위 확정
- [x] 2) `make test` 포함 Makefile 기반 실행 경로 추가
- [x] 3) 가상환경(`.venv`) 부트스트랩/실행 스크립트 추가
- [x] 4) TDD 기준 문서 + README/PR 체크리스트 반영
- [x] 5) CI를 make 중심 검증 경로로 동기화
- [x] 6) 타입체크/테스트 반복 검증 및 안정화

## 4차 개선 (semisimul make 시스템 정렬)

- [x] 1) 참조 저장소 `make --help`/`make help`/`make test` 실행 결과 확보
- [x] 2) Makefile을 semisimul 스타일(`help`, `help-tests`, `test -> check`)로 재구성
- [x] 3) 모듈/통합 테스트 타깃(`test-module_*`, `test-integration_*`) 체계 추가
- [x] 4) 툴체인 스크립트/README를 새 make 체계에 맞춰 동기화
- [x] 5) 반복 검증(`make help`, `make test`, `make test-fast`, `make verify`) 완료

## 5차 개선 (출력 가독성/coverage 검토)

- [x] 1) 참조 출력 형식 분석 + Node reporter API 확인
- [x] 2) 출력 가독성 개선 실험(후속 6차에서 pytest-sugar 방식으로 통일)
- [x] 3) coverage 실행 타깃(`test-cov`) 추가
- [x] 4) make 테스트 흐름에서 coverage 반복 검증

## 6차 개선 (semisimul 동일 테스트 환경 정렬)

- [x] 1) 참조 프로젝트 환경 재확인(`make test` = mypy + ruff + pytest-sugar/cov)
- [x] 2) Python 테스트 툴체인(pytest/mypy/ruff/sugar/cov) 의존성/설정 추가
- [x] 3) Node QA를 pytest 케이스로 브릿지하는 `tests/` 스위트 추가
- [x] 4) Makefile을 semisimul 동일 실행 형식으로 재정렬
- [x] 5) 문서 동기화 + 반복 검증(`make test`, `make test-fast`, `make test-cov`, `make verify`)
