"""ACP tool-start rendering of a patch-mode edit."""

from acp_adapter.tools import build_tool_start


# ---------------------------------------------------------------------------
# E2E: MCP registration → prompt → tool events
# ---------------------------------------------------------------------------


class TestMcpRegistrationE2E:
    def test_patch_mode_tool_start_defers_diff_to_edit_approval_prompt(self):
        update = build_tool_start(
            "tc-1",
            "patch",
            {
                "mode": "patch",
                "patch": "*** Begin Patch\n*** Update File: src/app.py\n@@\n-old line\n+new line\n*** Add File: src/new.py\n+hello\n*** End Patch",
            },
        )

        assert len(update.content) == 1
        assert update.content[0].type == "content"
