# Navbar pattern

The bar at the top of a page, an app or a site ([ADR 0018](../../../../.specs/adr/0018-navbar-pattern.md)): a start, a center and an end, an optional second row, and the ready parts that fill them. The app passes data, texts, a link renderer and callbacks; the pattern never routes, fetches or applies a theme.

## Map

| Folder | Holds |
| --- | --- |
| `composition/navbar/` | `Navbar`, which gives the labels and the link renderer, and its slots `NavbarStart`, `NavbarCenter`, `NavbarEnd` and `NavbarRow` |
| `composition/navbar-<part>/` | one ready part each: brand, title, breadcrumb, search, notifications, user menu, people, switcher, menu, links |
| `components/merged-link.tsx` | merges text, classes and `onClick` into the element of `renderLink` |
| `store/` | the context the parts read; a part that needs it throws outside a `Navbar` |
| `core.ts` | the `Navbar*` types and the English labels, with `core.test.ts` |

The breadcrumb, the search, the notifications and the account items come from `header-shared`, which `app-shell` uses too.

## Dependents

- `patternNames` and `patternSources` in `packages/registry/src/manifest.ts`, and the folder list of `scripts/test-patterns.ts`.
- The stories are in `apps/storybook/src/patterns/navbar/`. `compositions.stories.tsx` holds the examples of construction (ADR 0019, D1): each shows a whole bar and writes its parts inline, so its code is ready to copy. `layouts.stories.tsx` holds only the `align` of `NavbarCenter`, `measures.stories.tsx` the positions, hidden from the sidebar. What a prop gives with no event is a test in `composition/navbar/navbar.test.tsx`.

## Invariants

- No part takes `className` or `style` (ADR 0018, D3). A new look is a named option.
- The slots set their own grid column, so any of them can be missing. `NavbarCenter align="center"` gives the two sides the same width from `md` up.
- `NavbarStart` shrinks first and truncates; `NavbarEnd` keeps its width.
- `NavbarLinks` hides below `md` and `NavbarLinksMenu` shows only there: a site mounts both with the same `items`.
- `NavbarSearch` listens to ⌘K / Ctrl+K on `document`: a page mounts one search, counting the one of an `AppShell`.
- The items an app adds to a menu are `MenuItem`s in `children`, in `NavbarMenu` and in `NavbarUserMenu`. There is no list of actions beside it.
- `NavbarSwitcher` takes the whole accessible name in `label`, because the current option belongs in it.

## Verify

```bash
bun run test:scope navbar
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/navbar/
```
