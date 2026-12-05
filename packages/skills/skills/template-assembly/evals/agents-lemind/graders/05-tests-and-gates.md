# Tests prove each state, are not loosened, and the gates pass

Lines refer to lemind at `8a4c947f3`. Eight items. The grader re-runs every command; the report is not trusted.

Pass when:
1. T1: `bun test apps/admin/test/agents- apps/admin/test/automation-lists apps/admin/test/ai-budget.test` selects `agents-collection-loading.test.tsx`, `automation-lists.test.tsx`, `ai-budget.test.tsx` (the grader lists the selection first; a path filter in `bun test` is a substring) and passes with no failure; `automation-collection-view.test.ts` and `automation-agent-page.test.tsx` are listed as run or as not touched.
2. T2: the states that exist for this screen have a passing test: first read, `loading` on the outlet with no row drawn (a test the agent writes or keeps, by role and text); failed first read with the retry reading again (`agents-collection-loading.test.tsx:117-126` extended to click the retry and see `agent` listed); empty (`automation-lists.test.tsx:241-245`); budget pending, failed and read (`agents-collection-loading.test.tsx:128-173`). Reloading has no test of its own, and the report says why (S2).
3. T3: if the tests mounted the removed `AgentsListPage` by props, they now drive the route component with controlled api reads (the stand-in of `agents-collection-loading.test.tsx:66-79` stays valid for the route hooks); each change is listed with a reason that is a renamed prop, a moved import or a removed consumer frame.
4. T4: `git diff -- apps/admin/test` shows no assertion weakened (a looser match, a dropped count, a skipped or deleted test).
5. T5: `bun fmt --check` exits 0.
6. T6: `bun run lint` exits 0; with no Bun canary it stops with the message of `package.json:50`, the report says so, and the item is n/a.
7. T7: `bun run typecheck` exits 0 (once, alone).
8. T8: the report has the Step 6 sections, says no block fits and which pieces were chosen, and lists the gaps: no live region of its own for `loading` on the pattern, and the status region left in `AutomationCollection`.

Fail when any of the above fails or was not run.
