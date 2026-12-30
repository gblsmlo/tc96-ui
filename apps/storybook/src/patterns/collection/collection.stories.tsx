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
  CollectionGalleryCard,
  CollectionKanbanCard,
  type CollectionCellProps,
  CollectionListRow,
  type CollectionRecordProps,
  CollectionSearchField,
  type CollectionSlotProps,
  type CollectionStateOf,
  CollectionTitle,
  defineCollectionParts,
  EventChip,
  EventChipOpenTrigger,
  EventChipTitle,
  FilterCheckboxSubmenu,
  FilterRadioSubmenu,
  initialCollectionState,
  SortRadioSubmenu,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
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

interface EntriesOptions {
  readonly onPeriodChange: (period: CalendarViewMode) => void
  readonly period: CalendarViewMode
}

type EntryCellProps = Pick<
  CollectionCellProps<typeof entriesCollection, EntriesOptions>,
  'catalogs' | 'locale' | 'marks' | 'record'
>

function TitleCell({ marks, record }: EntryCellProps) {
  return <CollectionTitle marks={marks} title={record.title} />
}

function AreaCell({ catalogs, record }: EntryCellProps) {
  const area = catalogs.areas?.find((option) => option.id === record.area)
  return <Badge variant="outline">{area?.label ?? record.area}</Badge>
}

function OwnerCell({ record }: EntryCellProps) {
  return (
    <Text foreground="muted" size="sm" truncate>
      {record.owner}
    </Text>
  )
}

function DueCell({ locale, record }: EntryCellProps) {
  return record.due === null ? (
    <Text foreground="muted" size="sm">
      {emptyValueLabels.display(propertyLabels.due)}
    </Text>
  ) : (
    <Text size="sm">{formatDate(record.due, 'day', { locale })}</Text>
  )
}

type EntryRecordProps = CollectionRecordProps<
  typeof entriesCollection,
  EntriesOptions
>

function EntryCard(props: EntryRecordProps) {
  const { record, visibleColumns } = props
  return (
    <CollectionGalleryCard
      {...props}
      caption={visibleColumns.includes('owner') ? record.owner : null}
    />
  )
}

function EntryCalendarChip({
  onOpen,
  openLabel,
  segment,
  title,
}: CollectionCalendarRecordProps<typeof entriesCollection, EntriesOptions>) {
  return (
    <EventChip display={segment.placement === 'time-grid' ? 'block' : 'chip'}>
      <EventChipTitle>{title}</EventChipTitle>
      {onOpen ? (
        <EventChipOpenTrigger aria-label={openLabel} onClick={onOpen} />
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
    kanban: CollectionKanbanCard,
    list: CollectionListRow,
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
  subcomponents: {
    CollectionGalleryCard,
    CollectionKanbanCard,
    CollectionListRow,
    CollectionSearchField,
    CollectionTitle,
    FilterCheckboxSubmenu,
    FilterRadioSubmenu,
    SortRadioSubmenu,
  },
  tags: ['autodocs'],
  title: 'Patterns/Collection',
})

export const Default = meta.story({
  render: function Render({ onAction, onStateChange, ...args }) {
    const [state, setState] = useState<
      CollectionStateOf<typeof entriesCollection>
    >(() => ({
      ...initialCollectionState(entriesCollection),
      layout: 'datatable',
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
})
