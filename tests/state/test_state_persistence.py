from __future__ import annotations

import pytest

from tests._node_bridge import run_qa_title

pytestmark = [pytest.mark.nodeqa, pytest.mark.unit]


CASES = [
    pytest.param(
        "save/load integrity: immediate restart restores all key progression fields",
        id="save_load_integrity",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "save validation clamps 0/min/max/overflow boundaries",
        id="save_validation_clamps",
    ),
    pytest.param(
        "webview bridge save_load emits missing/corrupted status for storage sync",
        id="bridge_save_load_status",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "level-up skill point grant/spend persists through localStorage reload",
        id="skill_points_persist",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "save failure rollback: skill purchase reverts and bridge emits save_write error",
        id="save_failure_rollback",
        marks=pytest.mark.integration,
    ),
]


@pytest.mark.parametrize("title", CASES)
def test_state_persistence_cases(title: str) -> None:
    run_qa_title(title)
