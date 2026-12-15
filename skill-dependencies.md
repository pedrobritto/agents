# Skill dependency tree

Arrows point from an imported dependency to the skill/ref that imports it. Only explicit dependencies between skills and instruction files are shown; every available skill is listed, including skills with no declared dependency.

`_block/<name>` is a block from `skills/_block/`, inlined at build time.

```text
_block/plan--management → managing-plans
_block/plan--management → plan → orchestrate-coding-session
_block/plan--pre-plan → plan
_block/plan--pre-plan → plan-small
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
find-tech-debt
generate-pr-summary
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
