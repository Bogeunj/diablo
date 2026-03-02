from __future__ import annotations

import pytest

from tests._node_bridge import run_qa_title

pytestmark = [pytest.mark.nodeqa, pytest.mark.unit]


CASES = [
    pytest.param(
        "skill unlock boundaries: prereq, max cap, point deduction",
        id="skill_unlock_boundaries",
    ),
    pytest.param(
        "skill branch effect values: extended tree stats apply exact coefficients",
        id="skill_branch_effect_values",
    ),
    pytest.param(
        "skill tree schema: all planned branches and advanced nodes exist",
        id="skill_tree_schema",
    ),
    pytest.param(
        "skill attack FX uniqueness: tree-stage contexts resolve to distinct effect kinds",
        id="skill_fx_uniqueness",
    ),
    pytest.param(
        "[CRITICAL] skill unlock schema must include level/currency costs",
        id="critical_skill_unlock_costs",
        marks=pytest.mark.integration,
    ),
]


@pytest.mark.parametrize("title", CASES)
def test_skill_tree_contract_cases(title: str) -> None:
    run_qa_title(title)
