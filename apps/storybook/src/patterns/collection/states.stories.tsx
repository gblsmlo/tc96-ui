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
  defineCollectionParts,
  EventChip,
  EventChipOpenTrigger,
  EventChipTitle,
  KanbanCard,
  KanbanCardAction,
  KanbanCardDescription,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
  ListRow,
  ListRowBody,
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
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { emptyValueLabels, propertyLabels } from '../../config/vocabulary.ts'
import { CollectionCanvas, collectionControls } from './collection-fixtures'
import {
  entriesCollection,
  entriesNow,
  entriesTimeZone,
  entryCatalogs,
  entryCounts,
  entryScheduleOf,
} from './fixtures/entries'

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
    defaultState: { layout: 'datatable' },
    definition: entriesCollection,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 3,
    parts: entriesParts,
    records: [],
    timeZone: entriesTimeZone,
    total: 30,
  },
  component: Collection<typeof entriesCollection, EntriesOptions>,
  decorators: [CollectionCanvas],
  parameters: {
    controls: collectionControls,
    layout: 'padded',
  },
  render: function Render(args) {
    const [period, setPeriod] = useState<CalendarViewMode>('month')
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
          parts={{
            ...entriesParts,
            options: { onPeriodChange: setPeriod, period },
          }}
        />
      </div>
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Collection/States',
})

/** The records are still loading: the body shows skeleton rows and the create control stays disabled. */
export const Loading = meta.story({
  args: { pending: true },
})

/** The page has no records: the empty message replaces the table. */
export const Empty = meta.story({
  args: { pageCount: 1, total: 0 },
})

/** A filter or a view hid every record: its own message replaces the table. */
export const NoResult = meta.story({
  args: { filtered: true, pageCount: 1, total: 0 },
})

/** The load failed: the error surface and its retry button replace the body and the footer. */
export const Failed = meta.story({
  args: { error: true },
})
