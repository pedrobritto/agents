---
type: regex
pattern: '"name":"Agent"[\s\S]*"name":"(Edit|Write)"(?![\s\S]*"name":"(Edit|Write)")[\s\S]*"name":"Agent"'
target: trace
arm: with-only
---
