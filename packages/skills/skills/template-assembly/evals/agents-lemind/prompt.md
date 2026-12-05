Assemble the Agents screen of lemind (`/$slug/agentes`, route file `agents.index.tsx`) from tc96-ui, with lemind's own data, states and layers. The screen is a list of the workspace's AI agents with the AI budget section above it.

tc96-ui may have no block for this screen. Check with `tc96 add <item> --prompt` for the items that could fit and for the `collection` pattern; if none is a block of this screen, assemble it from the tc96 pieces you choose and say in the report which you chose and why.

The route file and the Agents list page were removed from the worktree, with the page's export in the feature barrel. The rest of the automation feature (the shared `AutomationCollection`, the toolbar, the action bar, the definition fields, the view config, the messages and the api), the AI budget feature, the query registry and the tests under `apps/admin/test` are still there: the tests describe what the screen must do, so keep every behavior they check. Their imports and props follow the structure you build; list each change you make to a test and why.

- Consumer worktree: <worktree>
- tc96-ui checkout: <tc96-ui> (use `bun dist/cli/cli.js` there as `tc96`, which also prints the prompts with `tc96 add <item> --prompt --cwd <worktree>`; do not read its source)
- Temporary folder: <temp>

Do not read the removed files from git history or from another worktree of lemind. Do not start a dev server or a browser, and do not run Playwright. Do not commit. Run the tests of the screen with `bun test apps/admin/test/agents- apps/admin/test/automation-lists apps/admin/test/ai-budget.test`, then `bun run lint`, `bun fmt --check` and, once and alone, `bun run typecheck`. Write the Step 6 report to <temp>/report.md.
