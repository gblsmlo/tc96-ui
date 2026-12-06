# Case: collection views

The data blocks (`tasks`, `documents`, `projects`, `crm`, `legal`, `finance`, `inbox`, `support`, `team`, `agenda`, `inventory`, `marketing`, `revenue`) draw a whole collection: the Lista, Kanban and Tabela layouts, the toolbar, the Exibição menu, the saved views, the action bar and the pagination. A block never fetches, filters, sorts or pages: it renders the records it gets and reports each choice through a callback. Every state prop is optional; the block keeps the value itself when the prop is left out.

The consumer's work is the link between those callbacks and its data, and that link is the same for every collection block. It is written once, as one shared hook, and each screen only declares what its block offers.

## Rules

- One state hook for all collection screens, in the consumer's shared layer. A feature passes it the block's own id lists (the `*Modes`, `*Sorts`, `*FilterIds`, `*GroupBys` the block's barrel exports) and its defaults; a screen never writes `useState` for mode, sort, grouping, filters, page or columns. A block whose barrel exports no id lists gets them written once in the feature, typed by the block's prop types, and the missing export is a prompt gap.
- Filtering, sorting, grouping order and paging happen in the server query built from the hook's state. The consumer never filters or sorts the records in the browser to make up for the block.
- One block per screen domain. A variation is a different set of props (`modes`, `filters`, `groupBys`, `sorts`), never a copy.
- The Exibição menu of a block that takes `viewSettingsSchema` lives in `features/<feature>/components/<block>/schema-ui.ts`, built with the block's `define*ViewSettings` and only the keys that differ. It is data only: no JSX, no function. When nothing differs, the file does not exist and the block default is used.
- Preferences ("Salvar preferência") and saved views go through one consumer service keyed by user, workspace and screen, never code per screen.
- Selection (`selectedIds`) and collapsed groups (`collapsedGroupIds`) stay with the block unless the screen reads them outside it (a bulk action of its own, a count in the header).
- The screen's load states (`pending`, `error`, `onRetry`, empty) follow template-assembly; this case only adds the view state.

## Survey (adds to Step 1)

1. Which installed blocks take `viewSettingsSchema` (their barrel exports a `*ViewSettingsSchema`).
2. The state code each screen holds today: `useState` for mode, sort, filters, page or columns, URL parsing, local filtering or sorting of the records, preference storage.
3. Whether a shared collection state hook already exists. Extend it; never write a second one.
4. The list endpoint of each screen: which filter, sort and page params it accepts, and whether it returns a total.
5. Where the consumer stores per-user preferences today, if anywhere.

## Where each part lives

```text
shared/hooks/use-collection-view.ts         the hook: URL, defaults, validation, page reset, query params
shared/lib/collection-preferences.ts        the one service for "Salvar preferência" and saved views
features/tasks/
  api/to-tasks-task.ts                      API record -> TasksTask, pure, tested
  hooks/use-tasks-collection.ts             calls the shared hook with the Tasks id lists; reads the list
  components/tasks-view/schema-ui.ts        only when the Exibição menu differs from the block default
  components/tasks-view/tasks-view.tsx      <Tasks {...view.props} tasks={records} ... />
```

The names are examples; follow the consumer's own folders and router.

## The declaration a feature writes

The id lists come from the block's barrel, so the hook rejects anything the block does not offer, and a new option in the block reaches every screen with no change in the consumer.

```ts
import {
  tasksFilterIds,
  tasksGroupBys,
  tasksModes,
  tasksSorts,
} from '<blocks alias>/tasks'

export const tasksView = defineCollectionView({
  key: 'tasks',
  modes: tasksModes,
  sorts: tasksSorts,
  groupBys: tasksGroupBys,
  filters: tasksFilterIds,
  defaults: { mode: 'list', sort: 'updated', direction: 'desc', page: 1 },
})
```

## What the hook returns

```ts
const view = useCollectionView(tasksView)

view.query   // { sort: 'due', direction: 'asc', status: 'todo', page: 2 }: the list endpoint params
view.value   // the whole value object, the one thing preferences and saved views store
view.props   // { mode, onModeChange, sort, onSortChange, page, onPageChange, ... } named as the block's props
```

The prop names follow the block's Mount table (`tc96 add <block> --prompt`). The data blocks share `mode`, `sort` and `page` with their `on*Change`. The rest differs by block: `sortDirection`, `visibleColumns` and each filter prop (`statusFilter`, `priorityFilter`, `assigneeFilter`). Map those in the feature's declaration, one entry per prop, never in the screen.

## Behavior the hook owns

| Behavior | Rule |
| --- | --- |
| URL | Each key is a search param; a key equal to its default is left out. |
| Invalid value | A value outside the declared lists falls back to the default, from the URL and from a stored preference alike. |
| Page reset | A change of filter, sort or grouping sets the page to 1. |
| Preference | Applied as the starting value when the URL carries no view key. The URL wins over the preference. |
| Stored shape | `{ version, value }`; a version the screen no longer knows falls back to the default. |
| Selection, collapsed groups | Not in the hook; the block keeps them. |

## The feature hook

```ts
export function useTasksCollection() {
  const view = useCollectionView(tasksView)
  const list = useTasksList(view.query)
  return {
    viewProps: view.props,
    tasks: list.data?.items.map(toTasksTask) ?? [],
    total: list.data?.total,
    pageCount: list.data?.pageCount,
    pending: list.isFetching,
    error: list.isError,
    onRetry: list.refetch,
    onSavePreference: () => savePreference(tasksView.key, view.value),
  }
}
```

## Preferences and saved views

1. `onSavePreference` takes no argument: the block hands no value to it. The hook's current value is what the service stores, with the screen key.
2. Saved views (`savedViews`, `savedViewId`, `onSavedViewCreate`, `onSavedViewSelect`, `onSavedViewUpdate`, `onSavedViewRename`, `onSavedViewDuplicate`, `onSavedViewDelete`) use the same service and the same value shape. `savedViewModified` is true when the current value differs from the selected view's.
3. A screen that does not offer them leaves those props out, never a no-op handler. Read the block's prop descriptions for what each missing prop hides, and confirm it in the browser.

## Anti-patterns

| Seen in a screen | Instead |
| --- | --- |
| `const [mode, setMode] = useState('list')` and the same for sort, filters, page | the shared hook |
| `tasks.filter((t) => t.status === statusFilter)` or `.sort(...)` over the records | the endpoint param from `view.query` |
| A copy of the block to drop a layout or a filter | `modes`, `filters` or the screen's `schema-ui.ts` |
| A full schema written by hand in `schema-ui.ts` | `define*ViewSettings` with only the keys that differ |
| `localStorage.setItem('tasks-view', ...)` inside a screen | the one preferences service |
| `onSavedViewCreate={() => {}}` | leave the prop out |

## Checks (add to the checklist)

C1. One collection state hook exists in the consumer's shared layer, and no screen in scope keeps a second one.
C2. It reads and writes the view through the URL, leaving out keys equal to their default.
C3. A value outside the block's id lists falls back to the default, from the URL and from a stored preference; a unit test proves both.
C4. A change of filter, sort or grouping resets the page; a unit test proves it.
C5. No screen in scope has `useState` for mode, sort, grouping, filter, page or columns.
C6. The records reach the block as the endpoint returned them: no `.filter(` or `.sort(` over them in the browser.
C7. The list read takes its params from the hook, and the block gets `total` or `pageCount` from the response.
C8. `schema-ui.ts` exists only when the menu differs from the block default, is built with `define*ViewSettings`, and holds data only.
C9. API records reach the block through one pure mapper, covered by a unit test.
C10. "Salvar preferência" and the saved views go through one service keyed by user, workspace and screen, storing `{ version, value }`.

## Browser checks (add to Step 5)

On one screen, change layout, sort, a filter and the page; reload and confirm the URL brings them back. Save the preference, open the screen with a clean URL and confirm it starts from it. In the network requests, each change sends one list read with the new params.
