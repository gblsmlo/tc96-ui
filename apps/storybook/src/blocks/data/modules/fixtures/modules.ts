import { modules1Texts } from '@tc96/locales/pt-BR/blocks/data/modules'
import { collectionType, defineCollection } from '@tc96/patterns'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import type { CollectionRules } from '../../shared/collection-records.ts'

type ModuleStatus = 'backlog' | 'done' | 'in-progress' | 'planned'

interface Module {
  archived?: boolean
  days: number
  domain: string
  endsOn: string
  favorite?: boolean
  id: string
  kind: string
  name: string
  owner: { id: string; imageUrl: string; label: string }
  progress: number
  startsOn: string
  status: ModuleStatus
  tasksDone: number
  tasksTotal: number
}

const moduleStatuses = ['in-progress', 'planned', 'backlog', 'done'] as const

export const modulesCollection = defineCollection({
  key: 'modules',
  record: {
    type: collectionType<Module>(),
    key: 'id',
    label: 'name',
    favorite: { field: 'favorite' },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'module', sort: 'module', size: 360, loading: 'title' },
    {
      id: 'progress',
      sort: 'progress',
      size: 180,
      hideable: true,
      loading: 'text',
    },
    {
      id: 'window',
      sort: 'window',
      size: 180,
      hideable: true,
      loading: 'text',
    },
    {
      id: 'status',
      sort: 'status',
      size: 150,
      hideable: true,
      loading: 'badge',
    },
  ],
  sorts: ['module', 'progress', 'window', 'status'],
  filters: { status: { options: moduleStatuses, icon: 'status' } },
  actions: {
    open: { on: 'row' },
    duplicate: { on: 'row' },
    archive: { on: 'row', tone: 'destructive' },
  },
  events: { search: collectionType<string>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20 },
  density: true,
  labels: modules1Texts.labels,
  texts: modules1Texts.texts,
})

export const modulesRules: CollectionRules<Module> = {
  definition: modulesCollection,
  fields: { module: 'name', window: 'startsOn' },
}

const moduleAppearance = defineStatusAppearance({
  backlog: 'backlog',
  done: 'done',
  'in-progress': 'in-progress',
  planned: 'todo',
})

export const moduleStatusOptions = moduleStatuses.map((value) => ({
  ...moduleAppearance[value],
  label: modules1Texts.labels.options.status[value],
  value,
}))

const moduleOwner = (id: string, label: string) => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

const nora = moduleOwner('nora', 'Nora Vale')
const lena = moduleOwner('lena', 'Lena Wade')
const sofia = moduleOwner('sofia', 'Sofia Romero')
const kenji = moduleOwner('kenji', 'Kenji Tan')
const nina = moduleOwner('nina', 'Nina Santos')
const elijah = moduleOwner('elijah', 'Elijah Morgan')
const jonah = moduleOwner('jonah', 'Jonah Lee')

export const modules: Module[] = [
  {
    days: 14,
    domain: 'admin.tc96.io',
    endsOn: '2026-05-06',
    id: 'm1',
    kind: 'Sistema',
    name: 'Matriz de acesso',
    owner: nora,
    progress: 0.4231,
    startsOn: '2026-04-22',
    status: 'in-progress',
    tasksDone: 11,
    tasksTotal: 26,
  },
  {
    days: 14,
    domain: 'api.tc96.io',
    endsOn: '2026-04-26',
    favorite: true,
    id: 'm2',
    kind: 'Recurso',
    name: 'Console de API',
    owner: lena,
    progress: 0.9063,
    startsOn: '2026-04-12',
    status: 'in-progress',
    tasksDone: 29,
    tasksTotal: 32,
  },
  {
    days: 16,
    domain: 'blocks.tc96.io',
    endsOn: '2026-05-10',
    id: 'm3',
    kind: 'Recurso',
    name: 'Biblioteca de blocos',
    owner: sofia,
    progress: 0.3333,
    startsOn: '2026-04-24',
    status: 'planned',
    tasksDone: 10,
    tasksTotal: 30,
  },
  {
    days: 17,
    domain: 'privacy.tc96.io',
    endsOn: '2026-05-14',
    id: 'm4',
    kind: 'Sistema',
    name: 'Retenção de dados',
    owner: kenji,
    progress: 0.2188,
    startsOn: '2026-04-27',
    status: 'backlog',
    tasksDone: 7,
    tasksTotal: 32,
  },
  {
    days: 14,
    domain: 'docs.tc96.io',
    endsOn: '2026-05-05',
    id: 'm5',
    kind: 'Área',
    name: 'Portal de documentação',
    owner: nina,
    progress: 0,
    startsOn: '2026-04-21',
    status: 'in-progress',
    tasksDone: 0,
    tasksTotal: 14,
  },
  {
    days: 18,
    domain: 'help.tc96.io',
    endsOn: '2026-05-11',
    id: 'm6',
    kind: 'Área',
    name: 'Central de ajuda',
    owner: sofia,
    progress: 0.3913,
    startsOn: '2026-04-23',
    status: 'planned',
    tasksDone: 9,
    tasksTotal: 23,
  },
  {
    days: 14,
    domain: 'integrations.tc96.io',
    endsOn: '2026-05-04',
    id: 'm7',
    kind: 'Área',
    name: 'Hub de integrações',
    owner: kenji,
    progress: 0.5833,
    startsOn: '2026-04-20',
    status: 'in-progress',
    tasksDone: 14,
    tasksTotal: 24,
  },
  {
    days: 14,
    domain: 'billing.tc96.io',
    endsOn: '2026-05-02',
    favorite: true,
    id: 'm8',
    kind: 'Recurso',
    name: 'Cobrança de licenças',
    owner: elijah,
    progress: 0.6364,
    startsOn: '2026-04-18',
    status: 'in-progress',
    tasksDone: 21,
    tasksTotal: 33,
  },
  {
    days: 14,
    domain: 'pro.tc96.io',
    endsOn: '2026-05-03',
    id: 'm9',
    kind: 'Recurso',
    name: 'Onboarding Pro',
    owner: jonah,
    progress: 0,
    startsOn: '2026-04-19',
    status: 'backlog',
    tasksDone: 0,
    tasksTotal: 18,
  },
  {
    days: 14,
    domain: 'registry.tc96.io',
    endsOn: '2026-05-01',
    id: 'm10',
    kind: 'Sistema',
    name: 'Sincronização do registro',
    owner: nora,
    progress: 0.25,
    startsOn: '2026-04-17',
    status: 'planned',
    tasksDone: 8,
    tasksTotal: 32,
  },
  {
    days: 14,
    domain: 'search.tc96.io',
    endsOn: '2026-04-24',
    id: 'm11',
    kind: 'Sistema',
    name: 'Índice de busca',
    owner: lena,
    progress: 1,
    startsOn: '2026-04-10',
    status: 'done',
    tasksDone: 20,
    tasksTotal: 20,
  },
  {
    days: 14,
    domain: 'status.tc96.io',
    endsOn: '2026-04-22',
    id: 'm12',
    kind: 'Área',
    name: 'Página de status',
    owner: jonah,
    progress: 1,
    startsOn: '2026-04-08',
    status: 'done',
    tasksDone: 26,
    tasksTotal: 26,
  },
  {
    days: 14,
    domain: 'themes.tc96.io',
    endsOn: '2026-05-12',
    id: 'm13',
    kind: 'Recurso',
    name: 'Estúdio de temas',
    owner: elijah,
    progress: 0.2632,
    startsOn: '2026-04-28',
    status: 'planned',
    tasksDone: 5,
    tasksTotal: 19,
  },
  {
    days: 14,
    domain: 'analytics.tc96.io',
    endsOn: '2026-05-09',
    id: 'm14',
    kind: 'Recurso',
    name: 'Análise de uso',
    owner: nina,
    progress: 0.4286,
    startsOn: '2026-04-25',
    status: 'in-progress',
    tasksDone: 12,
    tasksTotal: 28,
  },
  {
    days: 14,
    domain: 'hooks.tc96.io',
    endsOn: '2026-05-13',
    id: 'm15',
    kind: 'Sistema',
    name: 'Webhooks',
    owner: kenji,
    progress: 0.2,
    startsOn: '2026-04-29',
    status: 'backlog',
    tasksDone: 3,
    tasksTotal: 15,
  },
  {
    days: 14,
    domain: 'audit.tc96.io',
    endsOn: '2026-04-29',
    id: 'm16',
    kind: 'Sistema',
    name: 'Log de auditoria',
    owner: nora,
    progress: 0.7273,
    startsOn: '2026-04-15',
    status: 'in-progress',
    tasksDone: 16,
    tasksTotal: 22,
  },
  {
    days: 14,
    domain: 'teams.tc96.io',
    endsOn: '2026-05-15',
    id: 'm17',
    kind: 'Área',
    name: 'Espaços de equipe',
    owner: sofia,
    progress: 0,
    startsOn: '2026-05-01',
    status: 'backlog',
    tasksDone: 0,
    tasksTotal: 12,
  },
]
