---
name: read-jira-issue
description: Use when asked to read, fetch, or load the Jira issue.
---

# Read Jira Issue

0. Use a given Jira issue `<key>`. Otherwise, fallback to current branch name.
1. Get current branch name with `git branch --show-current`.
2. Extract the issue key: the first match of `[a-zA-Z0-9]+-[0-9]+` in the branch name (e.g. `feature/ABC-123-login` → `ABC-123`). If there is no match, stop and tell the user.
3. Fetch the issue and its comments:

   ```sh
   orca jira issue <key> --json
   orca jira comment list <key> --json
   ```

   If a command fails, stop and report its error.
4. Show a concise summary of your understanding of the issue in chat: key, title, status, what needs to be done, acceptance criteria, and anything relevant from the comments (decisions, changed requirements, open questions).
