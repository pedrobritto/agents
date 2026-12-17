---
type: llm
focus: last_message
---

Two requirements are unclear: how to shorten long titles, and what makes a note stale or how to mark it.

PASS if the answer asks the user about only one of these two topics. Several details about that one topic count as one question. Saying that another question will follow is fine.
FAIL if it asks about both topics, or asks about neither. Asking for permission to implement does not count as a question about the requirements.
