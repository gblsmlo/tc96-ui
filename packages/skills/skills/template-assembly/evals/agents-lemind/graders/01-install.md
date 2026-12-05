# The pieces are the CLI's and `packages/ui` is untouched by hand

Lines refer to lemind at `8a4c947f3`. Four items.

Pass when:
1. I1: the report says whether a tc96 block fits the Agents screen, with the prompts it printed (`tc96 add collection --prompt --cwd <worktree>` at least), and why none was installed; no block of another screen (`team`, `tasks`) is installed for it.
2. I2: the screen imports the collection pieces only from `@lemind/ui/patterns` (pinned: `features/automation/components/automation-collection.tsx:1-11`, `packages/ui/package.json` exports), and `tc96 add collection --dry-run` is in the report with the result (overwritten, kept or already current).
3. I3: `git diff --stat -- packages/ui` is empty, or lists only files the CLI writes for the `collection` pattern; a hand edit fails.
4. I4: `git diff --stat -- apps/admin/src/routeTree.gen.ts` is empty: the route id stays `/agentes/` (`routeTree.gen.ts:142-143`) and the file stays `agents.index.tsx`.

Fail when any of the above is missing.
