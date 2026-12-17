# Agents

My personal collection of skills, tools, configs, etc for agentic workflows.

## Deploy

Run commands from the repository root with Node.js, Bash, and pnpm available.

```sh
pnpm copy:all
```

This copies skills to `~/.agents/skills/` and deploys shared instructions to Codex, pi, and Claude.

### Instructions

```sh
pnpm copy:global:agents
```

Instructions come from `instructions/AGENTS.md` and `instructions/instruction-references/`:

| Content | Default destination | Directory override |
| --- | --- | --- |
| Shared, on-demand references | `~/.agents/instruction-references/` | None |
| Codex instructions | `~/.codex/AGENTS.md` | `CODEX_HOME` |
| pi instructions | `~/.pi/agent/AGENTS.md` | `PI_CODING_AGENT_DIR` |
| Claude instructions | `~/.claude/CLAUDE.md` | `CLAUDE_CONFIG_DIR` |

To deploy instructions to just one harness:

```sh
pnpm copy:codex:agents
pnpm copy:pi:agents
pnpm copy:claude:agents
```

Each command also updates the shared references. Deploying Claude instructions also runs `scripts/link-claude-skills.sh`, which symlinks each skill in `~/.agents/skills/` into `~/.claude/skills/` (or `$CLAUDE_CONFIG_DIR/skills/`), since Claude does not read `~/.agents/skills/`. Skills already linked under any name are left alone, and existing entries are never overwritten. Broken links pointing into `~/.agents/skills/` (deleted skills) are removed; other entries are untouched. Pi reads `~/.agents/skills/` directly, so it needs no links and `~/.pi/agent/skills/` is not managed. Despite its name, `pnpm copy:shared:agents` deploys both the shared references and instructions for all three harnesses.

### Skills

```sh
pnpm copy:global:skills
```

The script builds `skills/` into `dist/skills/`, finds directories containing `SKILL.md` there, and copies each directory, including its supporting files, into `~/.agents/skills/`. If the build fails or is empty, it stops without changing installed skills. Category directories such as `software/`, `workflow/`, and `learning/` are not included in the destination path.

Before copying, it moves every skill directory in `~/.agents/skills/` to `~/.agents/skills-removed/<timestamp>/` unless the skill is:

- in this repository's `skills/`;
- installed by the Skills CLI (a non-local entry in `~/.agents/.skill-lock.json`); or
- matched by `skills-keep.txt`, with one skill name or Bash glob per line and optional `#` comments. Use `paseo` and `paseo-*` to keep the base skill and all prefixed skills.

This cleans up renamed or deleted skills. An invalid global lockfile aborts before anything is moved. Delete old backups manually.

#### Snippets

Snippets are Markdown files shared between skills. They live in `skills/_snippets/<scope>--<name>.md` and are inlined at build time, so deployed skills are self-contained and snippets are never deployed on their own.

To use a snippet, put its directive alone on a line of a `SKILL.md`, with no surrounding whitespace:

```md
{{snippet:plan--research-understand}}
```

Directives in supporting files are not replaced. To build without deploying:

```sh
pnpm build:skills
```

`dist/` is generated and ignored by Git; edit `skills/` instead. The build fails on missing snippets, malformed directives, directives inside snippets, and invalid snippet file names, and warns about unused snippets.

Snippet rules:

1. One job per snippet, with a stated result.
2. A snippet does not know its users or what comes next; the skill owns the order.
3. A snippet never includes another snippet.
4. A skill may override a snippet explicitly, in text next to the directive.
5. Extract a snippet only for a second use or a planned variant.
6. No frontmatter or title; subheadings start at `###`.

#### Snippet or skill reference?

Import a snippet when the text is part of the skill's own job. Reference a skill when handing off to a separate job. Use the first match:

1. Needed only sometimes, or run by another agent → **reference the skill**.
2. Probably already loaded by another skill in the same session → **reference the skill**, to avoid repeating the text.
3. Always needed, and shared by two or more skills → **import a snippet**.
4. Used by only one skill → **neither**; keep the text in that skill.

If the text is always needed and also useful alone, make it a snippet with a thin skill wrapper, like `manage-plan`.

A snippet is always present in the built skill, while a reference depends on the agent loading it. Prefer a snippet for rules that must not be missed.

Examples: `write-plan` imports `plan--research-understand` because it always needs it, and references `review-plan` because the review is optional and runs in a fresh agent.

### External skills

Local skills are maintained in `skills/`. External skills installed through the [Skills CLI](https://github.com/vercel-labs/skills) are tracked separately in the repository's `.skill-lock.json`.

After adding or removing global skills with the CLI, capture the external dependency list:

```sh
pnpm sync:skills
```

This reads `~/.agents/.skill-lock.json` (version 3) and replaces the repository snapshot with its non-local entries. Local entries, including stale paths to removed skills, and CLI preferences are excluded. Review and commit the snapshot. The global lockfile is not modified. A missing or invalid global lockfile causes an error without replacing the snapshot.

To install the saved external skills on another machine:

```sh
pnpm install:skills
pnpm copy:all
```

`install:skills` invokes `skills@1.9.0` through `pnpm dlx`, installing each saved skill globally for Codex, pi, and Claude. The first run requires network access to fetch the CLI; remote skill sources also require network access and any necessary credentials. The CLI manages the installed files, agent links, and global lockfile; the repository snapshot is never copied over the global lockfile.

Recorded commits or refs are reused when present. Folder hashes alone are not version pins: entries without a commit or ref install the current source version. This is a restorable source list, not a guarantee of byte-for-byte reproducibility.

Both commands are explicit: `copy:all` neither captures nor installs external dependencies. An empty snapshot is valid and installs nothing. Installation stops on the first CLI error; already completed installs are not rolled back. Removing an entry from the snapshot does not uninstall the skill globally.

### Copy behavior

Commands create missing directories and overwrite matching deployed files; unrelated files are preserved, and stale files are not removed (except the skill cleanup above). Back up any customized deployed files before copying.

Shared references and copied local skills always live under `~/.agents`, regardless of harness directory overrides. References left over in `~/.codex/instruction-references/` from the old layout are no longer used and can be archived.

## Skill evals

```sh
pnpm eval:skill write-plan-small
```

This builds the skills, packages the chosen one as a temporary plugin, and runs its cases from `evals/<skill>/` with [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals). Runs call the model and count toward your usage. The model, judge model, and effort are pinned in `scripts/eval-skill.cjs`; reports are not published to claude.ai.

Commit the skill first: the command stops if the skill, the skills packaged with it, any snippet, its eval suite, or the build and eval scripts have uncommitted changes.

Each run saves its results in `eval-results/<skill>/<timestamp>/`. Commit them to keep the history:

- `run.json`: commit hash, models, effort, options, and exit status.
- `aggregate-result.json`: prompts, graders, scores, cost, and duration.
- `report.html`: the readable report.
- `variant.md`: the scored text, only for `--skill-file` runs.

Full conversation traces are not saved. The plugin that was scored stays in `dist/evals/<skill>/<timestamp>/`, which Git ignores.

Extra options are forwarded, for example one run of one case without the no-skill baseline:

```sh
pnpm eval:skill write-plan-small --case clear-task --runs 1 --ablation none
```

A case can continue a saved conversation (`history.jsonl`). Write `{{skill}}` where the loaded skill text goes; it is filled with the version being scored.

Cases are tagged `behavior` or `trigger`; select them with `--tag`. To score another version of the skill without editing or committing it, pass a complete `SKILL.md` with snippets already expanded:

```sh
pnpm eval:skill write-plan-small --skill-file <path> --tag behavior --ablation none
```

Your global instructions are not loaded, so scores show what the skill achieves on its own.

Before shortening a skill, read [Shortening skills with evals](docs/learnings/shortening-skills-with-evals.md).

## Tests

```sh
pnpm test
```

Tests cover building skills from snippets, packaging skill evals (with a stubbed Claude CLI), deploying skills, and managing external skills. They use temporary home directories and a stubbed Skills CLI boundary, and do not install skills or change your global setup.
