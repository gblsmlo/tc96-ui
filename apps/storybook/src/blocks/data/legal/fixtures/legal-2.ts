import { legal2Texts } from '@tc96/locales/pt-BR/blocks/data/legal'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { legalClientIds, legalOwnerIds } from './legal.ts'

const deadlineStatuses = [
  'proposed',
  'open',
  'drafting',
  'filed',
  'done',
  'missed',
  'no_action',
  'cancelled',
] as const

interface Deadline {
  clients: string[]
  daysLeft: { label: string; tone: 'danger' | 'neutral' | 'warning' }
  fatalDate: string
  id: string
  internalDate: string | null
  kind: string
  lawsuitTitle: string
  number: string
  ownerId: string | null
  readOnly?: boolean
  status: (typeof deadlineStatuses)[number]
  title: string
}

export const deadlinesCollection = defineCollection({
  key: 'legal-deadlines',
  record: { type: collectionType<Deadline>(), key: 'id', label: 'title' },
  layouts: { datatable: true, kanban: { groupBy: 'stage' } },
  views: {
    items: [
      'mine',
      'overdue',
      'today',
      'week',
      'unassigned',
      'all',
      'proposed',
      'awaiting-closure',
    ],
    saved: true,
  },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'lawsuit', size: 260, hideable: true, icon: 'case' },
    { id: 'number', size: 260, hideable: true, icon: 'number' },
    { id: 'status', size: 170, hideable: true, icon: 'status' },
    {
      id: 'clients',
      size: 200,
      loading: 'avatar',
      hideable: true,
      icon: 'client',
    },
    {
      id: 'owner',
      size: 190,
      loading: 'avatar',
      hideable: true,
      icon: 'person',
    },
    {
      id: 'fatalDate',
      sort: 'fatalDate',
      size: 150,
      hideable: true,
      icon: 'fatalDate',
    },
    {
      id: 'internalDate',
      sort: 'internalDate',
      size: 150,
      hideable: true,
      icon: 'internalDate',
    },
    { id: 'daysLeft', size: 130, hideable: true, icon: 'daysLeft' },
    { id: 'kind', size: 160, hideable: true, icon: 'type' },
  ],
  sorts: ['recent', 'fatalDate', 'internalDate'],
  filters: {
    stage: { options: deadlineStatuses, multiple: true, icon: 'status' },
    owner: { options: 'people', icon: 'person' },
    client: { options: 'clients', icon: 'client' },
  },
  groupings: {
    stage: {
      field: 'status',
      options: deadlineStatuses,
      movable: true,
      moveWhen: { readOnly: false },
    },
    owner: {
      field: 'ownerId',
      options: 'people',
      movable: true,
      moveWhen: { readOnly: false },
    },
  },
  actions: {
    stage: { on: 'selection', choices: deadlineStatuses, icon: 'phase' },
    owner: { on: 'selection', choices: 'people', icon: 'person' },
  },
  edits: ['status', 'ownerId'],
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: [
      'title',
      'lawsuit',
      'number',
      'status',
      'clients',
      'owner',
    ],
  },
  labels: legal2Texts.labels,
  texts: legal2Texts.texts,
})

const deadlineAppearance = defineStatusAppearance({
  cancelled: 'canceled',
  done: 'done',
  drafting: 'drafting',
  filed: 'filed',
  missed: 'lost',
  no_action: 'noAction',
  open: 'open',
  proposed: 'proposed',
})

export const deadlineStatusOptions = deadlineStatuses.map((value) => ({
  ...deadlineAppearance[value],
  label: legal2Texts.labels.options.stage[value],
  value,
}))

const deadlinesToday = '2026-11-30'
const deadlinesWeekEnd = '2026-12-06'
const closedDeadlines = ['cancelled', 'done', 'filed', 'no_action']

const deadlineViews: Record<string, (deadline: Deadline) => boolean> = {
  'awaiting-closure': ({ status }) => status === 'filed',
  mine: ({ ownerId }) => ownerId === 'beatriz',
  overdue: ({ fatalDate, status }) =>
    fatalDate < deadlinesToday && !closedDeadlines.includes(status),
  proposed: ({ status }) => status === 'proposed',
  today: ({ fatalDate }) => fatalDate === deadlinesToday,
  unassigned: ({ ownerId }) => ownerId === null,
  week: ({ fatalDate }) =>
    fatalDate >= deadlinesToday && fatalDate <= deadlinesWeekEnd,
}

export const deadlinesRules: CollectionRules<Deadline> = {
  definition: deadlinesCollection,
  fields: { client: legalClientIds },
  groups: { owner: legalOwnerIds },
  inView: (deadline, view) => deadlineViews[view]?.(deadline) ?? true,
}

export const deadlines: Deadline[] = [
  {
    clients: ['Moinho Santa Clara Ltda.'],
    daysLeft: { label: 'Faltam 2 dias úteis', tone: 'danger' },
    fatalDate: '2026-12-02',
    id: 'prazo-601',
    internalDate: '2026-12-01',
    kind: 'Réplica',
    lawsuitTitle: 'Ação de cobrança contra fornecedor de farinha',
    number: '5001234-18.2026.8.26.9001',
    ownerId: 'beatriz',
    status: 'drafting',
    title: 'Réplica à contestação',
  },
  {
    clients: ['TransVale Logística S.A.'],
    daysLeft: { label: 'Faltam 5 dias úteis', tone: 'warning' },
    fatalDate: '2026-12-07',
    id: 'prazo-602',
    internalDate: '2026-12-04',
    kind: 'Contestação',
    lawsuitTitle: 'Reclamação trabalhista de ex-motorista',
    number: '0010457-62.2026.5.15.9002',
    ownerId: 'rafael',
    status: 'open',
    title: 'Contestação',
  },
  {
    clients: ['TransVale Logística S.A.'],
    daysLeft: { label: 'Vence hoje', tone: 'danger' },
    fatalDate: '2026-11-30',
    id: 'prazo-603',
    internalDate: '2026-11-27',
    kind: 'Recurso',
    lawsuitTitle: 'Mandado de segurança contra autuação fiscal',
    number: '5007712-55.2026.4.03.9005',
    ownerId: 'camila',
    status: 'filed',
    title: 'Apelação',
  },
  {
    clients: ['Clínica Vida Plena'],
    daysLeft: { label: 'Faltam 8 dias úteis', tone: 'warning' },
    fatalDate: '2026-12-10',
    id: 'prazo-604',
    internalDate: null,
    kind: 'Manifestação',
    lawsuitTitle: 'Horas extras de equipe de enfermagem',
    number: '0021190-33.2026.5.02.9006',
    ownerId: null,
    status: 'proposed',
    title: 'Manifestação sobre laudo pericial',
  },
  {
    clients: ['Helena Prado'],
    daysLeft: { label: 'Atrasado há 1 dia útil', tone: 'danger' },
    fatalDate: '2026-11-26',
    id: 'prazo-605',
    internalDate: '2026-11-24',
    kind: 'Audiência',
    lawsuitTitle: 'Despejo por falta de pagamento',
    number: '0715508-27.2025.8.07.9008',
    ownerId: 'rafael',
    status: 'missed',
    title: 'Audiência de conciliação',
  },
  {
    clients: ['Clínica Vida Plena'],
    daysLeft: { label: 'Faltam 12 dias úteis', tone: 'neutral' },
    fatalDate: '2026-12-16',
    id: 'prazo-606',
    internalDate: '2026-12-14',
    kind: 'Recurso',
    lawsuitTitle: 'Indenização por erro em exame laboratorial',
    number: '1009876-40.2025.8.26.9003',
    ownerId: 'thiago',
    status: 'done',
    title: 'Contrarrazões de apelação',
  },
]

export const deadlineCounts = { all: 6, overdue: 1, proposed: 1, unassigned: 1 }
