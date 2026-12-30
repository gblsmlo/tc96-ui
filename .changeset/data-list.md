---
'@tc96/ui': minor
---

`DataGrid`, `DataTable` and `DataList` share their names, their API and their header.

Rename in your code:

- `ListView` is `DataList`, and its parts start with `DataList`: `ListRow*` is `DataListRow*`, `ListGroup` is `DataListGroup`, `ListViewHeader*` is `DataListHeader*`, `ListViewColumn` is `DataListColumn`. The `data-slot` values follow: `list-view*`, `list-row*` and `list-group*` are `data-list*`, `data-list-row*` and `data-list-group*`.
- `createSelectColumn` is `createDataGridSelectColumn`, `createRowDragColumn` is `createDataGridRowDragColumn` and `PaginatedTable` is `DataGridPaginatedTable`.
- `columnMenuLabels.getResizeLabel` of `DataGrid` is the prop `getResizeLabel`, as in `DataTable`. `columnMenuLabels.sortAscending` and `sortDescending` are gone.

What changes on the screen:

- The title of a sortable column is the same sort button in the three. In `DataGrid` the column menu (move, pin, hide) has its own button.
- `useDataTable` sorts by default, as `useDataGrid` does. Pass `enableSorting: false` to keep plain titles, and always when a `header` draws its own button.
- `useDataGrid` no longer resizes columns by default. Pass `enableColumnResizing: true` to keep it.
- `DataList` resizes columns with `enableColumnResizing`, and takes `columnSizing`, `onColumnSizingChange`, `getResizeLabel`, `className` and `aria-label`.
- `DataGrid` takes `getGroupLabel` and `getGroupIcon`, as `DataTable` does, and `meta.align` aligns its cells.
- The list layout of `Collection` draws the sort button on a column with `sort`.
- The data blocks sort from the title of each column that has a sort, and draw their properties with `variant="plain"`: the values that were badges in Projects, Support, Revenue, Campaigns, CRM, Legal, Finance, Inventory, Modules, Runtimes, Team, Agents and Calendar are plain.
- The column titles of `DataGrid` and of the list layout of `Collection` draw no icon. `meta.type`, `DataGridColumnTypeIcon` and `DATA_GRID_COLUMN_TYPE_ICONS` stay exported, for your own use.
