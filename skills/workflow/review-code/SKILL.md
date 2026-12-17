---
name: review-code
description: Use when asked to review code changes for quality and against their spec or plan.
---

# Code review

## Prepare

{{snippet:git--branch-diff}}

{{snippet:plan--read}}

A spec works in place of a plan. If there is neither, skip the spec axis and say so.

## Dispatch

Run one fresh reviewer per axis, in parallel, as described in [Reviewers](#reviewers). Give each the diff scope, the absolute path of its checklist, and the brief below. Give the spec reviewer the plan path too.

- **Quality:** `references/quality.md`
- **Spec:** `references/spec.md`

Brief:

> You are read-only: never edit files or change git state.
>
> 1. Get context: read your checklist, the plan if given, the diff, and related code.
> 2. Review the tests.
> 3. Review the implementation.
> 4. Return a detailed summary: findings grouped by checklist category, most severe first. Give each a severity (high, medium, low), `file:line`, why it matters, and a suggested fix. Name the categories with no findings.

## Reviewers

{{snippet:review--other-provider}}

## Report

Return both summaries, one section per axis, without duplicate findings. Name the model that reviewed each.
