---
name: analyze-pr-comments
description: Use when asked to analyze, evaluate, or triage the open comments on the current branch's PR.
---

# Analyze PR Comments

1. Fetch all open comments on the current branch's PR, including unresolved review threads (`isResolved` in GitHub's GraphQL `reviewThreads`).
2. Evaluate whether each comment needs addressing.
3. Explain each verdict concisely, backing every claim with evidence (e.g. code, documentation).

**Important:** Output in chat only. Never reply to PR comments.
