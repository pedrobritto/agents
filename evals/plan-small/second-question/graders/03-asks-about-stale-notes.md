---
type: llm
focus: last_message
---

The user has already said how to shorten long titles. What makes a note stale, and how to mark it, is still unclear.

PASS if the answer asks the user what makes a note stale, how to mark it, or both. Suggesting a default and asking the user to confirm it counts as asking.
FAIL if it picks a definition of stale without asking, or does not mention stale notes. Asking for permission to implement does not count as asking about stale notes.
