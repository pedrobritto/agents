---
name: generate-pr-summary
description: Draft a concise pull request summary from the current branch's diff against its base branch.
---

Identify the PR's target branch and inspect `git diff <base>...HEAD` (by default) or a user provided target branch, if any.

## Title

- Propose a concise PR title.

## Changes

- Summarize only relevant net changes. Omit internal and back-and-forth work.
- Group concise bullets under H3 Conventional Commit categories (e.g. `### feat`, `### fix`, `### build`). Omit empty categories.

## Special notes

- Include `## Special notes` only for non-trivial changes or decisions whose rationale is supported by the diff or task context. Explain why in concise paragraphs.

## Output

- Return one fenced `markdown` block with no surrounding prose.

## Example output

```md
## Title

- Suggested title.

## Changes

### <category>

- change description.
- change description.

### <category 2>

- change description.
- change description.

## Special notes <optional>

<paragraph 1>

<paragraph 2>

<paragraph n>
```

