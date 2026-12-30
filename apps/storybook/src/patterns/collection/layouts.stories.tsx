import {
  ArrowSquareOutIcon,
  ArrowsLeftRightIcon,
  CheckIcon,
  ClockCountdownIcon,
  EnvelopeSimpleIcon,
  PencilSimpleIcon,
  TrashIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import {
  type CalendarViewMode,
  Collection,
  type CollectionCalendarRecordProps,
  type CollectionCellProps,
  type CollectionRecordProps,
  type CollectionSlotProps,
  type CollectionStateOf,
  defineCollectionParts,
  EventChip,
  EventChipOpenTrigger,
  EventChipTitle,
  initialCollectionState,
  KanbanCard,
  KanbanCardAction,
  KanbanCardDescription,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
  ListRow,
  ListRowBody,
  ListRowExpandToggle,
  ListRowField,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@tc96/primitives/card'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { emptyValueLabels, propertyLabels } from '../../config/vocabulary.ts'
import { CollectionCanvas, collectionControls } from './collection-fixtures'
import {
  applyEntryAction,
  entries,
  entriesCollection,
  entriesNow,
  entriesTimeZone,
  entryCatalogs,
  entryCounts,
  entryScheduleOf,
  pageOfEntries,
} from './fixtures/entries'
import { assignees, taskRows, tasksView } from './fixtures/sub-record-tasks'

interface EntriesOptions {
  readonly onPeriodChange: (period: CalendarViewMode) => void
  readonly period: CalendarViewMode
}

type EntryCellProps = Pick<
  CollectionCellProps<typeof entriesCollection, EntriesOptions>,
  'catalogs' | 'locale' | 'marks' | 'record'
>

function TitleCell({ marks, record }: EntryCellProps) {
  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <span className="truncate font-medium">{record.title}</span>
      {marks}
    </span>
  )
}

function AreaCell({ catalogs, record }: EntryCellProps) {
  const area = catalogs.areas?.find((option) => option.id === record.area)
  return <Badge variant="outline">{area?.label ?? record.area}</Badge>
}

function OwnerCell({ record }: EntryCellProps) {
  return <span className="truncate text-muted-foreground">{record.owner}</span>
}

function DueCell({ locale, record }: EntryCellProps) {
  return record.due === null ? (
    <span className="text-muted-foreground">
      {emptyValueLabels.display(propertyLabels.due)}
    </span>
  ) : (
    <span>{formatDate(record.due, 'day', { locale })}</span>
  )
}

type EntryRecordProps = CollectionRecordProps<
  typeof entriesCollection,
  EntriesOptions
>

function EntryKanbanCard({
  marks,
  record,
  report,
  rowMenu,
  selected,
  texts,
  visibleColumns,
}: EntryRecordProps) {
  return (
    <KanbanCard interactive={record.openable} selected={selected}>
      <KanbanCardHeader>
        <KanbanCardTitle className="flex min-w-0 items-center gap-1.5">
          <span className="min-w-0 truncate">{record.title}</span>
          {marks}
        </KanbanCardTitle>
        {visibleColumns.includes('owner') ? (
          <KanbanCardDescription>{record.owner}</KanbanCardDescription>
        ) : null}
        {rowMenu ? <KanbanCardAction>{rowMenu}</KanbanCardAction> : null}
      </KanbanCardHeader>
      {record.openable ? (
        <KanbanCardOpenTrigger
          aria-label={texts.openRecord.replace('{label}', record.title)}
          onClick={() => report({ id: record.id, type: 'open' })}
        />
      ) : null}
    </KanbanCard>
  )
}

function EntryCard({
  marks,
  record,
  report,
  rowMenu,
  visibleColumns,
}: EntryRecordProps) {
  return (
    <Card className="h-full" render={<article />}>
      <CardHeader>
        <CardTitle
          className="flex min-w-0 items-center gap-1.5"
          render={(heading) => <h2 {...heading} />}
        >
          {record.openable ? (
            <ListRowOpenTrigger
              onClick={() => report({ id: record.id, type: 'open' })}
            >
              {record.title}
            </ListRowOpenTrigger>
          ) : (
            <span className="min-w-0 truncate">{record.title}</span>
          )}
          {marks}
        </CardTitle>
        {visibleColumns.includes('owner') ? (
          <CardDescription>{record.owner}</CardDescription>
        ) : null}
        {rowMenu ? (
          <CardAction className="relative z-10">{rowMenu}</CardAction>
        ) : null}
      </CardHeader>
    </Card>
  )
}

function EntryRow({
  marks,
  onSelectedChange,
  record,
  report,
  rowMenu,
  selected,
  texts,
  visibleColumns,
}: EntryRecordProps) {
  return (
    <ListRow selected={selected}>
      {onSelectedChange ? (
        <ListRowLeading>
          <ListRowSelect
            aria-label={texts.selectRecord.replace('{label}', record.title)}
            checked={selected}
            onCheckedChange={(checked) => onSelectedChange(checked === true)}
          />
        </ListRowLeading>
      ) : null}
      <ListRowBody>
        <ListRowHeader>
          <ListRowTitle>
            {record.openable ? (
              <ListRowOpenTrigger
                onClick={() => report({ id: record.id, type: 'open' })}
              >
                {record.title}
              </ListRowOpenTrigger>
            ) : (
              record.title
            )}
          </ListRowTitle>
          {marks}
        </ListRowHeader>
      </ListRowBody>
      <ListRowTrailing>
        {visibleColumns.includes('owner') ? (
          <ListRowField always>
            <Text foreground="muted" size="sm">
              {record.owner}
            </Text>
          </ListRowField>
        ) : null}
        {rowMenu}
      </ListRowTrailing>
    </ListRow>
  )
}

function EntryCalendarChip({
  record,
  report,
  segment,
  texts,
}: CollectionCalendarRecordProps<typeof entriesCollection, EntriesOptions>) {
  return (
    <EventChip display={segment.placement === 'time-grid' ? 'block' : 'chip'}>
      <EventChipTitle>{record.title}</EventChipTitle>
      {record.openable ? (
        <EventChipOpenTrigger
          aria-label={texts.openRecord.replace('{label}', record.title)}
          onClick={() => report({ id: record.id, type: 'open' })}
        />
      ) : null}
    </EventChip>
  )
}

const periodLabels = { day: 'Dia', month: 'Mês', week: 'Semana' } as const

function PeriodControl({
  options,
  state,
}: CollectionSlotProps<typeof entriesCollection, EntriesOptions>) {
  if (state.layout !== 'calendar') return null
  return (
    <ToggleGroup
      aria-label="Período"
      onValueChange={([next]) => {
        if (next) options.onPeriodChange(next as CalendarViewMode)
      }}
      value={[options.period]}
    >
      {(['day', 'week', 'month'] as const).map((period) => (
        <ToggleGroupItem key={period} value={period}>
          {periodLabels[period]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

const entriesParts = defineCollectionParts<
  typeof entriesCollection,
  EntriesOptions
>(entriesCollection, {
  cells: { area: AreaCell, due: DueCell, owner: OwnerCell, title: TitleCell },
  icons: {
    all: TrayIcon,
    delete: TrashIcon,
    edit: PencilSimpleIcon,
    late: ClockCountdownIcon,
    markRead: CheckIcon,
    move: ArrowsLeftRightIcon,
    open: ArrowSquareOutIcon,
    unread: EnvelopeSimpleIcon,
  },
  options: { onPeriodChange: () => {}, period: 'month' },
  records: {
    calendar: EntryCalendarChip,
    gallery: EntryCard,
    kanban: EntryKanbanCard,
    list: EntryRow,
  },
  slots: { toolbarStart: PeriodControl },
})

type TaskCellProps = CollectionCellProps<typeof tasksView>

function TaskTitleCell({ record }: TaskCellProps) {
  return <span className="truncate font-medium">{record.title}</span>
}

function AssigneeCell({ labels, record, report }: TaskCellProps) {
  return (
    <Select
      onValueChange={(value) => {
        if (value !== null) {
          report({ field: 'assignee', id: record.id, type: 'edit', value })
        }
      }}
      value={record.assignee}
    >
      <SelectTrigger aria-label={labels.columns.assignee} size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {assignees.map((assignee) => (
          <SelectItem key={assignee} value={assignee}>
            {assignee}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}

type TaskRecordProps = CollectionRecordProps<typeof tasksView>

function TaskRow({
  fields,
  onSelectedChange,
  record,
  report,
  selectable,
  selected,
}: TaskRecordProps) {
  return (
    <ListRow selected={selected}>
      <ListRowSelect
        aria-label={`Selecionar ${record.title}`}
        checked={selected}
        disabled={!selectable}
        onCheckedChange={(checked) => onSelectedChange?.(checked === true)}
      />
      <ListRowExpandToggle />
      <ListRowBody>
        <ListRowTitle>
          <ListRowOpenTrigger
            onClick={() => report({ id: record.id, type: 'open' })}
          >
            {record.title}
          </ListRowOpenTrigger>
        </ListRowTitle>
      </ListRowBody>
      <ListRowTrailing>{fields}</ListRowTrailing>
    </ListRow>
  )
}

function TaskCard({ record, report, subRecords }: TaskRecordProps) {
  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label={record.title}
        onClick={() => report({ id: record.id, type: 'open' })}
      />
      <KanbanCardHeader>
        <KanbanCardTitle>{record.title}</KanbanCardTitle>
      </KanbanCardHeader>
      {subRecords ? <KanbanCardFooter>{subRecords}</KanbanCardFooter> : null}
    </KanbanCard>
  )
}

const tasksParts = defineCollectionParts(tasksView, {
  cells: { assignee: AssigneeCell, title: TaskTitleCell },
  records: { kanban: TaskCard, list: TaskRow },
})

const meta = preview.meta({
  args: {
    calendar: {
      anchor: entriesNow,
      getRecordSchedule: entryScheduleOf,
      mode: 'month',
      now: entriesNow,
    },
    catalogs: entryCatalogs,
    counts: entryCounts,
    definition: entriesCollection,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    parts: entriesParts,
    records: entries,
    timeZone: entriesTimeZone,
  },
  component: Collection<typeof entriesCollection, EntriesOptions>,
  decorators: [CollectionCanvas],
  parameters: {
    controls: collectionControls,
    layout: 'padded',
  },
  render: function Render({ defaultState, onAction, onStateChange, ...args }) {
    const [state, setState] = useState<
      CollectionStateOf<typeof entriesCollection>
    >(() => ({
      ...initialCollectionState(entriesCollection),
      ...defaultState,
    }))
    const [records, setRecords] = useState(args.records)
    const [period, setPeriod] = useState<CalendarViewMode>('month')
    const shown = pageOfEntries(records, state)
    return (
      <div className="flex h-[48rem] flex-col">
        <Collection
          {...args}
          calendar={{
            anchor: entriesNow,
            getRecordSchedule: entryScheduleOf,
            mode: period,
            now: entriesNow,
          }}
          counts={{
            ...entryCounts,
            favorite: records.filter((entry) => entry.favorite).length,
          }}
          onAction={(action) => {
            setRecords((current) => applyEntryAction(current, action))
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
          pageCount={shown.pageCount}
          parts={{
            ...entriesParts,
            options: { onPeriodChange: setPeriod, period },
          }}
          records={shown.records}
          state={{ ...state, page: shown.page }}
          total={shown.total}
        />
      </div>
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Collection/Layouts',
})

/** The same records as a spreadsheet, with in-place editing. */
export const DataGrid = meta.story({
  args: { defaultState: { layout: 'datagrid' } },
})

/** Records as rows, with the list header and the fields of the visible columns. */
export const List = meta.story({
  args: { defaultState: { layout: 'list' } },
})

/** Records as cards in a grid. A pinned card stays in place while the others scroll. */
export const Gallery = meta.story({
  args: { defaultState: { layout: 'gallery', pageSize: 50 } },
})

/** Records as cards in columns of the active grouping. */
export const Kanban = meta.story({
  args: { defaultState: { layout: 'kanban' } },
})

/** Records placed by their due date on the calendar. */
export const Calendar = meta.story({
  args: { defaultState: { layout: 'calendar' } },
})

/** Records with their sub-records in rows under them, for a definition with `subRecords`. */
export const Tree = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Collection
      defaultState={{ expandedIds: ['t1'] }}
      definition={tasksView}
      locale="pt-BR"
      parts={tasksParts}
      records={taskRows}
    />
  ),
})
