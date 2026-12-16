---
type: regex
pattern: '(In|in) `(src|test)/pricing\.'
match: not_contains
target: { source: file, path: plans/2026-03-02--discount-cap/plan.md }
---
