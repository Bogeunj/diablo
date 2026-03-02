from __future__ import annotations

import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
QA_FILE = "qa/game.qa.test.mjs"
TIMEOUT_SEC = 360


def run_qa_title(title: str) -> None:
    pattern = f"^{re.escape(title)}$"
    command = ["node", "--test", f"--test-name-pattern={pattern}", QA_FILE]
    try:
        completed = subprocess.run(
            command,
            cwd=ROOT,
            capture_output=True,
            text=True,
            timeout=TIMEOUT_SEC,
            check=False,
        )
    except subprocess.TimeoutExpired as exc:
        raise AssertionError(f"Node QA case timed out after {TIMEOUT_SEC}s: {title}") from exc

    if completed.returncode == 0:
        return

    message = [
        f"Node QA case failed: {title}",
        "stdout:",
        completed.stdout.strip(),
        "stderr:",
        completed.stderr.strip(),
    ]
    raise AssertionError("\n".join(message))
