import {
  CalendarBlankIcon,
  CheckSquareIcon,
  ClockIcon,
  FlagIcon,
  MapPinIcon,
  PhoneIcon,
  VideoCameraIcon,
} from '@phosphor-icons/react'
import { calendar1Texts } from '@tc96/locales/pt-BR/blocks/data/calendar'
import {
  type CalendarRecordReschedule,
  type CalendarSlot,
  collectionType,
  defineCollection,
} from '@tc96/patterns'
import type { CollectionRules } from '../../shared/collection-records.ts'

const eventKinds = ['appointment', 'task', 'due', 'deadline'] as const
const eventModalities = ['in-person', 'video', 'phone'] as const
const eventCalendars = ['appointments', 'personal', 'sales'] as const

export interface EventRecord {
  allDay: boolean
  calendar: (typeof eventCalendars)[number]
  cancelable: boolean
  caption?: string
  completed?: boolean
  /** The day the list and the table group the event under, as `YYYY-MM-DD`. */
  day: string
  end: string | null
  favorite?: boolean
  id: string
  kind: (typeof eventKinds)[number]
  location?: string
  modality?: (typeof eventModalities)[number]
  /** Whether a drag may change its time. */
  movable: boolean
  ownerId?: string
  start: string
  title: string
}

export const calendarCollection = defineCollection({
  key: 'calendar',
  record: {
    type: collectionType<EventRecord>(),
    key: 'id',
    label: 'title',
    favorite: { field: 'favorite' },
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
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
    {
      id: 'modality',
      sort: 'modality',
      size: 170,
      loading: 'badge',
      hideable: true,
      icon: 'meeting',
    },
    {
      id: 'when',
      sort: 'when',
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
    {
      id: 'kind',
      sort: 'kind',
      size: 160,
      loading: 'badge',
      hideable: true,
      icon: 'type',
    },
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
    calendar: { options: eventCalendars, icon: 'calendar' },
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
    reschedule: collectionType<CalendarRecordReschedule<EventRecord>>(),
  },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    groupBy: 'day',
    sort: { id: 'when', direction: 'asc' },
    visibleColumns: ['title', 'modality', 'when', 'location'],
  },
  labels: calendar1Texts.labels,
  texts: calendar1Texts.texts,
})

const kindAppearance = {
  appointment: { icon: CalendarBlankIcon, tone: 'neutral' },
  deadline: { icon: FlagIcon, tone: 'danger' },
  due: { icon: ClockIcon, tone: 'warning' },
  task: { icon: CheckSquareIcon, tone: 'info' },
} as const

export const eventKindOptions = eventKinds.map((value) => ({
  ...kindAppearance[value],
  label: calendar1Texts.texts.kinds[value],
  value,
}))

const modalityIcons = {
  'in-person': MapPinIcon,
  phone: PhoneIcon,
  video: VideoCameraIcon,
}

export const eventModalityOptions = eventModalities.map((value) => ({
  icon: modalityIcons[value],
  label: calendar1Texts.texts.modalities[value],
  tone: 'neutral' as const,
  value,
}))

export const eventPeople = [
  { id: 'beatriz', label: 'Beatriz Nogueira' },
  { id: 'rafael', label: 'Rafael Antunes' },
  { id: 'camila', label: 'Camila Duarte' },
  { id: 'thiago', label: 'Thiago Freitas' },
]

export const eventGroups = {
  calendars: eventCalendars.map((id) => ({
    id,
    label: calendar1Texts.texts.calendars[id],
  })),
  kinds: eventKindOptions.map(({ label, value }) => ({ id: value, label })),
  modalities: eventModalityOptions.map(({ label, value }) => ({
    id: value,
    label,
  })),
  owners: eventPeople,
}

export const calendarRules: CollectionRules<EventRecord> = {
  definition: calendarCollection,
  fields: { when: 'start' },
  groups: {
    calendar: eventCalendars,
    kind: eventKinds,
    modality: eventModalities,
    owner: eventPeople.map(({ id }) => id),
  },
}

export const calendarNow = new Date('2026-11-25T13:00:00.000Z')
export const calendarToday = { day: 25, month: 11, year: 2026 }

export const events: readonly EventRecord[] = [
  {
    allDay: false,
    calendar: 'personal',
    cancelable: false,
    day: '2026-11-18',
    end: '2026-11-18T17:00:00.000Z',
    id: 'tarefa-organizar-arquivo',
    kind: 'task',
    movable: true,
    ownerId: 'thiago',
    start: '2026-11-18T15:00:00.000Z',
    title: 'Organizar o arquivo de contratos',
  },
  {
    allDay: false,
    calendar: 'sales',
    cancelable: true,
    caption: 'Moinho Santa Clara Ltda.',
    day: '2026-11-23',
    end: '2026-11-23T13:00:00.000Z',
    favorite: true,
    id: 'reuniao-alinhamento',
    kind: 'appointment',
    modality: 'video',
    movable: true,
    ownerId: 'beatriz',
    start: '2026-11-23T12:00:00.000Z',
    title: 'Reunião de alinhamento com o Moinho',
  },
  {
    allDay: false,
    calendar: 'personal',
    cancelable: false,
    completed: true,
    day: '2026-11-23',
    end: '2026-11-23T17:30:00.000Z',
    id: 'tarefa-revisar-contrato',
    kind: 'task',
    movable: true,
    ownerId: 'rafael',
    start: '2026-11-23T16:00:00.000Z',
    title: 'Revisar contrato de fornecimento',
  },
  {
    allDay: false,
    calendar: 'appointments',
    cancelable: true,
    day: '2026-11-24',
    end: '2026-11-24T19:30:00.000Z',
    id: 'visita-jundiai',
    kind: 'appointment',
    location: 'Av. Antônio Frederico Ozanam, 1200 – Jundiaí',
    modality: 'in-person',
    movable: true,
    ownerId: 'rafael',
    start: '2026-11-24T17:00:00.000Z',
    title: 'Visita técnica à fábrica de Jundiaí',
  },
  {
    allDay: false,
    calendar: 'personal',
    cancelable: false,
    day: '2026-11-25',
    end: '2026-11-25T12:30:00.000Z',
    id: 'tarefa-pauta',
    kind: 'task',
    movable: true,
    ownerId: 'camila',
    start: '2026-11-25T11:30:00.000Z',
    title: 'Preparar pauta da reunião mensal',
  },
  {
    allDay: false,
    calendar: 'personal',
    cancelable: true,
    day: '2026-11-25',
    end: '2026-11-25T14:30:00.000Z',
    favorite: true,
    id: 'ligacao-contador',
    kind: 'appointment',
    modality: 'phone',
    movable: true,
    ownerId: 'camila',
    start: '2026-11-25T14:00:00.000Z',
    title: 'Ligação com o contador',
  },
  {
    allDay: false,
    calendar: 'sales',
    cancelable: true,
    caption: 'TransVale Logística S.A.',
    day: '2026-11-25',
    end: '2026-11-25T19:00:00.000Z',
    id: 'proposta-transvale',
    kind: 'appointment',
    modality: 'video',
    movable: true,
    ownerId: 'beatriz',
    start: '2026-11-25T18:00:00.000Z',
    title: 'Apresentação da proposta comercial',
  },
  {
    allDay: false,
    calendar: 'personal',
    cancelable: false,
    day: '2026-11-25',
    end: null,
    id: 'vencimento-relatorio-horas',
    kind: 'due',
    movable: false,
    ownerId: 'beatriz',
    start: '2026-11-25T21:00:00.000Z',
    title: 'Enviar relatório de horas',
  },
  {
    allDay: true,
    calendar: 'appointments',
    cancelable: true,
    day: '2026-11-26',
    end: '2026-11-27T03:00:00.000Z',
    id: 'treinamento-atendimento',
    kind: 'appointment',
    location: 'Sala 3',
    modality: 'in-person',
    movable: true,
    ownerId: 'thiago',
    start: '2026-11-26T03:00:00.000Z',
    title: 'Treinamento da equipe de atendimento',
  },
  {
    allDay: true,
    calendar: 'personal',
    cancelable: false,
    caption: 'Clínica Vida Plena',
    day: '2026-11-26',
    end: '2026-11-27T03:00:00.000Z',
    id: 'prazo-declaracao-anual',
    kind: 'deadline',
    movable: false,
    ownerId: 'camila',
    start: '2026-11-26T03:00:00.000Z',
    title: 'Entrega da declaração anual',
  },
  {
    allDay: false,
    calendar: 'personal',
    cancelable: false,
    day: '2026-11-27',
    end: '2026-11-27T15:00:00.000Z',
    id: 'tarefa-planilha-custos',
    kind: 'task',
    movable: true,
    ownerId: 'thiago',
    start: '2026-11-27T13:00:00.000Z',
    title: 'Atualizar planilha de custos',
  },
  {
    allDay: false,
    calendar: 'sales',
    cancelable: true,
    day: '2026-11-27',
    end: '2026-11-27T17:00:00.000Z',
    id: 'almoco-parceiros',
    kind: 'appointment',
    location: 'Restaurante Figueira',
    modality: 'in-person',
    movable: true,
    ownerId: 'rafael',
    start: '2026-11-27T15:30:00.000Z',
    title: 'Almoço com parceiros',
  },
  {
    allDay: false,
    calendar: 'personal',
    cancelable: false,
    day: '2026-11-27',
    end: null,
    id: 'vencimento-fatura-ti',
    kind: 'due',
    movable: false,
    ownerId: 'thiago',
    start: '2026-11-27T20:00:00.000Z',
    title: 'Pagar fatura do fornecedor de TI',
  },
  {
    allDay: true,
    calendar: 'personal',
    cancelable: false,
    day: '2026-11-27',
    end: '2026-11-28T03:00:00.000Z',
    id: 'prazo-alvara',
    kind: 'deadline',
    movable: false,
    start: '2026-11-27T03:00:00.000Z',
    title: 'Renovação do alvará de funcionamento',
  },
  {
    allDay: false,
    calendar: 'appointments',
    cancelable: true,
    day: '2026-12-01',
    end: '2026-12-01T14:00:00.000Z',
    id: 'planejamento-2027',
    kind: 'appointment',
    modality: 'video',
    movable: true,
    ownerId: 'beatriz',
    start: '2026-12-01T13:00:00.000Z',
    title: 'Reunião de planejamento de 2027',
  },
]
