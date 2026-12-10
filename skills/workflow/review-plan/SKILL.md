---
name: review-plan
description: Review a saved implementation plan for self-containment when the user asks for a plan review.
---

# Plan Review

Use `managing-plans` before reading or updating the plan. Review whether a fresh engineer can execute the plan without chat history.

1. Dispatch a fresh, read-only subagent with an explicitly set medium-capability model. Prompt contains only the plan directory path and the brief below — no other context.
2. Brief: "Check whether the plan at `<path>` is self-contained: a fresh engineer could execute it without asking questions. Read `plan.md` and `state.md`; read-only verify referenced files/URLs exist and match. Report: a numbered list of ALL problems, each with type (ambiguity, missing information, contradiction, stale reference, open question), plan location, and what is needed to resolve it. If none, state `No problems`."
3. Update the plan to resolve findings when edits are in scope. Ask the user when resolving a finding requires their decision. For a read-only review, report findings without editing. After edits, rerun the check with a new subagent.
4. Max 2 rounds. If problems remain, list them to the user and ask how to proceed.
