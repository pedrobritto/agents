#!/usr/bin/env bash

# Builds repo skills into dist/skills, then copies them into ~/.agents/skills. Before copying, moves out
# every installed skill that is not in the repo, not installed by the Skills CLI (non-local entries in
# ~/.agents/.skill-lock.json), and not matched by skills-keep.txt. Moved skills go to
# ~/.agents/skills-removed/<timestamp>/.

set -euo pipefail

trap 'echo "❌ Error: failed to build or copy skills" >&2' ERR

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET_DIR="$HOME/.agents/skills"
GLOBAL_LOCK="$HOME/.agents/.skill-lock.json"
KEEP_FILE="$PROJECT_ROOT/skills-keep.txt"
BACKUP_DIR="$HOME/.agents/skills-removed/$(date +%Y%m%d-%H%M%S)"

node "$PROJECT_ROOT/scripts/build-skills.cjs"

repo_skills="$(find "$PROJECT_ROOT/dist/skills" -type f -name 'SKILL.md' -exec dirname {} \; | sort)"

if [[ -z "$repo_skills" ]]; then
  echo "❌ Error: no built skills found in $PROJECT_ROOT/dist/skills" >&2
  exit 1
fi

mkdir -p "$TARGET_DIR"

cli_skills=""
if [[ -f "$GLOBAL_LOCK" ]]; then
  cli_skills="$(node -e '
    const lock = JSON.parse(require("node:fs").readFileSync(process.argv[1], "utf8"));
    if (!lock.skills || typeof lock.skills !== "object") throw new Error("Invalid lockfile: " + process.argv[1]);
    for (const [name, entry] of Object.entries(lock.skills)) if (entry.sourceType !== "local") console.log(name);
  ' "$GLOBAL_LOCK")"
fi

keep_patterns=""
if [[ -f "$KEEP_FILE" ]]; then
  keep_patterns="$(sed -e 's/#.*//' -e 's/[[:space:]]//g' -e '/^$/d' "$KEEP_FILE")"
fi

allowed="$(printf '%s\n%s\n' "$(xargs -n1 basename <<<"$repo_skills")" "$cli_skills")"

for entry in "$TARGET_DIR"/*; do
  [[ -d "$entry" ]] || continue

  name="$(basename "$entry")"
  grep -qxF -- "$name" <<<"$allowed" && continue

  while IFS= read -r pattern; do
    # Unquoted on purpose. Bash matches the pattern against the skill name.
    [[ "$name" == $pattern ]] && continue 2
  done <<<"$keep_patterns"

  mkdir -p "$BACKUP_DIR"
  mv "$entry" "$BACKUP_DIR/"
  echo "✓ Moved $name to $BACKUP_DIR"
done

while IFS= read -r dir; do
  [[ -n "$dir" ]] || continue
  echo "Copying $dir into $TARGET_DIR"
  cp -R -f "$dir" "$TARGET_DIR"
done <<<"$repo_skills"

echo "✓ Copy successful!"
