---
name: code-guidelines
description: Use when designing, writing, editing, refactoring, or reviewing code.
---

# Code guidelines

Consider `write-jsdocs` when documenting code.

## Before writing

- Read the scoped/related code, trace the flow end to end, and search for every caller of functions you may change.
- For bugs: reproduce → add a regression test → fix the root cause. Prefer one upstream fix over per-caller patches.

## Write Minimal Code

Before you code: user will likely give you a goal or a plan. If missing, ask the user. This will give you necessary context to start coding.

1. Perform a critique review of the request:
   - If a piece of the request is redundant, seems pointless, adds unnecessary complexity, or shouldn't be needed, state each to the user in a ordered list.
   - Each claim should be backed with a detailed **why** and a counter-proposal.
   - The user will decide what to keep and drop and you comply.
   - If any decisions are changed and a plan exists, plan should be updated.

Then, go through the change ladder, in order. Pick the first step that matches a given implementation.

1. Prefer existing code and patterns:
   - If service/helper/pattern/abstraction exist, use it the same way surrounding code does.
2. Prefer platform/framework/standard library:
   - If it solves the problem and no existing code exists.
3. Prefer re-using installed dependencies over installing new dependencies.
   - Exception: if installed dependency has vulnerabilities or complex abstractions/patterns over another dependency, let the user know, but use installed for implementation.
4. Prefer the least amount of lines possible if code is easily readable:
   - The shorter fully working + readable solution is the best solution.
   - If you can delete code as part of solution without changing existing behavior or introducing bugs, do it.

### Principles

- Among equal-size options, choose the one that handles edge cases correctly. Prefer deletion, boring code, and fewer files.
- Avoid unnecessary states, side effects, branches, concepts, and indirection. No unrequested abstractions: single-implementation interfaces, single-product factories, config for constants, or future scaffolding.
- Prefer deep modules: few methods, simple parameters, hidden complexity. Comment known limits of deliberate shortcuts and how to upgrade them.
- Preserve trust-boundary validation, error handling that prevents data loss, security, accessibility, and everything requested.
- Clean up only adjacent code you touch: simplify flow, clarify names, strengthen tests. No broad rewrites.

## Naming and style

- Include units or representation when ambiguous (`timeoutMs`, `createdAtUtc`). No unexplained abbreviations, magic numbers, or type-encoded names.
- Separate distinct blocks with blank lines (e.g., conditionals, declarations, method calls).

## Tests

- Default to test-first; load `tdd`.
- Test observable behavior, not implementation. One behavior per test. Cover critical paths: main behavior, error handling, and conditionals.
- UI queries: user-visible text > `data-testid` > IDs > tag names. Use `waitFor()` for async assertions when supported, never for synchronous checks.
- Mock external boundaries only, not internal hooks, functions, or components. Isolate mocks, storage, cookies, and caches between tests.
- Never remove tests, weaken assertions, or reduce coverage to make checks pass.

## TypeScript

No `any`, casts, or non-null assertions. Use `unknown`, narrowing, and type guards.

## Commits

- Always commit each verified slice or other coherent change as it’s completed.
- Default to conventional commits style.
- For TDD, commit after the tests pass and any refactoring is verified.

## Validation

- Validate your work as you go: run tests, linter, typechecker, anything that gives you quick feedback.
