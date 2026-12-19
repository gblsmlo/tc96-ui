import {
  CheckIcon,
  ClockCountdownIcon,
  EnvelopeSimpleIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import type { ArgTypes, Decorator } from '@storybook/react-vite'
import type { CalendarDate } from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import type { CollectionLayout } from '@tc96/patterns'
import {
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  CalendarEventChipTitle,
  type CalendarRecordReschedule,
  type CalendarViewMode,
  type CollectionCalendarRecordProps,
  type CollectionCellProps,
  type CollectionRecordProps,
  type CollectionSlotProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
  KanbanCard,
  KanbanCardDescription,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
  ListRow,
  ListRowBody,
  ListRowField,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
} from '@tc96/patterns'
import type { CollectionFrameHeight } from '@tc96/patterns/collection/composition/collection-frame'
import { Badge } from '@tc96/primitives/badge'
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@tc96/primitives/card'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'

import { EntriesCollection } from './fixtures/entries'

export const CollectionCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-[1440px]">
    <Story />
  </div>
)

export { EntriesCollection }

export const collectionLayouts = [
  'datatable',
  'list',
  'datagrid',
  'gallery',
  'kanban',
  'calendar',
] as const satisfies readonly CollectionLayout[]

export const collectionFrameHeights = [
  'fill',
  'content',
] as const satisfies readonly CollectionFrameHeight[]

export interface CollectionControls {
  action: boolean
  actionLabel: string
  empty: boolean
  emptyMessage: string
  height: CollectionFrameHeight
  layout: CollectionLayout
  loading: boolean
  pagination: boolean
  toolbar: boolean
}

export const collectionControlArgTypes: Partial<ArgTypes<CollectionControls>> =
  {
    action: {
      control: 'boolean',
      description: 'Adds an `Action` at the end of the toolbar.',
    },
    actionLabel: {
      control: 'text',
      description: 'The `label` of `Action`.',
    },
    empty: {
      control: 'boolean',
      description:
        'Passes a collection with no records; each layout shows its empty state.',
    },
    emptyMessage: {
      control: 'text',
      description: 'The `emptyMessage` of `CollectionLayoutOutlet`.',
    },
    height: {
      control: 'inline-radio',
      description:
        'The `height` of `CollectionFrame`. `fill` takes the free height and scrolls the body; `content` grows with the records and keeps the footer in view, so the page grows past the viewport.',
      options: collectionFrameHeights,
    },
    layout: {
      control: 'select',
      description:
        'The `layout` of the `CollectionProvider` preferences: the layout `CollectionLayoutOutlet` mounts. The modes of `ViewSettings` switch it too.',
      options: collectionLayouts,
    },
    loading: {
      control: 'boolean',
      description:
        'The `loading` of `CollectionLayoutOutlet`, which the active layout takes.',
    },
    pagination: {
      control: 'boolean',
      description:
        'Adds a `CollectionFrameFooter` with the pagination of the Data Table, Data Grid, List and Gallery. Without it every record renders.',
    },
    toolbar: {
      control: 'boolean',
      description:
        'Adds the `CollectionFrameHeader` with the toolbar: `ViewSwitcherMenu`, `ViewSettings` and the action.',
    },
  }

export interface Entry {
  archived?: boolean
  area: 'finance' | 'legal' | 'sales'
  due: CalendarDate | null
  id: string
  openable: boolean
  owner: string
  read: boolean
  title: string
}

export const entriesView = defineCollection({
  actions: {
    markRead: {
      icon: 'markRead',
      on: ['row', 'selection'],
      when: { read: false },
    },
    open: { max: 1, on: 'selection', when: { openable: true } },
  },
  columns: [
    { grow: true, id: 'title', loading: 'title', size: 320 },
    { hideable: true, id: 'area', loading: 'badge', size: 160 },
    { hideable: true, id: 'owner', size: 180 },
    { hideable: true, id: 'due', size: 140 },
  ],
  defaults: { sort: { direction: 'desc', id: 'newest' } },
  filters: {
    area: { multiple: true, options: 'areas' },
    read: { options: ['unread', 'read'] },
  },
  groupings: { area: { field: 'area', options: 'areas' } },
  key: 'entries',
  labels: {
    actions: { markRead: 'Marcar como lida', open: 'Abrir' },
    columns: {
      area: 'Área',
      due: 'Prazo',
      owner: 'Responsável',
      title: 'Entrada',
    },
    filters: { area: 'Área', read: 'Leitura' },
    groupings: { area: 'Área' },
    options: { read: { read: 'Lidas', unread: 'Não lidas' } },
    sorts: { newest: 'Mais recentes', oldest: 'Mais antigas' },
    views: { all: 'Todas', late: 'Atrasadas', unread: 'Não lidas' },
  },
  layouts: { datatable: true },
  pagination: true,
  record: {
    key: 'id',
    label: 'title',
    openWhen: { openable: true },
    type: collectionType<Entry>(),
  },
  savePreference: true,
  selection: true,
  sorts: ['newest', 'oldest'],
  texts: { title: 'Caixa de entrada' },
  views: { all: true, items: ['unread', 'late'], saved: true },
})

type EntryCellProps = Pick<
  CollectionCellProps<typeof entriesView>,
  'catalogs' | 'locale' | 'record'
>

function TitleCell({ record }: EntryCellProps) {
  return <span className="truncate font-medium">{record.title}</span>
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

export const entryCells = {
  area: AreaCell,
  due: DueCell,
  owner: OwnerCell,
  title: TitleCell,
}

export const entriesParts = defineCollectionParts(entriesView, {
  cells: entryCells,
  icons: {
    all: TrayIcon,
    late: ClockCountdownIcon,
    markRead: CheckIcon,
    unread: EnvelopeSimpleIcon,
  },
})

export const layoutsView = defineCollection({
  ...entriesView,
  layouts: { datatable: true, gallery: true, list: true },
})

type EntryRecordProps = CollectionRecordProps<typeof layoutsView>

function EntryTitle({ record, report }: EntryRecordProps) {
  return record.openable ? (
    <ListRowOpenTrigger onClick={() => report({ id: record.id, type: 'open' })}>
      {record.title}
    </ListRowOpenTrigger>
  ) : (
    record.title
  )
}

export function EntryRow(props: EntryRecordProps) {
  const { onSelectedChange, record, selected, texts, visibleColumns } = props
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
        <ListRowTitle>
          <EntryTitle {...props} />
        </ListRowTitle>
      </ListRowBody>
      {visibleColumns.includes('owner') ? (
        <ListRowTrailing>
          <ListRowField always>
            <Text foreground="muted" size="sm">
              {record.owner}
            </Text>
          </ListRowField>
        </ListRowTrailing>
      ) : null}
    </ListRow>
  )
}

function EntryCard(props: EntryRecordProps) {
  const { record, rowMenu, selected, visibleColumns } = props
  return (
    <Card
      className={
        selected ? 'relative h-full ring-2 ring-primary' : 'relative h-full'
      }
      data-state={selected ? 'selected' : undefined}
      render={<article />}
    >
      <CardHeader>
        <CardTitle render={(heading) => <h2 {...heading} />}>
          <EntryTitle {...props} />
        </CardTitle>
        {visibleColumns.includes('owner') ? (
          <CardDescription>{record.owner}</CardDescription>
        ) : null}
        {rowMenu === null ? null : (
          <CardAction className="relative z-10">{rowMenu}</CardAction>
        )}
      </CardHeader>
    </Card>
  )
}

export const layoutsParts = defineCollectionParts(layoutsView, {
  cells: entriesParts.cells,
  icons: entriesParts.icons,
  records: { gallery: EntryCard, list: EntryRow },
})

export const boardView = defineCollection({
  ...entriesView,
  groupings: {
    area: {
      field: 'area',
      movable: true,
      moveWhen: { archived: false },
      options: 'areas',
    },
  },
  layouts: { datatable: true, kanban: { groupBy: 'area' }, list: true },
})

type BoardRecordProps = CollectionRecordProps<typeof boardView>

export function EntryKanbanCard({
  record,
  report,
  selected,
  texts,
  visibleColumns,
}: BoardRecordProps) {
  return (
    <KanbanCard interactive={record.openable} selected={selected}>
      <KanbanCardHeader>
        <KanbanCardTitle>{record.title}</KanbanCardTitle>
        {visibleColumns.includes('owner') ? (
          <KanbanCardDescription>{record.owner}</KanbanCardDescription>
        ) : null}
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

export const boardParts = defineCollectionParts(boardView, {
  cells: entriesParts.cells,
  icons: entriesParts.icons,
  records: { kanban: EntryKanbanCard, list: EntryRow },
})

export const scheduleView = defineCollection({
  ...entriesView,
  events: { reschedule: collectionType<CalendarRecordReschedule<Entry>>() },
  layouts: { calendar: true, datatable: true },
})

export interface ScheduleOptions {
  readonly onPeriodChange: (period: CalendarViewMode) => void
  readonly period: CalendarViewMode
}

const periodLabels = { day: 'Dia', month: 'Mês', week: 'Semana' } as const

function PeriodControl({
  options,
}: CollectionSlotProps<typeof scheduleView, ScheduleOptions>) {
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

function PeriodTitle({
  options,
}: CollectionSlotProps<typeof scheduleView, ScheduleOptions>) {
  return (
    <Text aria-live="polite" size="sm" weight="medium">
      {periodLabels[options.period]}
    </Text>
  )
}

function EntryCalendarChip({
  record,
  report,
  segment,
  texts,
}: CollectionCalendarRecordProps<typeof scheduleView, ScheduleOptions>) {
  return (
    <CalendarEventChip
      display={segment.placement === 'time-grid' ? 'block' : 'chip'}
    >
      <CalendarEventChipTitle>{record.title}</CalendarEventChipTitle>
      {record.openable ? (
        <CalendarEventChipOpenTrigger
          aria-label={texts.openRecord.replace('{label}', record.title)}
          onClick={() => report({ id: record.id, type: 'open' })}
        />
      ) : null}
    </CalendarEventChip>
  )
}

export const scheduleParts = defineCollectionParts<
  typeof scheduleView,
  ScheduleOptions
>(scheduleView, {
  cells: entryCells,
  icons: entriesParts.icons,
  options: { onPeriodChange: () => {}, period: 'month' },
  records: { calendar: EntryCalendarChip },
  slots: { toolbarCenter: PeriodControl, toolbarLeft: PeriodTitle },
})

export const entries: Entry[] = [
  {
    area: 'legal',
    due: { day: 12, month: 12, year: 2026 },
    id: 'e1',
    openable: true,
    owner: 'Marina Costa',
    read: false,
    title: 'Intimação do processo 0012',
  },
  {
    area: 'finance',
    due: { day: 14, month: 12, year: 2026 },
    id: 'e2',
    openable: true,
    owner: 'Paulo Reis',
    read: false,
    title: 'Conciliação de dezembro',
  },
  {
    area: 'sales',
    due: null,
    id: 'e3',
    openable: true,
    owner: 'Ana Lima',
    read: true,
    title: 'Proposta para a Alfa Ltda.',
  },
  {
    archived: true,
    area: 'legal',
    due: { day: 18, month: 12, year: 2026 },
    id: 'e4',
    openable: false,
    owner: 'Marina Costa',
    read: true,
    title: 'Prazo de recurso arquivado',
  },
  {
    area: 'finance',
    due: { day: 9, month: 12, year: 2026 },
    id: 'e5',
    openable: true,
    owner: 'Paulo Reis',
    read: false,
    title: 'Cobrança em atraso do contrato 88',
  },
  {
    area: 'sales',
    due: { day: 20, month: 12, year: 2026 },
    id: 'e6',
    openable: true,
    owner: 'Ana Lima',
    read: true,
    title: 'Renovação do plano anual',
  },
  {
    area: 'legal',
    due: null,
    id: 'e7',
    openable: true,
    owner: 'Rui Matos',
    read: false,
    title: 'Procuração para assinatura',
  },
  {
    area: 'finance',
    due: { day: 22, month: 12, year: 2026 },
    id: 'e8',
    openable: true,
    owner: 'Paulo Reis',
    read: true,
    title: 'Nota fiscal 4410',
  },
]

export const groupedEntries: Entry[] = [...entries].sort((a, b) =>
  a.area.localeCompare(b.area),
)

export const entryCatalogs = {
  areas: [
    { id: 'legal', label: 'Jurídico' },
    { id: 'finance', label: 'Financeiro' },
    { id: 'sales', label: 'Comercial' },
  ],
}

export const entryCounts = { all: 24, late: 3, unread: 9 }

export const savedEntryViews = [
  { id: 'legal-open', label: 'Jurídico em aberto' },
  { id: 'my-week', label: 'Minha semana' },
]
