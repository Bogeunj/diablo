#!/bin/sh
set -eu

VENV_DIR="${1:-.venv}"
PYTHON_BIN="${PYTHON_BIN:-python3}"
PARENT_DIR="$(dirname "$VENV_DIR")"

if [ ! -d "$PARENT_DIR" ]; then
  printf '%s\n' "Parent directory does not exist: $PARENT_DIR" >&2
  exit 1
fi

if [ -x "$VENV_DIR/bin/python" ]; then
  printf '%s\n' "Using existing virtual environment: $VENV_DIR"
else
  printf '%s\n' "Creating virtual environment: $VENV_DIR"
  "$PYTHON_BIN" -m venv "$VENV_DIR"
fi

"$VENV_DIR/bin/python" -m pip --version >/dev/null
