VENV_DIR ?= .venv
PYTHON ?= python3
VENV_PY := $(VENV_DIR)/bin/python
SETUP_VENV_SCRIPT := scripts/dev/setup_venv.sh
TOOLCHAIN := scripts/dev/run_toolchain.py

PYTEST := $(VENV_PY) -m pytest
MYPY := $(VENV_PY) -m mypy
RUFF := $(VENV_PY) -m ruff
PIP := $(VENV_PY) -m pip

PYTEST_PRETTY_OPTS := -o addopts="--strict-markers --color=yes"
PYTEST_EXTRA_OPTS ?=

MODULE_state := tests/state/test_state_persistence.py
MODULE_combat := tests/combat/test_combat_progression.py
MODULE_skill := tests/skills/test_skill_tree_contract.py
MODULE_coin := tests/economy/test_coin_flow.py
MODULE_audio := tests/audio/test_audio_hud_contract.py
MODULE_stability := tests/perf/test_stability_regression.py

INTEGRATION_state := $(MODULE_state)
INTEGRATION_progression := $(MODULE_combat) $(MODULE_skill)
INTEGRATION_coin := $(MODULE_coin)
INTEGRATION_audio := $(MODULE_audio)
INTEGRATION_fx := $(MODULE_stability)
INTEGRATION_soak := $(MODULE_stability)

.PHONY: help help-tests setup setup-venv install build \
	test test-all test-fast test-suite test-cov \
	test-module_state test-module_combat test-module_skill test-module_coin test-module_audio test-module_stability \
	test-integration_all test-integration_state test-integration_progression test-integration_coin test-integration_audio test-integration_fx test-integration_soak \
	test-one test-k typecheck lint check refactor-check verify \
	serve monitor \
	gate-contract gate-assets gate-signed-bundle gate-sbom gate-license gate-sca gate-loadtest gate-release release

help:
	@printf "프로젝트 테스트 타깃 (GNU make 기본 도움말은 'make --help')\n"
	@printf "  make help                      이 도움말 출력\n"
	@printf "  make test                      typecheck + lint + 전체 테스트 (최종 게이트)\n"
	@printf "  make test-all                  make test 별칭\n"
	@printf "  make test-fast                 전체 테스트 fail-fast 실행\n"
	@printf "  make test-suite                전체 테스트만 실행(pytest tests)\n"
	@printf "\n"
	@printf "  make test-module_state         저장/복구/검증 테스트\n"
	@printf "  make test-module_combat        전투/타게팅/성장 루프 테스트\n"
	@printf "  make test-module_skill         스킬 해금/스키마/이펙트 테스트\n"
	@printf "  make test-module_coin          코인 드랍/회수/동기화 테스트\n"
	@printf "  make test-module_audio         오디오/HUD/텔레메트리 테스트\n"
	@printf "  make test-module_stability     스트레스/soak/프레임모드 테스트\n"
	@printf "\n"
	@printf "  make test-integration_all      integration 마커 전체 테스트\n"
	@printf "  make test-integration_state    저장/브리지 통합 테스트\n"
	@printf "  make test-integration_progression 성장/전투 통합 테스트\n"
	@printf "  make test-integration_coin     코인 흐름 통합 테스트\n"
	@printf "  make test-integration_audio    오디오 피드백 통합 테스트\n"
	@printf "  make test-integration_fx       FX 안정성 통합 테스트\n"
	@printf "  make test-integration_soak     soak 통합 테스트\n"
	@printf "\n"
	@printf "  make test-one TEST=...         단일 테스트 node id 실행\n"
	@printf "  make test-k K=...              -k 필터 실행\n"
	@printf "  make typecheck                 mypy 실행\n"
	@printf "  make lint                      ruff 실행\n"
	@printf "  make test-cov                  커버리지 포함 전체 테스트\n"
	@printf "  make check                     make test와 동일(별칭)\n"
	@printf "  make refactor-check            make test 별칭(하위호환)\n"
	@printf "  make help-tests                타깃별 포함 테스트 파일 목록(상세)\n"

help-tests:
	@printf "기능별 모듈 타깃:\n"
	@printf "  test-module_state        -> $(MODULE_state)\n"
	@printf "  test-module_combat       -> $(MODULE_combat)\n"
	@printf "  test-module_skill        -> $(MODULE_skill)\n"
	@printf "  test-module_coin         -> $(MODULE_coin)\n"
	@printf "  test-module_audio        -> $(MODULE_audio)\n"
	@printf "  test-module_stability    -> $(MODULE_stability)\n"
	@printf "\n"
	@printf "통합 타깃:\n"
	@printf "  test-integration_all       -> marker=integration\n"
	@printf "  test-integration_state     -> $(INTEGRATION_state)\n"
	@printf "  test-integration_progression -> $(INTEGRATION_progression)\n"
	@printf "  test-integration_coin      -> $(INTEGRATION_coin)\n"
	@printf "  test-integration_audio     -> $(INTEGRATION_audio)\n"
	@printf "  test-integration_fx        -> $(INTEGRATION_fx)\n"
	@printf "  test-integration_soak      -> $(INTEGRATION_soak) + marker=slow\n"

setup: setup-venv

setup-venv:
	@PYTHON_BIN="$(PYTHON)" sh "$(SETUP_VENV_SCRIPT)" "$(VENV_DIR)"

install: setup-venv
	$(PIP) install -U pip
	$(PIP) install -r requirements-dev.txt
	npm ci

build:
	npm run build

test:
	$(MAKE) check

test-all: test

test-fast:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) tests -x --maxfail=1

test-suite:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) tests

test-module_state:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) $(MODULE_state)

test-module_combat:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) $(MODULE_combat)

test-module_skill:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) $(MODULE_skill)

test-module_coin:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) $(MODULE_coin)

test-module_audio:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) $(MODULE_audio)

test-module_stability:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) $(MODULE_stability)

test-integration_all:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) -m "integration"

test-integration_state:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) -m "integration" $(INTEGRATION_state)

test-integration_progression:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) -m "integration" $(INTEGRATION_progression)

test-integration_coin:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) -m "integration" $(INTEGRATION_coin)

test-integration_audio:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) -m "integration" $(INTEGRATION_audio)

test-integration_fx:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) -m "integration" $(INTEGRATION_fx)

test-integration_soak:
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) -m "integration and slow" $(INTEGRATION_soak)

test-one:
	@if [ -z "$(TEST)" ]; then printf "Usage: make test-one TEST=tests/path/to/test_file.py::test_name\n"; exit 1; fi
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) "$(TEST)"

test-k:
	@if [ -z "$(K)" ]; then printf "Usage: make test-k K=<expr>\n"; exit 1; fi
	$(PYTEST) $(PYTEST_PRETTY_OPTS) $(PYTEST_EXTRA_OPTS) -k "$(K)"

typecheck:
	$(MYPY)

lint:
	$(RUFF) check scripts/dev tests

test-cov:
	$(PYTEST) $(PYTEST_EXTRA_OPTS) tests --cov=tests --cov-report=term-missing --cov-report=xml

check: typecheck lint test-suite

refactor-check: test

verify: build check

serve: setup-venv
	@$(VENV_PY) -m http.server 5173

monitor: setup-venv
	@[ -n "$(MONITOR_INPUT)" ] || { printf '%s\n' "Usage: make monitor MONITOR_INPUT=./tmp/events.ndjson [MONITOR_WINDOW_MIN=15]"; exit 2; }
	@$(VENV_PY) "$(TOOLCHAIN)" monitor --input "$(MONITOR_INPUT)" --window-min "$(or $(MONITOR_WINDOW_MIN),15)"

gate-contract: setup-venv
	@$(VENV_PY) "$(TOOLCHAIN)" gate-contract

gate-assets: setup-venv
	@$(VENV_PY) "$(TOOLCHAIN)" gate-assets

gate-signed-bundle: setup-venv
	@$(VENV_PY) "$(TOOLCHAIN)" gate-signed-bundle

gate-sbom: setup-venv
	@$(VENV_PY) "$(TOOLCHAIN)" gate-sbom

gate-license: setup-venv
	@$(VENV_PY) "$(TOOLCHAIN)" gate-license

gate-sca: setup-venv
	@$(VENV_PY) "$(TOOLCHAIN)" gate-sca

gate-loadtest: setup-venv
	@$(VENV_PY) "$(TOOLCHAIN)" gate-loadtest

gate-release: setup-venv
	@$(VENV_PY) "$(TOOLCHAIN)" gate-release

release: gate-release
