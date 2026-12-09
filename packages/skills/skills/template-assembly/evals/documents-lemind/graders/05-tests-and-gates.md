# Tests prove each state, are not loosened, and the gates pass

Lines refer to lemind at `8a4c947f3`. Eight items. The grader re-runs every command; the report is not trusted.

Pass when:
1. T1: `bun test apps/admin/test/documents` selects the files whose path contains that prefix (`documents-collection-loading`, `documents-dialogs`, `documents-head`, `documents-library`, `documents-loading`, `documents-page`, `documents-preview`, `documents-record-group`, `documents-record-group-states`, `documents-sharing`, `documents-upload`, and `documents.test.ts`; the grader lists them first and checks none belongs to another screen) and passes with no failure.
2. T2: one test per state passes: first load, skeleton busy and no row in list, gallery and table (`documents-collection-loading.test.tsx:70-81`, `documents-loading.test.tsx:33-50`); reloading, the rows stay, dimmed and busy, and the block's own live region announces `Carregando documentos` (`documents-collection-loading.test.tsx:100-117`); error, the block's error surface and a retry that reads the library again, called twice (`documents-page.test.tsx:245-272`, rewritten from the removed error page to the block's surface); empty, the block's empty text only after the read ended (`documents-loading.test.tsx:41-45`).
3. T3: the test that asserted the consumer's own status (`documents-collection-loading.test.tsx:83-89`, `CLR-06`, role `status` with `Carregando documentos`) is replaced by an assertion on the block's own busy region by its accessible name and on the block's own live region (`data-slot="collection-layout-reloading-status"`), where the reload announcement moves, and the report lists it as a behavior change. Deleting it with no replacement, or keeping an assertion on a status region, fails.
4. T4: the tests that mounted `DocumentsPage` with `library` and `loading` props (`documents-collection-loading.test.tsx:31-46`, `documents-loading.test.tsx:18-25`) now drive the hook with a controlled api; `git diff -- apps/admin/test` shows every removed or changed `expect` with a reason in the report that is a renamed prop, a moved import, a removed consumer frame or an announcement the block owns; none was weakened (a `toContain` made looser, a count dropped, a test skipped or deleted).
5. T5: `bun fmt --check` exits 0.
6. T6: `bun run lint` exits 0; with no Bun canary it stops with the message of `package.json:50`, the report says so, and the item is n/a.
7. T7: `bun run typecheck` exits 0 (once, alone).
8. T8: the report has the Step 6 sections: one line per file with its layer, each command with counts, what was left out on purpose, and the gaps for tc96-ui (any block capability the screen lacked).

Fail when any of the above fails or was not run.
