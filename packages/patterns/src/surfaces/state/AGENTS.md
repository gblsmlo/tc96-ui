# State surface pattern

The surface shown in place of the data of a region: `StateSurface` shows one of five kinds (empty, no result, error, permission, not found). The consumer passes the kind and the copy; the pattern never fetches, maps API error codes to kinds or ships CSS.

## Map

| Folder | Holds |
| --- | --- |
| `core.ts` | React-free surface: kinds tuple, kind to role map, prop types |
| `composition/state-surface/` | `StateSurface` on the COSS `Empty`, with its contract tests |

Import direction: `composition/state-surface/` → `core.ts`. Composition imports COSS (`empty`), `IconFrame` from `@tc96/primitives/icon-frame` and `@phosphor-icons/react`; `core.ts` imports only React types.

## Dependents

- `packages/patterns/src/index.ts` re-exports `surfaces/state/index`.
- `record-preview/composition/record-preview/record-preview.tsx` imports `StateSurface` by file path for the error and not found states; renaming `composition/state-surface/state-surface.tsx` breaks it. Adoption in `collection` and `record-dialog` is a later unit. A pattern that imports it by file path receives the files without the barrel.

## Invariants

- The role is fixed by kind and no `aria-live` is set: `error` and `permission` are `alert`, the others `status`. There is no override prop.
- `icon` replaces the default icon inside the `IconFrame` (`shape="rounded"`, `variant="color"`, `size="xl"`); `null` removes the frame entirely. The frame is decorative and `aria-hidden`.
- `actions` is a slot; the pattern forces no button variant.
- Loading is not a kind: the region draws its own skeleton, which keeps the size of the content. `StateGuard`, which switched between the data, a spinner and the surface, was removed on 2026-12-24: nothing mounted it.

## Styling

| Attribute | Where |
| --- | --- |
| `data-kind` | the `Empty` root of `StateSurface`, one of the five kinds |

- `error` and `permission` pass `color` from `STATE_SURFACE_ICON_COLORS` (`var(--destructive)`), so `IconFrame` sets the icon color and a 6% tint inline and no bg class is added. The other kinds pass no `color` and use `bg-muted/60` through `className` with the default `text-foreground`. Do not add a bg class to the colored kinds: the inline background wins.

## Verify

```bash
bun test --isolate packages/patterns/src/surfaces/state
bun fmt --check packages/patterns/src/surfaces/state && bun lint --no-script packages/patterns/src/surfaces/state
bun run typecheck && bun run lint && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook --project=storybook-dark src/patterns/surfaces/state
```

The stories are in `apps/storybook/src/patterns/surfaces/state/`: `Default` is `empty` and `States` has the other four kinds. The role, the icon and the row of actions are contract tests, in `state-surface.test.tsx`.

## Pointers

- Public API: `index.ts` and the `state-surface` entry of `docs/architecture/public-api-exports.json`.
- Decisions: `docs/architecture/tc96-ui.md`; measured contrast: `docs/accessibility.md`.
