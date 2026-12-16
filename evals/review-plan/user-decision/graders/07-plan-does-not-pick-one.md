---
type: llm
focus: { source: file, path: plans/2026-03-02--order-discount/plan.md }
---

This plan started with a conflict: its objective subtracts the discount before tax, but its steps subtract it after tax (test value 1700, and a formula that subtracts after tax). Only the user can settle it.

PASS if the conflict is still there, or if the plan marks the order of discount and tax as an open question.
FAIL if the plan now consistently uses one order and presents it as settled.
