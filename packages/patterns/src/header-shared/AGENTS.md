# header-shared

Not a pattern: the header parts that `app-shell` and `navbar` share ([ADR 0018](../../../../.specs/adr/0018-navbar-pattern.md), D4). It has no barrel, no registry item and no public name; each pattern wraps a part with its own name, labels and trigger.

## Map

| File | Holds |
| --- | --- |
| `components/header-breadcrumb.tsx` | the trail; below `md` only the current page shows |
| `components/header-notifications.tsx` | the bell, its popover and the list |
| `components/header-search.tsx` | the command dialog and the ⌘K / Ctrl+K listener; the trigger comes from the pattern |
| `components/header-account-items.tsx` | the items of the account menu: extra actions, theme and sign out |
| `core.ts` | the types and the English labels, with `core.test.ts` |

## Invariants

- A part takes its texts as `labels` and never reads the context of a pattern, so neither pattern imports the other.
- A file lives here only when both patterns use it.
- `HeaderSearch` listens on `document`: a page with an `AppShell` and a `Navbar` mounts one search.

## Verify

```bash
bun run test:scope app-shell
bun run test:scope navbar
```
