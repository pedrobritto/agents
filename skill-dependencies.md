# Skill dependency tree

Arrows point from an imported dependency to the skill/ref that imports it. Only explicit dependencies between skills and instruction files are shown; every available skill is listed, including skills with no declared dependency.

`_snippets/<name>` is a snippet from `skills/_snippets/`, inlined at build time.

```text
_snippets/plan--management → manage-plan
_snippets/plan--management → write-plan → run-code-orchestra
_snippets/plan--research-understand → write-plan
manage-plan → _snippets/plan--read
_snippets/plan--read → review-code → run-code-orchestra
_snippets/plan--read → review-plan
manage-plan → review-plan
_snippets/git--branch-diff → code-simplify
_snippets/git--branch-diff → find-tech-debt
_snippets/git--branch-diff → gen-pr-summary
_snippets/git--branch-diff → review-code
_snippets/review--other-provider → review-code
_snippets/review--other-provider → review-plan
_snippets/tdd--cycle → write-plan
_snippets/tdd--cycle → tdd
review-plan → write-plan
write-plan → write-plan-small
write-plan-small → write-plan
review-plan → review-plan-adversarial
review-code → review-code-adversarial
concise-mode → instructions/AGENTS.md
manage-plan → run-code-orchestra
code-guidelines → tdd
write-jsdocs → code-guidelines
tdd → code-guidelines
orca-cli → orchestration
paseo → paseo-advisor
paseo → paseo-committee
paseo → paseo-handoff
paseo → paseo-help
paseo-help → paseo
pi-subagents → council-mode

analyze-pr-comments
analyze-pr-pipeline
council-mode
mastery-teach
paseo-plugin
pi-subagents
pl-guidelines
read-jira-issue
tracer-bullet
worktrees
write-acceptance-tests
write-issue-draft
write-react
```

Inventory: skills under `~/.agents/skills/` and the installed `pi-subagents` package at the time this file was created. Update this diagram when skill imports or the available skill set change.
