---
name: review-plan
description: Use when asked to review a saved plan, or whether someone could implement it without more context. Do not use to review code; use review-code.
---

# Plan Review

{{snippet:plan--read}}

Review whether a fresh engineer can execute the plan without chat history.

## Review

1. Dispatch a fresh, read-only [reviewer](#reviewer). Prompt contains only the plan directory path and the brief below — no other context.
2. Brief: "Check whether the plan at `<path>` is self-contained: a fresh engineer could execute it without asking questions. Read `plan.md` and `state.md`; read-only verify referenced files/URLs exist and match. Report: a numbered list of ALL problems, each with type (ambiguity, missing information, contradiction, stale reference, open question), plan location, evidence, and what is needed to resolve it. Evidence is the quoted plan text and, for claims about code or sources, the `file:line`, URL, or command output that contradicts it. If none, state `No problems`."
3. Address the findings without asking first. If the user asked not to change the plan, report them and stop instead.

## Address findings

You, not the reviewer, edit the plan. Load `manage-plan` before the first edit.

1. Fix each finding, or dismiss it with evidence that disproves it: quoted source, `file:line`, command output, or user decision. If the plan lacks that evidence, add it.
2. Never guess missing information or make the user's decisions: ask, and wait for the answer.
3. If the plan changed, dispatch a new reviewer with the same brief. Don't mention earlier reviews.

Stop when a review leads to no plan changes, or after 3 reviews.

Never edit the plan after the third: list its issues to the user with their evidence and your recommended fixes, and ask how to proceed.

Finally, report what was fixed, and every dismissal with its evidence.

## Reviewer

{{snippet:review--other-provider}}
