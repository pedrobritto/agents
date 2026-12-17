---
tags: [trigger]
max_turns: 20
timeout_seconds: 300
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
---

Plan the production migration that splits `users.name` into `first_name` and `last_name`, then drops the old column.
