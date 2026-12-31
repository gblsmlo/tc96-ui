# layout-shared

Not a pattern: the code two or more collection layouts (`calendar`, `data-grid`, `data-table`, `gallery`, `kanban`, `data-list`) share, so a layout used alone never imports `collection` (`.specs/collection/design.md`, section 6). It has no barrel and no registry item: the registry ships each file with the items whose files import it. `collection` re-exports its public names (`CollectionRecords`, `CollectionGroup`, `projectCollection`, the view status and cell skeleton types).

## Map

| Folder | Holds |
| --- | --- |
| `components/` | the table parts, each taking its `data-slot` and row selector as props: `SelectionActions`, `RowReorderProvider` with `RowDragHandle` (dnd-kit), `EditableInputCell`, `CellSkeleton`, `CollectionGroupLabel` (the group row label of the three row views), and the header parts: `CollectionSortHeader` (the sort button of `DataGrid`, `DataTable` and `DataList`: muted, and in the foreground color on hover and on the sorted column) and `CollectionHeaderSelect` (the select-all checkbox of `DataTable` and `DataList`) |
| `hooks/` | `useDragPlugins` and `useDragTexts` (what dnd-kit says, in the language of the provider); the React state both table views share: `useScrollbarInsets`, `useControllableTableState`, `useLatestCallback`, `useCollapsedGroups`, `useEndReached`, `useLoadingRowCount`, the `useRowReorder` context, `onDemand` with `useOnDemand` (a part whose code downloads when it is asked for) and `useModifierKey` (`⌘` or `Ctrl`, for a shortcut hint); the last two also serve `header-shared` and `record-dialog` |
| `lib/` | React-free: `projectCollection`, `skeleton-keys`, `interactive-descendants`, and the table rules `group-runs`, `end-reached`, `row-reorder`, `collection-header` (the header surface classes of the table and the list), `layout-metrics` (the cell inset and the 40px header and group row height of the three row views), `column-width`, `editable-cell` and `format-value`, and `page-range` (the page clamp and the `first–last de total` numbers of the page bars) |
| `types/` | `collection-records.ts` (records, grouping, group, option), `density.ts`, `cell-skeleton.ts`, `gallery-skeleton.ts`, `view-status.ts` |

Import direction: `components/` → `hooks/` → `lib/` → `types/`. Nothing here imports a layout or `collection`; `selection-actions.tsx` imports the `ActionBarContext` type from `action-bar/components/action-bar.tsx`, which makes the registry ship `action-bar/` with the items that import it.

## Dependents

- The six layouts and `collection` import these files by path.
- Blocks and stories import `components/editable-input-cell` through `@tc96/patterns/layout-shared/components/editable-input-cell`.
- `scripts/bench-views.ts` (run by `release:check` as `bench:views`) imports `lib/project-collection.ts` by path, and `scripts/scopes.json` watches `lib/group-runs.ts` for the `collection` scope.

## Invariants

- `components/row-drag.tsx` and `hooks/use-drag-texts.ts` are the only files here that import dnd-kit, and only `row-drag-part.ts` and the layouts that drag reach them, the tables by `import()`: a table without `onRowMove` never downloads the library. `RowReorderProvider` asks for it when it becomes active, and `Collection` already when its definition reorders. Until it arrives the handles are disabled; then the rows mount again inside the drag context, so a play looks the handle up again once it is enabled.
- A file lives here only when two or more layouts, or a layout and `collection`, use it. Code one layout uses stays in that layout.
- `useScrollbarInsets` starts the vertical scrollbar below the sticky header and ends it above the sticky footer, through `--scrollbar-inset-start` and `--scrollbar-inset-end`, because the Base UI `ScrollArea` fixes `top` and `bottom` inline but not the margin. `--scrollbar-outset` moves both scrollbars of the tables and the vertical one of the list past the frame; without it they stay 4px inside.
- `interactiveControls` is `interactive-descendants` without `[tabindex]`, so `DataListRow` tells a control from a focusable property.
- DataTable, DataGrid and DataList put the first column's content 10px from the frame (`CELL_INSET_CLASS`, the `px-2.5` of the COSS `Table`), draw the header and the group row at 40px, and render the group label with `CollectionGroupLabel`: toggle, optional `size-4` icon, label and secondary `Badge` count at `gap-2`, the toggle at `-me-2 sm:-me-1`. A group label starts on the title column; with a selection column before it, the toggle sits in that column on the checkbox axis. `EditableInputCell` pulls its trigger 4px outward (`-mx-1`) so the edited text keeps the inset of the read-only text. The `Behavior` plays `Group icon and header line up with the title column` (DataTable), `Group and header line up with the title column` (DataGrid) and `Header and group line up with the rows` (DataList) fail when one layout drifts.
- `projectCollection` throws for `groupBy === null` and for an undeclared dimension.

## Styling

No CSS. The `data-slot` of each table part comes from the layout that renders it.

## Verify

```bash
bun fmt --check packages/patterns/src/layout-shared && bun lint --no-script packages/patterns/src/layout-shared
bun test ./packages/patterns/src/layout-shared/
bun run typecheck && bun run lint
```

A change here also runs the bun tests and plays of each layout that imports the changed file; their commands are in each layout's `AGENTS.md`.

## Pointers

- `.specs/collection/design.md`: why this folder exists and what moves next.
- `collection/AGENTS.md`: the pattern that mounts the layouts.
