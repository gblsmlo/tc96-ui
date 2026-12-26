import type { StoredCollectionView } from '../../shared/collection-storage.ts'
import type {
  TasksOption,
  TasksPerson,
  TasksTag,
  TasksTask,
} from '@tc96/blocks/data/tasks/tasks-1'

export const savedViews: readonly StoredCollectionView[] = [
  {
    id: 'mine',
    label: 'Minhas tarefas',
    settings: { filters: { assignee: 'ana' } },
  },
  {
    id: 'overdue',
    label: 'Atrasadas',
    settings: { filters: { status: 'in-progress' }, layout: 'datatable' },
  },
  {
    id: 'this-week',
    label: 'Prazo nesta semana',
    settings: {
      sort: { direction: 'asc', id: 'due' },
      groupBy: 'priority',
      layout: 'datatable',
    },
  },
]

export const now = '2026-11-25T18:00:00.000Z'

export const people: TasksPerson[] = [
  { id: 'ana', label: 'Ana Ferraz' },
  { id: 'bruno', label: 'Bruno Lacerda' },
  { id: 'carla', label: 'Carla Mendes' },
  { id: 'diego', label: 'Diego Sato' },
]

export const kinds: TasksOption[] = [
  { id: 'launch', label: 'Lançamento Q1' },
  { id: 'platform', label: 'Plataforma' },
  { id: 'website', label: 'Site' },
  { id: 'offsite', label: 'Offsite 2026' },
]

export const tags: TasksTag[] = [
  { id: 'launch', label: 'Lançamento', tone: 'purple' },
  { id: 'customer', label: 'Cliente', tone: 'teal' },
  { id: 'external', label: 'Externo', tone: 'neutral' },
  { id: 'bug', label: 'Bug', tone: 'danger' },
  { id: 'billing', label: 'Cobrança', tone: 'warning' },
  { id: 'copy', label: 'Conteúdo', tone: 'info' },
  { id: 'review', label: 'Revisão', tone: 'info' },
  { id: 'press', label: 'Imprensa', tone: 'purple' },
  { id: 'design', label: 'Design', tone: 'success' },
  { id: 'infra', label: 'Infra', tone: 'neutral' },
  { id: 'offsite', label: 'Offsite', tone: 'teal' },
]

const baseTasks: TasksTask[] = [
  {
    assigneeIds: ['ana'],
    creatorId: 'bruno',
    dueAt: '2026-11-24',
    id: 'task-301',
    overdue: true,
    priority: 'urgent',
    kindId: 'launch',
    status: 'in-progress',
    tagIds: ['launch', 'customer', 'external'],
    title: 'Enviar à Dana o cronograma revisado do lançamento',
    updatedAt: '2026-11-25T17:32:00.000Z',
  },
  {
    assigneeIds: ['bruno', 'carla'],
    creatorId: 'diego',
    dueAt: '2026-11-26',
    id: 'task-302',
    priority: 'urgent',
    kindId: 'platform',
    status: 'todo',
    tagIds: ['bug'],
    title: 'Corrigir a sincronização da agenda das caixas compartilhadas',
    updatedAt: '2026-11-25T14:05:00.000Z',
  },
  {
    assigneeIds: ['diego'],
    creatorId: 'ana',
    dueAt: '2026-11-23',
    id: 'task-303',
    overdue: true,
    priority: 'high',
    kindId: 'website',
    status: 'in-progress',
    tagIds: ['bug', 'billing'],
    title: 'Corrigir o erro do checkout na página de preços',
    updatedAt: '2026-11-24T19:40:00.000Z',
  },
  {
    assigneeIds: ['ana'],
    creatorId: 'ana',
    dueAt: '2026-11-28',
    id: 'task-304',
    priority: 'high',
    kindId: 'website',
    status: 'todo',
    tagIds: ['copy'],
    title: 'Atualizar o texto da página de preços',
    updatedAt: '2026-11-22T13:10:00.000Z',
  },
  {
    assigneeIds: ['carla', 'ana'],
    creatorId: 'carla',
    dueAt: '2026-12-01',
    id: 'task-305',
    priority: 'medium',
    kindId: 'launch',
    status: 'in-progress',
    tagIds: ['launch', 'review', 'press'],
    title: 'Revisão final do kit de imprensa',
    updatedAt: '2026-11-25T12:15:00.000Z',
  },
  {
    assigneeIds: ['bruno'],
    creatorId: 'carla',
    dueAt: '2026-12-03',
    id: 'task-306',
    priority: 'medium',
    kindId: 'launch',
    status: 'todo',
    tagIds: ['design'],
    title: 'Cartela final do vídeo de lançamento',
    updatedAt: '2026-11-20T16:00:00.000Z',
  },
  {
    assigneeIds: ['diego'],
    creatorId: 'bruno',
    dueAt: '2026-11-21',
    id: 'task-307',
    priority: 'medium',
    kindId: 'platform',
    status: 'done',
    tagIds: ['infra'],
    title: 'Aumentar o limite do worker de sincronização',
    updatedAt: '2026-11-21T21:45:00.000Z',
  },
  {
    assigneeIds: [],
    creatorId: 'ana',
    dueAt: null,
    id: 'task-308',
    priority: 'low',
    kindId: 'offsite',
    status: 'todo',
    tagIds: [],
    title: 'Pauta do offsite',
    updatedAt: '2026-11-18T11:20:00.000Z',
  },
  {
    assigneeIds: ['ana'],
    creatorId: 'diego',
    dueAt: '2026-12-05',
    id: 'task-309',
    priority: 'low',
    kindId: 'offsite',
    status: 'todo',
    tagIds: ['customer', 'offsite'],
    title: 'Convidar dois clientes para o offsite',
    updatedAt: '2026-11-19T15:30:00.000Z',
  },
]

const extraTitles = [
  'Revisar o contrato de fornecedores',
  'Atualizar a página de preços',
  'Preparar a demonstração para o cliente',
  'Migrar as automações antigas',
  'Escrever o relatório mensal de uso',
  'Ajustar as permissões da equipe de suporte',
  'Planejar a campanha de retomada',
  'Documentar o fluxo de cobrança',
  'Revisar os textos do onboarding',
  'Medir o tempo de resposta da API',
  'Agendar a retrospectiva do trimestre',
  'Organizar os anexos dos clientes',
  'Corrigir o filtro de datas da agenda',
  'Definir as metas do próximo ciclo',
  'Testar o fluxo de recuperação de senha',
  'Fechar as pendências do lançamento',
  'Atualizar o glossário do produto',
  'Revisar os acessos da plataforma',
  'Criar o modelo de proposta comercial',
  'Validar as notificações por e-mail',
  'Consolidar o feedback do beta',
  'Limpar tarefas antigas do quadro',
  'Preparar a pauta da reunião geral',
  'Revisar as métricas de retenção',
  'Configurar os alertas de infraestrutura',
  'Responder os chamados em aberto',
  'Atualizar o material de vendas',
  'Revisar o plano de contingência',
  'Alinhar prioridades com a diretoria',
  'Publicar as notas de versão',
] as const

const extraStatuses = [
  'todo',
  'in-progress',
  'done',
  'todo',
  'canceled',
] as const
const extraPriorities = ['urgent', 'high', 'medium', 'low'] as const
const extraKinds = ['launch', 'platform', 'website', 'offsite'] as const
const extraPeople = ['ana', 'bruno', 'carla', 'diego'] as const
const extraTags = [
  'launch',
  'customer',
  'bug',
  'billing',
  'copy',
  'review',
  'design',
  'infra',
] as const

const extraTasks: TasksTask[] = extraTitles.map((title, index) => ({
  assigneeIds: index % 5 === 4 ? [] : [extraPeople[index % extraPeople.length]],
  creatorId: extraPeople[(index + 1) % extraPeople.length],
  dueAt: `2026-12-${String(6 + (index % 24)).padStart(2, '0')}`,
  id: `task-${320 + index}`,
  kindId: extraKinds[index % extraKinds.length],
  priority: extraPriorities[index % extraPriorities.length],
  status: extraStatuses[index % extraStatuses.length],
  tagIds: index % 3 === 0 ? [] : [extraTags[index % extraTags.length]],
  title,
  updatedAt: `2026-11-${String(10 + (index % 15)).padStart(2, '0')}T12:00:00.000Z`,
}))

export const tasks: TasksTask[] = [...baseTasks, ...extraTasks]

export const tasksByDue = [...tasks].sort((a, b) =>
  (a.dueAt ?? '9999').localeCompare(b.dueAt ?? '9999'),
)
