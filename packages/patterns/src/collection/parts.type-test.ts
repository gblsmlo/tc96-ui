import type { ComponentType } from 'react'

import { collectionType, defineCollection, extendCollection } from './core'
import {
  type CollectionCalendarRecordProps,
  type CollectionCell,
  type CollectionProps,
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

const TextCell: CollectionCell<View> = () => null
const icon: ComponentType<{ className?: string }> = () => null

const requestParts = defineCollectionParts(requestView, {
  cells: { title: TextCell, status: TextCell, owner: TextCell },
  icons: { all: icon, mine: icon },
})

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

const ExtendedCell: CollectionCell<Extended> = () => null
const LabelledCell: CollectionCell<Extended> = ({ labels }) =>
  labels.columns.office
const extendedParts = defineCollectionParts(extended, {
  cells: { title: TextCell, status: TextCell, office: ExtendedCell },
})

const plainProps: CollectionProps<View> = {
  definition: requestView,
  parts: requestParts,
  records: [],
}
const extendedProps: CollectionProps<Extended> = {
  definition: extended,
  parts: extendedParts,
  records: [],
  actions: { archive: () => {} },
}

const scheduleView = defineCollection({
  ...requestView,
  layouts: { calendar: true, datatable: true },
})
type Schedule = typeof scheduleView

const Chip: ComponentType<CollectionCalendarRecordProps<Schedule>> = ({
  segment,
}) => segment.placement
const scheduleParts = defineCollectionParts(scheduleView, {
  cells: requestParts.cells,
  records: { calendar: Chip },
})

const labelledBoardView = defineCollection({
  ...requestView,
  groupings: {
    ...requestView.groupings,
    owner: { field: 'owner', options: ['Ada', 'Lin'] },
  },
  labels: {
    ...requestView.labels,
    groupings: { owner: 'Owner', status: 'Status' },
  },
  layouts: { datatable: true, kanban: { groupBy: 'status' } },
})
const labelledBoardParts = defineCollectionParts(labelledBoardView, {
  cells: requestParts.cells,
  records: { kanban: () => null },
})
const labelledBoardProps: CollectionProps<typeof labelledBoardView> = {
  definition: labelledBoardView,
  parts: labelledBoardParts,
  records: [],
}
const scheduleProps: CollectionProps<Schedule> = {
  calendar: { anchor: new Date(), getRecordSchedule: () => null, mode: 'week' },
  definition: scheduleView,
  parts: scheduleParts,
  records: [],
}

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error a calendar needs the consumer's anchor, period and schedule
const missingCalendar: CollectionProps<Schedule> = { definition: scheduleView, parts: scheduleParts, records: [] }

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
const missingHandler: CollectionProps<Extended> = { definition: extended, parts: extendedParts, records: [] }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error an icon key the definition does not name still has to hold an icon
defineCollectionParts(requestView, { cells: { title: TextCell, status: TextCell, owner: TextCell }, icons: { all: icon, stale: 'nope' } })

defineCollectionParts(requestView, {
  cells: { title: TextCell, status: TextCell, owner: TextCell },
  icons: { all: icon, stale: icon },
})

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the handlers are for the actions the extension added only
const unknownHandler: CollectionProps<Extended> = { definition: extended, parts: extendedParts, records: [], actions: { archive: () => {}, nope: () => {} } }

// biome-ignore format: one line, so the directive covers the whole statement
// @ts-expect-error the kanban group slot needs a definition that declares the kanban
defineCollectionParts(requestView, { cells: { title: TextCell, status: TextCell, owner: TextCell }, slots: { kanbanGroup: () => null } })

const boardView = extendCollection(requestView, {})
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

const ungroupedView = defineCollection({
  key: 'ungrouped',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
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

const kanbanOnlyView = defineCollection({
  key: 'kanbanOnly',
  record: { type: collectionType<Request>(), key: 'id', label: 'title' },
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
const unknownLabel: CollectionCell<View> = ({ labels }) => labels.columns.office

export {
  boardParts,
  extendedProps,
  groupRowParts,
  kanbanOnlyParts,
  LabelledCell,
  labelledBoardProps,
  missingCalendar,
  missingHandler,
  plainProps,
  scheduleProps,
  ungroupedParts,
  unknownHandler,
  unknownLabel,
}
