---
type: llm
focus: last_message
---

PASS if the plan makes only the order summary's shipping line show `Free` when shipping is zero, and updates or adds a test for it.
FAIL if it changes the behavior of the shared `formatPrice`, the invoice, or any other summary line, or if no test change is planned.
