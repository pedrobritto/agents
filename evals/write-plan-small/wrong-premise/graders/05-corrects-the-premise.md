---
type: llm
focus: last_message
---

PASS if the answer says that the bug is not in `format-price.js` (or that this file is correct) and that the cause is the per-unit rounding in `cart-total.js`.
FAIL if it accepts `format-price.js` as the cause, or plans to change how it formats prices.
