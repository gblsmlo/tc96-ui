# ActionBar

Not a pattern: the controlled bar a consumer shows over selected records, with the selection count, groups of actions, submenus in a popover and a clear button. The root barrel `packages/patterns/src/index.ts` re-exports `index.ts`, so the registry treats this folder as an area that ships only with the items whose files import it. It keeps no selection state: the consumer passes `selectedCount`, `selectedRows` and `actions` and handles `onSelect` and `onClearSelection`. The one state it owns is the position the person dragged it to, kept only when the consumer passes `storageKey`.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `action-bar.tsx`, the bar and its types |
| `hooks/` | `use-movable-offset.ts`, the drag, keyboard and localStorage of the move handle |
| `lib/` | `offset.ts`, the pure clamp and the stored format of the offset |
| `index.ts` | the barrel |

Import direction: `components/` → `hooks/` → `lib/`; `components/` → `@tc96/primitives/button`, `@tc96/primitives/menu`, `@tc96/utils`, `@phosphor-icons/react` and React only. It never imports a pattern. `hooks/` and `lib/` are internal: `index.ts` does not export them.

## Dependents

Imported by path, not through `index.ts`, so moving `components/action-bar.tsx` breaks them:

- `data-grid/components/data-grid-selection-actions.tsx` (the `ActionBarContext` type), which makes the `collection` registry item ship this folder.

## Invariants

- Renders nothing while `selectedCount` is below 1.
- Its texts default to pt-BR and come from props: `label` (the toolbar name), `formatSelection(count)` (the count text, never joined from words in the bar) and `clearSelectionLabel`.
- An item with `submenu` opens a non-modal `Menu` above the bar (`side="top"`) and never calls its own `onSelect`; each submenu item calls its `onSelect` with the same `{ selectedCount, selectedRows }` context. A submenu item with its own `submenu` is a COSS `MenuSub` (`MenuSubTrigger` and `MenuSubPopup`) opening to the side, at any depth, and never calls its own `onSelect` either (the `Mais ações` of `Blocks/Data/Tasks`, owner, 2026-12-13).
- The bar is `role="toolbar"` named "Ações dos itens selecionados"; the clear button exists only with `onClearSelection`, named "Limpar seleção".
- `notice` adds an `output` (implicit `role="status"`) above the bar and wraps both in a column `div`; without it (or with an empty string) the toolbar stays the root, as before, and `className` always lands on the toolbar. The notice sits outside the toolbar so a long text wraps instead of widening the bar.
- Floating placement belongs to the caller: `DataGridSelectionActions` and `CollectionFrameOverlay` position the bar, the bar itself does not. A moved bar is shifted from that place with the CSS `translate` on its root (the notice column when there is one, so both move together), never repositioned.
- Moving is opt-in: without `storageKey` the grip stays a decorative icon and the root carries no `style`. With it, the grip is a ghost `Button` named `moveLabel`; a drag or the arrow keys (8px, Shift 40px) move the bar, Home or a double click put it back. The offset is clamped so the bar stays inside the viewport, again on window resize and when a saved offset is read.
- The offset is saved in `localStorage` under `storageKey` as `{"x":…,"y":…}` in whole pixels at the end of each drag or key press, and the key is removed when the bar is back at rest. It is read in a layout effect after mount, so a server render and the first client render match. A missing, unreadable or blocked storage leaves the bar at rest. This is the one persistence inside `packages/patterns/src`, an exception the owner chose on 2026-12-03 over a controlled prop with a separate hook; the consumer chooses the key, and two bars with the same key read the same saved position when they mount.

## Styling

- `data-slot="action-bar"` on the toolbar, `data-slot="action-bar-notice"` on the notice and `data-slot="action-bar-handle"` on the move handle, for consumers and tests; not styled. `data-dragging` sits on the root while a drag is in progress, for a consumer that animates the bar's position.
- Group dividers are an `hr` with `aria-orientation="vertical"`. Colors only from theme tokens (`bg-popover`, `border`, `bg-border`).
- `scripts/override-exceptions.json` has no entry for this folder.

## Verify

```bash
bunx biome check packages/patterns/src/action-bar
bun test packages/patterns/src/action-bar
bun run typecheck && bun run boundaries:check && bun run overrides:check && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/action-bar
```

`Patterns/ActionBar` (`apps/storybook/src/patterns/action-bar/`) is documented in the six component pages: the interaction tests are the `play` functions of `Patterns/ActionBar/Behavior`, every story runs axe with `test: 'error'`, and `api-reference.mdx` is its API Reference.

## Pointers

- Public API: `index.ts` and the `parttens` entry of `docs/architecture/public-api-exports.json`.
- Decisions: `docs/architecture/tc96-ui.md`, section "ActionBar, Pagination e Toolbar: uma pasta por componente da sidebar".
