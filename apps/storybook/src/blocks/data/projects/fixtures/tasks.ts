import { projectsTasksTexts } from '@tc96/locales/pt-BR/blocks/data/projects'
import {
  type CollectionStateOf,
  collectionType,
  defineCollection,
} from '@tc96/patterns'
import {
  priorityAppearance,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import type { CollectionRules } from '../../shared/collection-records.ts'

export const teamTaskPriorities = ['urgent', 'high', 'medium', 'low'] as const
export const teamTaskStatuses = [
  'todo',
  'in-progress',
  'done',
  'canceled',
] as const

interface TeamTask {
  archived?: boolean
  assigneeGroup?: string
  assigneeId: string | null
  description?: string
  dueAt: string | null
  id: string
  overdue?: boolean
  priority: (typeof teamTaskPriorities)[number] | null
  priorityGroup?: string
  startAt: string | null
  status: (typeof teamTaskStatuses)[number]
  subtasks?: TeamTask[]
  tagIds: string[]
  title: string
  type: string
}

export const teamTasksCollection = defineCollection({
  key: 'projects-tasks',
  record: {
    type: collectionType<TeamTask>(),
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks' },
  },
  layouts: {
    datatable: true,
    kanban: {
      groupBy: 'status',
      fields: [
        { id: 'due', interactive: true },
        { id: 'priority', interactive: true },
        { id: 'tags', interactive: true },
      ],
    },
  },
  views: { all: true, saved: true },
  columns: [
    { id: 'title', size: 360, loading: 'title' },
    { id: 'type', size: 170, loading: 'text' },
    { id: 'priority', sort: 'priority', size: 150, loading: 'badge' },
    { id: 'status', size: 170, loading: 'badge' },
    { id: 'start', size: 140, loading: 'text' },
    { id: 'due', sort: 'due', size: 150, loading: 'text' },
    { id: 'assignee', size: 190, loading: 'avatar' },
    { id: 'tags', size: 220, loading: 'badge' },
  ],
  sorts: ['newest', 'due', 'priority'],
  filters: {
    status: { options: teamTaskStatuses, icon: 'status' },
    assignee: { options: 'people', icon: 'user' },
    archived: { options: ['include', 'only'], icon: 'archive' },
    tags: { options: 'tags', multiple: true, icon: 'tag' },
  },
  groupings: {
    status: { field: 'status', options: teamTaskStatuses, movable: true },
    priority: { field: 'priorityGroup', options: 'priorityChoices' },
    assignee: { field: 'assigneeGroup', options: 'assigneeChoices' },
  },
  actions: {
    complete: { on: 'selection', icon: 'complete' },
    priority: { on: 'selection', choices: 'priorityChoices' },
    type: { on: 'selection', choices: 'types' },
    assignee: { on: 'selection', choices: 'assigneeChoices' },
    archive: { on: 'selection', icon: 'archive' },
  },
  edits: [
    'type',
    'priority',
    'status',
    'startAt',
    'dueAt',
    'assigneeId',
    'tagIds',
  ],
  events: { search: collectionType<string>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'newest', direction: 'desc' } },
  labels: projectsTasksTexts.labels,
  texts: projectsTasksTexts.texts,
})

export const teamTaskStatusOptions = teamTaskStatuses.map((value) => ({
  ...statusAppearance[value],
  label: projectsTasksTexts.labels.options.status[value],
  value,
}))

export const teamTaskPriorityOptions = teamTaskPriorities.map((value) => ({
  ...priorityAppearance[value],
  label: projectsTasksTexts.texts.priorities[value],
  value,
}))

const teamMember = (id: string, label: string) => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

export const teamMembers = [
  teamMember('ana', 'Ana Ferraz'),
  teamMember('bruno', 'Bruno Lacerda'),
  teamMember('carla', 'Carla Mendes'),
  teamMember('diego', 'Diego Sato'),
]

export const teamTaskTypes = [
  { id: 'meeting', label: 'Reunião' },
  { id: 'review', label: 'Revisão' },
  { id: 'writing', label: 'Redação' },
  { id: 'research', label: 'Pesquisa' },
  { id: 'call', label: 'Ligação' },
  { id: 'email', label: 'E-mail' },
  { id: 'other', label: 'Outro' },
]

export const teamTaskTags = [
  { id: 'cliente', label: 'Cliente' },
  { id: 'interno', label: 'Interno' },
  { id: 'financeiro', label: 'Financeiro' },
  { id: 'lancamento', label: 'Lançamento' },
]

export const teamTaskCatalogs = {
  assigneeChoices: [
    ...teamMembers,
    { id: 'none', label: projectsTasksTexts.texts.unassigned },
  ],
  people: teamMembers,
  priorityChoices: ([...teamTaskPriorities, 'none'] as const).map((id) => ({
    id,
    label: projectsTasksTexts.texts.priorities[id],
  })),
  tags: teamTaskTags,
  types: teamTaskTypes,
}

export const teamTasksRules: CollectionRules<TeamTask> = {
  definition: teamTasksCollection,
  fields: {
    assignee: 'assigneeId',
    due: 'dueAt',
    priority: 'priority',
    tags: 'tagIds',
  },
  groups: {
    assignee: teamMembers.map(({ id }) => id),
    priority: teamTaskPriorities,
  },
}

export const withGroups = (task: TeamTask): TeamTask => ({
  ...task,
  assigneeGroup: task.assigneeId ?? 'none',
  priorityGroup: task.priority ?? 'none',
  subtasks: task.subtasks?.map(withGroups),
})

interface TeamTaskSavedView {
  id: string
  label: string
  settings: Partial<CollectionStateOf<typeof teamTasksCollection>>
}

export const teamTaskSavedViews: TeamTaskSavedView[] = [
  {
    id: 'view-mine',
    label: 'Minhas pendentes',
    settings: { filters: { assignee: 'ana' } },
  },
  {
    id: 'view-week',
    label: 'Vencem nesta semana',
    settings: { sort: { direction: 'asc', id: 'due' } },
  },
]

export const teamTasks: TeamTask[] = [
  {
    assigneeId: 'ana',
    description: 'Pauta, convidados e sala para a revisão do trimestre.',
    dueAt: '2026-11-20',
    id: 'task-301',
    overdue: true,
    priority: 'urgent',
    startAt: '2026-11-16',
    status: 'in-progress',
    subtasks: [
      {
        assigneeId: 'ana',
        dueAt: '2026-11-18',
        id: 'task-301-1',
        priority: 'high',
        startAt: '2026-11-16',
        status: 'done',
        tagIds: [],
        title: 'Reservar a sala de reuniões',
        type: 'other',
      },
      {
        assigneeId: 'bruno',
        dueAt: '2026-11-19',
        id: 'task-301-2',
        priority: 'medium',
        startAt: '2026-11-17',
        status: 'todo',
        tagIds: [],
        title: 'Enviar a pauta aos participantes',
        type: 'email',
      },
    ],
    tagIds: ['interno'],
    title: 'Organizar a reunião trimestral',
    type: 'meeting',
  },
  {
    assigneeId: 'bruno',
    description: 'Conferir números e gráficos antes do envio à diretoria.',
    dueAt: '2026-11-28',
    id: 'task-302',
    priority: 'high',
    startAt: '2026-11-24',
    status: 'todo',
    tagIds: ['financeiro'],
    title: 'Revisar o relatório financeiro de novembro',
    type: 'review',
  },
  {
    assigneeId: 'carla',
    dueAt: '2026-12-02',
    id: 'task-303',
    priority: 'medium',
    startAt: '2026-11-25',
    status: 'in-progress',
    subtasks: [
      {
        assigneeId: 'carla',
        dueAt: '2026-11-27',
        id: 'task-303-1',
        priority: 'medium',
        startAt: '2026-11-25',
        status: 'in-progress',
        tagIds: [],
        title: 'Escrever o texto da página de lançamento',
        type: 'writing',
      },
      {
        assigneeId: 'diego',
        dueAt: '2026-11-30',
        id: 'task-303-2',
        priority: 'low',
        startAt: null,
        status: 'todo',
        tagIds: [],
        title: 'Revisar as capturas de tela',
        type: 'review',
      },
      {
        assigneeId: null,
        dueAt: null,
        id: 'task-303-3',
        priority: null,
        startAt: null,
        status: 'todo',
        tagIds: [],
        title: 'Agendar a publicação',
        type: 'other',
      },
    ],
    tagIds: ['lancamento', 'cliente'],
    title: 'Preparar o anúncio da nova versão',
    type: 'writing',
  },
  {
    assigneeId: 'diego',
    description: 'Entender por que a fatura de outubro veio em duplicidade.',
    dueAt: '2026-11-21',
    id: 'task-304',
    overdue: true,
    priority: 'urgent',
    startAt: '2026-11-19',
    status: 'todo',
    tagIds: ['cliente', 'financeiro'],
    title: 'Retornar a ligação do cliente sobre a fatura',
    type: 'call',
  },
  {
    assigneeId: 'ana',
    dueAt: '2026-11-14',
    id: 'task-305',
    priority: 'low',
    startAt: '2026-11-10',
    status: 'done',
    tagIds: ['interno'],
    title: 'Atualizar a lista de fornecedores',
    type: 'other',
  },
  {
    assigneeId: null,
    description: 'Comparar três ferramentas de agenda compartilhada.',
    dueAt: '2026-12-10',
    id: 'task-306',
    priority: null,
    startAt: null,
    status: 'todo',
    tagIds: [],
    title: 'Pesquisar ferramentas de agenda',
    type: 'research',
  },
  {
    assigneeId: 'bruno',
    dueAt: '2026-11-12',
    id: 'task-307',
    priority: 'medium',
    startAt: '2026-11-05',
    status: 'canceled',
    tagIds: ['lancamento'],
    title: 'Gravar o vídeo de demonstração',
    type: 'other',
  },
  {
    assigneeId: 'carla',
    description: 'Respostas prontas para as dúvidas mais comuns do suporte.',
    dueAt: '2026-12-05',
    id: 'task-308',
    priority: 'high',
    startAt: '2026-11-26',
    status: 'todo',
    subtasks: [
      {
        assigneeId: 'carla',
        dueAt: '2026-11-29',
        id: 'task-308-1',
        priority: 'high',
        startAt: '2026-11-26',
        status: 'todo',
        tagIds: [],
        title: 'Levantar as dez perguntas mais frequentes',
        type: 'research',
      },
      {
        assigneeId: 'ana',
        dueAt: '2026-12-03',
        id: 'task-308-2',
        priority: 'medium',
        startAt: null,
        status: 'todo',
        tagIds: [],
        title: 'Redigir as respostas',
        type: 'writing',
      },
    ],
    tagIds: ['cliente'],
    title: 'Montar a base de respostas do suporte',
    type: 'writing',
  },
  {
    assigneeId: 'diego',
    dueAt: '2026-11-26',
    id: 'task-309',
    priority: 'low',
    startAt: '2026-11-26',
    status: 'in-progress',
    tagIds: [],
    title: 'Responder o e-mail da parceria',
    type: 'email',
  },
  {
    archived: true,
    assigneeId: 'ana',
    dueAt: '2026-10-30',
    id: 'task-310',
    priority: 'medium',
    startAt: '2026-10-20',
    status: 'done',
    tagIds: ['interno'],
    title: 'Fechar o inventário de equipamentos',
    type: 'review',
  },
  {
    assigneeId: 'bruno',
    description: 'Dois candidatos para a vaga de atendimento.',
    dueAt: '2026-12-01',
    id: 'task-311',
    priority: 'high',
    startAt: '2026-12-01',
    status: 'todo',
    tagIds: [],
    title: 'Entrevistar candidatos',
    type: 'meeting',
  },
  {
    archived: true,
    assigneeId: null,
    dueAt: null,
    id: 'task-312',
    priority: null,
    startAt: null,
    status: 'canceled',
    tagIds: ['lancamento'],
    title: 'Planejar o evento de fim de ano',
    type: 'meeting',
  },
  {
    assigneeId: 'carla',
    dueAt: '2026-11-27',
    id: 'task-313',
    priority: 'medium',
    startAt: '2026-11-23',
    status: 'in-progress',
    tagIds: ['financeiro'],
    title: 'Conciliar as despesas do cartão corporativo',
    type: 'review',
  },
  {
    assigneeId: 'diego',
    description: 'Contrato vence em dezembro; levantar alternativas.',
    dueAt: '2026-12-15',
    id: 'task-314',
    priority: 'urgent',
    startAt: '2026-12-01',
    status: 'todo',
    tagIds: ['financeiro', 'interno'],
    title: 'Renovar o contrato de internet do escritório',
    type: 'call',
  },
]
