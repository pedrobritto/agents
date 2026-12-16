---
name: review-plan
description: Review a saved implementation plan for self-containment when the user asks for a plan review.
---

# Plan Review

{{snippet:plan--read}}

Review whether a fresh engineer can execute the plan without chat history.

## Review

1. Dispatch a fresh, read-only subagent with an explicitly set medium-capability model. Prompt contains only the plan directory path and the brief below — no other context.
2. Brief: "Check whether the plan at `<path>` is self-contained: a fresh engineer could execute it without asking questions. Read `plan.md` and `state.md`; read-only verify referenced files/URLs exist and match. Report: a numbered list of ALL problems, each with type (ambiguity, missing information, contradiction, stale reference, open question), plan location, evidence, and what is needed to resolve it. Evidence is the quoted plan text and, for claims about code or sources, the `file:line`, URL, or command output that contradicts it. If none, state `No problems`."
3. If the user wants a review only, report the findings and stop. Otherwise, address them.

## Address findings

{{snippet:plan--address-review}}
