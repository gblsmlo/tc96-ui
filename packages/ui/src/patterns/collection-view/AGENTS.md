# CollectionView

One collection screen driven by data: the consumer hands `CollectionView` a definition (what the screen offers), a parts map (cells, icons, slots) and one page of records, and the pattern mounts the frame, the toolbar with the view switcher and the display menu, the layout in `state.layout`, the selection bar, the pagination and the loading, empty and error states from the existing collection patterns. It fetches, filters, sorts, paginates and persists nothing: each gesture reports one state change through `onStateChange` and at most one request through `onAction`. It draws the `datatable`, `list` and `gallery` layouts; `kanban`, `calendar` and `datagrid` are typed and not drawn, and a state on one of them throws in the outlet.

## Map

| Folder | Holds |
| --- | --- |
| `core.ts` | the React-free surface: the definition and state types, `defineCollectionView`, `extendCollectionView`, `initialCollectionViewState`, `nextCollectionViewState`, `collectionViewType` |
| `parts.ts` | the React side of the contract: the parts types, `CollectionViewProps` and `defineCollectionParts` |
| `types/` | `definition.ts` (with the catalog option types, `CollectionViewCatalogOption` and `CollectionViewCatalogsOf`, so `lib/` reads them without React), `state.ts`, `checks.ts` (React-free) and `parts.ts` (React types, re-exports the catalog types); `index.ts` re-exports all four |
| `lib/` | pure functions: state rules, definition checks and merge, and the resolvers that turn a definition into texts, columns, toolbar, settings schema, switcher schema, selection actions and group labels, plus the two bridges between the display menu or the switcher and a state change |
| `hooks/` | `useCollectionViewState`: the state holder, controlled or not, and the only place a state change is reported |
| `components/` | the parts of one `CollectionView`, never public: columns, toolbar, switcher, settings, selection bar, footer and error surface |
| `composition/collection-view/` | `CollectionView`, the one compound the consumer mounts |

Import direction: `composition/` → `components/` → `hooks/` → `lib/` → `types/`. `core.ts` reaches only the React-free files of `types/` and `lib/` and `collection/types/layout.ts`; `parts.ts` reaches `types/parts.ts` and `lib/define-collection-parts.ts`. `lib/resolve-collection-view-texts.ts` imports `@tc96/ui/lib/vocabulary`, which imports Phosphor, so it is never reachable from `core.ts`. The folder imports other patterns by file path.

## Dependents

- `patterns/index.ts` re-exports `collection-view/index`.
- The folder imports by file path: `collection/composition/collection-frame`, `collection/composition/collection-layout-outlet`, `collection/shared/components/selection-actions`, `collection/shared/hooks/use-latest-callback`, `collection/store/collection-provider`, `collection/types/layout` and `collection/types/collection`; `data-table/use-data-table`, `data-table/data-table-select-column` and `data-table/data-table-features`; `toolbar/components/collection-toolbar` and `collection-toolbar-heading`; `view-settings` (`components` barrel, `components/view-settings-icons`, `lib/view-settings-schema`); `view-switcher` (`components` barrel, `lib/view-switcher-schema`); `action-bar/components/action-bar`; `collection-pagination/components/collection-pagination`; `surfaces/state/composition/state-surface/state-surface`. Renaming or moving one of these breaks this folder.
- `collection/types/layout.ts` (`CollectionLayout`, `CollectionDensity`) is the only file outside the folder that `core.ts` reaches. Adding an import to it breaks the React-free rule.
- `lib/vocabulary.ts` owns every default text and the view layout names this folder shows (`collection`, `collectionCount`, `viewLayout`, `viewSettings`, `viewStatus`, `viewSwitcher`). Its `viewLayout` keys must equal `CollectionLayout`, and its `viewSettingsIcons` must hold `table`, `list` and `gallery`, the icons of the layout tabs.

## Invariants

Reporting:

- A gesture that changes the screen state reports once: `nextCollectionViewState` returns the same object when nothing changes and the hook then reports nothing; otherwise it stores the next state when uncontrolled and calls `onStateChange(next, change)` once. A controlled `state` wins over the stored one and is never replaced by a state the parent has not given back. When uncontrolled, the hook reads the latest state through a ref, so two changes in one event compose.
- Selection is one page: `page`, `view`, `savedView`, `sort`, `filter`, `clearFilters`, `resetSettings`, `search` and `groupBy` clear `selectedIds` in the same state they return, and report only their own change. `layout`, `collapseGroup`, `visibleColumns`, `density` and `select` keep it. A gesture that changes nothing returns the same object and keeps the selection. The selection bar, `max` and the run ids count only selected ids whose record is in `records`, and a checkbox change reports only such ids.
- A saved-view operation, the save preference action, opening a record and retry report once through `onAction` and never call `onStateChange`. Choosing a saved view is a state change (`savedView`).
- The selection run is the one gesture on both channels, in this order: `onStateChange` with `select` and `cause: 'action'` and no ids, then `onAction({ type: 'run', ... })`. An action added by `extendCollectionView` (listed in `__added.actions`) is routed to `actions[id]({ ids, choice })` and never to `onAction`.
- Opening a record needs `onAction`: without it no table row has an open button. A record that fails `record.openWhen` renders no open button in the table. A list or gallery renderer draws its own open trigger and reports `open` through `report`; it is not told whether `onAction` is passed or whether the record passes `openWhen`, so it checks the record's own fields.
- The layout tabs of the display menu are the declared layouts this version draws, shown only from two; picking one reports one `layout` change, which keeps view, filters, sort, search, selection and page. The grouping item is hidden in the list and gallery tabs, which draw no groups; the state keeps `groupBy`, so the table regroups when it comes back.

Rendering:

- Records render in the order given: the table's own sorting, filtering and pagination are off, and its selection, column visibility and collapsed groups are controlled from the state. Grouping only wraps consecutive rows that share a group, and only in the table: the list is always flat.
- The list and the gallery render each record through `parts.records.list` and `parts.records.gallery`, with the props of a cell plus `selected` and `visibleColumns`. A renderer cannot change the selection: the record props carry no toggle. The selection bar still shows in both, from the same table instance, so a selection kept from the table can be run or cleared. It follows the layout on screen (a deferred `state.layout`), not the state, so it never shows beside the table's own bar while the next layout's code loads.
- The state keeps option ids (`groupBy`, `collapsedGroupIds`); the table keys its groups by the label it shows. `lib/group-labels.ts` maps both ways, and two options with the same label share the first one's id.
- `error` replaces the body and the footer with the error surface and keeps the toolbar and the `beforeRecords` slot. The retry button always renders: with no `onAction` the click does nothing. `error` wins over `pending` and `records`: the order is error, then skeleton rows, then the reload notice, then the empty message.
- `pending` with records on screen reloads them in place; `pending` without records draws the active layout's own skeleton (the table's from each column's `loading` shape).
- The footer renders the pagination only when the definition sets `pagination` and `pageCount` is passed.
- The frame is named (`region` and the table's `aria-label`) only when `texts.title` is set.

Texts:

- Every default text comes from `@tc96/ui/lib/vocabulary` through `resolveCollectionViewTexts(definition, locale)` (`pt-BR` unless the locale starts with `en`); `definition.texts` deep-merges over it. No default text is written as a literal or a JSX text node in a non-test file of this folder.
- `CollectionView` passes every text prop explicitly to the pattern it mounts, so the pt-BR defaults those patterns keep for themselves never show here. A new mounted pattern with a text prop needs a vocabulary key and an explicit pass.

Identifiers:

- View settings items are `sort`, `groupBy`, `columns` and `filter:<id>`, so a filter id never clashes with the others. The switcher has the fixed group `views` and, only with `views.saved`, the group `saved` whose view ids carry the prefix `saved:`.
- The column id `select` is reserved for the selection column when the definition sets `selection`.

## Styling

No COSS style is overridden here, so the folder has no override exception. The pattern sets layout classes only: the frame is `h-full gap-4`, the body a flex column, and the layout sits in a `relative` flex column that positions the list and gallery selection bar. Cells, record renderers and slots are the consumer's.

| Attribute | Where |
| --- | --- |
| `data-slot="collection-view-body"` | the wrapper of the layout and the footer, shown unless `error` |
| `data-slot="collection-view-selection-actions"` | the selection bar floating over the bottom of the list or the gallery, while records are selected |

All other `data-slot` and `data-*` attributes come from the patterns mounted inside.

## Verify

The React-free rule is proved by a test that walks the imports of `core.ts`, and the no-literal rule by a test that parses every non-test source file of the folder. The state rules, the selection rules, the option labels and the resolvers are proved by the tests next to each file in `lib/`; interface behavior is not tested here.

## Pointers

- Public API: `index.ts`; the React-free names are also reachable through `core.ts`.
- The patterns it mounts: the `AGENTS.md` of `collection`, `data-table`, `toolbar`, `view-settings`, `view-switcher`, `action-bar`, `collection-pagination` and `surfaces/state`.
- The state and change vocabulary (the gesture table) is in `types/state.ts`; the definition shape is in `types/definition.ts`.
