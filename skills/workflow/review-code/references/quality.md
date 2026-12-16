# Quality checklist

- **Correctness:** logic errors, unhandled edge cases or failures, race conditions, broken callers.
- **Complexity:** unneeded code, branches, state, or abstractions; a simpler or built-in option exists.
- **Performance:** repeated or N+1 work, unbounded data, blocking calls, leaks.
- **Security:** unvalidated input, injection, missing auth checks, exposed secrets or private data, risky dependencies.
- **Readability:** hard-to-follow flow, mixed responsibilities, dead code, misleading comments.
- **Duplication:** repeated logic, or existing code that could be reused.
- **Naming:** vague, misleading, or inconsistent names; missing units.
- **Conventions:** breaks repository instructions or nearby patterns.
- **Tests:** missing for changed behavior, errors, or edge cases; weakened; tied to implementation; pass when the code is broken.
