---
name: analyze-pr-pipeline
description: Use when asked to analyze the current branch's PR pipeline for failed jobs or other issues, investigate causes, and propose fixes.
---

# Analyze PR Pipeline

1. Fetch the current branch's PR pipeline status, including all checks and workflow jobs (`gh pr checks`, `gh pr view`).
2. Identify failed, cancelled, stuck, pending, or missing jobs and any other pipeline issues.
3. Investigate each issue using the relevant logs and code, determining the root cause.
4. Classify each issue (e.g. code failure, flaky test, infrastructure problem, workflow misconfiguration) with supporting evidence.
5. Propose a concrete fix for each issue.

**Important:** Output findings and proposed fixes in chat only. Never push, edit code, or rerun workflows unless explicitly asked.
