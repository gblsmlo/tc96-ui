import { projectsQueueTexts } from '@tc96/locales/pt-BR/blocks/data/projects'
import { collectionType, defineCollection } from '@tc96/patterns'
import {
  priorityAppearance,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import type { CollectionRules } from '../../shared/collection-records.ts'

const queuePriorities = ['urgent', 'high', 'medium', 'low'] as const
const queueStatuses = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
] as const

interface QueueTask {
  assignee: { id: string; imageUrl: string; label: string }
  id: string
  priority: (typeof queuePriorities)[number]
  project: string
  status: (typeof queueStatuses)[number]
  subtasks?: QueueTask[]
  title: string
}

export const queueCollection = defineCollection({
  key: 'projects-queue',
  record: {
    type: collectionType<QueueTask>(),
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks', hideable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'task', sort: 'task', size: 420, loading: 'title' },
    {
      id: 'status',
      sort: 'status',
      size: 150,
      hideable: true,
      loading: 'badge',
    },
    {
      id: 'assignee',
      sort: 'assignee',
      size: 180,
      hideable: true,
      loading: 'avatar',
    },
    {
      id: 'priority',
      sort: 'priority',
      size: 130,
      hideable: true,
      loading: 'badge',
    },
    {
      id: 'project',
      sort: 'project',
      size: 170,
      hideable: true,
      loading: 'badge',
    },
  ],
  sorts: ['task', 'status', 'assignee', 'priority', 'project'],
  filters: {
    priority: { options: queuePriorities, icon: 'priority' },
    project: { options: 'projects', icon: 'project' },
  },
  events: { search: collectionType<string>() },
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  savePreference: true,
  defaults: { pageSize: 20, showSubRecords: true },
  labels: projectsQueueTexts.labels,
  texts: projectsQueueTexts.texts,
})

export const queueRules: CollectionRules<QueueTask> = {
  definition: queueCollection,
  fields: { assignee: ({ assignee }) => assignee.label, task: 'title' },
}

export const queueStatusOptions = queueStatuses.map((value) => ({
  ...statusAppearance[value],
  label: projectsQueueTexts.texts.statuses[value],
  value,
}))

export const queuePriorityOptions = queuePriorities.map((value) => ({
  ...priorityAppearance[value],
  label: projectsQueueTexts.labels.options.priority[value],
  value,
}))

export const queueProjects = [
  'API de registro',
  'Acesso ao workspace',
  'Métricas de lançamento',
  'Entrega de tarefas',
  'Faturamento',
].map((project) => ({ id: project, label: project }))

const queuePerson = (id: string, label: string) => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

const queuePeople = {
  emilio: queuePerson('emilio', 'Emílio Novaes'),
  jonas: queuePerson('jonas', 'Jonas Ribeiro'),
  marina: queuePerson('marina', 'Marina Peres'),
  noemi: queuePerson('noemi', 'Noemi Kato'),
  paulo: queuePerson('paulo', 'Paulo Sá'),
}

export const queueTasks: QueueTask[] = [
  {
    assignee: queuePeople.marina,
    id: 'task-1',
    priority: 'urgent',
    project: 'API de registro',
    status: 'in-progress',
    subtasks: [
      {
        assignee: queuePeople.marina,
        id: 'task-1-1',
        priority: 'urgent',
        project: 'API de registro',
        status: 'done',
        title: 'Fechar o formato do payload de licença assinado',
      },
      {
        assignee: queuePeople.jonas,
        id: 'task-1-2',
        priority: 'high',
        project: 'API de registro',
        status: 'done',
        title: 'Validar a rotação de assinatura das instalações privadas',
      },
      {
        assignee: queuePeople.emilio,
        id: 'task-1-3',
        priority: 'urgent',
        project: 'API de registro',
        status: 'in-progress',
        title: 'Bloquear reenvio de links de instalação expirados',
      },
      {
        assignee: queuePeople.marina,
        id: 'task-1-4',
        priority: 'medium',
        project: 'API de registro',
        status: 'in-progress',
        title: 'Documentar o fluxo alternativo para licenças inválidas',
      },
    ],
    title: 'Concluir o handshake do registro para instalações privadas',
  },
  {
    assignee: queuePeople.jonas,
    id: 'task-2',
    priority: 'urgent',
    project: 'Acesso ao workspace',
    status: 'todo',
    title: 'Revisar a invalidação de sessão ao mudar papéis do workspace',
  },
  {
    assignee: queuePeople.paulo,
    id: 'task-3',
    priority: 'urgent',
    project: 'Métricas de lançamento',
    status: 'in-progress',
    subtasks: [
      {
        assignee: queuePeople.paulo,
        id: 'task-3-1',
        priority: 'high',
        project: 'Métricas de lançamento',
        status: 'todo',
        title: 'Definir as faixas de saúde por projeto',
      },
      {
        assignee: queuePeople.noemi,
        id: 'task-3-2',
        priority: 'medium',
        project: 'Métricas de lançamento',
        status: 'in-review',
        title: 'Desenhar o selo de saúde na central de lançamento',
      },
    ],
    title: 'Ligar os selos de saúde do projeto à central de lançamento',
  },
  {
    assignee: queuePeople.noemi,
    id: 'task-4',
    priority: 'high',
    project: 'Acesso ao workspace',
    status: 'todo',
    subtasks: [
      {
        assignee: queuePeople.noemi,
        id: 'task-4-1',
        priority: 'medium',
        project: 'Acesso ao workspace',
        status: 'todo',
        title: 'Escrever o texto do estado vazio de convites',
      },
    ],
    title: 'Desenhar estados vazios para convites de assento expirando',
  },
  {
    assignee: queuePeople.emilio,
    id: 'task-5',
    priority: 'high',
    project: 'Entrega de tarefas',
    status: 'in-review',
    subtasks: [
      {
        assignee: queuePeople.emilio,
        id: 'task-5-1',
        priority: 'high',
        project: 'Entrega de tarefas',
        status: 'done',
        title: 'Registrar o autor de cada mudança de status',
      },
      {
        assignee: queuePeople.jonas,
        id: 'task-5-2',
        priority: 'low',
        project: 'Entrega de tarefas',
        status: 'in-review',
        title: 'Expor a trilha de auditoria na API pública',
      },
    ],
    title: 'Adicionar trilha de auditoria às mudanças de status das tarefas',
  },
  {
    assignee: queuePeople.marina,
    id: 'task-6',
    priority: 'medium',
    project: 'Faturamento',
    status: 'in-progress',
    title: 'Migrar as faturas antigas para o novo layout',
  },
  {
    assignee: queuePeople.paulo,
    id: 'task-7',
    priority: 'medium',
    project: 'Faturamento',
    status: 'todo',
    title: 'Enviar lembrete antes do vencimento do cartão',
  },
  {
    assignee: queuePeople.jonas,
    id: 'task-8',
    priority: 'high',
    project: 'API de registro',
    status: 'in-review',
    title: 'Limitar a taxa de chamadas do endpoint de ativação',
  },
  {
    assignee: queuePeople.noemi,
    id: 'task-9',
    priority: 'low',
    project: 'Métricas de lançamento',
    status: 'todo',
    title: 'Exportar o painel de lançamento em CSV',
  },
  {
    assignee: queuePeople.emilio,
    id: 'task-10',
    priority: 'medium',
    project: 'Acesso ao workspace',
    status: 'in-progress',
    title: 'Aceitar login único por domínio verificado',
  },
  {
    assignee: queuePeople.marina,
    id: 'task-11',
    priority: 'low',
    project: 'Entrega de tarefas',
    status: 'backlog',
    title: 'Agrupar notificações de tarefas por projeto',
  },
  {
    assignee: queuePeople.paulo,
    id: 'task-12',
    priority: 'medium',
    project: 'Faturamento',
    status: 'backlog',
    title: 'Permitir notas fiscais em lote',
  },
  {
    assignee: queuePeople.jonas,
    id: 'task-13',
    priority: 'low',
    project: 'Métricas de lançamento',
    status: 'backlog',
    title: 'Comparar lançamentos por trimestre',
  },
  {
    assignee: queuePeople.noemi,
    id: 'task-14',
    priority: 'high',
    project: 'Acesso ao workspace',
    status: 'backlog',
    title: 'Auditar permissões herdadas de grupos',
  },
  {
    assignee: queuePeople.emilio,
    id: 'task-15',
    priority: 'medium',
    project: 'API de registro',
    status: 'done',
    title: 'Publicar o changelog da versão 2 da API',
  },
  {
    assignee: queuePeople.marina,
    id: 'task-16',
    priority: 'low',
    project: 'Entrega de tarefas',
    status: 'done',
    title: 'Renomear o quadro de entregas',
  },
]
