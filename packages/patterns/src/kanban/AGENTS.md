# Kanban

A board of columns of cards, usable alone or mounted by `CollectionLayoutOutlet`. The consumer passes `columns` with their cards and returns each card from `renderRecord`; cards drag with dnd-kit and the move is reported through `onRecordMove`, which the consumer accepts or rejects. Its only state is the optimistic drag override, the active column below `md` and the drag-scroll gesture.

## Map

| Folder | Holds |
| --- | --- |
| `composition/kanban-view/` | `KanbanView` and its server-render test |
| `components/` | the column, its frame (`KanbanColumnFrame`: box, header and card list), its settings popover (`KanbanColumnSettings`), the column selector, the badge, the card skeleton and the sortable card wrapper |
| `hooks/` | drag and drop, horizontal drag-scroll, the active column |
| `lib/` | the React-free drag helpers and the board class names (`board-layout.ts`) |
| `types.ts` | the column, actions, move and color option contracts |
| `test/` | the JSDOM setup of the server-render test, the kanban's own copy since it stopped importing `collection` (2026-12-11) |

Import direction: `composition/` → `components/`, `hooks/`, `lib/`, `types.ts`; `components/kanban-card-skeleton.tsx` imports `kanban-card/components/kanban-card` by path. It never imports another layout.

## Dependents

- `packages/patterns/src/index.ts` re-exports `index.ts`; `collection/composition/collection-layout-outlet.tsx` imports the view by file path and mounts it, so the `collection` registry item ships this folder.
- `collection/composition/collection-layout-fallback.tsx` imports `components/kanban-column-frame.tsx`, `components/kanban-column-selector.tsx` and `lib/board-layout.ts` by path, to draw the loading board before the view's code loads.
- `scripts/bench/kanban.bench.ts` imports `index.ts`.
- `kanban-card/` holds the card and its own `AGENTS.md`.

## Invariants

- The column settings button opens `KanbanColumnSettings` (a COSS `Popover` with native radio swatches and a `Switch`) when the actions carry `onColorChange` with `colorOptions` or the view has `onCollapsedGroupIdsChange`; otherwise it stays the plain button that calls `onSettingsOpen`. Collapse follows List and the tables: `collapsedGroupIds`, `defaultCollapsedGroupIds` and `onCollapsedGroupIdsChange` through the shared `useCollapsedGroups`; `KanbanColumn` takes `collapsed` as a prop. A collapsed column keeps the button, so the switch is the way back.
- A cross-column `dragOver` calls `event.preventDefault()` and goes through state: dnd-kit's optimistic DOM reorder moved the node outside React, which then failed in `removeChild`. Same-column reorders keep the dnd-kit plugin.
- When `onRecordMove` returns a promise, the dnd-kit suspension resumes immediately so the drop animation does not wait on the network. `false`, a rejection or a throw rolls back; `true` keeps the override until `columns` shows the card at the target.
- A card that changes column mounts again, so `KanbanView` gives the focus back to its grip handle after a move, a refusal (immediate or from a promise) and a `columns` change that moves the card, such as a rollback in the consumer's cache. It acts only when the handle had the focus and no drag is active; a focus the person moved elsewhere stays there.
- The whole card drags except interactive descendants; `KanbanCardOpenTrigger` drags only past 5px (touch: 250ms delay, 5px tolerance). The grip handle, visible only on focus, is the keyboard and assistive-technology activator; it ignores the pointer until focused, so a control in the card's top-left corner (the Tasks2 complete toggle) stays clickable.
- A card `getRecordCanMove` refuses renders without the sortable wrapper and the grip handle, so neither the pointer nor the keyboard picks it up; its column still takes the other cards. A per-record rule of the consumer (`moveWhen` in `Collection`) goes there, not into `onRecordMove`, so a card that cannot move never looks draggable.
- A card `getRecordPinned` accepts comes first in its column, in a sticky part (`data-slot="kanban-column-pinned-cards"`) the other cards scroll under, and never changes place in it: it is no drop target, its own vertical drag is ignored in `useKanbanDragAndDrop`, and it still drags to another column (owner, 2026-12-29). `lib/pinned-cards.ts` orders the cards before the drag reads them, so the index on screen is the index of the drag. The column has no top fade while it has a pinned card. The sticky part covers the 8px below its last card and takes them back with a negative margin, so the next card keeps the gap of every other card.
- `KanbanView` always renders the mobile panel and the desktop board and lets CSS pick one, so the active column's cards render twice: `renderRecord` must be pure and emit no DOM ids. Below `md` sorting is off; a collapsed column has no drop target.
- The board drag-scrolls only while card drag is enabled, and a click within 500ms of a drag is suppressed.
- `KanbanCardSkeleton` follows the card through `loadingAnatomy` (`descriptionLines`, `fields`, `counts`, `menu`, `assignee`), at the real line heights, and wraps the card in an `output` with `aria-busy`, because an `article` cannot be `status`; the stories check that the loading card keeps the loaded height. `KanbanBadge` accepts `tone` and ignores it.
- `KanbanView` and the collection's loading fallback draw the board with the same `lib/board-layout.ts` classes and every column with `KanbanColumnFrame`, so columns and card skeletons keep their position and size when the view replaces the fallback. The fallback sits in the collection's first chunk, so `kanban-column-frame.tsx`, `kanban-column-selector.tsx` and `board-layout.ts` import no dnd-kit and no popover: the column passes `KanbanColumnSettings` through `renderSettings`.
- While loading, the column header keeps its add button, settings button and settings popover mounted but disabled, and the count badge holds a `Skeleton` instead of a zero; `renderHeaderActions` is the consumer's and is not disabled.

## Styling

| Attribute | Where | Read by |
| --- | --- | --- |
| `data-slot="kanban-column-settings\|kanban-column-color-option\|kanban-column-collapse"` | the column settings popover, its swatches and its collapse row | consumers and tests; not styled |
| `data-kanban-column-option="<column id>"` | the column buttons of `KanbanColumnSelector` (below `md`) | consumers, as the `finalFocus` fallback of `RecordPreview` when the moved card is not rendered; not styled |
| `data-collapsed="true"` | `KanbanColumn` | the board width rule (`w-76`, `xl:w-88`) skips collapsed columns |
| `data-kanban-card-draggable`, `data-kanban-card-drag-id` | drag wrappers and handles | drag-scroll exclusion and focus restore after a move; not styled |
| `data-counts`, `data-description-lines`, `data-fields` | the `output` of `KanbanCardSkeleton`, from `loadingAnatomy` | tests; not styled |

- The header marker is the column `icon` (`CollectionLayoutOutlet` passes the group icon) or, without one, the `color` dot, inside a 28px box so an open and a collapsed column put it on the same line. A collapsed column keeps the open order: marker, title, count. The open header takes `px-5`, so the marker lines up with the card text. Columns are `h-full max-h-full` on the board: each column takes the board height and scrolls its own cards, and the board and the frame body never scroll vertically. The column viewport is a tab stop once its cards overflow, so a keyboard test that tabs into the cards counts it.
- Colors only from theme tokens; the column tint is `color-mix` over `var(--card)`. A column without `color` takes `defaultColumnColor` (`lib/column-color.ts`, `var(--color-slate-400)`, the gray of the first stage), so every column has a marker and a tint, and the settings swatch with that value reads as checked. Consumers and stories pass Tailwind primitive tokens (`var(--color-green-500)`) rather than hex values.
- Hover-only affordances pair `group-hover` with `group-focus-within` and `pointer-coarse:opacity-100`, because `hover:` does not fire on touch in v4.

## Verify

```bash
bun test --isolate packages/patterns/src/kanban
bun fmt --check packages/patterns/src/kanban && bun lint --no-script packages/patterns/src/kanban
bun run typecheck && bun run lint && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/kanban
bun scripts/bench/kanban.bench.ts --compare scripts/bench/results/kanban.base.json --gate
```

Run the bench when rendering changed: `--gate` exits 1 when a render counter rose or a scenario disappeared; timing only warns. Regenerate the baseline with `--json` on an idle machine and update `README.md` in the same change.

`Patterns/Kanban` (`apps/storybook/src/patterns/kanban/`) has one file per story group and also holds the stories of `KanbanCard`. `kanban-fixtures.tsx` reads `tasks.ts` through `collection/fixtures/kanban-tasks.tsx` and `deals.ts` through `collection/fixtures/pipeline-usage.tsx`. The plays of the hidden `measures.stories.tsx` start from loading and load after a 2s `sleep`. `composition/kanban-view/kanban-view.test.tsx` covers the names, the empty text, the hidden and collapsed columns and the loading marks.

## Pointers

- Public API: `index.ts` and the `patterns` entry of `docs/architecture/public-api-exports.json`.
- Section "Kanban: os dois layouts continuam renderizados" of the architecture doc.
- Decisions: `docs/architecture/tc96-ui.md`; accessibility: `docs/accessibility.md`, sections "Regras" and "Boas práticas".
- The collection outlet that mounts this layout, and the shared code it imports: `packages/patterns/src/collection/AGENTS.md`.
