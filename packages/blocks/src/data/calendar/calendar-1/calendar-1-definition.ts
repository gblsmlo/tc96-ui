import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import type { CalendarRecord, CalendarReschedule, CalendarSlot } from './types'

const kindLabels = {
  appointment: 'Compromisso',
  deadline: 'Prazo',
  due: 'Vencimento',
  task: 'Tarefa',
} as const

const modalityLabels = {
  'in-person': 'Presencial',
  phone: 'Telefone',
  video: 'Videochamada',
} as const

const calendarLabels = {
  appointments: 'Atendimentos',
  personal: 'Pessoal',
  sales: 'Comercial',
} as const

export const calendar1Definition = defineCollection({
  key: 'calendar',
  record: {
    type: collectionType<CalendarRecord>(),
    key: 'id',
    label: 'title',
  },
  layouts: {
    calendar: true,
    list: {
      fields: [
        { id: 'modality', width: 'w-36' },
        { id: 'when', width: 'w-52' },
        { id: 'location', width: 'w-40' },
        { id: 'kind', width: 'w-32' },
        { id: 'owner', width: 'w-40' },
      ],
    },
    datatable: true,
  },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    {
      id: 'modality',
      size: 170,
      loading: 'badge',
      hideable: true,
      icon: 'meeting',
    },
    {
      id: 'when',
      size: 260,
      loading: 'text',
      hideable: true,
      icon: 'calendar',
    },
    {
      id: 'location',
      size: 220,
      loading: 'text',
      hideable: true,
      icon: 'location',
    },
    { id: 'kind', size: 160, loading: 'badge', hideable: true, icon: 'type' },
    {
      id: 'owner',
      size: 190,
      loading: 'avatar',
      hideable: true,
      icon: 'user',
    },
  ],
  sorts: ['when', 'title', 'modality', 'kind'],
  filters: {
    kind: { options: ['appointment', 'deadline', 'due', 'task'], icon: 'type' },
    modality: { options: ['in-person', 'phone', 'video'], icon: 'meeting' },
    owner: { options: 'people', icon: 'user' },
    calendar: {
      options: ['appointments', 'personal', 'sales'],
      icon: 'calendar',
    },
  },
  filterLayouts: ['list', 'datatable'],
  groupings: {
    day: { field: 'day', options: 'days' },
    kind: { field: 'kind', options: 'kinds' },
    modality: { field: 'modality', options: 'modalities' },
    owner: { field: 'ownerId', options: 'owners' },
    calendar: { field: 'calendar', options: 'calendars' },
  },
  actions: {
    open: { on: 'selection', icon: 'open', max: 1 },
    cancel: {
      on: 'selection',
      icon: 'cancel',
      tone: 'destructive',
      when: { cancelable: true },
    },
  },
  events: {
    createAt: collectionType<CalendarSlot>(),
    reschedule: collectionType<CalendarReschedule>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 10,
    groupBy: 'day',
    sort: { id: 'when', direction: 'asc' },
    visibleColumns: ['title', 'modality', 'when', 'location'],
  },
  labels: {
    columns: {
      title: 'Título',
      modality: 'Modalidade',
      when: 'Quando',
      location: 'Local',
      kind: 'Tipo',
      owner: 'Responsável',
    },
    sorts: {
      when: 'Quando',
      title: 'Título',
      modality: 'Modalidade',
      kind: 'Tipo',
    },
    filters: {
      kind: 'Tipo',
      modality: 'Modalidade',
      owner: 'Responsável',
      calendar: 'Agenda',
    },
    options: {
      kind: kindLabels,
      modality: modalityLabels,
      calendar: calendarLabels,
    },
    anyValue: {
      kind: 'Todos',
      modality: 'Todas',
      owner: 'Todos',
      calendar: 'Todas',
    },
    actions: { open: 'Abrir', cancel: 'Cancelar' },
    groupings: {
      day: 'Dia',
      kind: 'Tipo',
      modality: 'Modalidade',
      owner: 'Responsável',
      calendar: 'Agenda',
    },
  },
  texts: {
    allDay: 'Dia inteiro',
    create: 'Novo compromisso',
    display: 'Visualização',
    empty: 'Nada na agenda neste período.',
    emptyFiltered: 'Nada na agenda com esses filtros.',
    emptyGroup: 'Nada neste grupo.',
    entryName: '{kind}: {label}',
    errorTitle: 'Não foi possível carregar a agenda',
    kinds: kindLabels,
    loading: 'Carregando compromissos',
    modalities: modalityLabels,
    next: 'Próximo período',
    openRecord: 'Abrir detalhes: {label}',
    period: 'Período',
    periods: { day: 'Dia', month: 'Mês', week: 'Semana' },
    previous: 'Período anterior',
    selectAll: 'Selecionar todos os compromissos',
    selectedCount: {
      one: '{count} compromisso selecionado',
      other: '{count} compromissos selecionados',
    },
    selectionActions: 'Ações dos compromissos selecionados',
    showAllColumns: 'Mostrar todas as colunas',
    today: 'Hoje',
    toolbar: 'Controles da agenda',
    unassigned: 'Sem responsável',
    visibleColumns: 'Colunas exibidas',
  },
})
