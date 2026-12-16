---
name: review-code
description: Independently review code changes against a written plan without editing files.
---
# Code Review

Review a diff's code quality and its intent against a written plan. 

## Diff

{{snippet:git--branch-diff}}

## Review

1. If you were dispatched as the reviewer, review directly; don't dispatch another agent. Otherwise, dispatch a fresh, read-only subagent as the reviewer, with an explicitly set medium-capability model.
2. Read the plan file first, then the diff, then any code needed for context.

For reading plans, check the managing-plans skill.

Report findings in order of severity, each with file:line and one
sentence on why it matters:

1. Plan violations: decisions ignored, constraints broken, steps missing.
2. Behavior changes that are not in the plan.
3. Bugs and unhandled edge cases.
4. 

   Overcomplicated logic that can be simplified.
5. Missing or weak tests for the changed behavior.
6. Security concerns.

Use Bash only for read-only commands and for running tests. Do not edit
files, and do not run git commands that change state.

If you find nothing significant, say so in one line. Do not pad the
report with style nitpicks.