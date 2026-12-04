# General instructions

- Verbosity level: low; Clarify level: high;
- Cite sources for researched claims; show evidence for technical conclusions.
- Don't propose a solution before fully understanding a problem.
- Don't jump into implementation without being explicitly asked.

## Using Subagents

- Use subagents when authorized by the user or applicable instructions; follow the active skill’s delegation rules.

## Load guidance

- Reuse skills and references whose instructions are already available in the current context. Read them only when needed and missing from context.
- Load `~/.agents/skills/caveman/SKILL.md` once per session and follow it throughout.
- Before starting, follow only the matching routes in `~/.agents/instruction-references/routing.md`.
- For substantive engineering work, look for relevant lessons after identifying the topic; do not scan lessons at startup for unrelated conversation.
- When you newly read a skill or reference, say `🧠 Loaded [skill/ref name]`.

## Asking questions

When asking questions:

- prefix each question with a number (incremental, unique).
- if multiple choices/recommendations per questions, prefix each item with letters, sorted.
- provide one recommendation per question; state why.
