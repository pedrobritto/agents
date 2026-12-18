---
name: write-plan
description: Use when asked to pre-plan, plan, or read/write/update/resume implementation plans. Do not use for small, tiny, quick, minimal, or low-risk plans, unless the user explicitly invokes write-plan; use write-plan-small.
---
# Write plan

Two phases: **pre-plan** (understand the problem) → **plan** (write the implementation plan). Run both unless the user asks for only one. When resuming an existing plan, skip to the matching phase.

Minimize material uncertainty before implementation. Keep the work within explicit scope and non-goals as it proceeds. A fresh engineer should understand the intended outcome, constraints, reasons and proof of success from the plan and durable sources alone.

Include a decision when leaving it open could change accepted behavior, scope, compatibility, safety, feasibility or verification. Omit routine details discoverable during implementation, including test names, locators and internal signatures, unless they form a required contract. When runtime evidence matters, specify what to verify and what result requires escalation.

## Phase 1: Research & Understand 

Before starting, check for an existing plan for this work (see [Managing plans](#managing-plans)). The user may end after this phase without a plan.

{{snippet:plan--research-understand}}

## Phase 2: Write Plan

- Never reference chats, message numbers, option codes or prior turns in plan files. Restate agreed decisions and rationale directly. Cite durable code, tickets and documents for evidence. Summarize essential facts inline if access may vary.
- Preserve essential supplied assets beside the plan under images/ and link relatively. Keep originals intact.
- Resolve material decisions before finalizing. Leave routine discovery to implementation.

### Structure

Adapt headings; include only useful information.

- **Objective:** desired outcome and observable acceptance criteria.
- **Baseline:** dated repository/branch/revision, affected components, relevant versions, current behavior, existing failures, and local changes to preserve.
- **Scope and guardrails:** included/excluded work, non-goals, invariants, risks, permissions, environment prerequisites, and conditions requiring user direction.
- **Execution:** Use stable S.X or S.X.Y headings for ordered vertical slices. Give each a behavioral goal, scope, dependencies and meaningful rollback constraints. Track status and next action in state.md. Apply the TDD cycle below during implementation without repeating a procedural recipe per slice.
- **Verification:** Map every acceptance criterion to an observable check and expected result. Cover material failure paths and regressions. Share common setup and include commands or durable references where useful.
- **Evidence:** findings, source paths/URLs, verification date, chosen approach, rationale. Distinguish observations, assumptions, and user decisions.
- **Deferred work:** numerical stable IDs, reason deferred, impact, revisit trigger/dependencies, and acceptance criteria.

Large or non-trivial changes: split into multiple phases within the single plan file.

### Atomicity

One step, one intention, one reviewable diff. Keep intermediate states usable; record unavoidable coupling. Capture a baseline before changes; validate affected areas per step, then integrated behavior before acceptance.

### Vertical-slice TDD

Plan each slice as this cycle.

{{snippet:tdd--cycle}}

For non-behavioral work where a failing test is inapplicable, record why and specify a before/after verification instead.

### Self-review before dispatch

- Can a fresh engineer recover all essential decisions from durable sources without conversation history?
- Do current behavior, reuse contracts and execution prerequisites support every slice?
- Are boundaries explicit, every criterion verifiable and material risks addressed?
- Remove unnecessary prescriptions. Resolve material gaps before requesting review.

### Gate

Follow the calling workflow's review preference. Otherwise offer independent review. When reviewing, follow review-plan including complete report capture. Require zero unresolved material findings before declaring readiness. Surface incomplete reviews separately.

## Phase 3: Prompt user

Only after the gates above, request implementation approval. Do not implement yet. Output:

```plain
Plan path: {explicit/asbolute/path/to/plan.md} (don't use markdown link sintax: []())
Ready to implement.
```

## Managing plans

{{snippet:plan--management}}