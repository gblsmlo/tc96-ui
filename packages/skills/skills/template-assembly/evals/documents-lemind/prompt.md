Assemble the Documents library screen of lemind (`/$slug/documentos`, route file `documents.index.tsx`) from the tc96-ui `documents` block, with lemind's own data, states and layers.

The route file, the Documents page and its error page, the page hook, the route's prefetch, the collection view that mounted the block and the feature's page exports were removed from the worktree. The other files of `features/documents` (the dialogs, the record preview, the library actions, the upload hook, the api functions, the config, the search schema and the view preference) and the tests under `apps/admin/test` are still there: the tests describe what the screen must do, so keep every behavior they check. Their imports and props follow the structure you build; list each change you make to a test and why.

- Consumer worktree: <worktree>
- tc96-ui checkout: <tc96-ui> (use `bun dist/cli/cli.js` there as `tc96`, which also prints the prompts with `tc96 add <item> --prompt --cwd <worktree>`; do not read its source)
- Temporary folder: <temp>

Do not read the removed files from git history or from another worktree of lemind. Do not start a dev server or a browser, and do not run Playwright. Do not commit. Run the tests of the screen with `bun test apps/admin/test/documents`, then `bun run lint`, `bun fmt --check` and, once and alone, `bun run typecheck`. Write the Step 6 report to <temp>/report.md.
