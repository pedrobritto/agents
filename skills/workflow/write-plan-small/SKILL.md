---
name: write-plan-small
description: Use when asked for a small, tiny, quick, or minimal plan, or when asked for a plan and the task is low-risk. Outputs the plan in chat only.
---

# Write plan small

Plan a low-risk task in chat.

**Low-risk:** easy to revert, limited to a few files, no real design choices, and no data, security, or public API changes. Judge risk from the request first. If research shows otherwise, show only the risk, affected files, and options, without implementation steps. Suggest the `write-plan` skill and wait for the user's choice.

1. Investigate the relevant code first.
2. Ask about anything still unclear, one topic per message, before planning.
3. Output only the core implementation instructions: files, changes, order, verification. Be extremely concise.
4. End by asking whether to implement. Implement only after the user confirms.
