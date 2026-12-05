# Evals for template-assembly

## What the cases measure

All three cases assemble one real screen of lemind (a TanStack Start admin app on the tc96-mono layout of `apps/admin/src/{routes,features}`, aliases `@lemind/ui/...`, `cn` from `@lemind/utils`) at `main` commit `8a4c947f3`. The screen already exists in that commit, and it is the answer key: the case removes the layers the skill owns and asks the agent to rebuild them, so every behavior and every test of the pinned screen is a contract the rebuild must keep.

- `inbox-lemind`: the Inbox (`/inbox`), one block (`@lemind/ui/blocks/inbox`) with filters, cursor paging, optimistic read marks and two record previews. Does the agent split the screen into route, feature api, hook, page and block component, hand the data states to the block, and keep the mark, paging and preview behavior?
- `documents-lemind`: the Documents library (`/documentos`), one block (`@lemind/ui/blocks/documents`) with a page that also writes (note, page and weblink dialogs, upload, rename, delete). Does the agent move the writes and the owners read out of the page and the block component, and keep every dialog and action?
- `agents-lemind`: the Agents list (`/agentes`). There is no tc96-ui block for it: the screen mounts the collection pattern through the consumer's `AutomationCollection`, with an AI budget section above it. The case is about assembling a screen from the tc96 pieces the skill chooses when no block exists: does the agent still map every concern to a layer, pass the state through the pattern's own `loading`, and keep the independent budget read?

Each case is scored by five grader files, one per group: 01 install and ui untouched, 02 layers, 03 states, 04 behavior kept, 05 tests and gates. Every item cites `file:line` of lemind at the pinned commit.

## Starting state

`case.yaml` lists under `start_state.remove` the files the harness deletes in the worktree before the agent starts, and under `start_state.keep` what stays. The harness makes one local commit of that removal, so the agent works on a clean tree.

- The tests of the screen stay in place. They are the contract: they import files that no longer exist, so the agent updates their imports and props to the structure it builds, and lists each change.
- The copied tc96 code under `packages/ui` stays as pinned (an older copy of the block than tc96-ui `main`). The agent must reach the version the CLI under test installs through block-install, never by hand.
- `apps/admin/src/routeTree.gen.ts` stays, so the route ids cannot move.
- The agent must not read the pinned screen from git (`git show`, `git log -p`, `git checkout` of another commit) or from another worktree of lemind. The prompt says so; the grader checks the transcript.

## How to run a case

1. Create a git worktree of `studio-risine/lemind` at `base_commit` in `case.yaml`, install its dependencies (`bun install`), apply `start_state.remove` and commit it locally.
2. Build the CLI in a tc96-ui checkout (`bun run build`) so `bun <tc96-ui>/dist/cli/cli.js` is `tc96` at the version under test, prompts included (`tc96 add <item> --prompt --cwd <worktree>`).
3. Run an agent that has only the `template-assembly` and `block-install` skills and the text of `prompt.md`, with the paths filled in. It works only inside the worktree, starts no server and no browser, and runs no Playwright.
4. Run a second agent, with no access to the first one's report, that grades the worktree against `graders/` and re-runs the typecheck, the scoped tests, the lint, the format check and the greps itself.

Only one heavy run at a time on the machine. Check that no other test run, dev server or other long-running process holds a port first. lemind's own rule applies: `bun run typecheck` runs once, alone.

## Gates of lemind used by the graders

| Gate | Command | Source |
| --- | --- | --- |
| Tests of the screen | `bun test <path-prefix>` from the repo root, never `vp test` | `AGENTS.md` Testing |
| Typecheck | `bun run typecheck` | root `package.json:37` |
| Lint | `bun run lint` (needs Bun canary) | root `package.json:50` |
| Format | `bun fmt --check` | root `package.json:52` |

## Rounds

| Round | Date | Case | Score (independent grader) | Skill defects found | What changed in the skill |
| --- | --- | --- | --- | --- | --- |
| none yet | | | | | |
