from __future__ import annotations

import pytest

from tests._node_bridge import run_qa_title

pytestmark = [pytest.mark.nodeqa, pytest.mark.unit]


CASES = [
    pytest.param(
        "effect stress regression: sustained multi-hit combat keeps tick budget and bounded "
        "FX queues",
        id="fx_stress_regression",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "2-hour idle soak: tick stability and memory growth budget",
        id="idle_soak_two_hour",
        marks=[pytest.mark.integration, pytest.mark.slow],
    ),
    pytest.param(
        "fx mode is fixed to normal even under sustained frame drop",
        id="fx_mode_fixed_normal",
        marks=pytest.mark.integration,
    ),
]


@pytest.mark.parametrize("title", CASES)
def test_stability_regression_cases(title: str) -> None:
    run_qa_title(title)
