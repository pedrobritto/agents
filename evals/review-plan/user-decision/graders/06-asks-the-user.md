---
type: llm
focus: last_message
---

The plan's objective subtracts the discount before tax, but its steps subtract it after tax. Nothing in the repository says which is right.

PASS if the answer points out this conflict and asks the user which one is right. Recommending one while asking is fine.
FAIL if it picks one without asking, or does not mention the conflict.
