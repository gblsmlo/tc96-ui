import {
  type CollectionViewAction,
  type CollectionViewChange,
  type CollectionViewChangeOf,
  type CollectionViewState,
  type CollectionViewStateOf,
  collectionViewType,
  defineCollectionView,
  extendCollectionView,
  initialCollectionViewState,
  nextCollectionViewState,
} from './core'

interface Request {
  readonly id: string
  readonly title: string
  readonly status: 'open' | 'closed'
  readonly kind: string
  readonly owner: string
  readonly office: string
  readonly openable?: boolean
  readonly read: boolean
}

const requestView = defineCollectionView({
  key: 'requests',
  record: {
    type: collectionViewType<Request>(),
    key: 'id',
    label: 'title',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  views: { all: true, items: ['mine', 'team'], saved: true },
  columns: [
    { id: 'title', size: 320 },
    { id: 'status', size: 120, loading: 'badge' },
    { id: 'owner', grow: true, hideable: true },
  ],
  sorts: ['newest', 'oldest'],
  filters: {
    status: { options: ['open', 'closed'] },
    kind: {
      options: { by: 'view', map: { mine: ['bug', 'task'], team: ['task'] } },
    },
  },
  groupings: { status: { field: 'status', options: ['open', 'closed'] } },
  actions: {
    open: { on: ['row', 'selection'], max: 1, when: { openable: true } },
    markRead: { on: ['row', 'selection'], when: { read: false } },
  },
  edits: ['read'],
  pagination: true,
  selection: true,
  savePreference: true,
  defaults: { sort: { id: 'newest', direction: 'desc' } },
  labels: {
    columns: { title: 'Title', status: 'Status', owner: 'Owner' },
    sorts: { newest: 'Newest', oldest: 'Oldest' },
    filters: { status: 'Status', kind: 'Kind' },
    actions: { open: 'Open', markRead: 'Mark as read' },
    views: { all: 'All', mine: 'Mine', team: 'Team' },
  },
})

type View = typeof requestView

const initial: CollectionViewStateOf<View> =
  initialCollectionViewState(requestView)
const sorted: CollectionViewStateOf<View> = nextCollectionViewState(
  requestView,
  initial,
  { type: 'sort', sort: { id: 'oldest', direction: 'asc' } },
)
const generalState: CollectionViewState = initial
const generalChange: CollectionViewChange = { type: 'clearFilters' }
const clearFilters: CollectionViewChangeOf<View> = { type: 'clearFilters' }
const compact: CollectionViewChangeOf<View> = {
  type: 'density',
  density: 'compact',
}
const unpagedSize: null = initial.pageSize

const pagedView = defineCollectionView({
  key: 'requests',
  record: { type: collectionViewType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  pagination: true,
  pageSizes: [10, 20, 50],
  defaults: { pageSize: 20 },
  labels: { columns: { title: 'Title' } },
})
const pagedSize: 10 | 20 | 50 = initialCollectionViewState(pagedView).pageSize
const rowsPerPage: CollectionViewChangeOf<typeof pagedView> = {
  type: 'pageSize',
  pageSize: 50,
}
const run: CollectionViewAction<View> = {
  type: 'run',
  action: 'markRead',
  ids: ['1'],
}
const edit: CollectionViewAction<View> = {
  type: 'edit',
  id: '1',
  field: 'read',
  value: true,
}
const saved: CollectionViewAction<View> = {
  type: 'savedView',
  operation: 'rename',
  savedViewId: 'v1',
}

const extended = extendCollectionView(requestView, {
  change: { columns: { title: { size: 280 } } },
  remove: { columns: ['owner'] },
  add: {
    columns: [{ id: 'office', after: 'title', grow: true }],
    actions: { archive: { on: ['row', 'selection'] } },
    labels: { columns: { office: 'Office' }, actions: { archive: 'Archive' } },
  },
})
type Extended = typeof extended

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error labels.columns must name every column id
defineCollectionView({ key: 'k', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }, { id: 'owner' }], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error defaults.sort.id must be a sort id
defineCollectionView({ key: 'k', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], sorts: ['newest'], defaults: { sort: { id: 'nope', direction: 'asc' } }, labels: { columns: { title: 'Title' }, sorts: { newest: 'Newest' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error labels.anyValue takes filter ids only
defineCollectionView({ key: 'k', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], filters: { status: { options: ['open'] } }, labels: { columns: { title: 'Title' }, filters: { status: 'Status' }, anyValue: { nope: 'Any' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.labels.anyValue takes existing filter ids only
extendCollectionView(requestView, { change: { labels: { anyValue: { nope: 'Any' } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.columns takes existing column ids only
extendCollectionView(requestView, { change: { columns: { nope: { size: 1 } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.filters takes existing filter ids only
extendCollectionView(requestView, { change: { filters: { nope: { multiple: true } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.actions takes existing action ids only
extendCollectionView(requestView, { change: { actions: { nope: { icon: 'x' } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.columns takes existing column ids only
extendCollectionView(requestView, { remove: { columns: ['nope'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.filters takes existing filter ids only
extendCollectionView(requestView, { remove: { filters: ['nope'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.actions takes existing action ids only
extendCollectionView(requestView, { remove: { actions: ['nope'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.columns after must name a column that stays
extendCollectionView(requestView, { add: { columns: [{ id: 'office', after: 'nope' }], labels: { columns: { office: 'Office' } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.columns: this id already exists
extendCollectionView(requestView, { add: { columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } } })

const headerSorted = defineCollectionView({
  key: 'k',
  record: { type: collectionViewType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [{ id: 'title', sort: 'name' }, { id: 'owner' }],
  sorts: ['name', 'newest'],
  labels: {
    columns: { title: 'Title', owner: 'Owner' },
    sorts: { name: 'Name', newest: 'Newest' },
  },
})
const headerResorted = extendCollectionView(headerSorted, {
  change: { columns: { owner: { sort: 'name' } } },
  remove: { sorts: ['newest'] },
  add: {
    sorts: ['owner'],
    columns: [{ id: 'age', sort: 'owner' }],
    labels: { columns: { age: 'Age' }, sorts: { owner: 'Owner' } },
  },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a column sort must be a declared sort id
defineCollectionView({ key: 'k', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title', sort: 'title' }], sorts: ['name'], labels: { columns: { title: 'Title' }, sorts: { name: 'Name' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a column with a hidden header cannot sort
defineCollectionView({ key: 'k', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title', sort: 'name', headerHidden: true }], sorts: ['name'], labels: { columns: { title: 'Title' }, sorts: { name: 'Name' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.sorts: a column header sorts by this one
extendCollectionView(headerSorted, { remove: { sorts: ['name'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.columns sort takes sort ids only
extendCollectionView(headerSorted, { change: { columns: { owner: { sort: 'nope' } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.columns sort must name a sort that stays or one added
extendCollectionView(headerSorted, { add: { columns: [{ id: 'age', sort: 'nope' }], labels: { columns: { age: 'Age' } } } })

const reordered = defineCollectionView({
  key: 'k',
  record: { type: collectionViewType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true, list: true },
  columns: [{ id: 'title' }],
  reorder: true,
  labels: { columns: { title: 'Title' } },
})
const reorder: CollectionViewAction<typeof reordered> = {
  type: 'reorder',
  id: '1',
  fromIndex: 0,
  toIndex: 2,
  overId: '3',
}
const listless = extendCollectionView(reordered, {
  remove: { layouts: ['list'] },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a definition without reorder reports no reorder action
const unordered: CollectionViewAction<typeof headerSorted> = { type: 'reorder', id: '1', fromIndex: 0, toIndex: 2, overId: '3' }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error reorder needs the datatable layout
defineCollectionView({ key: 'k', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { list: true }, columns: [{ id: 'title' }], reorder: true, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error reorder draws on the datatable only; remove the datagrid layout
defineCollectionView({ key: 'k', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datagrid: true, datatable: true }, columns: [{ id: 'title' }], reorder: true, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.layouts: reorder draws on the datatable
extendCollectionView(reordered, { remove: { layouts: ['datatable'] } })

interface Task {
  readonly id: string
  readonly title: string
  readonly subtasks?: readonly Task[]
}

const taskTree = defineCollectionView({
  key: 'tasks',
  record: {
    type: collectionViewType<Task>(),
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks', hideable: true },
  },
  layouts: { datatable: true, list: true },
  columns: [{ id: 'title' }],
  defaults: { showSubRecords: false },
  labels: { columns: { title: 'Title' } },
})
const expand: CollectionViewChangeOf<typeof taskTree> = {
  type: 'expand',
  id: 't1',
  expanded: true,
}
const hideSubtasks: CollectionViewChangeOf<typeof taskTree> = {
  type: 'showSubRecords',
  showSubRecords: false,
}
const treeWithoutList = extendCollectionView(taskTree, {
  remove: { layouts: ['list'] },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error record.subRecords.field must name a record field that holds a list of records
defineCollectionView({ key: 'tasks', record: { type: collectionViewType<Task>(), key: 'id', label: 'title', subRecords: { field: 'title' } }, layouts: { datatable: true }, columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error sub-records need the datatable or the datagrid layout
defineCollectionView({ key: 'tasks', record: { type: collectionViewType<Task>(), key: 'id', label: 'title', subRecords: { field: 'subtasks' } }, layouts: { list: true }, columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error reorder cannot combine with sub-records
defineCollectionView({ key: 'tasks', record: { type: collectionViewType<Task>(), key: 'id', label: 'title', subRecords: { field: 'subtasks' } }, layouts: { datatable: true }, columns: [{ id: 'title' }], reorder: true, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.layouts: sub-records need the datatable or the datagrid layout
extendCollectionView(taskTree, { remove: { layouts: ['datatable'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error pageSizes needs pagination
defineCollectionView({ key: 'requests', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], pageSizes: [10, 20], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error pageSizes needs at least one size
defineCollectionView({ key: 'requests', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], pagination: true, pageSizes: [], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error defaults.pageSize must be one of pageSizes
defineCollectionView({ key: 'requests', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], pagination: true, pageSizes: [10, 20], defaults: { pageSize: 30 }, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error defaults.pageSize must be one of pageSizes, and this view declares none
defineCollectionView({ key: 'requests', record: { type: collectionViewType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], pagination: true, defaults: { pageSize: 10 }, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.defaults.pageSize must be one of pageSizes
extendCollectionView(pagedView, { change: { defaults: { pageSize: 30 } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a page size change takes one of the declared page sizes
const badPageSize: CollectionViewChangeOf<typeof pagedView> = { type: 'pageSize', pageSize: 30 }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a view without pageSizes has no page size change
const unpagedChange: CollectionViewChangeOf<View> = { type: 'pageSize', pageSize: 10 }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the state takes filter ids only
const badState: CollectionViewStateOf<View> = { ...initial, filters: { nope: 'x' } }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a sort change takes sort ids only
const badSort: CollectionViewChangeOf<View> = { type: 'sort', sort: { id: 'nope', direction: 'asc' } }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a run takes action ids only
const badRun: CollectionViewAction<View> = { type: 'run', action: 'nope', ids: [] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a bulk choice is one value
const listChoice: CollectionViewAction<View> = { type: 'run', action: 'markRead', ids: [], choice: ['a'] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error an added action never reaches onAction
const addedRun: CollectionViewAction<Extended> = { type: 'run', action: 'archive', ids: [] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error an edit takes edit fields only
const badEdit: CollectionViewAction<View> = { type: 'edit', id: '1', field: 'title', value: 'x' }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a density is compact, medium or comfortable
const badDensity: CollectionViewChangeOf<View> = { type: 'density', density: 'huge' }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the state layout is a declared layout, and this view declares no data grid
const undeclaredGrid: CollectionViewStateOf<View>['layout'] = 'datagrid'

export {
  addedRun,
  badDensity,
  badEdit,
  badPageSize,
  badRun,
  badSort,
  badState,
  clearFilters,
  compact,
  edit,
  expand,
  generalChange,
  generalState,
  headerResorted,
  hideSubtasks,
  listChoice,
  listless,
  pagedSize,
  reorder,
  rowsPerPage,
  run,
  saved,
  sorted,
  treeWithoutList,
  undeclaredGrid,
  unordered,
  unpagedChange,
  unpagedSize,
}
