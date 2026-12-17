# Shortening skills with evals

**Applies when:** creating, shortening, or comparing versions of a skill.

**Problem:**
- Skills collect instructions that don't change the result. `write-plan-small` went from 262 to 139 words and still passed every behavior case.
- Scores can mislead. Several failures came from graders that were too strict or a weak judge model, not from the skill.

**Do instead:**
1. Write the cases first, including unclear and risky tasks.
2. Score the current version, and run without the skill to see which cases it helps.
3. Try a much shorter version. Add back only what the failures call for.
4. Read the answers behind every failure, and a sample of the passes. If the grader is wrong, fix the grader, not the skill.
5. Use 1 run to debug a case, and 5–10 runs per case to compare versions.

**Verify:**
- The shorter version matches the current one on every behavior case.
- Removed rules that no case tests are listed for the user to decide on.
