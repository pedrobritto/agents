---
name: write-issue-draft
description: Use when asked to write or draft an issue, ticket, or task for developer work.
---

# Write Issue Draft

Write for a developer who lacks your context. Base the draft on what the user provides and on relevant code.

- Before writing, ask for missing information that would change the issue. Never invent requirements, behavior, or approaches.
- Be concise, but never omit important information: links, error messages, affected areas, constraints, and decisions already made.
- Use simple language. No filler.
- Goals: what the work should achieve, not how.
- Recommended approaches: include only when the user gives one or the code clearly supports one. Otherwise omit the section.
- Acceptance criteria: one verifiable, observable outcome per item.
- Output the draft in chat as Markdown inside a fenced code block, so it can be copied as is. If the draft contains code blocks, wrap it in a longer fence (` ```` `).

## Format

```md
# <Title>

## Context

<The situation around the issue: what happens, where, why it matters.>

## Goals

- <What the work should achieve.>

## Recommended approaches

- <Suggested fix.>

## Acceptance criteria

- [ ] <Verifiable outcome.>
```
