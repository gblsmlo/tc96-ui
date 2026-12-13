import {
  type CollectionAction,
  type CollectionChange,
  type CollectionChangeOf,
  type CollectionState,
  type CollectionStateOf,
  collectionType,
  defineCollection,
  extendCollection,
  initialCollectionState,
  nextCollectionState,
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

const requestView = defineCollection({
  key: 'requests',
  record: {
    type: collectionType<Request>(),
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

const initial: CollectionStateOf<View> = initialCollectionState(requestView)
const sorted: CollectionStateOf<View> = nextCollectionState(
  requestView,
  initial,
  { type: 'sort', sort: { id: 'oldest', direction: 'asc' } },
)
const generalState: CollectionState = initial
const generalChange: CollectionChange = { type: 'clearFilters' }
const clearFilters: CollectionChangeOf<View> = { type: 'clearFilters' }
const compact: CollectionChangeOf<View> = {
  type: 'density',
  density: 'compact',
}
const unpagedSize: null = initial.pageSize

const pagedView = defineCollection({
  key: 'requests',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  pagination: true,
  pageSizes: [10, 20, 50],
  defaults: { pageSize: 20 },
  labels: { columns: { title: 'Title' } },
})
const pagedSize: 10 | 20 | 50 = initialCollectionState(pagedView).pageSize
const rowsPerPage: CollectionChangeOf<typeof pagedView> = {
  type: 'pageSize',
  pageSize: 50,
}
const run: CollectionAction<View> = {
  type: 'run',
  action: 'markRead',
  ids: ['1'],
}
const edit: CollectionAction<View> = {
  type: 'edit',
  id: '1',
  field: 'read',
  value: true,
}
const saved: CollectionAction<View> = {
  type: 'savedView',
  operation: 'rename',
  savedViewId: 'v1',
}

const extended = extendCollection(requestView, {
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
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }, { id: 'owner' }], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error defaults.sort.id must be a sort id
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], sorts: ['newest'], defaults: { sort: { id: 'nope', direction: 'asc' } }, labels: { columns: { title: 'Title' }, sorts: { newest: 'Newest' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error labels.anyValue takes filter ids only
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], filters: { status: { options: ['open'] } }, labels: { columns: { title: 'Title' }, filters: { status: 'Status' }, anyValue: { nope: 'Any' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.labels.anyValue takes existing filter ids only
extendCollection(requestView, { change: { labels: { anyValue: { nope: 'Any' } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.columns takes existing column ids only
extendCollection(requestView, { change: { columns: { nope: { size: 1 } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.filters takes existing filter ids only
extendCollection(requestView, { change: { filters: { nope: { multiple: true } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.actions takes existing action ids only
extendCollection(requestView, { change: { actions: { nope: { icon: 'x' } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.columns takes existing column ids only
extendCollection(requestView, { remove: { columns: ['nope'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.filters takes existing filter ids only
extendCollection(requestView, { remove: { filters: ['nope'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.actions takes existing action ids only
extendCollection(requestView, { remove: { actions: ['nope'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.columns after must name a column that stays
extendCollection(requestView, { add: { columns: [{ id: 'office', after: 'nope' }], labels: { columns: { office: 'Office' } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.columns: this id already exists
extendCollection(requestView, { add: { columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } } })

const headerSorted = defineCollection({
  key: 'k',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [{ id: 'title', sort: 'name' }, { id: 'owner' }],
  sorts: ['name', 'newest'],
  labels: {
    columns: { title: 'Title', owner: 'Owner' },
    sorts: { name: 'Name', newest: 'Newest' },
  },
})
const headerResorted = extendCollection(headerSorted, {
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
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title', sort: 'title' }], sorts: ['name'], labels: { columns: { title: 'Title' }, sorts: { name: 'Name' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a column with a hidden header cannot sort
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title', sort: 'name', headerHidden: true }], sorts: ['name'], labels: { columns: { title: 'Title' }, sorts: { name: 'Name' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.sorts: a column header sorts by this one
extendCollection(headerSorted, { remove: { sorts: ['name'] } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.columns sort takes sort ids only
extendCollection(headerSorted, { change: { columns: { owner: { sort: 'nope' } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.columns sort must name a sort that stays or one added
extendCollection(headerSorted, { add: { columns: [{ id: 'age', sort: 'nope' }], labels: { columns: { age: 'Age' } } } })

const reordered = defineCollection({
  key: 'k',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true, list: true },
  columns: [{ id: 'title' }],
  reorder: true,
  labels: { columns: { title: 'Title' } },
})
const reorder: CollectionAction<typeof reordered> = {
  type: 'reorder',
  id: '1',
  fromIndex: 0,
  toIndex: 2,
  overId: '3',
}
const listless = extendCollection(reordered, {
  remove: { layouts: ['list'] },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a definition without reorder reports no reorder action
const unordered: CollectionAction<typeof headerSorted> = { type: 'reorder', id: '1', fromIndex: 0, toIndex: 2, overId: '3' }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error reorder needs the datatable layout
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { list: true }, columns: [{ id: 'title' }], reorder: true, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error reorder draws on the datatable only; remove the datagrid layout
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datagrid: true, datatable: true }, columns: [{ id: 'title' }], reorder: true, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.layouts: reorder draws on the datatable
extendCollection(reordered, { remove: { layouts: ['datatable'] } })

interface Task {
  readonly id: string
  readonly title: string
  readonly subtasks?: readonly Task[]
}

const taskTree = defineCollection({
  key: 'tasks',
  record: {
    type: collectionType<Task>(),
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks', hideable: true },
  },
  layouts: { datatable: true, gallery: true, list: true },
  columns: [{ id: 'title' }],
  defaults: { showSubRecords: false },
  labels: { columns: { title: 'Title' } },
})
const expand: CollectionChangeOf<typeof taskTree> = {
  type: 'expand',
  id: 't1',
  expanded: true,
}
const hideSubtasks: CollectionChangeOf<typeof taskTree> = {
  type: 'showSubRecords',
  showSubRecords: false,
}
const treeWithoutList = extendCollection(taskTree, {
  remove: { layouts: ['list'] },
})
interface DoneTask {
  readonly done: boolean
  readonly id: string
  readonly subtasks?: readonly DoneTask[]
  readonly title: string
}

const completableTree = defineCollection({
  key: 'tasks',
  record: {
    type: collectionType<DoneTask>(),
    key: 'id',
    label: 'title',
    subRecords: {
      field: 'subtasks',
      completed: 'done',
      create: { fields: [{ id: 'title' }] },
    },
  },
  layouts: { kanban: { groupBy: 'title' } },
  groupings: { title: { field: 'title', options: ['a'] } },
  columns: [{ id: 'title' }],
  labels: { columns: { title: 'Title' } },
})
const completeSubtask: CollectionAction<typeof completableTree> = {
  type: 'edit',
  id: 't1-1',
  field: 'done',
  value: true,
}
const createSubtask: CollectionAction<typeof completableTree> = {
  type: 'createSubRecord',
  parentId: 't1',
  title: 'Revisar',
  values: { done: false },
}
// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error createSubRecord exists only with record.subRecords
const createWithoutTree: CollectionAction<View> = { type: 'createSubRecord', parentId: 't1', title: 'Revisar' }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error record.subRecords.create.fields takes column ids only
defineCollection({ key: 'tasks', record: { type: collectionType<Task>(), key: 'id', label: 'title', subRecords: { field: 'subtasks', create: { fields: [{ id: 'owner' }] } } }, layouts: { datatable: true }, columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error record.subRecords.completed must name a boolean record field
defineCollection({ key: 'tasks', record: { type: collectionType<Task>(), key: 'id', label: 'title', subRecords: { field: 'subtasks', completed: 'title' } }, layouts: { datatable: true }, columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } })

const kanbanTree = defineCollection({
  key: 'tasks',
  record: {
    type: collectionType<Task>(),
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks' },
  },
  layouts: { kanban: { groupBy: 'title' } },
  groupings: { title: { field: 'title', options: ['a'] } },
  columns: [{ id: 'title' }],
  labels: { columns: { title: 'Title' } },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error record.subRecords.field must name a record field that holds a list of records
defineCollection({ key: 'tasks', record: { type: collectionType<Task>(), key: 'id', label: 'title', subRecords: { field: 'title' } }, layouts: { datatable: true }, columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error sub-records need the datatable, datagrid, list or kanban layout
defineCollection({ key: 'tasks', record: { type: collectionType<Task>(), key: 'id', label: 'title', subRecords: { field: 'subtasks' } }, layouts: { gallery: true }, columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error reorder cannot combine with sub-records
defineCollection({ key: 'tasks', record: { type: collectionType<Task>(), key: 'id', label: 'title', subRecords: { field: 'subtasks' } }, layouts: { datatable: true }, columns: [{ id: 'title' }], reorder: true, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.layouts: sub-records need the datatable, datagrid, list or kanban layout
extendCollection(taskTree, { remove: { layouts: ['datatable', 'list'] } })

const flatDoneTasks = defineCollection({
  key: 'tasks',
  record: { type: collectionType<DoneTask>(), key: 'id', label: 'title' },
  layouts: { datatable: true, kanban: { groupBy: 'title' } },
  groupings: { title: { field: 'title', options: ['a'] } },
  columns: [{ id: 'title' }],
  labels: { columns: { title: 'Title' } },
})
const addedTree = extendCollection(flatDoneTasks, {
  add: {
    subRecords: {
      field: 'subtasks',
      completed: 'done',
      create: { fields: [{ id: 'title' }] },
    },
  },
})
const createAddedSubtask: CollectionAction<typeof addedTree> = {
  type: 'createSubRecord',
  parentId: 't1',
  title: 'Revisar',
  values: { done: false },
}
// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error createSubRecord exists only with record.subRecords
const createWithoutAddedTree: CollectionAction<typeof flatDoneTasks> = { type: 'createSubRecord', parentId: 't1', title: 'Revisar' }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.subRecords: the definition already has sub-records
extendCollection(taskTree, { add: { subRecords: { field: 'subtasks' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.subRecords.field must name a record field that holds a list of records
extendCollection(flatDoneTasks, { add: { subRecords: { field: 'title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.subRecords.completed must name a boolean record field
extendCollection(flatDoneTasks, { add: { subRecords: { field: 'subtasks', completed: 'title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error add.subRecords.create.fields takes column ids that stay
extendCollection(flatDoneTasks, { add: { subRecords: { field: 'subtasks', create: { fields: [{ id: 'owner' }] } } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error pageSizes needs pagination
defineCollection({ key: 'requests', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], pageSizes: [10, 20], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error pageSizes needs at least one size
defineCollection({ key: 'requests', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], pagination: true, pageSizes: [], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error defaults.pageSize must be one of pageSizes
defineCollection({ key: 'requests', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], pagination: true, pageSizes: [10, 20], defaults: { pageSize: 30 }, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error defaults.pageSize must be one of pageSizes, and this view declares none
defineCollection({ key: 'requests', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { datatable: true }, columns: [{ id: 'title' }], pagination: true, defaults: { pageSize: 10 }, labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.defaults.pageSize must be one of pageSizes
extendCollection(pagedView, { change: { defaults: { pageSize: 30 } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a page size change takes one of the declared page sizes
const badPageSize: CollectionChangeOf<typeof pagedView> = { type: 'pageSize', pageSize: 30 }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a view without pageSizes has no page size change
const unpagedChange: CollectionChangeOf<View> = { type: 'pageSize', pageSize: 10 }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the state takes filter ids only
const badState: CollectionStateOf<View> = { ...initial, filters: { nope: 'x' } }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a sort change takes sort ids only
const badSort: CollectionChangeOf<View> = { type: 'sort', sort: { id: 'nope', direction: 'asc' } }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a run takes action ids only
const badRun: CollectionAction<View> = { type: 'run', action: 'nope', ids: [] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a bulk choice is one value
const listChoice: CollectionAction<View> = { type: 'run', action: 'markRead', ids: [], choice: ['a'] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error an added action never reaches onAction
const addedRun: CollectionAction<Extended> = { type: 'run', action: 'archive', ids: [] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error an edit takes edit fields only
const badEdit: CollectionAction<View> = { type: 'edit', id: '1', field: 'title', value: 'x' }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a density is compact, medium or comfortable
const badDensity: CollectionChangeOf<View> = { type: 'density', density: 'huge' }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the state layout is a declared layout, and this view declares no data grid
const undeclaredGrid: CollectionStateOf<View>['layout'] = 'datagrid'

const creatableView = defineCollection({
  key: 'creatable',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  create: { options: ['task', 'checklist'] },
  labels: {
    columns: { title: 'Title' },
    create: { task: 'Task', checklist: 'Checklist' },
  },
})

extendCollection(creatableView, { change: { create: { options: ['task'] } } })

extendCollection(creatableView, { change: { create: { options: [] } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.create.options takes the option ids the definition offers
extendCollection(creatableView, { change: { create: { options: ['nope'] } } })

const gatedView = defineCollection({
  key: 'gated',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  views: { saved: true, items: ['mine'] },
  sorts: ['newest'],
  create: {},
  selection: true,
  savePreference: true,
  labels: {
    columns: { title: 'Title' },
    sorts: { newest: 'Newest' },
    views: { mine: 'Mine' },
  },
})

const readOnlyView = extendCollection(gatedView, {
  change: { sortDirection: false, groupLayouts: ['datatable'] },
  remove: {
    create: true,
    savePreference: true,
    savedViews: true,
    selection: true,
  },
})

// @ts-expect-error removing create drops it from the extended definition
const droppedCreate: typeof readOnlyView.create = {}

// @ts-expect-error removing the selection drops it from the extended definition
const droppedSelection: typeof readOnlyView.selection = true

// @ts-expect-error removing the saved views drops views.saved
const droppedSaved: typeof readOnlyView.views.saved = true

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error remove.create takes true only
extendCollection(gatedView, { remove: { create: false } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.groupLayouts takes the declared layouts only
extendCollection(gatedView, { change: { groupLayouts: ['kanban'] } })

export {
  addedRun,
  droppedCreate,
  droppedSaved,
  droppedSelection,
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
  completeSubtask,
  createSubtask,
  createAddedSubtask,
  createWithoutAddedTree,
  createWithoutTree,
  kanbanTree,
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

const listed = defineCollection({
  key: 'k',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
  layouts: { list: { fields: [{ id: 'owner', width: 'w-32' }] } },
  columns: [{ id: 'title' }, { id: 'owner' }],
  labels: { columns: { title: 'Title', owner: 'Owner' } },
})
extendCollection(listed, { change: { list: { fields: [{ id: 'owner' }] } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error layouts.list.fields takes column ids only
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { list: { fields: [{ id: 'nope' }] } }, columns: [{ id: 'title' }], labels: { columns: { title: 'Title' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.list.fields takes the column ids that stay or are added
extendCollection(listed, { change: { list: { fields: [{ id: 'nope' }] } } })

extendCollection(listed, {
  add: { columns: [{ id: 'age' }], labels: { columns: { age: 'Age' } } },
  change: { list: { fields: [{ id: 'age' }, { id: 'owner' }] } },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.list.fields takes the column ids that stay or are added
extendCollection(listed, { change: { list: { fields: [{ id: 'owner' }] } }, remove: { columns: ['owner'] } })

const boarded = defineCollection({
  key: 'k',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
  layouts: {
    kanban: { groupBy: 'owner', fields: [{ id: 'owner', interactive: true }] },
  },
  columns: [{ id: 'title' }, { id: 'owner' }],
  groupings: { owner: { field: 'owner', options: ['a'] } },
  labels: {
    columns: { title: 'Title', owner: 'Owner' },
    groupings: { owner: 'Owner' },
  },
})
extendCollection(boarded, {
  add: { columns: [{ id: 'age' }], labels: { columns: { age: 'Age' } } },
  change: { kanban: { fields: [{ id: 'age' }] } },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error layouts.kanban.fields takes column ids only
defineCollection({ key: 'k', record: { type: collectionType<Request>(), key: 'id', label: 'title' }, layouts: { kanban: { groupBy: 'owner', fields: [{ id: 'nope' }] } }, columns: [{ id: 'title' }], groupings: { owner: { field: 'owner', options: ['a'] } }, labels: { columns: { title: 'Title' }, groupings: { owner: 'Owner' } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.kanban.fields takes the column ids that stay or are added
extendCollection(boarded, { change: { kanban: { fields: [{ id: 'nope' }] } } })

extendCollection(listed, {
  add: { columns: [{ id: 'age' }], labels: { columns: { age: 'Age' } } },
  change: { defaults: { visibleColumns: ['age', 'owner'] } },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.defaults.visibleColumns takes the column ids that stay or are added
extendCollection(listed, { change: { defaults: { visibleColumns: ['nope'] } } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error change.defaults.visibleColumns takes the column ids that stay or are added
extendCollection(listed, { change: { defaults: { visibleColumns: ['owner'] } }, remove: { columns: ['owner'] } })
