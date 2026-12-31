import { tasks1Texts } from '@tc96/locales/pt-BR/blocks/data/tasks'
import {
  priorityAppearance,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'
import {
  applyRecordsAction,
  type CollectionRules,
} from '../../shared/collection-records.ts'

export const taskStatuses = ['todo', 'in-progress', 'done', 'canceled'] as const

export const taskPriorities = ['urgent', 'high', 'medium', 'low'] as const

export interface TaskRecord {
  assigneeIds: string[]
  completed?: boolean
  dueAt: string | null
  favorite?: boolean
  id: string
  kindId: string | null
  overdue?: boolean
  pinned?: boolean
  priority: (typeof taskPriorities)[number] | null
  status: (typeof taskStatuses)[number]
  subtasks?: TaskRecord[]
  tagIds: string[]
  title: string
  updatedAt: string
  updatedToday?: boolean
}

const { options } = tasks1Texts.labels

export const taskStatusOptions = taskStatuses.map((value) => ({
  ...statusAppearance[value],
  label: options.status[value],
  value,
  weight: value === 'done' ? ('fill' as const) : undefined,
}))

export const taskPriorityOptions = taskPriorities.map((value) => ({
  ...priorityAppearance[value],
  label: options.priority[value],
  value,
}))

const taskPerson = (id: string, label: string) => ({
  id,
  imageUrl: avatarUrl(label),
  label,
})

export const taskPeople = [
  taskPerson('marina', 'Marina Peres'),
  taskPerson('jonas', 'Jonas Ribeiro'),
  taskPerson('emilio', 'Emílio Novaes'),
  taskPerson('paulo', 'Paulo Sá'),
  taskPerson('noemi', 'Noemi Kato'),
  taskPerson('ana', 'Ana Ferraz'),
  taskPerson('bruno', 'Bruno Lacerda'),
  taskPerson('carla', 'Carla Mendes'),
  taskPerson('diego', 'Diego Sato'),
]

export const taskKinds = [
  { id: 'api-de-registro', label: 'API de registro' },
  { id: 'acesso-ao-workspace', label: 'Acesso ao workspace' },
  { id: 'metricas-de-lancamento', label: 'Métricas de lançamento' },
  { id: 'entrega-de-tarefas', label: 'Entrega de tarefas' },
  { id: 'faturamento', label: 'Faturamento' },
]

export const taskCatalogs = {
  assigneeChoices: [
    { id: 'none', label: tasks1Texts.texts.unassigned },
    ...taskPeople,
  ],
  kindChoices: [{ id: 'none', label: tasks1Texts.texts.noKind }, ...taskKinds],
  kinds: taskKinds,
  people: taskPeople,
}

export const taskTagOptions = [
  { value: 'cliente', label: 'Cliente', tone: 'teal' },
  { value: 'interno', label: 'Interno', tone: 'neutral' },
  { value: 'financeiro', label: 'Financeiro', tone: 'warning' },
  { value: 'lancamento', label: 'Lançamento', tone: 'purple' },
]

export const taskRules: Pick<
  CollectionRules<TaskRecord>,
  'fields' | 'groups'
> = {
  fields: {
    assignee: 'assigneeIds',
    assignees: 'assigneeIds',
    due: 'dueAt',
    updated: 'updatedAt',
  },
  groups: { kind: taskKinds.map(({ id }) => id) },
}

export const withCompleted = (task: TaskRecord): TaskRecord => ({
  ...task,
  completed: task.status === 'done',
  subtasks: task.subtasks?.map(withCompleted),
})

interface TaskAction {
  readonly action?: string
  readonly completed?: boolean
  readonly field?: string
  readonly parentId?: string
  readonly title?: string
  readonly type: string
  readonly value?: unknown
  readonly values?: Partial<TaskRecord>
}

const taskWithSubtask = (
  task: TaskRecord,
  { completed, title = '', values }: TaskAction,
): TaskRecord => {
  const { subtasks = [], ...inherited } = task
  const subtask: TaskRecord = {
    ...inherited,
    ...values,
    id: `${task.id}-${subtasks.length + 1}`,
    title,
  }
  return {
    ...task,
    subtasks: [
      ...subtasks,
      completed ? { ...subtask, status: 'done' } : subtask,
    ],
  }
}

export function applyTaskAction(
  records: readonly TaskRecord[],
  sent: object,
  rules: CollectionRules<TaskRecord>,
): readonly TaskRecord[] {
  const action = sent as TaskAction
  if (action.type === 'createSubRecord')
    return records.map((task) =>
      task.id === action.parentId ? taskWithSubtask(task, action) : task,
    )
  if (action.field === 'completed')
    return applyRecordsAction(
      records,
      { ...action, field: 'status', value: action.value ? 'done' : 'todo' },
      rules,
    )
  if (action.action === 'complete')
    return applyRecordsAction(
      records,
      { ...action, action: 'status', choice: 'done' },
      rules,
    )
  return applyRecordsAction(records, action, rules)
}

export const tasks: TaskRecord[] = [
  {
    assigneeIds: ['marina'],
    dueAt: null,
    favorite: true,
    id: 'task-1',
    kindId: 'api-de-registro',
    priority: 'urgent',
    status: 'in-progress',
    tagIds: [],
    title: 'Concluir o handshake do registro para instalações privadas',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
    subtasks: [
      {
        assigneeIds: ['marina'],
        dueAt: null,
        id: 'task-1-1',
        kindId: 'api-de-registro',
        priority: 'urgent',
        status: 'done',
        tagIds: [],
        title: 'Fechar o formato do payload de licença assinado',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
      {
        assigneeIds: ['jonas'],
        dueAt: null,
        id: 'task-1-2',
        kindId: 'api-de-registro',
        priority: 'high',
        status: 'done',
        tagIds: [],
        title: 'Validar a rotação de assinatura das instalações privadas',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
      {
        assigneeIds: ['emilio'],
        dueAt: null,
        id: 'task-1-3',
        kindId: 'api-de-registro',
        priority: 'urgent',
        status: 'in-progress',
        tagIds: [],
        title: 'Bloquear reenvio de links de instalação expirados',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
      {
        assigneeIds: ['marina'],
        dueAt: null,
        id: 'task-1-4',
        kindId: 'api-de-registro',
        priority: 'medium',
        status: 'in-progress',
        tagIds: [],
        title: 'Documentar o fluxo alternativo para licenças inválidas',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
    ],
  },
  {
    assigneeIds: ['jonas'],
    dueAt: null,
    id: 'task-2',
    kindId: 'acesso-ao-workspace',
    priority: 'urgent',
    status: 'todo',
    tagIds: [],
    title: 'Revisar a invalidação de sessão ao mudar papéis do workspace',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['paulo'],
    dueAt: null,
    id: 'task-3',
    kindId: 'metricas-de-lancamento',
    pinned: true,
    priority: 'urgent',
    status: 'in-progress',
    tagIds: [],
    title: 'Ligar os selos de saúde do projeto à central de lançamento',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
    subtasks: [
      {
        assigneeIds: ['paulo'],
        dueAt: null,
        id: 'task-3-1',
        kindId: 'metricas-de-lancamento',
        priority: 'high',
        status: 'todo',
        tagIds: [],
        title: 'Definir as faixas de saúde por projeto',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
      {
        assigneeIds: ['noemi'],
        dueAt: null,
        id: 'task-3-2',
        kindId: 'metricas-de-lancamento',
        priority: 'medium',
        status: 'in-progress',
        tagIds: [],
        title: 'Desenhar o selo de saúde na central de lançamento',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
    ],
  },
  {
    assigneeIds: ['noemi'],
    dueAt: null,
    id: 'task-4',
    kindId: 'acesso-ao-workspace',
    priority: 'high',
    status: 'todo',
    tagIds: [],
    title: 'Desenhar estados vazios para convites de assento expirando',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
    subtasks: [
      {
        assigneeIds: ['noemi'],
        dueAt: null,
        id: 'task-4-1',
        kindId: 'acesso-ao-workspace',
        priority: 'medium',
        status: 'todo',
        tagIds: [],
        title: 'Escrever o texto do estado vazio de convites',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
    ],
  },
  {
    assigneeIds: ['emilio'],
    dueAt: null,
    id: 'task-5',
    kindId: 'entrega-de-tarefas',
    priority: 'high',
    status: 'in-progress',
    tagIds: [],
    title: 'Adicionar trilha de auditoria às mudanças de status das tarefas',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
    subtasks: [
      {
        assigneeIds: ['emilio'],
        dueAt: null,
        id: 'task-5-1',
        kindId: 'entrega-de-tarefas',
        priority: 'high',
        status: 'done',
        tagIds: [],
        title: 'Registrar o autor de cada mudança de status',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
      {
        assigneeIds: ['jonas'],
        dueAt: null,
        id: 'task-5-2',
        kindId: 'entrega-de-tarefas',
        priority: 'low',
        status: 'in-progress',
        tagIds: [],
        title: 'Expor a trilha de auditoria na API pública',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
    ],
  },
  {
    assigneeIds: ['marina'],
    dueAt: null,
    id: 'task-6',
    kindId: 'faturamento',
    priority: 'medium',
    status: 'in-progress',
    tagIds: [],
    title: 'Migrar as faturas antigas para o novo layout',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['paulo'],
    dueAt: null,
    id: 'task-7',
    kindId: 'faturamento',
    priority: 'medium',
    status: 'todo',
    tagIds: [],
    title: 'Enviar lembrete antes do vencimento do cartão',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['jonas'],
    dueAt: null,
    id: 'task-8',
    kindId: 'api-de-registro',
    priority: 'high',
    status: 'in-progress',
    tagIds: [],
    title: 'Limitar a taxa de chamadas do endpoint de ativação',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['noemi'],
    dueAt: null,
    id: 'task-9',
    kindId: 'metricas-de-lancamento',
    priority: 'low',
    status: 'todo',
    tagIds: [],
    title: 'Exportar o painel de lançamento em CSV',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['emilio'],
    dueAt: null,
    id: 'task-10',
    kindId: 'acesso-ao-workspace',
    priority: 'medium',
    status: 'in-progress',
    tagIds: [],
    title: 'Aceitar login único por domínio verificado',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['marina'],
    dueAt: null,
    id: 'task-11',
    kindId: 'entrega-de-tarefas',
    priority: 'low',
    status: 'todo',
    tagIds: [],
    title: 'Agrupar notificações de tarefas por projeto',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['paulo'],
    dueAt: null,
    id: 'task-12',
    kindId: 'faturamento',
    priority: 'medium',
    status: 'todo',
    tagIds: [],
    title: 'Permitir notas fiscais em lote',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['jonas'],
    dueAt: null,
    id: 'task-13',
    kindId: 'metricas-de-lancamento',
    priority: 'low',
    status: 'todo',
    tagIds: [],
    title: 'Comparar lançamentos por trimestre',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['noemi'],
    dueAt: null,
    id: 'task-14',
    kindId: 'acesso-ao-workspace',
    priority: 'high',
    status: 'todo',
    tagIds: [],
    title: 'Auditar permissões herdadas de grupos',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['emilio'],
    dueAt: null,
    id: 'task-15',
    kindId: 'api-de-registro',
    priority: 'medium',
    status: 'done',
    tagIds: [],
    title: 'Publicar o changelog da versão 2 da API',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['marina'],
    dueAt: null,
    id: 'task-16',
    kindId: 'entrega-de-tarefas',
    priority: 'low',
    status: 'done',
    tagIds: [],
    title: 'Renomear o quadro de entregas',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['ana'],
    dueAt: '2026-11-20',
    id: 'task-301',
    kindId: null,
    overdue: true,
    priority: 'urgent',
    status: 'in-progress',
    tagIds: ['interno'],
    title: 'Organizar a reunião trimestral',
    updatedAt: '2026-11-16T12:00:00.000Z',
    subtasks: [
      {
        assigneeIds: ['ana'],
        dueAt: '2026-11-18',
        id: 'task-301-1',
        kindId: null,
        priority: 'high',
        status: 'done',
        tagIds: [],
        title: 'Reservar a sala de reuniões',
        updatedAt: '2026-11-16T12:00:00.000Z',
      },
      {
        assigneeIds: ['bruno'],
        dueAt: '2026-11-19',
        id: 'task-301-2',
        kindId: null,
        priority: 'medium',
        status: 'todo',
        tagIds: [],
        title: 'Enviar a pauta aos participantes',
        updatedAt: '2026-11-17T12:00:00.000Z',
      },
    ],
  },
  {
    assigneeIds: ['bruno'],
    dueAt: '2026-11-28',
    id: 'task-302',
    kindId: null,
    priority: 'high',
    status: 'todo',
    tagIds: ['financeiro'],
    title: 'Revisar o relatório financeiro de novembro',
    updatedAt: '2026-11-24T12:00:00.000Z',
  },
  {
    assigneeIds: ['carla'],
    dueAt: '2026-12-02',
    id: 'task-303',
    kindId: null,
    priority: 'medium',
    status: 'in-progress',
    tagIds: ['lancamento', 'cliente'],
    title: 'Preparar o anúncio da nova versão',
    updatedAt: '2026-11-25T12:00:00.000Z',
    updatedToday: true,
    subtasks: [
      {
        assigneeIds: ['carla'],
        dueAt: '2026-11-27',
        id: 'task-303-1',
        kindId: null,
        priority: 'medium',
        status: 'in-progress',
        tagIds: [],
        title: 'Escrever o texto da página de lançamento',
        updatedAt: '2026-11-25T12:00:00.000Z',
        updatedToday: true,
      },
      {
        assigneeIds: ['diego'],
        dueAt: '2026-11-30',
        id: 'task-303-2',
        kindId: null,
        priority: 'low',
        status: 'todo',
        tagIds: [],
        title: 'Revisar as capturas de tela',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
      {
        assigneeIds: [],
        dueAt: null,
        id: 'task-303-3',
        kindId: null,
        priority: null,
        status: 'todo',
        tagIds: [],
        title: 'Agendar a publicação',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
    ],
  },
  {
    assigneeIds: ['diego'],
    dueAt: '2026-11-21',
    id: 'task-304',
    kindId: null,
    overdue: true,
    priority: 'urgent',
    status: 'todo',
    tagIds: ['cliente', 'financeiro'],
    title: 'Retornar a ligação do cliente sobre a fatura',
    updatedAt: '2026-11-19T12:00:00.000Z',
  },
  {
    assigneeIds: ['ana'],
    dueAt: '2026-11-14',
    id: 'task-305',
    kindId: null,
    priority: 'low',
    status: 'done',
    tagIds: ['interno'],
    title: 'Atualizar a lista de fornecedores',
    updatedAt: '2026-11-10T12:00:00.000Z',
  },
  {
    assigneeIds: [],
    dueAt: '2026-12-10',
    id: 'task-306',
    kindId: null,
    priority: null,
    status: 'todo',
    tagIds: [],
    title: 'Pesquisar ferramentas de agenda',
    updatedAt: '2026-11-25T18:00:00.000Z',
    updatedToday: true,
  },
  {
    assigneeIds: ['bruno'],
    dueAt: '2026-11-12',
    id: 'task-307',
    kindId: null,
    priority: 'medium',
    status: 'canceled',
    tagIds: ['lancamento'],
    title: 'Gravar o vídeo de demonstração',
    updatedAt: '2026-11-05T12:00:00.000Z',
  },
  {
    assigneeIds: ['carla'],
    dueAt: '2026-12-05',
    id: 'task-308',
    kindId: null,
    priority: 'high',
    status: 'todo',
    tagIds: ['cliente'],
    title: 'Montar a base de respostas do suporte',
    updatedAt: '2026-11-26T12:00:00.000Z',
    subtasks: [
      {
        assigneeIds: ['carla'],
        dueAt: '2026-11-29',
        id: 'task-308-1',
        kindId: null,
        priority: 'high',
        status: 'todo',
        tagIds: [],
        title: 'Levantar as dez perguntas mais frequentes',
        updatedAt: '2026-11-26T12:00:00.000Z',
      },
      {
        assigneeIds: ['ana'],
        dueAt: '2026-12-03',
        id: 'task-308-2',
        kindId: null,
        priority: 'medium',
        status: 'todo',
        tagIds: [],
        title: 'Redigir as respostas',
        updatedAt: '2026-11-25T18:00:00.000Z',
        updatedToday: true,
      },
    ],
  },
  {
    assigneeIds: ['diego'],
    dueAt: '2026-11-26',
    id: 'task-309',
    kindId: null,
    priority: 'low',
    status: 'in-progress',
    tagIds: [],
    title: 'Responder o e-mail da parceria',
    updatedAt: '2026-11-26T12:00:00.000Z',
  },
  {
    assigneeIds: ['bruno'],
    dueAt: '2026-12-01',
    id: 'task-311',
    kindId: null,
    priority: 'high',
    status: 'todo',
    tagIds: [],
    title: 'Entrevistar candidatos',
    updatedAt: '2026-12-01T12:00:00.000Z',
  },
  {
    assigneeIds: ['carla'],
    dueAt: '2026-11-27',
    id: 'task-313',
    kindId: null,
    priority: 'medium',
    status: 'in-progress',
    tagIds: ['financeiro'],
    title: 'Conciliar as despesas do cartão corporativo',
    updatedAt: '2026-11-23T12:00:00.000Z',
  },
  {
    assigneeIds: ['diego'],
    dueAt: '2026-12-15',
    id: 'task-314',
    kindId: null,
    priority: 'urgent',
    status: 'todo',
    tagIds: ['financeiro', 'interno'],
    title: 'Renovar o contrato de internet do escritório',
    updatedAt: '2026-12-01T12:00:00.000Z',
  },
]
