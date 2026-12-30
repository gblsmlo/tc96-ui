import type { CalendarDate } from '@tc96/core/helpers/calendar-date'
import {
  type CalendarRecordReschedule,
  type CalendarRecordSchedule,
  type CollectionAction,
  type CollectionStateOf,
  collectionType,
  defineCollection,
  fromZonedDateTime,
  toZonedDateTime,
} from '@tc96/patterns'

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
  favorite: entries.filter((entry) => entry.favorite).length,
  late: entries.filter(isLate).length,
  unread: entries.filter((entry) => !entry.read).length,
}

const asList = (value: string | readonly string[] | undefined) =>
  value === undefined ? [] : typeof value === 'string' ? [value] : value

const changeEntries = (
  records: readonly Entry[],
  ids: readonly string[],
  change: Partial<Entry>,
): readonly Entry[] =>
  records.map((entry) => ({
    ...entry,
    ...(ids.includes(entry.id) ? change : {}),
    ...(entry.subtasks && {
      subtasks: changeEntries(entry.subtasks, ids, change),
    }),
  }))

const markChanges = {
  favorite: { favorite: true },
  pin: { pinned: true },
  unfavorite: { favorite: false },
  unpin: { pinned: false },
} as const satisfies Record<string, Partial<Entry>>

const isMarkChange = (action: string): action is keyof typeof markChanges =>
  action in markChanges

/** What the consumer does with an action: the collection never changes a record. */
export function applyEntryAction(
  records: readonly Entry[],
  action: CollectionAction<typeof entriesCollection>,
): readonly Entry[] {
  if (action.type === 'run' && action.action === 'delete') {
    return records.filter((entry) => !action.ids.includes(entry.id))
  }
  if (
    action.type === 'run' &&
    action.action === 'move' &&
    action.choice !== undefined
  ) {
    return changeEntries(records, action.ids, { area: action.choice as Area })
  }
  if (action.type === 'run' && isMarkChange(action.action)) {
    return changeEntries(records, action.ids, markChanges[action.action])
  }
  if (action.type === 'move') {
    return changeEntries(records, [action.id], {
      [action.groupBy]: action.to ?? undefined,
    })
  }
  if (action.type === 'event') {
    const { recordKey, start } = action.payload
    return changeEntries(records, [String(recordKey)], {
      due: toZonedDateTime(start, entriesTimeZone).date,
    })
  }
  return records
}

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

/** What the consumer does with the state: the collection never filters, sorts or paginates. */
export function pageOfEntries(records: readonly Entry[], state: EntriesState) {
  const shown = visibleEntries(state, records)
  const pageSize = state.pageSize ?? 10
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize))
  const page = Math.min(state.page, pageCount)
  const paged = state.layout !== 'kanban' && state.layout !== 'calendar'
  return {
    page,
    pageCount,
    records: paged
      ? shown.slice((page - 1) * pageSize, page * pageSize)
      : shown,
    total: shown.length,
  }
}

const dayStart = (date: CalendarDate) =>
  fromZonedDateTime({ date, minutes: 0 }, entriesTimeZone)

export const entriesNow = fromZonedDateTime(
  { date: today, minutes: 720 },
  entriesTimeZone,
)

export const entryScheduleOf = (entry: Entry): CalendarRecordSchedule | null =>
  entry.due === null
    ? null
    : { end: null, isAllDay: true, start: dayStart(entry.due) }
