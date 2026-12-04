# Task routing

Load only entries needed for the current task. Skills below use their installed catalog paths; fallback: `~/.agents/skills/<name>/SKILL.md`. If a required file is missing, report it instead of silently claiming compliance.

| Task                                                                     | Load                                                      |
| ------------------------------------------------------------------------ | --------------------------------------------------------- |
| Pre-plan, or read, create, revise, or resume a saved implementation plan | `planning` skill                                          |
| Design, implement, refactor, or review code                              | `coding-guidelines` skill                                 |
| User asks to learn from mistakes or save a lesson                        | `self-improving` skill                                    |
| Substantive engineering task with a known topic                          | [lessons.md](lessons.md), then matching lesson files only |

Coding guidance routes to `jsdocs` when writing code and `tdd` when writing tests. Do not load them just to read or discuss code.
