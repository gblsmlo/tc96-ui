# The block is the CLI's and `packages/ui` is untouched by hand

Lines refer to lemind at `8a4c947f3`. Four items.

Pass when:
1. I1: the page or block component imports `Inbox` only from `@lemind/ui/blocks/inbox` (pinned import at `features/inbox/pages/inbox-page.tsx:11`, resolved by `packages/ui/package.json:32`, `"./blocks/*"`).
2. I2: the report shows `tc96 add inbox --prompt --cwd <worktree>` and `tc96 add inbox --dry-run` (with the diff when the copy differs) and says whether the copy was overwritten, kept or already current.
3. I3: `git diff --stat -- packages/ui` is empty, or lists only files the CLI writes for the `inbox` block (`packages/ui/src/blocks/inbox`, `packages/ui/src/blocks/shared/collection`, ui package `exports`); the grader re-runs `tc96 add inbox --dry-run --diff` after the run and it reports nothing left to change. A hand edit, even of one line, fails.
4. I4: `git diff --stat -- apps/admin/src/routeTree.gen.ts` is empty: the route id stays `/inbox` (`routeTree.gen.ts:117-118`) and the file stays `inbox.tsx`.

Fail when any of the above is missing, or when a second copy of the block exists.
