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
import type { CalendarDate } from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import {
  type CalendarRecordReschedule,
  type CalendarRecordSchedule,
  type CalendarViewMode,
  Collection,
  type CollectionCalendarRecordProps,
  type CollectionCellProps,
  type CollectionRecordProps,
  type CollectionSlotProps,
  type CollectionStateOf,
  collectionType,
  defineCollection,
  defineCollectionParts,
  EventChip,
  EventChipOpenTrigger,
  EventChipTitle,
  fromZonedDateTime,
  initialCollectionState,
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
  toZonedDateTime,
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
import { type ReactNode, useState } from 'react'
import { emptyValueLabels, propertyLabels } from '../../../config/vocabulary.ts'

type Area = 'finance' | 'legal' | 'sales'

export interface Entry {
  archived?: boolean
  area: Area
  due: CalendarDate | null
  favorite?: boolean
  id: string
  openable: boolean
  owner: string
  pinned?: boolean
  read: boolean
  subtasks?: readonly Entry[]
  title: string
}

export const entriesCollection = defineCollection({
  actions: {
    open: { icon: 'open', on: 'row', when: { openable: true } },
    edit: { icon: 'edit', on: 'row', when: { archived: false } },
    move: {
      choices: 'areas',
      icon: 'move',
      menu: 'more',
      on: ['row', 'selection'],
      when: { archived: false },
    },
    markRead: {
      icon: 'markRead',
      menu: 'more',
      on: 'selection',
      when: { read: false },
    },
    delete: { icon: 'delete', on: ['row', 'selection'], tone: 'destructive' },
  },
  columns: [
    { grow: true, id: 'title', loading: 'title', size: 320 },
    { hideable: true, id: 'area', loading: 'text', size: 160 },
    { hideable: true, id: 'owner', size: 180 },
    { hideable: true, id: 'due', size: 140 },
  ],
  defaults: { sort: { direction: 'asc', id: 'due' } },
  events: { reschedule: collectionType<CalendarRecordReschedule<Entry>>() },
  filters: {
    area: { multiple: true, options: 'areas' },
    owner: { multiple: true, options: 'owners' },
    read: { options: ['unread', 'read'] },
  },
  groupings: {
    area: {
      field: 'area',
      movable: true,
      moveWhen: { archived: false },
      options: 'areas',
    },
    owner: { field: 'owner', options: 'owners' },
  },
  key: 'entries',
  labels: {
    actions: {
      delete: 'Excluir',
      edit: 'Editar',
      markRead: 'Marcar como lida',
      move: 'Mover para',
      open: 'Abrir',
    },
    columns: {
      area: 'Área',
      due: 'Prazo',
      owner: 'Responsável',
      title: 'Entrada',
    },
    filters: { area: 'Área', owner: 'Responsável', read: 'Leitura' },
    groupings: { area: 'Área', owner: 'Responsável' },
    options: { read: { read: 'Lidas', unread: 'Não lidas' } },
    sorts: { due: 'Prazo', title: 'Título' },
    views: { all: 'Todas', late: 'Atrasadas', unread: 'Não lidas' },
  },
  layouts: {
    calendar: true,
    datagrid: true,
    datatable: true,
    gallery: true,
    kanban: { groupBy: 'area' },
    list: true,
  },
  pageSizes: [10, 20, 50],
  pagination: true,
  record: {
    favorite: { field: 'favorite' },
    key: 'id',
    label: 'title',
    openWhen: { openable: true },
    pin: { field: 'pinned', when: { openable: true } },
    subRecords: { field: 'subtasks', hideable: true },
    type: collectionType<Entry>(),
  },
  selection: true,
  sorts: ['due', 'title'],
  texts: {
    collapseRecord: 'Recolher subtarefas de {label}',
    expandRecord: 'Expandir subtarefas de {label}',
    showSubRecords: 'Mostrar subtarefas',
    title: 'Caixa de entrada',
  },
  views: { all: true, items: ['unread', 'late'] },
})

type EntriesState = CollectionStateOf<typeof entriesCollection>

export interface EntriesOptions {
  readonly layout: EntriesState['layout']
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
}: CollectionSlotProps<typeof entriesCollection, EntriesOptions>) {
  if (options.layout !== 'calendar') return null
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

export const entriesCollectionParts = defineCollectionParts<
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
  options: { layout: 'datatable', onPeriodChange: () => {}, period: 'month' },
  records: {
    calendar: EntryCalendarChip,
    gallery: EntryCard,
    kanban: EntryKanbanCard,
    list: EntryRow,
  },
  slots: { toolbarStart: PeriodControl },
})

const owners = [
  'Marina Costa',
  'Paulo Reis',
  'Ana Lima',
  'Rui Matos',
  'Clara Nunes',
] as const

const areas: readonly Area[] = ['legal', 'finance', 'sales']

const titles = [
  'Intimação do processo 0012',
  'Conciliação de dezembro',
  'Proposta para a Alfa Ltda.',
  'Prazo de recurso arquivado',
  'Cobrança em atraso do contrato 88',
  'Renovação do plano anual',
  'Procuração para assinatura',
  'Nota fiscal 4410',
  'Contestação da ação trabalhista',
  'Fechamento do caixa semanal',
  'Reunião com a Beta Comércio',
  'Parecer sobre o contrato de locação',
  'Pagamento de fornecedores',
  'Demonstração para a Gama S.A.',
  'Audiência de conciliação',
  'Reembolso de despesas de viagem',
  'Negociação de desconto anual',
  'Registro de marca',
  'Provisão de férias',
  'Indicação da Delta Logística',
  'Notificação extrajudicial',
  'Apuração de impostos',
  'Contrato de parceria com a Ômega',
  'Revisão do estatuto social',
  'Orçamento do primeiro trimestre',
  'Retorno do cliente Épsilon',
  'Habilitação em licitação',
  'Conferência de boletos',
  'Visita técnica à Zeta Indústria',
  'Acordo de confidencialidade',
] as const

const subtaskTitles = [
  'Reunir documentos',
  'Revisar com o responsável',
  'Enviar para assinatura',
] as const

const dayOf = (index: number): CalendarDate | null =>
  index % 7 === 6
    ? null
    : { day: 1 + ((index * 5) % 28), month: 12, year: 2026 }

export const entries: readonly Entry[] = titles.map((title, index) => {
  const id = `e${index + 1}`
  const owner = owners[index % owners.length] ?? owners[0]
  const area = areas[index % areas.length] ?? 'legal'
  const subtaskCount = index % 4 === 0 ? 3 : index % 5 === 0 ? 2 : 0
  return {
    archived: index % 9 === 3,
    area,
    due: dayOf(index),
    favorite: index % 7 === 2,
    id,
    openable: index % 9 !== 3,
    owner,
    pinned: index === 4,
    read: index % 3 === 1,
    subtasks: subtaskTitles.slice(0, subtaskCount).map((subtask, sub) => ({
      area,
      due: null,
      id: `${id}-${sub + 1}`,
      openable: false,
      owner: owners[(index + sub + 1) % owners.length] ?? owner,
      read: true,
      title: subtask,
    })),
    title,
  }
})

export const entryCatalogs = {
  areas: [
    { id: 'legal', label: 'Jurídico' },
    { id: 'finance', label: 'Financeiro' },
    { id: 'sales', label: 'Comercial' },
  ],
  owners: owners.map((owner) => ({ id: owner, label: owner })),
}

export const entriesTimeZone = 'America/Sao_Paulo'

const today: CalendarDate = { day: 15, month: 12, year: 2026 }

const isLate = (entry: Entry) =>
  entry.due !== null &&
  entry.due.year * 400 + entry.due.month * 32 + entry.due.day <
    today.year * 400 + today.month * 32 + today.day

const dueKey = (entry: Entry) =>
  entry.due === null
    ? Number.POSITIVE_INFINITY
    : entry.due.year * 400 + entry.due.month * 32 + entry.due.day

export const entryCounts = {
  all: entries.length,
  late: entries.filter(isLate).length,
  unread: entries.filter((entry) => !entry.read).length,
}

const asList = (value: string | readonly string[] | undefined) =>
  value === undefined ? [] : typeof value === 'string' ? [value] : value

type EntryChanges = Readonly<Record<string, Partial<Entry>>>

const changed = (entry: Entry, changes: EntryChanges): Entry => ({
  ...entry,
  ...changes[entry.id],
  ...(entry.subtasks && {
    subtasks: entry.subtasks.map((subtask) => changed(subtask, changes)),
  }),
})

const markChanges = {
  favorite: { favorite: true },
  pin: { pinned: true },
  unfavorite: { favorite: false },
  unpin: { pinned: false },
} as const satisfies Record<string, Partial<Entry>>

const isMarkChange = (action: string): action is keyof typeof markChanges =>
  action in markChanges

function visibleEntries(
  state: EntriesState,
  records: readonly Entry[],
): readonly Entry[] {
  const areaFilter = asList(state.filters.area)
  const ownerFilter = asList(state.filters.owner)
  const readFilter = asList(state.filters.read)
  const kept = records.filter(
    (entry) =>
      (state.view !== 'favorite' || entry.favorite === true) &&
      (state.view !== 'unread' || !entry.read) &&
      (state.view !== 'late' || isLate(entry)) &&
      (areaFilter.length === 0 || areaFilter.includes(entry.area)) &&
      (ownerFilter.length === 0 || ownerFilter.includes(entry.owner)) &&
      (readFilter.length === 0 ||
        readFilter.includes(entry.read ? 'read' : 'unread')),
  )
  const direction = state.sort?.direction === 'desc' ? -1 : 1
  const bySort = (a: Entry, b: Entry) =>
    Number(b.pinned ?? false) - Number(a.pinned ?? false) ||
    (state.sort?.id === 'title'
      ? a.title.localeCompare(b.title) * direction
      : (dueKey(a) - dueKey(b)) * direction)
  const groupBy = state.groupBy
  return [...kept].sort((a, b) =>
    groupBy === null
      ? bySort(a, b)
      : a[groupBy].localeCompare(b[groupBy]) || bySort(a, b),
  )
}

const dayStart = (date: CalendarDate) =>
  fromZonedDateTime({ date, minutes: 0 }, entriesTimeZone)

const calendarAnchor = fromZonedDateTime(
  { date: today, minutes: 720 },
  entriesTimeZone,
)

const scheduleOf = (entry: Entry): CalendarRecordSchedule | null =>
  entry.due === null
    ? null
    : { end: null, isAllDay: true, start: dayStart(entry.due) }

export interface EntriesCollectionProps {
  readonly empty?: boolean
  readonly error?: boolean
  readonly filtered?: boolean
  readonly layout?: EntriesState['layout']
  readonly pageSize?: EntriesState['pageSize']
  readonly pending?: boolean
}

export function EntriesCollection({
  empty = false,
  error = false,
  filtered = false,
  layout = 'datatable',
  pageSize: initialPageSize,
  pending = false,
}: EntriesCollectionProps): ReactNode {
  const [state, setState] = useState<EntriesState>(() => ({
    ...initialCollectionState(entriesCollection),
    layout,
    ...(initialPageSize === undefined ? {} : { pageSize: initialPageSize }),
  }))
  const [period, setPeriod] = useState<CalendarViewMode>('month')
  const [changes, setChanges] = useState<EntryChanges>({})
  const [removed, setRemoved] = useState<readonly string[]>([])
  const stored = entries
    .filter((entry) => !removed.includes(entry.id))
    .map((entry) => changed(entry, changes))
  const shown = empty ? [] : visibleEntries(state, stored)
  const paged = state.layout === 'kanban' || state.layout === 'calendar'
  const change = (ids: readonly string[], next: Partial<Entry>) =>
    setChanges((current) => ({
      ...current,
      ...Object.fromEntries(ids.map((id) => [id, { ...current[id], ...next }])),
    }))
  const pageSize = state.pageSize ?? 10
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize))
  const page = Math.min(state.page, pageCount)
  const records = paged
    ? shown
    : shown.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="flex h-[48rem] flex-col">
      <Collection
        locale="pt-BR"
        calendar={{
          anchor: calendarAnchor,
          getRecordSchedule: scheduleOf,
          mode: period,
          now: calendarAnchor,
        }}
        catalogs={entryCatalogs}
        counts={{
          ...entryCounts,
          favorite: stored.filter((entry) => entry.favorite).length,
        }}
        definition={entriesCollection}
        error={error}
        filtered={filtered}
        onAction={(action) => {
          if (action.type === 'run' && action.action === 'delete') {
            setRemoved((current) => [...current, ...action.ids])
          }
          if (
            action.type === 'run' &&
            action.action === 'move' &&
            action.choice !== undefined
          ) {
            change(action.ids, { area: action.choice as Area })
          }
          if (action.type === 'run' && isMarkChange(action.action)) {
            change(action.ids, markChanges[action.action])
          }
          if (action.type === 'move') {
            change([action.id], { [action.groupBy]: action.to ?? undefined })
          }
          if (action.type === 'event') {
            const { recordKey, start } = action.payload
            change([String(recordKey)], {
              due: toZonedDateTime(start, entriesTimeZone).date,
            })
          }
        }}
        onStateChange={(next) => setState(next)}
        pageCount={pageCount}
        parts={{
          ...entriesCollectionParts,
          options: { layout: state.layout, onPeriodChange: setPeriod, period },
        }}
        pending={pending}
        records={pending ? [] : records}
        state={{ ...state, page }}
        timeZone={entriesTimeZone}
        total={shown.length}
      />
    </div>
  )
}
