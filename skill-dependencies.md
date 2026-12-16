# Skill dependency tree

Arrows point from an imported dependency to the skill/ref that imports it. Only explicit dependencies between skills and instruction files are shown; every available skill is listed, including skills with no declared dependency.

`_snippets/<name>` is a snippet from `skills/_snippets/`, inlined at build time.

```text
_snippets/plan--management → managing-plans
_snippets/plan--management → plan → orchestrate-coding-session
_snippets/plan--research-understand → plan
managing-plans → _snippets/plan--read
_snippets/plan--read → review-code → orchestrate-coding-session
_snippets/plan--read → review-plan
managing-plans → _snippets/plan--address-review
_snippets/plan--address-review → review-plan
_snippets/plan--address-review → review-plan-adversarial
_snippets/plan--read → review-plan-adversarial
_snippets/git--branch-diff → code-simplify
_snippets/git--branch-diff → find-tech-debt
_snippets/git--branch-diff → generate-pr-summary
_snippets/git--branch-diff → review-code
_snippets/tdd--cycle → plan
_snippets/tdd--cycle → tdd
review-plan → plan
plan → plan-small
plan-small → plan
review-plan → review-plan-adversarial
concise-mode → instructions/AGENTS.md
managing-plans → orchestrate-coding-session
coding-guidelines → tdd
jsdocs → coding-guidelines
tdd → coding-guidelines
orca-cli → orchestration
paseo → paseo-advisor
paseo → paseo-committee
paseo → paseo-handoff
paseo → paseo-help
paseo-help → paseo
pi-subagents → council-mode

council-mode
manual-acceptance-tests
mastery-teach
paseo-plugin
pi-subagents
pl-guidelines
tracer-bullet
worktrees
writing-react
```

Inventory: skills under `~/.agents/skills/` and the installed `pi-subagents` package at the time this file was created. Update this diagram when skill imports or the available skill set change.
