---
name: review-plan
description: Use when asked to review a saved plan, or whether someone could implement it without more context. Do not use to review code; use review-code.
---

# Plan Review

{{snippet:plan--read}}

## Review

Target zero unresolved material findings. Dispatch a fresh read-only reviewer using the provider rules below. Send only the directory path and this entire brief, including the reporting format.

### Reviewer brief

> Read plan.md and state.md at <path>. Assess whether a fresh engineer can understand the goal, rationale, scope, non-goals, constraints and acceptance checks using the plan and durable code or documents alone. Plans must never reference ephemeral conversations. Verify consequential claims against accessible primary sources. Trace affected paths, reuse compatibility, execution assumptions and criterion coverage.
>
> Report only concrete gaps with plausible consequences. **Blocker** means safe or correct execution cannot proceed without a decision or prerequisite. **Major** means a credible risk of wrong behavior, drift, regression or missed acceptance. Both are material. Omit preferences, theoretical concerns and routine details discoverable during implementation (test names, locators, internal signatures), unless a required contract depends on them. Allow the engineer to choose how to implement. Exclude orchestration metadata, pending approvals and review status unless consequential to the work.
>
> Number each distinct material finding with severity, plan location, supporting evidence (quote and source reference where available), concrete consequence and minimum resolution. Group duplicates. Separate access limitations from defects. An inaccessible source alone proves no defect. Identify any essential missing decision independently. List incidental chat references as editorial cleanup only. If no material findings, say so. End with END REVIEW and the material finding count.

## Capture and verify

Before each CLI run create a private directory outside the repo with `review_dir=$(mktemp -d)`. Append `> "$review_dir/report" 2> "$review_dir/diagnostics"` to each provider command below in the same shell. Keep stdout and diagnostics separate. Wait for completion, check exit status and read the saved report in full, in bounded chunks if necessary. Confirm the end marker and reconcile the count against numbered findings. For a subagent, require the same marker and count and save its full returned report outside the repo. Preserve reports through disposition and give their locations to the caller.

If output is clipped, recover from the saved file. If the source report itself is incomplete, recover missing sections or retry with the next provider. Never infer success from partial output. If recovery fails, report the review as incomplete and identify what remains unverified.

## Address findings

The lead owns edits. Follow manage-plan before editing. Respect read-only requests. Verify each finding against sources. Fix confirmed gaps or dismiss with evidence. Ask only for material user decisions that cannot be resolved independently. Record dispositions and evidence in state.md when edits are allowed, otherwise in the report. Remove incidental conversation references without triggering another review.

Re-review only after material changes to behavior, scope, constraints, feasibility or verification. Use a fresh reviewer with the same brief. Do not repeat for wording, citations, routine clarifications or evidence-backed dismissals. Stop after three completed rounds. At the cap, report remaining material issues with evidence and recommended fixes before further edits. Never require another round solely to reach zero comments.

Report fixes, dismissals with evidence, limitations and unresolved material count. Declare readiness only after a complete review with zero unresolved material findings and no outstanding material re-review.

## Reviewer

{{snippet:review--other-provider}}
