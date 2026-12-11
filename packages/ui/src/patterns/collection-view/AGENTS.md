# CollectionView

One collection screen driven by data: the consumer hands `CollectionView` a definition (what the screen offers), a parts map (cells, icons, slots) and one page of records, and the pattern mounts the frame, the toolbar with the view switcher, the display menu and the create control, the layout in `state.layout`, the selection bar, the pagination and the loading, empty and error states from the existing collection patterns. It fetches, filters, sorts, paginates and persists nothing: each gesture reports one state change through `onStateChange` and at most one request through `onAction`. It draws the `datatable`, `list`, `gallery`, `kanban` and `calendar` layouts, the only five a definition can declare. The format holds only what the screen draws (owner, #761): header sort, search, density, `parts.selection` and `datagrid` return with the PR that draws each (`.specs/collection-view/design.md` §10.4); `calendar` came back with #763.

## Map

| Folder | Holds |
| --- | --- |
| `core.ts` | the React-free surface: the definition and state types, `defineCollectionView`, `extendCollectionView`, `initialCollectionViewState`, `nextCollectionViewState`, `collectionViewType` |
| `parts.ts` | the React side of the contract: the parts types, `CollectionViewProps` and `defineCollectionParts` |
| `types/` | `definition.ts` (with the catalog option types, `CollectionViewCatalogOption` and `CollectionViewCatalogsOf`, so `lib/` reads them without React), `state.ts`, `checks.ts` (React-free) and `parts.ts` (React types, re-exports the catalog types); `index.ts` re-exports all four |
| `lib/` | pure functions: state rules, definition checks and merge, and the resolvers that turn a definition into texts, columns, toolbar, settings schema, switcher schema, selection actions, row actions, group labels and the groupings the list and the kanban project, plus the two bridges between the display menu or the switcher and a state change |
| `hooks/` | `useCollectionViewState`: the state holder, controlled or not, and the only place a state change is reported |
| `components/` | the parts of one `CollectionView`, never public: columns, toolbar, switcher, settings, selection bar, row menu, footer and error surface |
| `composition/collection-view/` | `CollectionView`, the one compound the consumer mounts |

Import direction: `composition/` → `components/` → `hooks/` → `lib/` → `types/`. `core.ts` reaches only the React-free files of `types/` and `lib/`, and no file outside the folder; `parts.ts` reaches `types/parts.ts` and `lib/define-collection-parts.ts`. `lib/resolve-collection-view-texts.ts` imports `@tc96/ui/lib/vocabulary`, which imports Phosphor, so it is never reachable from `core.ts`. The folder imports other patterns by file path.

## Dependents

- `patterns/index.ts` re-exports `collection-view/index`.
- The folder imports by file path: `calendar/types`; `collection/composition/collection-frame`, `collection/composition/collection-layout-outlet`, `collection/shared/components/collection-action`, `collection/shared/components/selection-actions`, `collection/shared/hooks/use-latest-callback`, `collection/store/collection-provider` and `collection/types/collection`, and, from a test, `collection/shared/lib/project-collection`; `data-table/use-data-table`, `data-table/data-table-select-column` and `data-table/data-table-features`; `kanban/types`; `list-view/components/list-view-header`; `toolbar/components/collection-toolbar` and `collection-toolbar-heading`; `view-settings` (`components` barrel, `components/view-settings-icons`, `lib/view-settings-schema`); `view-switcher` (`components` barrel, `lib/view-switcher-schema`); `action-bar/components/action-bar`; `collection-pagination/components/collection-pagination`; `surfaces/state/composition/state-surface/state-surface`. Renaming or moving one of these breaks this folder.
- `lib/vocabulary.ts` owns every default text and the view layout names this folder shows (`collection`, `collectionCount`, `viewLayout`, `viewSettings`, `viewStatus`, `viewSwitcher`). Its `viewLayout` must name `datatable`, `list`, `gallery`, `kanban` and `calendar`, and its `viewSettingsIcons` must hold `table`, `list`, `gallery`, `kanban` and `calendar`, the icons of the layout tabs.
- `calendar/` draws the calendar through the outlet; the `calendar` prop is its `CalendarView` props minus what the pattern sets (`renderRecord`, `onRecordReschedule`, `loading`, `loadingLabel`, `locale`, `timeZone`).
- `kanban/` draws the cards; `getRecordCanMove` on `KanbanView` is what keeps a record `moveWhen` refuses from dragging. Removing it makes every card draggable.

## Invariants

Reporting:

- A gesture that changes the screen state reports once: `nextCollectionViewState` returns the same object when nothing changes and the hook then reports nothing; otherwise it stores the next state when uncontrolled and calls `onStateChange(next, change)` once. A controlled `state` wins over the stored one and is never replaced by a state the parent has not given back. When uncontrolled, the hook reads the latest state through a ref, so two changes in one event compose.
- When uncontrolled, the stored state is built from the definition once, on mount; a new `definition` keeps it. A domain with contexts (one definition per context, `.specs/collection-view/design.md` §12) keys `CollectionView` by the context, so a switch mounts it fresh: without the key the next context keeps the previous visible columns and its table draws none (`Patterns/CollectionView/Contexts`, `UncontrolledContextSwitch`).
- Selection is one page: `page`, `view`, `savedView`, `sort`, `filter`, `clearFilters`, `resetSettings` and `groupBy` clear `selectedIds` in the same state they return, and report only their own change. `layout`, `collapseGroup`, `visibleColumns` and `select` keep it. A gesture that changes nothing returns the same object and keeps the selection. The selection bar, `max` and the run ids count only selected ids whose record is in `records`, and a checkbox change reports only such ids.
- A saved-view operation, the save preference action, opening a record and retry report once through `onAction` and never call `onStateChange`. Choosing a saved view is a state change (`savedView`).
- The toolbar draws a create control only when the definition sets `create`, after the display menu and before the `toolbarEnd` slot: a button named `texts.create` that reports `{ type: 'create' }`, or, with `create.options`, a menu of the options labeled by `labels.create` whose items report `create` with the option. Like retry, it renders without `onAction`.
- The selection run is the one gesture on both channels, in this order: `onStateChange` with `select` and `cause: 'action'` and no ids, then `onAction({ type: 'run', ... })`. An action added by `extendCollectionView` (listed in `__added.actions`) is routed to `actions[id]({ ids, choice })` and never to `onAction`.
- A row menu item reports only `onAction({ type: 'run', action, ids: [id] })` (or the added action's handler) and changes no state, the selection included. The menu lists, in definition order, the actions whose `on` includes `row` and whose `when` the record passes; an action with `choices` is offered on the selection bar only. A separator comes before a `destructive` action that follows another tone. A record that passes none gets no menu.
- Opening a record needs `onAction`: without it no table row has an open button. A record that fails `record.openWhen` renders no open button in the table. A list, gallery, kanban or calendar renderer draws its own open trigger and reports `open` through `report`; it is not told whether `onAction` is passed or whether the record passes `openWhen`, so it checks the record's own fields.
- The layout tabs of the display menu are the declared layouts, shown only from two; picking one reports one `layout` change, which keeps view, filters, sort, search, selection and page. The grouping item is hidden in the gallery and the calendar tabs, which draw no groups; the state keeps `groupBy`, so the table, the list and the kanban regroup when they come back.
- The kanban always has a grouping. When entering it, resetting in it or choosing no grouping in it would leave the state with none, `layouts.kanban.groupBy` takes its place (`lib/kanban-group-by.ts`); a state given with the kanban and no grouping draws that grouping and shows it in the display menu. Any grouping may be the kanban's: `layouts.kanban.groupBy` is only the fallback. The display menu offers in the kanban every declared grouping, movable or not (owner, #762); a card drags only in a grouping with `movable`.
- Dropping a kanban card in another column reports one `move` action (`id`, the column's grouping as `groupBy`, the column's option id as `to`, `null` for the column of records without a value) and no state change; a drop in its own column reports nothing. The card always returns to its column: only new `records` move it, so a consumer that refuses the move does nothing. A card drags only with `onAction`, in a grouping with `movable`, when the record passes the grouping's `moveWhen`; any other card has no drag handle.
- `parts.slots.kanbanGroup` renders once per kanban column, in the column header after the column's own controls (`renderHeaderActions` of `KanbanView`), with the slot props plus `group`: the grouping, the option id (`null` for the column of records without a value, whose column id ends in `unassigned`), the column title and the records the column holds. It reports through the same `report` as every slot; the pattern adds nothing for it to the state.
- The calendar's anchor, period and schedule are consumer state passed in the `calendar` prop, which a definition with `layouts.calendar` requires; the control that changes them is a slot (`parts.slots.toolbarStart`, reading `parts.options`), never a state change. Dropping or resizing an entry reports one `{ type: 'event', event: 'reschedule', payload }` action whose payload is the calendar's `CalendarRecordReschedule` (the record, its key, the old and the new window), and no state change. Like a kanban card, the entry always returns: only new `records` move it. An entry drags only with `onAction` and `events.reschedule` declared, and when the `calendar` prop's `canRescheduleRecord` accepts it.
- With `selection`, the list draws a select-all row above its records, the list counterpart of the table's header checkbox: it goes through the same table instance, so it reports the same one `select` change with every record on screen, or none.
- Cells, record renderers and slots get `labels`, the active definition's labels, beside `texts`: a label already in `labels` is read there, never copied into `texts`. Its type keeps the definition's label keys with `string` leaves, like `texts`, so a cell shared by definitions whose label keys differ types its props as a `Pick` of what it reads.
- A record renderer gets `onSelectedChange` only when the definition sets `selection`. It reports one `select` change with the next selected ids, through the same on-screen filter as the table checkbox, and reports nothing when the record is already in that state.

Rendering:

- Records render in the order given: the table's own sorting, filtering and pagination are off, and its selection, column visibility and collapsed groups are controlled from the state. The table groups only consecutive rows that share a group. The list and the kanban group whole groups: `lib/collection-view-groupings.ts` turns the definition's groupings into `collection.groupings`, and the outlet's `projectCollection` draws the list groups and the kanban columns from them, in option order, every option shown even when empty, the records without a value last under `texts.noGroupValue`. Every grouping is passed, not only the active one, because the outlet reads a deferred `groupBy`.
- With at least one action drawn on the row, the table ends with the `actions` column holding each record's row menu.
- The list, the gallery, the kanban and the calendar render each record through `parts.records.<layout>`, with the props of a cell plus `selected`, `visibleColumns`, `rowMenu` (the same menu element the table draws, `null` without one, so a renderer only places it) and, with `selection`, `onSelectedChange`; the calendar's renderer also gets `segment` (the day and placement of the piece drawn, once per day for an entry that spans days). The selection bar floats over all four, from the same table instance, so a selection kept from the table can be run or cleared. It follows the layout on screen (a deferred `state.layout`), not the state, so it never shows beside the table's own bar while the next layout's code loads.
- The state keeps option ids (`groupBy`, `collapsedGroupIds`). The table keys its groups by the label it shows: `lib/group-labels.ts` maps both ways, and two options with the same label share the first one's id. The list keys them `<groupBy>:<option id>` (`projectCollection`) and the component strips the prefix, so the group of records without a value collapses as `unassigned`, which the table never shows. The kanban columns do not collapse.
- `error` replaces the body and the footer with the error surface and keeps the toolbar and the `beforeRecords` slot. The retry button always renders: with no `onAction` the click does nothing. `error` wins over `pending` and `records`: the order is error, then skeleton rows, then the reload notice, then the empty message.
- `pending` with records on screen reloads them in place; `pending` without records draws the active layout's own skeleton (the table's from each column's `loading` shape).
- The footer renders the pagination only when the definition sets `pagination`, `pageCount` is passed and the layout on screen is not the kanban: a board shows every record of its columns, so the consumer passes them all.
- The frame is named (`region` and the table's `aria-label`) only when `texts.title` is set.

Texts:

- Every default text comes from `@tc96/ui/lib/vocabulary` through `resolveCollectionViewTexts(definition, locale)` (`pt-BR` unless the locale starts with `en`); `definition.texts` deep-merges over it. No default text is written as a literal or a JSX text node in a non-test file of this folder.
- The `sortDirection` switch follows the shown sort: turning it on reports a `sort` change with the current sort id (else the default, else the first sort) and `desc`, off reports `asc`. Picking another sort still reports the default direction for the default sort and `asc` for any other: the format has no per-sort direction (owner, #761).
- The any-value choice of a single filter in the display menu is `labels.anyValue[<filter id>]`, else `texts.anyValue`: filter names mix genders, so one shared text reads wrong on half of them. A multiple filter shows the choice only when `labels.anyValue[<filter id>]` names it.
- `CollectionView` passes every text prop explicitly to the pattern it mounts, so the pt-BR defaults those patterns keep for themselves never show here. A new mounted pattern with a text prop needs a vocabulary key and an explicit pass. Two kanban texts have no prop and stay pt-BR in every locale: the drag handle name (`Mover card {label}`) and the column picker label below `md` (`Coluna`).

Identifiers:

- View settings items are `sort`, `sortDirection`, `groupBy`, `columns` and `filter:<id>`, so a filter id never clashes with the others. The switcher has the fixed group `views` and, only with `views.saved`, the group `saved` whose view ids carry the prefix `saved:`.
- The column id `select` is reserved for the selection column when the definition sets `selection`, and `actions` for the row menu column when an action is drawn on the row.

## Styling

No COSS style is overridden here, so the folder has no override exception. The pattern sets layout classes only: the frame is `h-full gap-4`, the body a flex column, and the layout sits in a `relative` flex column that positions the selection bar of the list, the gallery, the kanban and the calendar. Cells, record renderers and slots are the consumer's.

| Attribute | Where |
| --- | --- |
| `data-slot="collection-view-body"` | the wrapper of the layout and the footer, shown unless `error` |
| `data-slot="collection-view-selection-actions"` | the selection bar floating over the bottom of the list, the gallery, the kanban or the calendar, while records are selected |

All other `data-slot` and `data-*` attributes come from the patterns mounted inside.

## Verify

The React-free rule is proved by a test that walks the imports of `core.ts`, and the no-literal rule by a test that parses every non-test source file of the folder. The state rules, the selection rules, the option labels and the resolvers are proved by the tests next to each file in `lib/`; interface behavior is not tested here.

## Pointers

- Public API: `index.ts`; the React-free names are also reachable through `core.ts`.
- The patterns it mounts: the `AGENTS.md` of `collection`, `data-table`, `toolbar`, `view-settings`, `view-switcher`, `action-bar`, `collection-pagination` and `surfaces/state`.
- The state and change vocabulary (the gesture table) is in `types/state.ts`; the definition shape is in `types/definition.ts`.
