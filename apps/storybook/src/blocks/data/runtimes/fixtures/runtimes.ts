import { runtimes1Texts } from '@tc96/locales/pt-BR/blocks/data/runtimes'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import type { CollectionRules } from '../../shared/collection-records.ts'

interface RuntimeRecord {
  agents: readonly { id: string; label: string }[]
  atLimit: boolean
  concurrency: number
  heartbeatAt: string | null
  host: string
  id: string
  kind: string
  load: number
  name: string
  openable?: boolean
  restartable: boolean
  runningTasks: number
  status: 'offline' | 'online'
  version: string
}

const runtimeStatuses = ['online', 'offline'] as const

export const runtimesCollection = defineCollection({
  key: 'runtimes',
  record: {
    type: collectionType<RuntimeRecord>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'name', sort: 'name', size: 185, loading: 'title' },
    { id: 'kind', sort: 'kind', size: 155, hideable: true, loading: 'text' },
    { id: 'host', size: 230, hideable: true, loading: 'text' },
    {
      id: 'status',
      sort: 'status',
      size: 110,
      hideable: true,
      loading: 'badge',
    },
    { id: 'version', size: 105, hideable: true, loading: 'text' },
    { id: 'agents', size: 130, hideable: true, loading: 'text' },
    { id: 'tasks', sort: 'tasks', size: 180, hideable: true, loading: 'text' },
    {
      id: 'heartbeat',
      sort: 'heartbeat',
      size: 185,
      hideable: true,
      loading: 'text',
    },
  ],
  sorts: ['name', 'kind', 'status', 'tasks', 'heartbeat'],
  filters: {
    status: { options: runtimeStatuses, icon: 'status' },
    kind: { options: 'kinds', icon: 'kind' },
  },
  actions: {
    restart: { on: 'row', when: { restartable: true } },
    remove: { on: 'row', tone: 'destructive' },
  },
  create: {},
  density: true,
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20 },
  labels: runtimes1Texts.labels,
  texts: runtimes1Texts.texts,
})

export const runtimesRules: CollectionRules<RuntimeRecord> = {
  definition: runtimesCollection,
  fields: { heartbeat: 'heartbeatAt', tasks: 'load' },
}

const runtimeAppearance = defineStatusAppearance({
  offline: 'offline',
  online: 'online',
})

export const runtimeStatusOptions = runtimeStatuses.map((value) => ({
  ...runtimeAppearance[value],
  label: runtimes1Texts.labels.options.status[value],
  value,
}))

export const runtimeCatalogs = {
  kinds: [
    { id: 'claude-code', label: 'Claude Code' },
    { id: 'codex', label: 'Codex' },
    { id: 'gemini-cli', label: 'Gemini CLI' },
    { id: 'cloud-sandbox', label: 'Sandbox na nuvem' },
  ],
}

const runtimeAgents = {
  atlas: { id: 'atlas', label: 'Atlas Pesquisa' },
  bug: { id: 'bug', label: 'Caça Bugs' },
  data: { id: 'data', label: 'Analista de Dados' },
  docs: { id: 'docs', label: 'Redator Docs' },
  inbox: { id: 'inbox', label: 'Triagem Suporte' },
  invoice: { id: 'invoice', label: 'Conciliador Fiscal' },
  release: { id: 'release', label: 'Gerente Release' },
  review: { id: 'review', label: 'Revisor Código' },
  sales: { id: 'sales', label: 'Prospector Vendas' },
}

export const runtimes: readonly RuntimeRecord[] = [
  {
    agents: [runtimeAgents.review, runtimeAgents.bug],
    atLimit: false,
    concurrency: 4,
    heartbeatAt: '2026-12-28T14:32:00Z',
    host: 'macbook-pro-ana.local',
    id: 'rt-01',
    kind: 'claude-code',
    load: 0.75,
    name: 'MacBook da Ana',
    restartable: true,
    runningTasks: 3,
    status: 'online',
    version: '2.4.1',
  },
  {
    agents: [
      runtimeAgents.inbox,
      runtimeAgents.sales,
      runtimeAgents.atlas,
      runtimeAgents.invoice,
      runtimeAgents.docs,
    ],
    atLimit: true,
    concurrency: 8,
    heartbeatAt: '2026-12-28T14:33:00Z',
    host: 'sandbox-us-east-1',
    id: 'rt-02',
    kind: 'cloud-sandbox',
    load: 1,
    name: 'Produção Virgínia',
    restartable: true,
    runningTasks: 8,
    status: 'online',
    version: '1.18.0',
  },
  {
    agents: [
      runtimeAgents.inbox,
      runtimeAgents.data,
      runtimeAgents.atlas,
      runtimeAgents.sales,
    ],
    atLimit: false,
    concurrency: 12,
    heartbeatAt: '2026-12-28T14:33:00Z',
    host: 'sandbox-sa-east-1',
    id: 'rt-03',
    kind: 'cloud-sandbox',
    load: 0.417,
    name: 'Produção São Paulo',
    restartable: true,
    runningTasks: 5,
    status: 'online',
    version: '1.18.0',
  },
  {
    agents: [runtimeAgents.bug],
    atLimit: false,
    concurrency: 2,
    heartbeatAt: '2026-12-27T21:08:00Z',
    host: 'thinkpad-bruno.local',
    id: 'rt-04',
    kind: 'codex',
    load: 0,
    name: 'ThinkPad do Bruno',
    restartable: false,
    runningTasks: 0,
    status: 'offline',
    version: '0.46.2',
  },
  {
    agents: [runtimeAgents.release, runtimeAgents.review, runtimeAgents.bug],
    atLimit: true,
    concurrency: 6,
    heartbeatAt: '2026-12-28T14:31:00Z',
    host: 'ci-runner-01.interno',
    id: 'rt-05',
    kind: 'claude-code',
    load: 1,
    name: 'Runner de CI 1',
    restartable: true,
    runningTasks: 6,
    status: 'online',
    version: '2.4.1',
  },
  {
    agents: [runtimeAgents.release, runtimeAgents.review],
    atLimit: false,
    concurrency: 6,
    heartbeatAt: '2026-12-28T14:32:00Z',
    host: 'ci-runner-02.interno',
    id: 'rt-06',
    kind: 'claude-code',
    load: 0.167,
    name: 'Runner de CI 2',
    restartable: true,
    runningTasks: 1,
    status: 'online',
    version: '2.3.8',
  },
  {
    agents: [runtimeAgents.data],
    atLimit: false,
    concurrency: 4,
    heartbeatAt: '2026-12-28T14:30:00Z',
    host: 'gpu-lab-03.interno',
    id: 'rt-07',
    kind: 'gemini-cli',
    load: 0.5,
    name: 'Laboratório de Dados',
    restartable: true,
    runningTasks: 2,
    status: 'online',
    version: '0.21.0',
  },
  {
    agents: [runtimeAgents.docs, runtimeAgents.atlas],
    atLimit: false,
    concurrency: 3,
    heartbeatAt: '2026-12-24T18:45:00Z',
    host: 'mac-mini-marketing.local',
    id: 'rt-08',
    kind: 'codex',
    load: 0,
    name: 'Mac mini do Marketing',
    restartable: false,
    runningTasks: 0,
    status: 'offline',
    version: '0.45.0',
  },
  {
    agents: [runtimeAgents.invoice],
    atLimit: false,
    concurrency: 4,
    heartbeatAt: '2026-12-28T14:33:00Z',
    host: 'sandbox-eu-west-1',
    id: 'rt-09',
    kind: 'cloud-sandbox',
    load: 0,
    name: 'Homologação Irlanda',
    restartable: true,
    runningTasks: 0,
    status: 'online',
    version: '1.19.0-rc.2',
  },
  {
    agents: [],
    atLimit: false,
    concurrency: 2,
    heartbeatAt: null,
    host: 'dell-carla.local',
    id: 'rt-10',
    kind: 'claude-code',
    load: 0,
    name: 'Notebook da Carla',
    restartable: false,
    runningTasks: 0,
    status: 'offline',
    version: '2.4.1',
  },
]
