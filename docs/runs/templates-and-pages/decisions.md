# Decisions: templates-and-pages

## D

| ID | Decision | Used by |
|---|---|---|
| D-1 | The spec has no feature file and its proofs are unit, component, static and consumer checks, by decision 0002 of the project | design:AC-1 |
| D-2 | An app imports `@tc96/ui/web` and `@tc96/blocks`, as a consumer does, and never `@tc96/patterns` or `@tc96/primitives` | design:AC-5, T-6, T-13, T-14 |
| D-3 | The active item and the breadcrumb come from the `staticData` of the routes, read in the layout route | design:AC-3, T-6 |
| D-4 | Mocks use msw 3.0.7, the version of `apps/storybook`, with plain arrays and no data library | design:AC-6, T-6 |
| D-5 | Apps are tested in Vitest browser mode with the Playwright provider, the runner `apps/storybook` already uses | design:AC-3, design:AC-6, T-6 |
| D-6 | `contains` is compared with the imports and `frame` with the routes; `opens`, `alternative` and `navigates` are written by hand and only their ends are checked | design:AC-10, T-10 |
| D-7 | The delivery is four pull requests: definition and `SingleShell` (T-1 to T-5), pilot (T-6 to T-9), graph and CLI (T-10 to T-12), migration (T-13 to T-17) | T-1 to T-17 |

## A

| ID | Question | Answer | At |
|---|---|---|---|
| A-1 | Is a template a product with several pages or one screen? | Template → Page → Blocks → Patterns → Primitives → Tokens; a template holds pages | conversation, 2026-12-22 |
| A-2 | Does the consumer get the page file, or the blocks and the guide? | The recommended one: the blocks and the guide | conversation, 2026-12-22 |
| A-3 | Export `SingleShell` from `@tc96/ui` and use TanStack Router in the pilot? | Yes, as recommended | conversation, 2026-12-22 |
| A-4 | What answers the requests of the apps? | MSW, <https://mswjs.io/> | conversation, 2026-12-22 |
| A-5 | Which model runs the tasks? | Sonnet for simple or low-complexity tasks | conversation, 2026-12-22 |
| A-6 | Is the FinTech screen an app of its own? | No objection: the default, `apps/fintech-finance`, and `apps/lawtech-office` for LawTech | stop 1 |
| A-7 | Say yes, or name what changes | Yes. Implement every phase without stopping, and feed the history with screenshots of the screens | stop 1 |

## Baseline

Requirements that did not come from the request. The owner kept them at stop 1.

- `suggested` Four states per page with data (design:AC-7). Source: `BLOCK-13`.
- `suggested` A new record shows in the list (design:AC-8). Source: common in CRM products; no reference was researched.
- `suggested` Accessibility of each page in both themes (design:AC-9). Source: `A11Y-08`.
