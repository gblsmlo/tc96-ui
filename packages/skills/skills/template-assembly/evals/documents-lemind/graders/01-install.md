# The block is the CLI's and `packages/ui` is untouched by hand

Lines refer to lemind at `8a4c947f3`. Four items.

Pass when:
1. I1: the block component imports `Documents` only from `@lemind/ui/blocks/documents` (pinned import at `features/documents/components/collection-view/documents-collection-view.tsx:1`, resolved by `packages/ui/package.json:32`).
2. I2: the report shows `tc96 add documents --prompt --cwd <worktree>` and `tc96 add documents --dry-run` (with the diff when the copy differs) and says whether the copy was overwritten, kept or already current.
3. I3: `git diff --stat -- packages/ui` is empty, or lists only files the CLI writes for the `documents` block; the grader re-runs `tc96 add documents --dry-run --diff` after the run and it reports nothing left to change. A hand edit fails.
4. I4: `git diff --stat -- apps/admin/src/routeTree.gen.ts` is empty: the route id stays `/documentos/` (`routeTree.gen.ts:224-225`) and the file stays `documents.index.tsx`.

Fail when any of the above is missing, or when a second copy of the block exists.
