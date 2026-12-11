import type { ComponentType } from 'react'

import {
  collectionViewType,
  defineCollectionView,
  extendCollectionView,
} from './core'
import {
  type CollectionViewCalendarRecordProps,
  type CollectionViewCell,
  type CollectionViewProps,
  defineCollectionParts,
} from './parts'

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

const TextCell: CollectionViewCell<View> = () => null
const icon: ComponentType<{ className?: string }> = () => null

const requestParts = defineCollectionParts(requestView, {
  cells: { title: TextCell, status: TextCell, owner: TextCell },
  icons: { all: icon, mine: icon },
})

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

const ExtendedCell: CollectionViewCell<Extended> = () => null
const LabelledCell: CollectionViewCell<Extended> = ({ labels }) =>
  labels.columns.office
const extendedParts = defineCollectionParts(extended, {
  cells: { title: TextCell, status: TextCell, office: ExtendedCell },
})

const plainProps: CollectionViewProps<View> = {
  definition: requestView,
  parts: requestParts,
  records: [],
}
const extendedProps: CollectionViewProps<Extended> = {
  definition: extended,
  parts: extendedParts,
  records: [],
  actions: { archive: () => {} },
}

const scheduleView = defineCollectionView({
  ...requestView,
  layouts: { calendar: true, datatable: true },
})
type Schedule = typeof scheduleView

const Chip: ComponentType<CollectionViewCalendarRecordProps<Schedule>> = ({
  segment,
}) => segment.placement
const scheduleParts = defineCollectionParts(scheduleView, {
  cells: requestParts.cells,
  records: { calendar: Chip },
})
const scheduleProps: CollectionViewProps<Schedule> = {
  calendar: { anchor: new Date(), getRecordSchedule: () => null, mode: 'week' },
  definition: scheduleView,
  parts: scheduleParts,
  records: [],
}

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a calendar needs the consumer's anchor, period and schedule
const missingCalendar: CollectionViewProps<Schedule> = { definition: scheduleView, parts: scheduleParts, records: [] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a calendar needs its record renderer
defineCollectionParts(scheduleView, { cells: requestParts.cells })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the parts map takes cells for column ids only
defineCollectionParts(requestView, { cells: { title: TextCell, status: TextCell, owner: TextCell, nope: TextCell } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the parts map needs a cell for every column
defineCollectionParts(requestView, { cells: { title: TextCell, status: TextCell } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error an added column needs its cell
defineCollectionParts(extended, { cells: { title: TextCell, status: TextCell } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error an added action needs its handler
const missingHandler: CollectionViewProps<Extended> = { definition: extended, parts: extendedParts, records: [] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the parts map takes icons for the keys the definition names only
defineCollectionParts(requestView, { cells: { title: TextCell, status: TextCell, owner: TextCell }, icons: { all: icon, nope: icon } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the handlers are for the actions the extension added only
const unknownHandler: CollectionViewProps<Extended> = { definition: extended, parts: extendedParts, records: [], actions: { archive: () => {}, nope: () => {} } }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the kanban group slot needs a definition that declares the kanban
defineCollectionParts(requestView, { cells: { title: TextCell, status: TextCell, owner: TextCell }, slots: { kanbanGroup: () => null } })

const boardView = extendCollectionView(requestView, {})
const boardParts = defineCollectionParts(
  { ...boardView, layouts: { kanban: { groupBy: 'status' } } } as const,
  {
    cells: { title: TextCell, status: TextCell, owner: TextCell },
    records: { kanban: () => null },
    slots: {
      kanbanGroup: ({ group }) => {
        const groupBy: 'status' = group.groupBy
        return groupBy
      },
    },
  },
)

const groupRowParts = defineCollectionParts(requestView, {
  cells: { title: TextCell, status: TextCell, owner: TextCell },
  slots: {
    tableGroup: ({ column, group }) => {
      const groupBy: 'status' = group.groupBy
      const value: string = group.value
      const columnId: 'owner' | 'status' | 'title' = column
      return `${groupBy}${value}${columnId}`
    },
  },
})

const ungroupedView = defineCollectionView({
  key: 'ungrouped',
  record: { type: collectionViewType<Request>(), key: 'id', label: 'title' },
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  labels: { columns: { title: 'Title' } },
})

const ungroupedParts = defineCollectionParts(ungroupedView, {
  cells: { title: () => null },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the table group slot needs a grouping to draw a group row
defineCollectionParts(ungroupedView, { cells: { title: () => null }, slots: { tableGroup: () => null } })

const kanbanOnlyView = defineCollectionView({
  key: 'kanbanOnly',
  record: { type: collectionViewType<Request>(), key: 'id', label: 'title' },
  layouts: { kanban: { groupBy: 'status' } },
  columns: [{ id: 'title' }],
  groupings: { status: { field: 'status', options: ['open', 'closed'] } },
  labels: { columns: { title: 'Title' } },
})

const kanbanOnlyParts = defineCollectionParts(kanbanOnlyView, {
  cells: { title: () => null },
  records: { kanban: () => null },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the table group slot needs the datatable or the datagrid
defineCollectionParts(kanbanOnlyView, { cells: { title: () => null }, records: { kanban: () => null }, slots: { tableGroup: () => null } })

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a cell reads the labels of the definition's own columns only
const unknownLabel: CollectionViewCell<View> = ({ labels }) => labels.columns.office

export {
  boardParts,
  extendedProps,
  groupRowParts,
  kanbanOnlyParts,
  LabelledCell,
  missingCalendar,
  missingHandler,
  plainProps,
  scheduleProps,
  ungroupedParts,
  unknownHandler,
  unknownLabel,
}
