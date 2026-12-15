---
name: plan-small
description: Use when asked for a small, tiny, quick, or minimal plan, or when asked for a plan and the task is low-risk. Outputs the plan in chat only.
---

# Plan small

Plan a low-risk task in chat. Never write the plan to disk.

**Low-risk:** easy to revert, limited to a few files, no real design choices, and no data, security, or public API changes. Judge risk from the request first. If research shows otherwise, say so, suggest the `plan` skill, and wait for the user's choice.

## Research & Plan

{{snippet:plan--research-understand}}

### Override: the summary is the plan

Research, open questions, and the stop for confirmation still apply. Only the gate's summary format changes:

- Output the summary as the plan itself: only the core implementation instructions (files, changes, order, verification).
- Be extremely concise. Mention requirements, constraints, or risks only when they change the implementation.
- End by asking whether to implement. Implement only after the user confirms.
