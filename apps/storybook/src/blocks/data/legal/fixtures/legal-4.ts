import { legal4Texts } from '@tc96/locales/pt-BR/blocks/data/legal'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'
import { legalClientIds, legalOwnerIds } from './legal.ts'

const monitoringStates = ['active', 'failed', 'off'] as const

type MonitoringState = (typeof monitoringStates)[number]

interface Monitoring {
  clients: string[]
  court: string
  id: string
  lastCheckedAt: string | null
  lastError: string | null
  lastMovement: string | null
  number: string
  ownerId: string | null
  readOnly?: boolean
  retryAt: string | null
  state: MonitoringState
  states: MonitoringState[]
  title: string
  unreadMovements: number
}

export const monitoringsCollection = defineCollection({
  key: 'legal-monitoring',
  record: { type: collectionType<Monitoring>(), key: 'id', label: 'title' },
  layouts: { datatable: true, kanban: { groupBy: 'stage' } },
  views: { items: ['all', 'failed', 'unread'], saved: true },
  columns: [
    { id: 'title', sort: 'title', size: 320, loading: 'title' },
    { id: 'number', size: 260, hideable: true, icon: 'number' },
    { id: 'state', size: 170, hideable: true, icon: 'status' },
    {
      id: 'lastChecked',
      sort: 'lastChecked',
      size: 190,
      hideable: true,
      icon: 'lastChecked',
    },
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
    { id: 'court', size: 140, hideable: true, icon: 'court' },
    { id: 'retryAt', size: 190, hideable: true, icon: 'retry' },
    { id: 'lastError', size: 300, hideable: true, icon: 'error' },
    { id: 'lastMovement', size: 260, hideable: true, icon: 'movement' },
    { id: 'unread', size: 120, hideable: true, icon: 'unread' },
  ],
  sorts: ['recent', 'lastChecked', 'title'],
  filters: {
    stage: { options: monitoringStates, multiple: true, icon: 'status' },
    owner: { options: 'people', icon: 'person' },
    client: { options: 'clients', icon: 'client' },
  },
  groupings: {
    stage: {
      field: 'state',
      options: monitoringStates,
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
    stage: { on: 'selection', choices: 'stageChoices', icon: 'phase' },
    owner: { on: 'selection', choices: 'people', icon: 'person' },
  },
  edits: ['state', 'ownerId'],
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
      'number',
      'state',
      'lastChecked',
      'clients',
      'owner',
    ],
  },
  labels: legal4Texts.labels,
  texts: legal4Texts.texts,
})

const monitoringAppearance = defineStatusAppearance({
  active: 'active',
  failed: 'failed',
  off: 'off',
})

export const monitoringStateOptions = monitoringStates.map((value) => ({
  ...monitoringAppearance[value],
  label: legal4Texts.labels.options.stage[value],
  value,
}))

export const monitoringsRules: CollectionRules<Monitoring> = {
  definition: monitoringsCollection,
  fields: { client: legalClientIds, lastChecked: 'lastCheckedAt' },
  groups: { owner: legalOwnerIds },
  inView: ({ state, unreadMovements }, view) =>
    view === 'all' ||
    (view === 'failed' ? state === 'failed' : unreadMovements > 0),
}

export const monitorings: Monitoring[] = [
  {
    clients: ['Moinho Santa Clara Ltda.'],
    court: 'TJSP',
    id: 'proc-501',
    lastCheckedAt: '2026-11-29T09:12:00-03:00',
    lastError: null,
    lastMovement: 'Juntada de petição de réplica',
    number: '5001234-18.2026.8.26.9001',
    ownerId: 'beatriz',
    retryAt: null,
    state: 'active',
    states: ['active', 'off'],
    title: 'Ação de cobrança contra fornecedor de farinha',
    unreadMovements: 2,
  },
  {
    clients: ['TransVale Logística S.A.'],
    court: 'TRT-15',
    id: 'proc-502',
    lastCheckedAt: '2026-11-29T06:40:00-03:00',
    lastError: 'O DataJud ficou fora do ar.',
    lastMovement: 'Audiência de conciliação designada',
    number: '0010457-62.2026.5.15.9002',
    ownerId: 'rafael',
    retryAt: '2026-11-29T14:00:00-03:00',
    state: 'failed',
    states: ['active', 'failed', 'off'],
    title: 'Reclamação trabalhista de ex-motorista',
    unreadMovements: 0,
  },
  {
    clients: ['Clínica Vida Plena'],
    court: 'TJSP',
    id: 'proc-504',
    lastCheckedAt: '2026-11-29T09:12:00-03:00',
    lastError: null,
    lastMovement: 'Conclusos para sentença',
    number: '1009876-40.2025.8.26.9003',
    ownerId: 'thiago',
    retryAt: null,
    state: 'active',
    states: ['active', 'off'],
    title: 'Indenização por erro em exame laboratorial',
    unreadMovements: 1,
  },
  {
    clients: ['Otávio Meireles'],
    court: 'TJRJ',
    id: 'proc-505',
    lastCheckedAt: '2026-11-12T18:05:00-03:00',
    lastError: null,
    lastMovement: 'Homologação da partilha',
    number: '0803321-09.2024.8.19.9004',
    ownerId: 'beatriz',
    retryAt: null,
    state: 'off',
    states: ['active', 'off'],
    title: 'Inventário de Lúcia Meireles',
    unreadMovements: 0,
  },
  {
    clients: ['TransVale Logística S.A.'],
    court: 'TRF-3',
    id: 'proc-507',
    lastCheckedAt: '2026-11-28T22:30:00-03:00',
    lastError: 'O DJEN respondeu algo que não entendemos.',
    lastMovement: 'Liminar deferida',
    number: '5007712-55.2026.4.03.9005',
    ownerId: 'camila',
    retryAt: '2026-11-29T12:00:00-03:00',
    state: 'failed',
    states: ['active', 'failed', 'off'],
    title: 'Mandado de segurança contra autuação fiscal',
    unreadMovements: 3,
  },
  {
    clients: ['Clínica Vida Plena'],
    court: 'TRT-2',
    id: 'proc-508',
    lastCheckedAt: null,
    lastError: null,
    lastMovement: null,
    number: '0021190-33.2026.5.02.9006',
    ownerId: null,
    retryAt: null,
    state: 'active',
    states: ['active', 'off'],
    title: 'Horas extras de equipe de enfermagem',
    unreadMovements: 0,
  },
  {
    clients: ['Moinho Santa Clara Ltda.'],
    court: 'TJSP',
    id: 'proc-510',
    lastCheckedAt: '2026-11-29T09:12:00-03:00',
    lastError: null,
    lastMovement: 'Citação positiva',
    number: '1004410-71.2026.8.26.9007',
    ownerId: 'beatriz',
    retryAt: null,
    state: 'active',
    states: ['active', 'off'],
    title: 'Rescisão de contrato de distribuição',
    unreadMovements: 0,
  },
  {
    clients: ['Helena Prado'],
    court: 'TJDFT',
    id: 'proc-511',
    lastCheckedAt: '2026-10-30T10:20:00-03:00',
    lastError: null,
    lastMovement: 'Mandado de despejo cumprido',
    number: '0715508-27.2025.8.07.9008',
    ownerId: 'rafael',
    readOnly: true,
    retryAt: null,
    state: 'off',
    states: ['active', 'off'],
    title: 'Despejo por falta de pagamento',
    unreadMovements: 0,
  },
]

export const monitoringCounts = { all: 8, failed: 2, unread: 3 }
