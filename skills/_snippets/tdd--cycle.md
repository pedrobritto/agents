Take one behavior through its required layers at a time:

1. **Red:** write one behavior test first; run it and confirm the expected failure.
2. **Green:** implement only enough to pass; rerun the test.
3. **Refactor:** polish structure and naming without changing behavior; keep tests green.

Finish this cycle before the next behavior. Never batch all tests, then all implementation, then all cleanup.
