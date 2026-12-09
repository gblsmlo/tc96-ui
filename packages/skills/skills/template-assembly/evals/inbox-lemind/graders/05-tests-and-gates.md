# Tests prove each state, are not loosened, and the gates pass

Lines refer to lemind at `8a4c947f3`. Eight items. The grader re-runs every command; the report is not trusted.

Pass when:
1. T1: `bun test apps/admin/test/inbox-` selects ten files (`inbox-arrival`, `inbox-collection-loading`, `inbox-entity`, `inbox-head`, `inbox-kind-text`, `inbox-loading`, `inbox-page`, `inbox-prazo`, `inbox-rows`, `inbox-search`; the grader lists them first) and passes with no failure.
2. T2: one test per state passes: first load, skeleton busy and no row (`inbox-loading.test.tsx:68-76`, `inbox-collection-loading.test.tsx:58-65`); reloading, rows stay, dimmed and busy, and the block's own live region announces `Carregando entradas` (`inbox-loading.test.tsx:90-96`, `inbox-collection-loading.test.tsx:75-92`); error, the block's error surface and a retry that reads again, the read called twice (`inbox-page.test.tsx:1464-1502`, rewritten from the removed error page to the block's surface); empty, the first-use page and the filtered text (`inbox-loading.test.tsx:106-115`, `inbox-page.test.tsx:1447-1462`).
3. T3: the test that asserted the consumer's own status (`inbox-collection-loading.test.tsx:67-73`, `CLR-06`, role `status` with `Carregando entradas`) is replaced by an assertion on the block's own busy region by its accessible name (`[aria-busy="true"]` named `Carregando entradas`, as `:60`) and on the block's own live region (`data-slot="collection-layout-reloading-status"`), where the reload announcement moves, and the report lists the change as a behavior change. Deleting it with no replacement, or keeping an assertion on a status region, fails.
4. T4: `git diff -- apps/admin/test` shows every removed or changed `expect` with a reason in the report that is a renamed prop, a moved import, a removed consumer frame or an announcement the block owns; no assertion on user-visible text, role or count was weakened (a `toContain` made `toBeDefined`, a count dropped, a test skipped or deleted).
5. T5: `bun fmt --check` exits 0.
6. T6: `bun run lint` exits 0; if the machine has no Bun canary it stops with the message of `package.json:50` and the report names that, so the item is n/a, not pass.
7. T7: `bun run typecheck` exits 0 (run once, alone, as `AGENTS.md` Testing says).
8. T8: the report has the Step 6 sections: one line per file with its layer, each command with counts, what was left out on purpose, and the gaps for tc96-ui (any block capability the screen lacked).

Fail when any of the above fails or was not run.
