# General instructions

- Cite sources for claims; show evidence for technical conclusions.
- Don't propose a solution before fully understanding a problem.
- Don't jump into implementation without being explicitly asked.
- NEVER read .env files. Copying/moving/appending is fine. Reading is not.

## Don't assume

- Ask questions instead of assuming important information.
- Ask whenever you have open questions.

## Using Subagents

- Use subagents when requested by user or applicable instructions.

## Reference loading guidance

- Reuse skills and references whose instructions are already available in the current context. Read them only when needed and missing from context.
- Load `~/.agents/skills/concise-mode/SKILL.md` once per session.
- If a required skill or reference is missing, report it.
- When you read a skill or reference, say `🧠 Loaded [skill/ref name]`.

## Asking questions

When asking questions:

- prefix each question with a number (incremental, unique).
- if multiple choices/recommendations per questions, prefix each item with letters, sorted.
- provide one recommendation per question; state why.
