#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from collections.abc import Sequence
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_TEST_FILE = "qa/game.qa.test.mjs"
FAST_SKIP_PATTERN = "2-hour idle soak|effect stress regression"


def run(command: Sequence[str]) -> int:
    print(f"+ {' '.join(command)}", flush=True)
    completed = subprocess.run(command, cwd=ROOT, check=False)
    return int(completed.returncode)


def package_scripts() -> dict[str, str]:
    package_path = ROOT / "package.json"
    if not package_path.exists():
        return {}
    data = json.loads(package_path.read_text(encoding="utf-8"))
    scripts = data.get("scripts")
    if isinstance(scripts, dict):
        return {str(k): str(v) for k, v in scripts.items()}
    return {}


def has_script(scripts: dict[str, str], name: str) -> bool:
    return name in scripts


def npm_run(name: str) -> int:
    return run(("npm", "run", name))


def install() -> int:
    lock = ROOT / "package-lock.json"
    if lock.exists():
        return run(("npm", "ci"))
    return run(("npm", "install"))


def build(scripts: dict[str, str]) -> int:
    if not has_script(scripts, "build"):
        print("Missing package script: build", file=sys.stderr)
        return 2
    return npm_run("build")


def typecheck(scripts: dict[str, str]) -> int:
    if has_script(scripts, "typecheck"):
        return npm_run("typecheck")
    print("Missing package script: typecheck", file=sys.stderr)
    return 2


def test(scripts: dict[str, str]) -> int:
    if has_script(scripts, "test"):
        return run(("npm", "test"))
    return run(("node", "--test", DEFAULT_TEST_FILE))


def test_suite(scripts: dict[str, str], test_target: str | None = None) -> int:
    target = test_target or DEFAULT_TEST_FILE
    if target == DEFAULT_TEST_FILE and has_script(scripts, "test"):
        return run(("npm", "test"))
    return run(("node", "--test", target))


def test_fast(test_target: str | None = None, skip_pattern: str = FAST_SKIP_PATTERN) -> int:
    target = test_target or DEFAULT_TEST_FILE
    return run((
        "node",
        "--test",
        f"--test-skip-pattern={skip_pattern}",
        target,
    ))


def test_one(scripts: dict[str, str], test_target: str) -> int:
    if has_script(scripts, "test-one"):
        return run(("npm", "run", "test-one", "--", test_target))
    return run(("node", "--test", test_target))


def test_k(scripts: dict[str, str], pattern: str, test_target: str | None) -> int:
    if has_script(scripts, "test-k"):
        command = ["npm", "run", "test-k", "--", pattern]
        if test_target:
            command.append(test_target)
        return run(tuple(command))
    target = test_target or DEFAULT_TEST_FILE
    return run((
        "node",
        "--test",
        f"--test-name-pattern={pattern}",
        target,
    ))


def test_cov(scripts: dict[str, str]) -> int:
    if has_script(scripts, "test:cov"):
        return npm_run("test:cov")
    return run((
        "node",
        "--test",
        "--experimental-test-coverage",
        DEFAULT_TEST_FILE,
    ))


def verify(scripts: dict[str, str]) -> int:
    if has_script(scripts, "verify"):
        return npm_run("verify")
    for action in (build, typecheck, test):
        code = action(scripts)
        if code != 0:
            return code
    return 0


def lint(scripts: dict[str, str]) -> int:
    if has_script(scripts, "lint"):
        return npm_run("lint")
    game_check = run(("node", "--check", "game.js"))
    if game_check != 0:
        return game_check
    return run(("node", "--check", DEFAULT_TEST_FILE))


def check(scripts: dict[str, str]) -> int:
    for action in (typecheck, lint):
        code = action(scripts)
        if code != 0:
            return code
    return test_suite(scripts)


def gate(scripts: dict[str, str], script_name: str) -> int:
    if not has_script(scripts, script_name):
        print(f"Missing package script: {script_name}", file=sys.stderr)
        return 2
    return npm_run(script_name)


def monitor(input_path: str, window_min: str) -> int:
    return run((
        "node",
        "scripts/ops/ops_round3_monitor.mjs",
        "--input",
        input_path,
        "--window-min",
        window_min,
    ))


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Runs repo toolchain commands through Python venv")
    subparsers = parser.add_subparsers(dest="command", required=True)
    subparsers.add_parser("install")
    subparsers.add_parser("build")
    subparsers.add_parser("typecheck")
    subparsers.add_parser("lint")
    subparsers.add_parser("check")
    subparsers.add_parser("test")
    subparsers.add_parser("test-cov")
    subparsers.add_parser("verify")
    subparsers.add_parser("gate-contract")
    subparsers.add_parser("gate-assets")
    subparsers.add_parser("gate-signed-bundle")
    subparsers.add_parser("gate-sbom")
    subparsers.add_parser("gate-license")
    subparsers.add_parser("gate-sca")
    subparsers.add_parser("gate-loadtest")
    subparsers.add_parser("gate-release")
    subparsers.add_parser("release")

    monitor_parser = subparsers.add_parser("monitor")
    monitor_parser.add_argument("--input", required=True)
    monitor_parser.add_argument("--window-min", default="15")

    test_one_parser = subparsers.add_parser("test-one")
    test_one_parser.add_argument("--test", required=True)

    test_k_parser = subparsers.add_parser("test-k")
    test_k_parser.add_argument("--pattern", required=True)
    test_k_parser.add_argument("--test")

    test_suite_parser = subparsers.add_parser("test-suite")
    test_suite_parser.add_argument("--test")

    test_fast_parser = subparsers.add_parser("test-fast")
    test_fast_parser.add_argument("--test")
    test_fast_parser.add_argument("--skip-pattern", default=FAST_SKIP_PATTERN)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    scripts = package_scripts()

    if args.command == "install":
        return install()
    if args.command == "build":
        return build(scripts)
    if args.command == "typecheck":
        return typecheck(scripts)
    if args.command == "lint":
        return lint(scripts)
    if args.command == "check":
        return check(scripts)
    if args.command == "test":
        return test(scripts)
    if args.command == "test-cov":
        return test_cov(scripts)
    if args.command == "test-suite":
        return test_suite(scripts, args.test)
    if args.command == "test-fast":
        return test_fast(args.test, args.skip_pattern)
    if args.command == "test-one":
        return test_one(scripts, args.test)
    if args.command == "test-k":
        return test_k(scripts, args.pattern, args.test)
    if args.command == "verify":
        return verify(scripts)
    if args.command == "gate-contract":
        return gate(scripts, "ops:gate:contract")
    if args.command == "gate-assets":
        return gate(scripts, "ops:gate:assets")
    if args.command == "gate-signed-bundle":
        return gate(scripts, "ops:gate:signed-bundle")
    if args.command == "gate-sbom":
        return gate(scripts, "ops:gate:sbom")
    if args.command == "gate-license":
        return gate(scripts, "ops:gate:license")
    if args.command == "gate-sca":
        return gate(scripts, "ops:gate:sca")
    if args.command == "gate-loadtest":
        return gate(scripts, "ops:gate:loadtest")
    if args.command in {"gate-release", "release"}:
        return gate(scripts, "ops:gate:release")
    if args.command == "monitor":
        return monitor(args.input, args.window_min)
    print(f"Unknown command: {args.command}", file=sys.stderr)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
