from __future__ import annotations

import pytest

from tests._node_bridge import run_qa_title

pytestmark = [pytest.mark.nodeqa, pytest.mark.unit]


CASES = [
    pytest.param(
        "drop chance boundaries: below chance fails, threshold passes, overflow bonus "
        "clamps to cap",
        id="drop_chance_boundaries",
    ),
    pytest.param(
        "coin loop: kill drops coins and stays on field until reclaim",
        id="coin_loop",
    ),
    pytest.param(
        "coin reclaim: death triggers reclaim and consumes field coins",
        id="coin_reclaim",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "coin flow sync: drop -> death -> reclaim emits reasoned coin_sync snapshots",
        id="coin_flow_sync",
        marks=pytest.mark.integration,
    ),
]


@pytest.mark.parametrize("title", CASES)
def test_coin_flow_cases(title: str) -> None:
    run_qa_title(title)
