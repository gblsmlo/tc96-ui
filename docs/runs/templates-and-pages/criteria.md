# Criteria: templates-and-pages

| ID | Row | Source | How checked |
|---|---|---|---|
| C-1 | One doc defines template and page and answers the eight questions of #955 | design:AC-1 | `bun test --isolate scripts/check-templates.test.ts`; read the answers |
| C-2 | `SingleShell` keeps the body, the sidebar and the footer in place in each combination of its props, in both themes, with no axe violation | design:AC-2 | `bun run --cwd apps/storybook test --project=storybook --project=storybook-dark src/patterns/page/` |
| C-3 | A person moves between the pages of `saas-crm` by the menu and by the browser history, and the active item and the breadcrumb follow the route | design:AC-3 | `bun run --cwd apps/saas-crm test src/test/navigation.test.tsx` |
| C-4 | `PageLogin` renders with no `AppShell`; every other page renders inside one | design:AC-4 | `bun run --cwd apps/saas-crm test src/test/navigation.test.tsx` |
| C-5 | No file under `src/pages` imports `AppShell`, and no page imports another page | design:AC-5 | `bun run templates:check` |
| C-6 | Every read and write of the app is an HTTP request answered by MSW; a request with no handler fails the test | design:AC-6 | `bun run --cwd apps/saas-crm test src/test/pages.test.tsx`; read `onUnhandledFrame: 'error'` in the test setup |
| C-7 | Each page that reads data shows loading, error with retry, empty and data | design:AC-7 | `bun run --cwd apps/saas-crm test src/test/pages.test.tsx` |
| C-8 | Creating a task in `PageTasks` and a lead in `PageDeals` shows the new record in the list | design:AC-8 | `bun run --cwd apps/saas-crm test src/test/pages.test.tsx` |
| C-9 | Each page of `saas-crm` has no axe violation in the light and the dark theme | design:AC-9 | `bun run --cwd apps/saas-crm test src/test/accessibility.test.tsx` |
| C-10 | `templates:check` fails when a page imports a block its graph does not name, when the graph names one the page does not import, and when a route and the template graph differ | design:AC-10 | `bun test --isolate scripts/check-templates.test.ts` |
| C-11 | `tc96 add templates/saas-crm/tasks` installs `tasks-1` and `record-dialog-tasks-1`, writes no page, route or mock, and prints the guide | design:AC-11 | `bun run test:registry` |
| C-12 | `tc96 add templates/saas-crm` installs the blocks of every page once, and `--prompt` prints the guide and writes nothing | design:AC-12 | `bun run test:registry` |
| C-13 | A consumer outside the repository installs the blocks of `templates/saas-crm/tasks` from the packed CLI and type-checks | design:AC-13 | `bun run test:consumer:registry` |
| C-14 | Storybook has no `Templates` root, and no file imports from `apps/storybook/src/templates` | design:AC-14 | `bun run templates:check`; `ls apps/storybook/src/templates` fails |
| C-15 | The LawTech and FinTech screens open as apps with the behavior their stories prove today | design:AC-15 | `bun run --cwd apps/lawtech-office test`; `bun run --cwd apps/fintech-finance test` |
| C-16 | No feature file is added | D-1 | `git diff --name-only f86fa958` lists no `.feature` |
| C-17 | No app imports `@tc96/patterns` or `@tc96/primitives` | D-2 | `git grep -nE "@tc96/(patterns\|primitives)" -- apps/saas-crm/src apps/lawtech-office/src apps/fintech-finance/src` prints nothing |
| C-18 | No page passes a breadcrumb or an active item; the layout route reads them from `staticData` | D-3 | read `apps/saas-crm/src/routes/_app.tsx` |
| C-19 | Every app pins msw 3.0.7 and no data library | D-4 | read the `package.json` of each app |
| C-20 | The apps add no test runner the repo did not have | D-5 | read the `package.json` of each app |
| C-21 | The check compares `contains` and `frame` with the code and the ends of the other relations with the nodes | D-6 | read `scripts/check-templates.ts` and its tests |
| C-22 | Each pull request holds only the tasks of its group | D-7 | read the commits of each pull request |
| C-23 | Each template app holds more than one page or names the reason in `docs/TEMPLATES.md` | A-1 | `ls apps/*/src/pages` |
| C-24 | The CLI writes no page, route or mock | A-2 | the file list asserted in `packages/registry/src/cli.test.ts` |
| C-25 | `SingleShell` is in the public baseline, and the router is a dependency of the apps only | A-3 | `bun run public-api:check`; `git grep react-router -- packages` prints nothing |
| C-26 | No app answers a request outside MSW | A-4 | read `src/api` and `src/mocks` of each app |
| C-27 | Each task ran on the model of the Models table, or `run.md` says why not | A-5 | read `run.md` |
| C-28 | Each rule is proved at the lowest level that can prove it | TEST-01 | read the Rules table of the spec |
| C-29 | Each criterion has a proof that exists | TEST-02 | open each file of the Rules table |
| C-30 | Each new test fails when its behavior is removed | TEST-03 | read the assertions |
| C-31 | The CLI and `templates:check` refusals are tested | TEST-04 | read `cli.test.ts` and `check-templates.test.ts` |
| C-32 | MSW is the only double | TEST-05 | read the test files of the apps |
| C-33 | The records and handlers are reset between tests | TEST-07 | read the test setup of the apps |
| C-34 | Local runs are scoped | TEST-08 | read `run.md` |
| C-35 | The app tests run on pull requests | TEST-09 | read `.github/workflows/templates.yml` |
| C-36 | Navigation uses links and actions use buttons | A11Y-01 | `accessibility.test.tsx` and the roles used in `navigation.test.tsx` |
| C-37 | The menu and the opened dialogs work by keyboard | A11Y-02 | read the keyboard case of `navigation.test.tsx` |
| C-38 | Every control has a name | A11Y-03 | `accessibility.test.tsx` |
| C-39 | Contrast passes in both themes | A11Y-04 | `accessibility.test.tsx` |
| C-40 | Each page is checked in CI | A11Y-08 | read `.github/workflows/templates.yml` |
| C-41 | An axe exception has a row with its owner | A11Y-09 | read `docs/accessibility.md` |
| C-42 | The frame is not a block, in the docs and in the catalog | BLOCK-02 | `bun run blocks:check` |
| C-43 | Pages pass data and callbacks; no block fetches | BLOCK-12 | read the pages; `git diff --stat f86fa958 -- packages/blocks/src` shows no code |
| C-44 | Pages pass `pending`, `error` and `onRetry` when the block takes them | BLOCK-13 | read the pages |
| C-45 | `BLOCK-23` gives the frame to the template | BLOCK-23 | read `docs/foundations/blocks.md` |
| C-46 | CI and local runs call the same scripts | TOOL-02 | read `.github/workflows/templates.yml` |
| C-47 | `templates:check` writes no file | TOOL-03 | read `scripts/check-templates.ts` |
| C-48 | Each lint suppression gives its reason | TOOL-04 | read the diff |
| C-49 | The new versions are pinned exactly | TOOL-05 | read the `package.json` of each app and `docs/REQUIREMENTS.md` |
| C-50 | No commit skips a hook | TOOL-07 | read `run.md` |
| C-51 | Files change only inside the tree of `tasks.md` | placement | `git diff --name-only f86fa958` |
| C-52 | `apps/fintech-finance` and `apps/lawtech-office` exist | A-6 | `ls apps` |
| C-53 | `run.md` shows a screenshot of each page of each app | A-7 | read `run.md` and `docs/runs/templates-and-pages/screens/` |
| C-54 | Page, hook, api and handler each call only the next one | DF-01 | read one page of each app from top to bottom |
| C-55 | Each call of `src/api` ends in a value or a thrown failure | DF-08 | read `src/api` |
| C-56 | An optimistic change ends replaced or rolled back | DF-10 | read the hooks; the error cases of `pages.test.tsx` |
| C-57 | A GET handler changes no record, and a write answers with the record | DF-14 | read `src/mocks/handlers` |
| C-58 | The spec lists the actions of each page | DF-15 | read § Actions of the spec |
| C-59 | The route loads the data of its first paint | PERF-05 | read the loaders in `src/routes` |
| C-60 | Every list the handlers answer is paged | PERF-06 | read `src/mocks/handlers` |
| C-61 | State is not only color in `SingleShell` and the pages | A11Y-05 | `SingleShell` draws no state; read the pages |
| C-62 | Tooling files are committed apart from feature code | TOOL-11 | `git log --stat` of `bunfig.toml` and `.github/workflows` |
| C-63 | CI type-checks every app | TOOL-12 | read `.github/workflows/templates.yml` |
| C-64 | The decisions of the conversation are in ADR 0020 | DOC-01 | read it |
| C-65 | The new map opens with Status and Applies to | DOC-02 | read `docs/TEMPLATES.md` |
| C-66 | `docs/index.md` says which doc governs a template | DOC-03 | read it |
| C-67 | No doc restates a `BLOCK-*` rule | DOC-04 | read the docs of the diff |
| C-68 | `AGENTS.md` only points to the new doc | DOC-05 | read the diff |
| C-69 | The new docs do not repeat file layouts the code shows | DOC-06 | read them |
| C-70 | Every relative link of the changed docs opens | DOC-07 | follow the links of the diff |
| C-71 | The new apps have their rows in `docs/STRUCTURE.md` | DOC-08 | read it |
| C-72 | Each section names its subject | WRITE-01 | read the new docs |
| C-73 | One word for each of template, page, frame | WRITE-05 | read the new docs |
| C-74 | A doc over 100 lines has a contents list | WRITE-06 | `wc -l` of the new docs |
| C-75 | No text depends on a date | WRITE-07 | read the new docs |
| C-76 | The skill description follows the writing foundation | WRITE-09 | read `template-assembly/SKILL.md` |
| C-77 | `templates:check` says what failed, the doc and the fix | WRITE-10 | read its messages |
| C-78 | External claims link their source | WRITE-11 | read the new docs |
| C-79 | The new docs are in English | WRITE-12 | read them |

## Not applicable

- `TEST-06` — no flaky test is touched; the ones open in #911 and #913 leave with their stories.
- `A11Y-06`, `A11Y-07` — `SingleShell` has no form field and no motion; those of the pages are drawn by blocks this delivery does not change.
- `DF-02`, `DF-03`, `DF-04`, `DF-05`, `DF-06`, `DF-07`, `DF-09`, `DF-11`, `DF-12`, `DF-13` — server rules; the repo has no server (`AGENTS.md`), and MSW stands in for one only in a demo.
- `PERF-01`, `PERF-02`, `PERF-03`, `PERF-04`, `PERF-07` — no performance change, budget or service.
- `WRITE-02`, `WRITE-03`, `WRITE-04`, `WRITE-08` — no foundation is added and no rule gets a new ID.
- `BLOCK-01`, `BLOCK-03`, `BLOCK-04`, `BLOCK-05`, `BLOCK-06`, `BLOCK-07`, `BLOCK-08`, `BLOCK-09`, `BLOCK-10`, `BLOCK-11`, `BLOCK-14`, `BLOCK-15`, `BLOCK-16`, `BLOCK-17`, `BLOCK-18`, `BLOCK-19`, `BLOCK-20`, `BLOCK-21`, `BLOCK-22` — no block is added, renamed or changed.
- `TOOL-01`, `TOOL-06`, `TOOL-08`, `TOOL-09`, `TOOL-10` — the formatter and the hooks stay as they are.
