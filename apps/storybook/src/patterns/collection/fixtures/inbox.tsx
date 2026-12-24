import {
  type CalendarDate,
  type CalendarRecordSchedule,
  type CalendarViewMode,
  Collection,
  type CollectionDefinition,
  type CollectionProps,
  defineCollection,
  defineCollectionParts,
  fromZonedDateTime,
  initialCollectionState,
  toZonedDateTime,
} from '@tc96/patterns'
import { useState } from 'react'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  type Entry,
  type ScheduleOptions,
  boardParts,
  boardView,
  entries,
  entriesParts,
  entriesView,
  entryCatalogs,
  entryCells,
  entryCounts,
  scheduleParts,
  scheduleView,
} from '../collection-fixtures'

export interface InboxProps {
  actionState?: CollectionProps<CollectionDefinition>['actionState']
  catalogs?: unknown
  catalogsLoading?: unknown
  defaultState?: object
  definition?: CollectionDefinition
  error?: boolean
  onAction?: (action: never) => void
  onStateChange?: (next: never, change: never) => void
  pageCount?: number
  records?: readonly Entry[]
  pageSize?: number
  parts?: unknown
  savedViewModified?: boolean
  savedViews?: unknown
  state?: object
  total?: number
}

const LooseCollection = metaComponent<
  InboxProps & { counts: unknown; locale: string }
>(Collection)

export function Inbox(props: InboxProps) {
  return (
    <LooseCollection
      catalogs={entryCatalogs}
      counts={entryCounts}
      definition={entriesView}
      locale="pt-BR"
      parts={entriesParts}
      records={entries}
      {...props}
    />
  )
}

type EntriesViewProps = CollectionProps<typeof entriesView>

export const layoutsProps = {
  catalogs: entryCatalogs,
  counts: entryCounts,
  records: entries,
}

type BoardViewProps = CollectionProps<typeof boardView>

export function MovingBoard(
  props: Omit<BoardViewProps, 'definition' | 'parts' | 'records'>,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  return (
    <Collection
      locale="pt-BR"
      catalogs={entryCatalogs}
      {...props}
      definition={boardView}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'move' || action.to === null) return
        const area = action.to as Entry['area']
        setRecords((current) =>
          current.map((entry) =>
            entry.id === action.id ? { ...entry, area } : entry,
          ),
        )
      }}
      parts={boardParts}
      records={records}
    />
  )
}

type ScheduleViewProps = CollectionProps<typeof scheduleView, ScheduleOptions>

const scheduleTimeZone = 'America/Sao_Paulo'

export const decemberDay = (day: number): CalendarDate => ({
  day,
  month: 12,
  year: 2026,
})

export const dayStart = (date: CalendarDate) =>
  fromZonedDateTime({ date, minutes: 0 }, scheduleTimeZone)

const scheduleAnchor = fromZonedDateTime(
  { date: decemberDay(15), minutes: 720 },
  scheduleTimeZone,
)

const scheduleOf = (entry: Entry): CalendarRecordSchedule | null =>
  entry.due === null
    ? null
    : { end: null, isAllDay: true, start: dayStart(entry.due) }

export function ReschedulingCalendar(
  props: Omit<
    ScheduleViewProps,
    'calendar' | 'definition' | 'parts' | 'records'
  >,
) {
  const [records, setRecords] = useState<Entry[]>(entries)
  const [period, setPeriod] = useState<CalendarViewMode>('month')
  return (
    <div className="flex h-[40rem] flex-col">
      <Collection
        locale="pt-BR"
        catalogs={entryCatalogs}
        timeZone={scheduleTimeZone}
        {...props}
        calendar={{
          anchor: scheduleAnchor,
          getRecordSchedule: scheduleOf,
          mode: period,
          now: scheduleAnchor,
        }}
        definition={scheduleView}
        onAction={(action) => {
          props.onAction?.(action)
          if (action.type !== 'event') return
          const { recordKey, start } = action.payload
          const due = toZonedDateTime(start, scheduleTimeZone).date
          setRecords((current) =>
            current.map((entry) =>
              entry.id === recordKey ? { ...entry, due } : entry,
            ),
          )
        }}
        parts={{
          ...scheduleParts,
          options: { onPeriodChange: setPeriod, period },
        }}
        records={records}
      />
    </div>
  )
}

type SavedViewList = NonNullable<EntriesViewProps['savedViews']>

export const createdView = { id: 'created', label: 'Minha visualização' }

export const renamedLabel = 'Renomeada'

export function EditableSavedViews(
  props: Pick<
    EntriesViewProps,
    'onAction' | 'onStateChange' | 'pageCount' | 'total'
  >,
) {
  const [savedViews, setSavedViews] = useState<SavedViewList>([])
  return (
    <Collection
      locale="pt-BR"
      {...props}
      catalogs={entryCatalogs}
      counts={entryCounts}
      definition={entriesView}
      parts={entriesParts}
      records={entries}
      onAction={(action) => {
        props.onAction?.(action)
        if (action.type !== 'savedView') return
        setSavedViews((current) => {
          if (action.operation === 'create') return [...current, createdView]
          if (action.operation === 'rename')
            return current.map((view) =>
              view.id === action.savedViewId
                ? { ...view, label: renamedLabel }
                : view,
            )
          if (action.operation === 'delete')
            return current.filter((view) => view.id !== action.savedViewId)
          return current
        })
      }}
      savedViews={savedViews}
    />
  )
}

export const scopedView = defineCollection({
  ...entriesView,
  filters: {
    ...entriesView.filters,
    read: {
      options: {
        by: 'view',
        map: { late: ['read', 'unread'], unread: ['unread'] },
      },
    },
  },
  views: { all: true, items: ['unread', 'late'] },
})

export const scopedParts = defineCollectionParts(scopedView, {
  cells: entriesParts.cells,
  icons: entriesParts.icons,
})

export const titledView = (title: string) =>
  defineCollection({
    ...entriesView,
    texts: { ...entriesView.texts, title },
  })

export const paged = { pageCount: 3, pageSize: 8, total: 24 }

export const plainCreateView = defineCollection({
  ...entriesView,
  create: {},
  texts: { title: 'Entradas' },
})

export const createMenuView = defineCollection({
  ...entriesView,
  create: { options: ['note', 'task'] },
  labels: {
    ...entriesView.labels,
    create: { note: 'Nova nota', task: 'Nova tarefa' },
  },
  texts: { title: 'Anotações' },
})

const createParts = {
  cells: entryCells,
  icons: entriesParts.icons,
}

export const plainCreateParts = defineCollectionParts(
  plainCreateView,
  createParts,
)

export const createMenuParts = defineCollectionParts(
  createMenuView,
  createParts,
)

export const ownerSortView = defineCollection({
  ...entriesView,
  defaults: { sort: { direction: 'desc', id: 'due' } },
  labels: {
    ...entriesView.labels,
    sorts: { due: 'Prazo', owner: 'Responsável' },
  },
  sorts: ['due', 'owner'],
})

export const ownerSortParts = defineCollectionParts(ownerSortView, {
  cells: entryCells,
  icons: entriesParts.icons,
})

type EntriesState = NonNullable<EntriesViewProps['state']>

export function ControlledEntries(
  props: Pick<
    EntriesViewProps,
    'onAction' | 'onStateChange' | 'pageCount' | 'total'
  >,
) {
  const [state, setState] = useState<EntriesState>({
    ...initialCollectionState(entriesView),
    page: 2,
    selectedIds: ['e3'],
  })
  return (
    <Collection
      locale="pt-BR"
      {...props}
      catalogs={entryCatalogs}
      counts={entryCounts}
      definition={entriesView}
      parts={entriesParts}
      records={entries}
      onStateChange={(next, change) => {
        props.onStateChange?.(next, change)
        setState(next)
      }}
      state={state}
    />
  )
}
