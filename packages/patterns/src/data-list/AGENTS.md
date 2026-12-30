# DataList

A flat or grouped list of one collection, usable alone or mounted by `CollectionLayoutOutlet`. The consumer passes the collection, the grouping and `renderRecord`, usually built from the `DataListRow` parts. Its only state is the uncontrolled group collapse and the uncontrolled expanded records.

## Map

| Folder | Holds |
| --- | --- |
| `components/` | `DataList`, `DataListGroup`, the `DataListRow` parts with `DataListRowSelect` and `DataListRowExpandToggle`, the `DataListHeader` parts with `DataListHeaderSelect`, the row skeleton and the memoized item with its sub-rows (`data-list-item.tsx`) |
| `index.ts` | the barrel |

Import direction: `components/` → `layout-shared/lib/project-collection.ts`, `interactive-descendants.ts`, `skeleton-keys.ts`, `layout-shared/hooks/use-loading-row-count.ts` and `layout-shared/types/`. It never imports another layout. The folder is `data-list/` because `list/` is the List pattern.

## Dependents

- `packages/patterns/src/index.ts` re-exports `index.ts`; `collection/composition/collection-layout-outlet.tsx` imports the view by file path and mounts it, so the `collection` registry item ships this folder.
- `collection/composition/collection-record/collection-list-row.tsx` imports `components/data-list-row.tsx` by file path and draws the row of a record.
- `scripts/bench/list.bench.ts` imports `index.ts`.

## Invariants

- `DataListRowSkeleton` with `fields` (a width class or pixels, the header cell widths) draws one placeholder per field in a `DataListRowField always columns`, 16px apart like the real fields, and replaces `pills` and the action; `media` also takes `checkbox` (`size-4`, `me-3`, the plain `DataListRowSelect`). The `Collection` list passes both so the loading row has the shape of the loaded one.
- The flat list resolves its skeleton row count with `useLoadingRowCount` (`loadingCount`, else the last loaded count up to 20, else `DEFAULT_LOADING_ROWS`); grouped lists use `loadingCount`, else `DEFAULT_LOADING_ROWS`, per group.
- `DataList` renders the flat collection with `h2` titles and grouped lists with `h3`. The group collapse button is named by `getGroupToggleLabel(label, collapsed)`, whose default is `Expand`/`Collapse` and the label. An empty flat list (`grouping === null`, not loading) renders `emptyMessage` in the COSS `Empty` block, like an empty group. A grouped list with no group at all, such as the days of a period with no entry, draws the empty message and the loading rows of the flat list instead of a blank box, never the source records. With `collapseEmptyGroups`, a manual choice wins, an untouched group reopens when it gets items, every group stays open while loading, the group add button stays mounted and disabled while loading, the group count is a `Skeleton` inside the badge instead of a zero, and `onCollapsedGroupIdsChange` reports the effective list.
- `DataListRow` is only structure: the root `article` and its `DataListRow*` slots, with no content props; the consumer fills each slot. `DataListRowOpenTrigger` stretches over the row (`after:absolute inset-0` against the `relative` root). `DataListRowLeading` and `DataListRowField` are `pointer-events-none` with `interactiveDescendants` raised, so a plain area reaches the trigger; a focusable that is not a control (a `tabindex="0"` span, such as `DateProperty` with `tooltip`) takes pointer events so its tooltip opens on hover, and a click on it is forwarded to the row's trigger with `.click()`, while a control (`interactiveControls`) keeps its click. Clicks that bubble through a portal (a popover inside a property) or were `preventDefault`ed are not forwarded. `DataListRowAction` sits above the trigger with `z-10`. Both areas share one internal `PlainArea`, whose `onClick` carries the only comment in the layout, an `oxlint-disable-next-line` for `jsx-a11y/no-static-element-interactions` and `jsx-a11y/click-events-have-key-events`: the click is a mouse-only mirror of the trigger, which is the keyboard path.
- `DataListRowSelect` with children hides the media and shows the checkbox on `group-hover/data-list-row`, `group-focus-within/data-list-row`, when it holds a `[data-checked]` and on `pointer-coarse`, so the checkbox stays reachable by keyboard and touch; without children it is a plain checkbox before the other leading parts. Selection is the consumer's: `DataListRow selected` only paints the row and sets `data-state="selected"`.
- `DataListRowSkeleton` wraps the row in an `output` with `aria-busy`, because an `article` cannot be `status`.
- Rows sit 2px apart (`gap-0.5` on `data-list-items` and `data-list-group-items`); a plain `DataListRowSelect` sits 16px before the icon (`me-3` over the leading `gap-1`).
- The body `p-1` plus the row `px-1.5` put the row content 10px from the list border, the `px-2.5` of a Data Table cell, so the checkbox, the leading icon and the title keep their x when the layout switches between List and Table. `DataListRowAction` has `-me-1.5` so the glyph of its `icon-sm` button ends 10px from the border, as the title starts 10px from it. The group header (`min-h-10`, 40px like the table group row) has no start padding, so its chevron centers on the row checkbox, and its `size-4` icon and title land on the row icon and title. Its toggle, icon, title and count are the shared `CollectionGroupLabel`, the label of the table and the grid group rows. The direct children of `DataListRowField` are `leading-none`, so an inline property surface wrapped in a plain `div` centers on the row instead of resting on the text baseline 2px higher. The fields inside one `DataListRowField` sit 16px apart (`gap-4`), so a consumer that puts several fields in one area passes no gap of its own.
- `columns` builds that header row through `DataListColumnsHeader` (`components/data-list-header.tsx`, also drawn by the `Collection` fallback): `DataListColumn` is the props of `DataListHeaderCell` plus `id` and `label`, and a `label` may hold an icon beside the text, and the first column without `className` takes `min-w-80 flex-1`, the width of `DataListRowBody`. With `getSubRecords` that column starts 32px later (36px below `sm`), the slot of `DataListRowExpandToggle`, so its label stays over the row title, as the Data Table does with `EXPAND_SLOT_INSET_CLASS`; its minimum width grows by the same, so the other columns stay over their fields. `DataListRowBody` takes the 20px per depth of a sub-row off its minimum width (`--data-list-row-indent`), so the fields of a sub-row stay under the same columns in a narrow list (tested). `header` wins over `columns`. `selection` renders `DataListHeaderSelect` before the first column; the selection state is the consumer's.
- The header row copies the Data Table head (`TableHead`): 40px with the wrapper's bottom border (`h-[calc(--spacing(10)-1px)]`), `text-sm font-medium leading-none whitespace-nowrap text-muted-foreground`, and the same `color-mix` background as its `thead`, so the two layouts read the same when switched. A change to either side changes the other.
- `header` renders a column header row above the list, sticky at the top at `z-30`; with it the wrapper has no padding and only the body (`data-list-body`) keeps `p-1`, the header spans the full width with `px-2.5` so its cells line up with the rows (`p-1` of the body plus `px-1.5` of the row), and the group headers stick at `top-9`, below it. Its `DataListHeaderCell` hides below `lg` like `DataListRowField` unless `always`, so a cell given the field's width stays aligned with it. With `onSort` the cell label is the shared `CollectionSortHeader` button (the one the table header uses) and `sortDirection` sets its arrow; the sort itself is the consumer's.
- `enableColumnResizing` puts a separator at the start edge of every column but the first, which takes the remaining width (owner, 2026-12-30; off by default, as in the tables). The width lives in `columnSizing` by column id (`onColumnSizingChange`, or uncontrolled) and reaches the header cell, the `DataListRowField` and the skeleton field that carry the same `columnId`. A drag stops where the first column reaches its minimum width; arrow keys move it 8px and a double click gives the declared width back. `enableResizing: false` leaves a column out. For the fields to sit under their titles, each one is a direct child of the row: the row and the header share the 12px gap, `DataListRowTrailing` does not.
- The frame is the one of the tables: `rounded-md border bg-background`.
- `DataList` is `min-h-0 flex-1` and scrolls itself through the `ScrollArea` of `@tc96/primitives/scroll-area`, fading only its bottom edge through `viewportProps`, because its group headers stick to the top opaque, at `z-20` above the row fields' `z-10`, and a top fade would wash them out. Its vertical scrollbar starts below the sticky `data-list-header` through the shared `useScrollbarInsets`, as in the Data Table, so only the rows region shows a scrollbar.
- The consumer's renderer runs in a memoized leaf below the stateful component: it re-runs only when its identity or inputs change, so a renderer that reads other state with a stable identity goes stale.

- With `getSubRecords`, `DataList` provides a tree context and `DataListItem` draws each expanded record's sub-records right after it, through the same `renderRecord`, at any depth; `DataListRow` sets `data-depth` from it. A row shows its toggle only where the consumer places `DataListRowExpandToggle`, which renders nothing outside that context, the caret button (`aria-expanded`, named by `getExpandToggleLabel`, else the English `collection.expandRecord` and `collapseRecord` of the vocabulary with the record label) for a record with sub-records, and an empty `size-8 sm:size-7` space for one without, so titles line up; it indents 20px per depth, like `DataTableExpandToggle`, and sits 4px before the next part (`-me-2`). Expansion is controlled by `expandedIds` with `onExpandedIdsChange`, or uncontrolled from `defaultExpandedIds` (every record collapsed). Sub-records are not projected, so a group never counts them, and selection stays the consumer's: `Collection` draws a sub-row checkbox disabled.

- `DataListRow` `density` is the shared `CollectionDensity`, with the row heights of the tables: `compact` (36px), `medium` (44px, the default), `comfortable` (56px).

## Styling

| Attribute | Where | Read by |
| --- | --- | --- |
| `data-slot="data-list-row-select\|data-list-row-select-media"`, `data-reveal` | `DataListRowSelect`, its media and the wrapper that swaps the media for the checkbox | consumers and tests; the swap reads `group/data-list-row` and `group/data-list-row-select` |
| `data-collection-grouping`, `data-interactive` | `DataList`, `DataListRow` | consumers |
| `data-depth` | `DataListRow` inside a list with `getSubRecords`, and the `data-list-row-expand` wrapper | consumers and tests |
| `data-slot="data-list-row-expand\|data-list-row-expand-toggle"` | `DataListRowExpandToggle` and its caret button | consumers and tests; the expand contract in `Patterns/DataList/Behaviors` (`SubRowsExpandAndCollapse`) |
| `data-state="selected"`, `data-density` | `DataListRow` | consumers |
| `data-media="avatar\|icon\|none"`, `data-lines`, `data-pills` | the `output` of `DataListRowSkeleton`, from `loadingAnatomy` | tests, to check the loading row follows the row anatomy; not styled |
| `data-slot="data-list-header\|data-list-header-row\|data-list-header-cell\|data-list-header-select"` | the sticky header wrapper, `DataListHeader`, `DataListHeaderCell` and the cell of `DataListHeaderSelect` | consumers and tests |
| `data-slot="data-list-row"`, `data-list-row-leading\|body\|title\|title-trigger\|description\|header\|content\|footer\|trailing\|field\|action` | the `DataListRow` root and slots | consumers and tests; the click contract is in `Patterns/DataList/Behaviors` |

- Hover-only affordances pair `group-hover` with `group-focus-within` and `pointer-coarse:opacity-100`, because `hover:` does not fire on touch in v4.
- Both `Separator`s take `bg-border/40` (`components/data-list-group.tsx` and `components/data-list.tsx`).

## Verify

```bash
bun test --isolate packages/patterns/src/data-list
bun fmt --check packages/patterns/src/data-list && bun lint --no-script packages/patterns/src/data-list
bun run typecheck && bun run lint && bun run public-api:check
cd apps/storybook && bunx vitest run --project=storybook src/patterns/data-list
bun scripts/bench/list.bench.ts --compare scripts/bench/results/list.base.json --gate
```

Run the bench when rendering changed: `--gate` exits 1 when a render counter rose or a scenario disappeared; timing only warns. Regenerate the baseline with `--json` on an idle machine and update `README.md` in the same change.

The stories are in `apps/storybook/src/patterns/data-list/`, on `Patterns/DataList`: Default, Compositions, Layouts, Variants, Sizes, States and Behaviors, over the tasks of `collection/fixtures/tasks.ts`; Measures holds the geometry and is hidden from the sidebar. `components/data-list.test.tsx` covers what needs no event: the heading levels, the empty and the loading list.

## Pointers

- Public API: `index.ts` and the `patterns` entry of `docs/architecture/public-api-exports.json`.
- Section "Calendar, Gallery, List e Data Table: o renderizador do consumidor numa folha memoizada" of the architecture doc.
- Decisions: `docs/architecture/tc96-ui.md`; accessibility: `docs/accessibility.md`, sections "Regras" and "Boas práticas".
- The collection outlet that mounts this layout, and the shared code it imports: `packages/patterns/src/collection/AGENTS.md`.
