---
name: tracer-bullet
description: Use when implementing new features, building systems, or user says "tracer bullet", "thin slice", or "end-to-end first". Guides vertical-slice delivery over horizontal-layer building.
---

# Tracer Bullet Method

Build a thin end-to-end slice before fleshing out any layer.

## Rules

1. **Vertical first, horizontal later.** Never fully build a layer (UI, API, DB) in isolation.
2. **One useless path end-to-end beats ten half-built layers.**
3. **Tracer = production skeleton, not a prototype.** Keep it. Thicken it.

## Execution

For every task:

1. **Map the full path** — UI → API → service → DB → back.
2. **Punch the smallest hole through all layers.** Dummy data, hardcoded values, no validation, one button/one endpoint/one row.
3. **Prove it runs.** Deploy if possible. Demo it.
4. **Thicken layer by layer** — never block the end-to-end path.

## How to Thicken

- Replace hardcoded data with real reads/writes.
- Add validation one field at a time.
- Add error handling one case at a time.
- Add UI polish after the data flow is real.

## Stop Signs

- You are building a full form before the submit button reaches the DB.
- You are designing a full schema before any data flows end-to-end.
- You are writing tests for isolated layers before one end-to-end test passes.
- Stakeholders see "80% done" on multiple items but nothing works.

## One-Sentence Check

> Can a user click one thing and see one real result travel through the entire system?

If no, you are not tracer-bulleting.
