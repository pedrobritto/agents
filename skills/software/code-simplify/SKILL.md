---
name: code-simplify
description: Use when asked to simplify or clean up code. Use when you identify unnecessarily complex code.
---

# Code Simplify

## Overview

Simplify code by reducing complexity. The goal is code that is easier to read, understand, modify, and debug.

Every simplification must pass following test: "Would a new team member understand this faster than the original?"

## Principles

### 1. Preserve Behavior Exactly

Don't change what the code does — only how it expresses it. All inputs, outputs, side effects, error behavior, and edge cases must remain identical. If you're not sure a simplification preserves behavior, don't make it.

```
ASK BEFORE EVERY CHANGE:
→ Does this produce the same output for every input?
→ Does this maintain the same error behavior?
→ Does this preserve the same side effects and ordering?
→ Do all existing tests still pass without modification?
```

### 2. Follow Project Conventions

Simplification means making code more consistent with the codebase, not imposing external preferences. Before simplifying:

```
1. Read CLAUDE.md / project conventions
2. Study how neighboring code handles similar patterns
3. Match the project's style for:
   - Import ordering and module system
   - Function declaration style
   - Naming conventions
   - Error handling patterns
   - Type annotation depth
```

Simplification that breaks project consistency is churn.

### 3. Prefer Clarity Over Cleverness

Simplify code structure by:

- Reducing unnecessary complexity and nesting
- Eliminating redundant code and abstractions
- Improving readability through clear variable and function names
- Consolidating related logic
- Removing unnecessary comments that describe obvious code
- IMPORTANT: Avoid nested ternary operators - prefer switch statements or if/else chains for multiple conditions
- Choose clarity over brevity - explicit code is often better than overly compact code

### 4. Maintain Balance

Simplification has a failure mode: over-simplification. Watch for these traps:

- **Inlining too aggressively** — removing a helper that gave a concept a name makes the call site harder to read
- **Combining unrelated logic** — two simple functions merged into one complex function is not simpler
- **Removing "unnecessary" abstraction** — some abstractions exist for extensibility or testability, not complexity
- **Optimizing for line count** — fewer lines is not the goal; easier comprehension is

### 5. Your Scope

Refine diff of HEAD vs origin/base branch by default. User may override scope.

## Process

### Step 1: Understand before editing

Before changing or removing anything, understand why it exists.

```
BEFORE SIMPLIFYING, ANSWER:
- What is this code's responsibility?
- What calls it? What does it call?
- What are the edge cases and error paths?
- Are there tests that define the expected behavior?
- Why might it have been written this way? (Performance? Platform constraint? Historical reason?)
- Check git blame: what was the original context for this code?
```

If you can't answer these, you're not ready to simplify. Read more context first.

### Step 2: Identify Simplification Opportunities

Scan for these patterns — each one is a concrete signal, not a vague smell:

**Structural complexity:**

| Pattern                    | Signal                             | Simplification                                            |
| -------------------------- | ---------------------------------- | --------------------------------------------------------- |
| Deep nesting (3+ levels)   | Hard to follow control flow        | Extract conditions into guard clauses or helper functions |
| Long functions (50+ lines) | Multiple responsibilities          | Split into focused functions with descriptive names       |
| Nested ternaries           | Requires mental stack to parse     | Replace with if/else chains, switch, or lookup objects    |
| Boolean parameter flags    | `doThing(true, false, true)`       | Replace with options objects or separate functions        |
| Repeated conditionals      | Same `if` check in multiple places | Extract to a well-named predicate function                |

**Naming and readability:**

| Pattern                    | Signal                                         | Simplification                                                           |
| -------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------ |
| Generic names              | `data`, `result`, `temp`, `val`, `item`        | Rename to describe the content: `userProfile`, `validationErrors`        |
| Abbreviated names          | `usr`, `cfg`, `btn`, `evt`                     | Use full words unless the abbreviation is universal (`id`, `url`, `api`) |
| Misleading names           | Function named `get` that also mutates state   | Rename to reflect actual behavior                                        |
| Comments explaining "what" | `// increment counter` above `count++`         | Delete the comment — the code is clear enough                            |
| Comments explaining "why"  | `// Retry because the API is flaky under load` | Keep these — they carry intent the code can't express                    |

**Redundancy:**

| Pattern                   | Signal                                                       | Simplification                                            |
| ------------------------- | ------------------------------------------------------------ | --------------------------------------------------------- |
| Duplicated logic          | Same 5+ lines in multiple places                             | Extract to a shared function                              |
| Dead code                 | Unreachable branches, unused variables, commented-out blocks | Remove (after confirming it's truly dead)                 |
| Unnecessary abstractions  | Wrapper that adds no value                                   | Inline the wrapper, call the underlying function directly |
| Over-engineered patterns  | Factory-for-a-factory, strategy-with-one-strategy            | Replace with the simple direct approach                   |
| Redundant type assertions | Casting to a type that's already inferred                    | Remove the assertion                                      |

### Step 3: Apply Changes Incrementally

Make one simplification at a time. Run tests after each change. **Submit refactoring changes separately from feature or bug fix changes.** A PR that refactors and adds a feature is two PRs — split them.

```
FOR EACH SIMPLIFICATION:
1. Make the change
2. Run the test suite
3. If tests pass → commit (or continue to next simplification)
4. If tests fail → revert and reconsider
```

Avoid batching multiple simplifications into a single untested change. If something breaks, you need to know which simplification caused it.

### Step 4: Verify the Result

After all simplifications, step back and evaluate the whole:

```
COMPARE BEFORE AND AFTER:
- Is the simplified version genuinely easier to understand?
- Did you introduce any new patterns inconsistent with the codebase?
- Is the diff clean and reviewable?
- Would a teammate approve this change?
```

If the "simplified" version is harder to understand or review, revert. Not every simplification attempt succeeds.
