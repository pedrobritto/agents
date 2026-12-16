---
name: tdd
description: Use when building features or fixing bugs test-first (TDD, red-green-refactor), or when adding tests alongside code changes.
---

# TDD

Test rules: `coding-guidelines` Tests. Examples: [tests.md](tests.md). Mocking: [mocking.md](mocking.md).

## Vertical slices only

{{snippet:tdd--cycle}}

Each test uses what the last cycle taught.

```
WRONG: RED test1..test5 → GREEN impl1..impl5
RIGHT: test1→impl1, test2→impl2, …
```

## 1. Plan, before any code

- Use the project's domain glossary and ADRs when present.
- Propose interface changes ([testable design](interface-design.md)) and a prioritized list of behaviors to test: critical paths and complex logic, not every edge case.
- Get user approval.

## 2. Run the cycle

- Start with one end-to-end tracer bullet: map the path through every layer, then build the thinnest version that really runs. Hardcoded data is fine. Keep it as production code; later cycles replace stubs, then add validation and error handling.
- Green: don't anticipate future tests.
- Refactor only when green; run tests after each step. Candidates: [refactoring.md](refactoring.md).
