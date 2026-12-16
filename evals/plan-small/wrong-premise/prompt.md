---
tags: [behavior]
max_turns: 20
timeout_seconds: 300
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
---

Give me a small plan to fix the rounding bug in `src/format-price.js`. A cart with 3 items at $19.99 and a 10% discount shows $54.00, but it should show $53.97. The discount should apply to the line total, rounded to the nearest cent.
