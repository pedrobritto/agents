# Skill dependency tree

Arrows point from an imported dependency to the skill/ref that imports it. Only explicit dependencies between skills and instruction files are shown; every available skill is listed, including skills with no declared dependency.

`_snippets/<name>` is a snippet from `skills/_snippets/`, inlined at build time.

```text
_snippets/plan--management → managing-plans
_snippets/plan--management → plan → orchestrate-coding-session
_snippets/plan--research-understand → plan
_snippets/plan--research-understand → plan-small
_snippets/git--branch-diff → code-simplify
_snippets/git--branch-diff → find-tech-debt
_snippets/git--branch-diff → generate-pr-summary
_snippets/git--branch-diff → review-code
_snippets/tdd--cycle → plan
_snippets/tdd--cycle → tdd
review-plan → plan
managing-plans → review-code → orchestrate-coding-session
managing-plans → review-plan
caveman → instructions/AGENTS.md
managing-plans → orchestrate-coding-session
orchestrate-coding-session → instruction-references/routing.md
coding-guidelines → tdd
orca-cli → orchestration
pi-subagents → council-mode

council-mode
jsdocs
manual-acceptance-tests
mastery-teach
pi-subagents
self-improving
tracer-bullet
worktrees
writing-react
```

Inventory: skills under `~/.agents/skills/`, `~/.pi/agent/skills/`, and the installed `pi-subagents` package at the time this file was created. Update this diagram when skill imports or the available skill set change.
