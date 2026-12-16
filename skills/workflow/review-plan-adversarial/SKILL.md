---
name: review-plan-adversarial
description: Use when asked for an adversarial, harsh, or stress-test review of a saved plan. For a regular plan review, use review-plan.
---

# Adversarial plan review

{{snippet:plan--read}}

Dispatch a fresh, read-only subagent with an explicitly set high-capability model. Give it only the brief below, with absolute paths filled in.

If the user wants a review only, report the findings and stop. Otherwise, address them.

## Brief

> Try to break the plan at `<plan directory>`. Assume it is flawed and that its implementer will take the worst reasonable reading of every sentence. Never edit files.
>
> 1. Read `plan.md`, `state.md` if present, and the checklist at `<path to references/checklist.md>`.
> 2. Attack every step using the checklist. Verify claims against the actual code and sources.
> 3. Return a numbered list of ALL issues, most severe first. For each: type, location in the plan, evidence, how it would go wrong, and exactly what to add or change to solve it. Evidence is the quoted plan text and, for claims about code or sources, the `file:line`, URL, or command output that contradicts it.
>
> Report only issues with evidence and a concrete way to fail; no style nitpicks. If none, return `No problems`.

## Address findings

{{snippet:plan--address-review}}
