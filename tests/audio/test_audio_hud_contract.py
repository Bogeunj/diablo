from __future__ import annotations

import pytest

from tests._node_bridge import run_qa_title

pytestmark = [pytest.mark.nodeqa, pytest.mark.unit]


CASES = [
    pytest.param(
        "juice triggers: hit/kill/drop/level-up/targetSwap counters and bridge events are emitted",
        id="juice_triggers",
    ),
    pytest.param(
        "audio playback: per-key channel pool rotates for duplicate plays and emits telemetry",
        id="audio_channel_pool_rotation",
    ),
    pytest.param(
        "audio playback error path: runtime exception reports error telemetry",
        id="audio_error_path",
    ),
    pytest.param(
        "audio license evidence: SPDX manifest covers every runtime audio key",
        id="audio_spdx_coverage",
    ),
    pytest.param(
        "combat hit feedback: impact cue, floating damage text, and hit telemetry stay aligned",
        id="combat_hit_feedback_alignment",
        marks=pytest.mark.integration,
    ),
    pytest.param(
        "[CRITICAL] HUD exposes coin flow labels but keeps internal-only mechanics hidden",
        id="critical_hud_exposure_policy",
        marks=pytest.mark.integration,
    ),
]


@pytest.mark.parametrize("title", CASES)
def test_audio_hud_contract_cases(title: str) -> None:
    run_qa_title(title)
