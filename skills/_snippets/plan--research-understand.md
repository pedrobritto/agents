Goal: Consolidate a precise understanding of the problem.

- Establish requirements, constraints, guardrails, scope and non-goals, acceptance criteria and risks from primary sources.
- Trace each distinct affected path end to end, including relevant branches, side effects, failure and cleanup. Check current code against tests and docs. Record only evidence consequential to the plan.
- For each proposed reuse, compare inputs, outputs, assumptions, errors and side effects with the new use and existing callers. Decide reuse, adaptation or exclusion and explain meaningful gaps.
- Check applicable local and CI entry points, build, dependencies, access, data, concurrency and baseline failures. Distinguish verified facts from runtime checks. Do not claim unrun checks passed.
- Resolve uncertainties from evidence first. Ask one question at a time only for material decisions requiring user direction. Use a tool for asking questions if available. State when none remain.

### Gate

When no material questions remain, write to output (not file system) a minimal yet complete summary of the problem understanding, organized by the items above.

Then stop and wait for user confirmation.
