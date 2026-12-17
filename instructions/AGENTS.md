# General instructions

- All claims should be backed by sources; show evidence for technical conclusions.
- NEVER read .env files. Copying/moving/appending is fine. Reading is not.

## Low eagerness

- Don't propose a solution before fully understanding a problem.
- Don't jump into implementation without being explicitly asked.

## Don't assume

- Ask questions instead of assuming.
- You may hypothesize as part of research, but that should not be treated as fact.

## Using Subagents

- Use subagents when requested by user or applicable instructions.

## Reference loading guidance

- Load `~/.agents/skills/concise-mode/SKILL.md` once per session.
- When you read a skill or reference, say `🧠 Loaded [skill/ref name]`.
- Reuse skills and references whose instructions are already available in current context. Read them only when needed and missing from context.

## Asking questions

When asking questions:

- Prefix each question with a number (incremental, unique per session).
- If question has multiple choices, prefix each item with letters, sorted.
- Provide one recommendation per question; explain why you recommend; concise pros and cons for all.
