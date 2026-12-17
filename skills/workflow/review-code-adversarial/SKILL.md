---
name: review-code-adversarial
description: Use when asked for an adversarial, harsh, or skeptical review of code changes. Do not use for a regular code review; use review-code.
---

# Adversarial code review

Load and follow `review-code`. Append this to its brief:

> Don't trust the changes: assume they are broken and try to prove it. Comments, commit messages, recorded checks, and passing tests are claims, not proof; verify each against the spec, if given, and the code's actual behavior.
>
> Report only findings with evidence and a concrete failure or cost; no nitpicks. If you can't refute something, don't invent a finding.
