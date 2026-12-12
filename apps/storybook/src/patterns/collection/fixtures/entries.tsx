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
import { Badge } from '@tc96/ui/badge'
import type { CalendarDate } from '@tc96/ui/helpers/calendar-date'
import { formatDate } from '@tc96/ui/helpers/date'
import { emptyValueLabels, propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  CalendarEventChip,
  CalendarEventChipOpenTrigger,
  CalendarEventChipTitle,
  type CalendarRecordReschedule,
  type CalendarRecordSchedule,
  type CalendarViewMode,
  CollectionView,
  type CollectionViewCalendarRecordProps,
  type CollectionViewCellProps,
  type CollectionViewRecordProps,
  type CollectionViewSlotProps,
  type CollectionViewStateOf,
  collectionViewType,
  defineCollectionParts,
  defineCollectionView,
  fromZonedDateTime,
  initialCollectionViewState,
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
  toZonedDateTime,
} from '@tc96/ui/patterns'
import { Text } from '@tc96/ui/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/ui/toggle-group'
import { type ReactNode, useState } from 'react'

type Area = 'finance' | 'legal' | 'sales'

export interface Entry {
  archived?: boolean
  area: Area
  due: CalendarDate | null
  id: string
  openable: boolean
  owner: string
  read: boolean
  subtasks?: readonly Entry[]
  title: string
}

export const entriesCollection = defineCollectionView({
  actions: {
    open: { icon: 'open', on: 'row', when: { openable: true } },
    edit: { icon: 'edit', on: 'row', when: { archived: false } },
    move: {
      choices: 'areas',
      icon: 'move',
      on: ['row', 'selection'],
      when: { archived: false },
    },
    markRead: { icon: 'markRead', on: 'selection', when: { read: false } },
    delete: { icon: 'delete', on: ['row', 'selection'], tone: 'destructive' },
  },
  columns: [
    { grow: true, id: 'title', loading: 'title', size: 320 },
    { hideable: true, id: 'area', loading: 'text', size: 160 },
    { hideable: true, id: 'owner', size: 180 },
    { hideable: true, id: 'due', size: 140 },
  ],
  defaults: { sort: { direction: 'asc', id: 'due' } },
  events: { reschedule: collectionViewType<CalendarRecordReschedule<Entry>>() },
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
    kanban: { groupBy: 'area' },
    list: true,
  },
  pageSizes: [10, 20, 50],
  pagination: true,
  record: {
    key: 'id',
    label: 'title',
    openWhen: { openable: true },
    subRecords: { field: 'subtasks', hideable: true },
    type: collectionViewType<Entry>(),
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

type EntriesState = CollectionViewStateOf<typeof entriesCollection>

export interface EntriesOptions {
  readonly layout: EntriesState['layout']
  readonly onPeriodChange: (period: CalendarViewMode) => void
  readonly period: CalendarViewMode
}

type EntryCellProps = Pick<
  CollectionViewCellProps<typeof entriesCollection, EntriesOptions>,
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

type EntryRecordProps = CollectionViewRecordProps<
  typeof entriesCollection,
  EntriesOptions
>

function EntryKanbanCard({
  record,
  report,
  selected,
  texts,
  visibleColumns,
}: EntryRecordProps) {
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

function EntryRow({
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
}: CollectionViewCalendarRecordProps<
  typeof entriesCollection,
  EntriesOptions
>) {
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

const periodLabels = { day: 'Dia', month: 'Mês', week: 'Semana' } as const

function PeriodControl({
  options,
}: CollectionViewSlotProps<typeof entriesCollection, EntriesOptions>) {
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
    id,
    openable: index % 9 !== 3,
    owner,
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

function visibleEntries(state: EntriesState): readonly Entry[] {
  const areaFilter = asList(state.filters.area)
  const ownerFilter = asList(state.filters.owner)
  const readFilter = asList(state.filters.read)
  const kept = entries.filter(
    (entry) =>
      (state.view !== 'unread' || !entry.read) &&
      (state.view !== 'late' || isLate(entry)) &&
      (areaFilter.length === 0 || areaFilter.includes(entry.area)) &&
      (ownerFilter.length === 0 || ownerFilter.includes(entry.owner)) &&
      (readFilter.length === 0 ||
        readFilter.includes(entry.read ? 'read' : 'unread')),
  )
  const direction = state.sort?.direction === 'desc' ? -1 : 1
  const bySort = (a: Entry, b: Entry) =>
    state.sort?.id === 'title'
      ? a.title.localeCompare(b.title) * direction
      : (dueKey(a) - dueKey(b)) * direction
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
  readonly error?: boolean
  readonly layout?: EntriesState['layout']
  readonly pending?: boolean
}

export function EntriesCollection({
  error = false,
  layout = 'datatable',
  pending = false,
}: EntriesCollectionProps): ReactNode {
  const [state, setState] = useState<EntriesState>(() => ({
    ...initialCollectionViewState(entriesCollection),
    layout,
  }))
  const [period, setPeriod] = useState<CalendarViewMode>('month')
  const [moved, setMoved] = useState<Readonly<Record<string, Partial<Entry>>>>(
    {},
  )
  const [removed, setRemoved] = useState<readonly string[]>([])
  const shown = visibleEntries(state)
    .filter((entry) => !removed.includes(entry.id))
    .map((entry) => ({ ...entry, ...moved[entry.id] }))
  const paged = state.layout === 'kanban' || state.layout === 'calendar'
  const pageSize = state.pageSize ?? 10
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize))
  const page = Math.min(state.page, pageCount)
  const records = paged
    ? shown
    : shown.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="flex h-[48rem] flex-col">
      <CollectionView
        calendar={{
          anchor: calendarAnchor,
          getRecordSchedule: scheduleOf,
          mode: period,
          now: calendarAnchor,
        }}
        catalogs={entryCatalogs}
        counts={entryCounts}
        definition={entriesCollection}
        error={error}
        onAction={(action) => {
          if (action.type === 'run' && action.action === 'delete') {
            setRemoved((current) => [...current, ...action.ids])
          }
          if (
            action.type === 'run' &&
            action.action === 'move' &&
            action.choice !== undefined
          ) {
            const area = action.choice as Area
            setMoved((current) => ({
              ...current,
              ...Object.fromEntries(
                action.ids.map((id) => [id, { ...current[id], area }]),
              ),
            }))
          }
          if (action.type === 'move') {
            setMoved((current) => ({
              ...current,
              [action.id]: { [action.groupBy]: action.to ?? undefined },
            }))
          }
          if (action.type === 'event') {
            const { recordKey, start } = action.payload
            setMoved((current) => ({
              ...current,
              [String(recordKey)]: {
                due: toZonedDateTime(start, entriesTimeZone).date,
              },
            }))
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
