---
name: planning
description: Use when asked to pre-plan, plan, or read/write/update/resume implementation plans.
---

# Planning

Two phases: **pre-plan** (understand the problem) → **plan** (write the implementation plan). Run both unless the user asks for only one. When resuming an existing plan, skip to the matching phase.

The plan should be extremely concise while retaining all relevant information.

## Phase 1: Understanding and Research

Consolidate a precise understanding of the problem before planning.

- Before starting, check for an existing plan for this work (see [Managing plans](#managing-plans)).
- Investigate context, code, and primary sources; verify consequential assumptions.
- Ask ALL open questions in layered batches until these are strict and explicit:
  - requirements;
  - constraints;
  - guardrails;
  - scope and non-goals;
  - acceptance criteria;
  - risks.
- No open questions? State it.

### Gate

Write to output (not file system) a minimal yet complete summary of the problem understanding, organized by the items above. Then **stop and wait for user confirmation**. The user may end here without a plan.

Never jump to implementation.

## Phase 2: Write Plan

- Write self-contained plans for an engineer resuming without requiring ANY chat history: ALL required context — file names, decisions, etc. — so a fresh agent can start without asking questions. Include only information needed to decide, execute, verify, revert, or resume. Summarize essential findings inline; links support context.
- Include relevant photos uploaded in the chat as plan references. Move them into an `images/` directory beside the plan file, and link each from the plan using a relative path with enough context to explain its relevance. Preserve the original files if they cannot be moved; copy them instead. If an uploaded photo is inaccessible, identify it and ask the user to provide it again.
- Label unresolved questions rather than inventing certainty. Don't write a plan with open questions.
- Use extremely specific language.

### Structure

Adapt headings; include only useful information.

- **Objective:** desired outcome and observable acceptance criteria.
- **Baseline:** dated repository/branch/revision, affected components, relevant versions, current behavior, existing failures, and local changes to preserve.
- **Scope and guardrails:** included/excluded work, non-goals, invariants, risks, permissions, environment prerequisites, and conditions requiring user direction.
- **Execution:** ordered vertical slices with numerical stable IDs, status, dependencies, and next action. Each slice states observable behavior, bounded files/components, red–green–refactor steps, validation commands with working directory and expected results, and rollback with dependencies or irreversible limits. Use `S.X.Y` as headings, where S is constant, X is the step number, Y is optional substep number.
- **Evidence:** findings, source paths/URLs, verification date, chosen approach, rationale. Distinguish observations, assumptions, and user decisions.
- **Deferred work:** numerical stable IDs, reason deferred, impact, revisit trigger/dependencies, and acceptance criteria.

Large or non-trivial changes: split into multiple phases within the single plan file.

### Atomicity

One step, one intention, one reviewable diff. Keep intermediate states usable; record unavoidable coupling. Capture a baseline before changes; validate affected areas per step, then integrated behavior before acceptance.

### Vertical-slice TDD

Plan one behavior through its required layers at a time:

1. **Red:** write a behavior test first; run it and confirm the expected failure.
2. **Green:** implement only enough to pass; rerun the test.
3. **Refactor:** polish structure and naming without changing behavior; keep tests green.

Finish this cycle before the next slice. Never batch all tests, then all implementation, then all cleanup. For non-behavioral work where a failing test is inapplicable, record why and specify a before/after verification instead.

### Gate

Offer user to review the plan: "Should I request an agentic plan review?"

- If yes: read and execute /review-plan skill.
- Otherwise, continue.

## Phase 3: Prompt user

Do not jump to execution. Output:

```plain
Plan path: {explicit/asbolute/path/to/plan.md} (don't use markdown link sintax: []())
Ready to implement.
```

## Other

Use the /managing-plans skill before reading/creating/updating plans.
