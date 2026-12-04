# packages/skills

The agent skills the `@tc96/cli` CLI hands to a coding agent in the consumer's repository. The folder is a Claude Code plugin (`.claude-plugin/plugin.json`), loaded with `claude --plugin-dir packages/skills`; the plan is `.specs/agent-install/tasks/0001-agent-runner-and-skills.md`.

## Map

```text
.claude-plugin/plugin.json   the plugin manifest
skills/<skill>/SKILL.md      one folder per skill
skills/<skill>/references/   files the skill links to
skills/<skill>/evals/        cases that score the skill; never shipped to a consumer
```

## Invariants

- A skill runs in the consumer's repository with only the published CLI. It never needs a tc96-ui checkout, a repository script (`bun run assembly:prompt`, `scripts/`) or a local build (`dist/cli`); the assembly prompt comes from `tc96 add <item> --prompt`.
- No file under `skills/` or `.claude-plugin/` names the tc96-ui Storybook or its stories, `evals/` included: the consumer never has them, and the reference code in a prompt is "the reference". This file is the only exception, since agents working on tc96-ui read it.
- `evals/` is the only place that may build the CLI from a tc96-ui checkout, because it scores a version that is not published yet; `bun run skills:check` skips it for the checkout rule only.

## Verify

```bash
bun run skills:check
bun test scripts/check-skills.test.ts
```
