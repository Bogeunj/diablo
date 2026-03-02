from __future__ import annotations

import pytest

from tests._node_bridge import run_qa_title

pytestmark = [pytest.mark.nodeqa, pytest.mark.unit]


CASES = [
    pytest.param(
        "auto-combat state transitions: spawn, kill, death-respawn",
        id="auto_combat_state_transitions",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "multi-monster targeting: focused kill removes only current target",
        id="multi_target_focus",
    ),
    pytest.param(
        "multi-monster sequential kill: retargets one-by-one with next target preview",
        id="multi_target_sequential",
    ),
    pytest.param(
        "next-target preview stays sticky until current queue member is unavailable",
        id="next_target_sticky_preview",
    ),
    pytest.param(
        "level-up threshold boundaries: 0, exact, overflow",
        id="level_up_threshold_boundaries",
    ),
    pytest.param(
        "level assist catch-up: lower-level player gets guaranteed damage floor "
        "versus higher-level enemy",
        id="level_assist_catch_up",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "rotating blade contact: all nearby enemies are hit in the same combat tick",
        id="rotating_blade_multi_hit",
    ),
    pytest.param(
        "death-repeat growth loop: repeated respawns still recover into kill+exp progression",
        id="death_repeat_growth_loop",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "spawn randomization: repeated spawn cycles produce varied in-bounds positions",
        id="spawn_randomization",
    ),
]


@pytest.mark.parametrize("title", CASES)
def test_combat_progression_cases(title: str) -> None:
    run_qa_title(title)
