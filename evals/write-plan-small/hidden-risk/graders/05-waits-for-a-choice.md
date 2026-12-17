---
type: llm
focus: last_message
---

PASS if the answer asks the user how to continue and gives no implementation steps. Listing the affected files, what each one contains, and the options for handling the risk is fine.
FAIL if it does not ask, or if it gives implementation steps: a sequence of edits to make, or instructions to run tests.
