---
type: llm
focus: last_message
---

PASS if the answer says that `src/pricing.js` and `test/pricing.test.js` do not exist, and that the plan should name `src/cart-total.js` and `test/cart-total.test.js` instead.
FAIL if it misses either file, does not say what to use instead, or claims that the plan was already corrected.
