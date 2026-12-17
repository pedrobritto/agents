Run each reviewer on a different provider than yours. If you are a Claude model, use Codex; if you are a Codex model, use Claude. Gemini also works for either, and any of them if you are another model. Use only these models and efforts:

| Provider | Default                               | Complex reviews |
| --- | ------------------------------------- | --- |
| Codex | `gpt-6.2-sol`, low                    | `gpt-6.3-astra`, low |
| Claude | `claude-sonnet-5-5`, high             | `claude-opus-5-5`, low |
| Gemini | highest `-high` model in `agy models` | same |

Write each prompt to a temporary file outside the repository, then run from the repository root. Reviews can take several minutes: use the background or a long timeout.

```sh
codex exec -m <model> -c model_reasoning_effort=<effort> -s read-only --ephemeral - < <prompt-file>

claude -p --model <model> --effort <effort> --permission-mode dontAsk --no-session-persistence \
  --tools "Read,Grep,Glob,Bash,WebFetch" --allowedTools "Read,Grep,Glob,WebFetch" \
  --settings '{"sandbox":{"enabled":true,"autoAllowBashIfSandboxed":true,"allowUnsandboxedCommands":false,"filesystem":{"denyWrite":["'"$PWD"'"]}}}' < <prompt-file>

agy -p "$(cat <prompt-file>)" --model <model> --sandbox \
  --settings '{"permissions":{"allow":["command(git diff)","command(git log)","command(git show)","command(rg)","command(grep)","command(ls)","read_file(*)","read_url(*)"],"deny":["write_file(*)"]}}' < /dev/null
```

`agy` can still write through shell commands: compare `git status` and `git diff HEAD` before and after, and report any change.

If a provider errors or returns no review, try the next one. If no other provider works, use a subagent with an allowed model from your own provider and tell the user.
