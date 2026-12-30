# App shell pattern

The frame of an application ([ADR 0017](../../../../.specs/adr/0017-app-shell-pattern.md)): a sidebar and a main area, each with a header, a middle and a footer, and the ready parts that fill them. The app passes data, texts, a link renderer and callbacks; the pattern never routes, fetches, reads cookies or applies a theme.

## Map

| Folder | Holds |
| --- | --- |
| `composition/app-shell/` | `AppShell`: the provider of the open state, the labels, the link renderer and the `layout`, with the contract tests of the parts |
| `composition/app-shell-sidebar/` | `AppShellSidebar`, its header, title, content and footer, and the `rail` and `panel` columns |
| `composition/app-shell-main/` | `AppShellMain`, its header with the breadcrumb, body and footer |
| `composition/app-shell-<part>/` | one ready part each: navigation, search, workspace switcher, user menu, back button, notifications, page actions, projects, usage, sections |
| `components/shell-identity.tsx` | internal: the avatar or logo with a name and a detail, alone or as the button of a menu, for the user menu and the workspace switcher |
| `store/` | the context the parts read; a part outside an `AppShell` throws, except `AppShellPageActions` |
| `lib/resolve-shell-location.ts` | `resolveShellLocation`: the active items and the breadcrumb, from the navigation and the path of the address |
| `core.ts` | the `Shell*` types, the English labels and `toShellRoutes`, with `core.test.ts` |

It imports `widgets/shared/progress-ring` (projects) by file path, and takes the breadcrumb, the search, the notifications and the account items from `header-shared`, which `navbar` uses too.

## Dependents

- A consumer mounts `AppShell` and its parts in its layout route, imported from `@tc96/ui/web`.
- `patternNames` and `patternSources` in `packages/registry/src/manifest.ts`, and the folder list of `scripts/test-patterns.ts`.
- The stories are in `apps/storybook/src/patterns/app-shell/`.

## Invariants

- No part takes `className` or `style` (ADR 0017, D3). A new look is a named option.
- The sidebar headers set no landmark, because `layout="rail"` has two of them and each would be a banner. The app wraps their content in a `header`.
- `AppShellMain` renders the `main` landmark with `min-w-0`, so a wide page scrolls inside its own container instead of widening the main area.
- `AppShellSidebarContent` places its direct children: `align="between"` needs two of them, such as two `AppShellNav`. Two navigations need different `label`s.
- `layout="rail"` widens the sidebar to the icon width plus `16rem` and lays its two columns in a row; collapsing clips the panel, and picking a section opens the sidebar again. On a phone the two columns stay side by side in the sheet, and each one scrolls on its own.
- `AppShellPageActions` is written in a page and drawn in `AppShellMainHeader`, through a portal into the two places the header registers in `store/page-actions-context.ts`. It is the one part that does not throw outside an `AppShell`: a page is also drawn alone, and then it shows its actions itself.
- `AppShellSearch` owns its open state and the ⌘K / Ctrl+K listener on `document`, so a shell mounts one. Picking a page closes the dialog, then calls `onNavigate(href)`.
- Active items set both `isActive` and `aria-current="page"`. The section buttons and the trigger of a branch are not pages, so they turn off the `aria-current` that `isActive` sets. A branch with sub items starts open when it or a child is active. An item with `actions` shows its menu and drops its `badge`.
- `resolveShellLocation` compares whole segments of the path, never text: `/crm-report` is not under `/crm`. The longest link wins, and `/` is active only at the home page. It reads no router: the app passes `pathname`.
- Sign out and the theme choice render only with their callback; the theme also needs `theme`.

## Verify

```bash
bun run test:scope app-shell
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/app-shell/
```
