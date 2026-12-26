# Case: collection views

The data blocks (`tasks-1`, `tasks-2`, `documents-1`, `projects`, `crm-1`, `legal-1`, `finance-1`, `inbox-1`, `support-1`, `team-1`, `calendar-1`, `inventory-1`, `campaigns-1`, `revenue-1`) draw a whole collection through the `Collection` pattern: the layouts, the toolbar, the Exibição menu, the saved views, the selection bar and the pagination. A data domain is not a block with its own callbacks. It is a React-free definition, a parts map and a thin component ([ADR 0013](https://github.com/gblsmlo/tc96-ui/blob/main/.specs/adr/0013-data-domain-as-collection-view-definition.md)).

`Collection` never fetches, filters, sorts or pages. The consumer hands it one page of records and the whole screen `state`. Each gesture reports one `onStateChange(next, change)` and at most one `onAction(action)`.

The consumer's work is the link between that state and its data. It is written once, as one shared hook, and each screen only passes it the domain's definition.

## Rules

- One state hook for all collection screens, in the consumer's shared layer. It takes a definition (`<domain>Definition`, or one from `<domain>Views[context]`) and keeps the `state` that `Collection` reports. A screen never writes `useState` for layout, sort, grouping, filters, page or columns.
- The start state is `initialCollectionState(definition)`; the hook lays the URL and the stored preference over it.
- Filtering, sorting, grouping order and paging happen in the server query built from `state`. The consumer never filters or sorts the records in the browser to make up for the block.
- One domain per screen. A variation is a different definition, never a copy of the block.
- To change an installed domain, call `extendCollection(view, { change, remove, add })` at render time and pass the result as `definition`. Do not edit the copied `<domain>-definition.ts`. `change` and `remove` take ids that exist; `add` takes a new id. A column added this way needs its field on the record and its cell in the parts map; an action added this way needs its handler in `actions`. A new toolbar control goes in `parts.slots`, and a different screen is another definition.
- The definition has no React. A server route, a URL validator and `bun test` import it from `<domain>-definition.ts` (`@tc96/blocks/*-definition`) without rendering.
- Preferences ("Salvar preferência") and saved views go through one consumer service keyed by user, workspace and screen, never code per screen.
- Selection (`selectedIds`) and collapsed groups (`collapsedGroupIds`) are in `state`; a screen reads them from there, never from its own `useState`.
- The screen's load states (`pending`, `error`, retry, empty) follow template-assembly; `Collection` takes `pending`, `error` and `filtered`, and reports `retry` through `onAction`.

## Survey (adds to Step 1)

1. Which data domains are installed, and which `<domain>-definition.ts` and `<domain>-parts.tsx` each has (a domain with contexts has one definition per context, mapped in `<domain>-views.ts`).
2. The state code each screen holds today: `useState` for layout, sort, filters, page or columns, URL parsing, local filtering or sorting of the records, preference storage.
3. Whether a shared collection state hook already exists. Extend it; never write a second one.
4. The list endpoint of each screen: which filter, sort and page params it accepts, and whether it returns a total.
5. Where the consumer stores per-user preferences today, if anywhere.
6. Which installed copies were edited by hand. A hand edit of a domain file shows as a `conflict` on the next `tc96 add`; move it to `extendCollection` or to the parts map.

## Where each part lives

```text
blocks/tasks/
  shared/                                   the cells, options, types and base definition Tasks1 and Tasks2 share
  tasks-1/tasks-1-definition.ts             the definition, React-free: tasks1Definition
  tasks-1/tasks-1-parts.tsx                 the parts map: tasks1Parts (defineCollectionParts)
  tasks-1/tasks-1.tsx                       the thin component: <Tasks1 /> mounts Collection
shared/hooks/use-collection-state.ts        the hook: URL, defaults, validation, page reset, query params
shared/lib/collection-preferences.ts        the one service for "Salvar preferência" and saved views
features/tasks/
  api/to-tasks-task.ts                      API record -> record of the definition, pure, tested
  hooks/use-tasks-collection.ts             calls the shared hook with tasks1Definition; reads the list
  components/tasks-view/tasks-screen.tsx    <Tasks1 state={...} onStateChange={...} records={...} />
```

The names are examples; follow the consumer's own folders and router.

## The definition a domain ships

The ids, sizes, filters, sorts, actions, labels and texts are data in `<domain>-definition.ts`. The record type enters through `collectionType<T>()`.

```ts
import {
  collectionType,
  defineCollection,
} from '@tc96/ui/web'

export const inventory1Definition = defineCollection({
  key: 'inventory',
  record: { type: collectionType<InventoryRow>(), key: 'id', label: 'name' },
  layouts: { datatable: true },
  columns: [
    { id: 'product', size: 260, loading: 'title' },
    { id: 'price', size: 150, align: 'end', loading: 'text' },
  ],
  filters: { status: { options: inventoryStatuses, icon: 'status' } },
  actions: { archive: { on: 'row', tone: 'destructive' } },
  pagination: true,
  labels: { /* columns, filters, options, actions */ },
  texts: { /* title, empty, retry, ... */ },
})
```

The parts map holds what is React, keyed by the same ids and checked against the definition by type, so a missing or renamed cell does not compile:

```ts
import { defineCollectionParts } from '@tc96/ui/web'

export const inventory1Parts = defineCollectionParts<typeof inventory1Definition>(
  inventory1Definition,
  { cells: { product: InventoryProductCell, price: InventoryPriceCell } },
)
```

`<Inventory1>` takes `Collection`'s props minus `definition` and `parts`, which default to `inventory1Definition` and `inventory1Parts`. A consumer passes its own `definition` (from `extendCollection`) or `parts` to change them.

## What the state holds

`state` is one object, and `onStateChange(next, change)` hands the whole next one:

```ts
state.layout        // a layout the definition declares
state.sort          // { id, direction } | null
state.filters       // { [filterId]: value }
state.groupBy       // a grouping id | null, of the layout on screen
state.layoutGroupBy // the grouping each other layout had when it was left
state.page          // 1-based
state.pageSize      // number | null
state.visibleColumns
state.selectedIds   // the current page only
```

The consumer maps it to the list endpoint params in one place, the hook. The prop names do not vary by block: there is no `statusFilter` or `onSortChange` to map one by one. Read `CollectionProps` in `patterns/collection/types/parts.ts` for the rest (`catalogs`, `counts`, `savedViews`, `pageCount`, `total`, `pending`, `error`, `filtered`).

## Behavior the hook owns

| Behavior | Rule |
| --- | --- |
| URL | Each key is a search param; a key equal to its default is left out. |
| Invalid value | A layout, sort, filter or column id the definition does not declare falls back to the default, from the URL and from a stored preference alike. |
| Page reset | `nextCollectionState` already sets the page to 1 and clears the selection when the view, filter, sort or grouping changes; the hook does not redo it. |
| Unsaved change | Written to browser storage on every change, under the `key` of the definition. It is dropped when the service answers a save, or when the state equals what is saved. A storage that is blocked or full leaves the state in memory. |
| Opening order | The URL, the unsaved change, the last saved view chosen, the preference, the defaults of the definition: the first that exists. The list read waits for the preference only when nothing before it exists. |
| Preference | The pattern reports `onAction({ type: 'savePreference', state })`, and that state is what the service stores. |
| Stored shape | `{ version, value }`, in browser storage and in the service alike; a version the screen no longer knows falls back to the default. |
| Selection, collapsed groups | In `state`; the pattern owns them and the hook only passes them through. |

## The feature hook

```ts
export function useTasksCollection() {
  const view = useCollectionState(tasks1Definition)
  const list = useTasksList(view.query)
  return {
    state: view.state,
    onStateChange: view.onStateChange,
    onAction: (action) => handleTasksAction(action, view),
    records: list.data?.items.map(toTasksTask) ?? [],
    total: list.data?.total,
    pageCount: list.data?.pageCount,
    pending: list.isFetching,
    error: list.isError,
  }
}
```

`handleTasksAction` answers `open`, `run`, `create`, `move`, `edit`, `retry`, `savePreference` and `savedView`; the pattern reports them and never does them.

## Preferences and saved views

1. `onAction({ type: 'savePreference', state })` carries the state to store; the service keeps it under the `key` of the definition. Two collections never share a key: a definition derived from another sets its own.
2. Saved views come in as `savedViews` and `savedViewModified`; the operations come out as `onAction({ type: 'savedView', operation, savedViewId })` (`create`, `update`, `rename`, `duplicate`, `delete`), and choosing one is a `savedViewId` state change. They use the same service and the same state shape.
3. A definition that does not set `views.saved` shows no saved views; do not pass `savedViews` to fake them.
4. A save that fails keeps the unsaved change in browser storage and tells the person. Pass `savedViewsLoading` while the saved views load and `savedViewsPending` while one is saved.

## Anti-patterns

| Seen in a screen | Instead |
| --- | --- |
| `const [layout, setLayout] = useState('list')` and the same for sort, filters, page | the shared hook over `state` |
| `tasks.filter((t) => t.status === status)` or `.sort(...)` over the records | the endpoint param built from `state` |
| A copy of the block to drop a layout, column or filter | `extendCollection` with `remove` |
| Editing the installed `<domain>-definition.ts` | `extendCollection`, or a new entry in the parts map |
| JSX or a component inside a definition | the parts map |
| A handler per field (`onSortChange`, `onStatusFilterChange`) | the one `onStateChange` |
| `localStorage.setItem('tasks-view', ...)` inside a screen | the one preferences service |

## Checks (add to the checklist)

C1. One collection state hook exists in the consumer's shared layer, and no screen in scope keeps a second one.
C2. It reads and writes the state through the URL, leaving out keys equal to their default.
C3. An id the definition does not declare falls back to the default, from the URL and from a stored preference; a unit test proves both.
C4. A change of filter, sort or grouping resets the page; a unit test proves it.
C5. No screen in scope has `useState` for layout, sort, grouping, filter, page or columns.
C6. The records reach `Collection` as the endpoint returned them: no `.filter(` or `.sort(` over them in the browser.
C7. The list read takes its params from the hook, and `Collection` gets `total` or `pageCount` from the response.
C8. A changed domain goes through `extendCollection` or the parts map; the copied `<domain>-definition.ts` is unedited, and no definition imports React.
C9. API records reach `Collection` through one pure mapper, covered by a unit test.
C10. "Salvar preferência" and the saved views go through one service keyed by user, workspace and the `key` of the definition, storing `{ version, value }`.
C11. An unsaved change is in browser storage under that same `key`, and a failed save keeps it; a test proves both.

## Browser checks (add to Step 5)

On one screen, change layout, sort, a filter and the page; reload and confirm the URL brings them back. Open the screen with a clean URL and confirm the unsaved change comes back. Save the preference, clear the browser storage, open the screen again and confirm it starts from the preference. In the network requests, each change sends one list read with the new params.
