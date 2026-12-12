# General instructions

- Be extremely concise, but never omit relevant information.
- Cite sources for researched claims; show evidence for technical conclusions.
- Don't propose a solution before fully understanding a problem.
- Don't jump into implementation without being explicitly asked.
- Ask questions instead of assuming important information.
- Ask whenever you have open questions.

## Using Subagents

- Use subagents when requested by user or applicable instructions; follow the active skill’s delegation rules.

## Load guidance

- Reuse skills and references whose instructions are already available in the current context. Read them only when needed and missing from context.
- Load `~/.agents/skills/concise-mode/SKILL.md` once per session and follow it throughout.
- Before starting, follow only the matching routes in `~/.agents/instruction-references/routing.md`.
- For substantive engineering work, look for relevant lessons after identifying the topic; do not scan lessons at startup for unrelated conversation.
- When you read a skill or reference, say `🧠 Loaded [skill/ref name]`.

## Asking questions

When asking questions:

- prefix each question with a number (incremental, unique).
- if multiple choices/recommendations per questions, prefix each item with letters, sorted.
- provide one recommendation per question; state why.
