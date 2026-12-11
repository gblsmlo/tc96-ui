import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { projectsPriorities, projectsQueueSorts } from './options'
import type { ProjectsQueueTask, ProjectsQueueView } from './types'

export const projectsQueueView = defineCollectionView({
  key: 'projects-queue',
  record: {
    type: collectionViewType<ProjectsQueueTask>(),
    key: 'id',
    label: 'title',
    subRecords: { field: 'subtasks', hideable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'task', size: 420, loading: 'title' },
    { id: 'status', size: 150, hideable: true, loading: 'badge' },
    { id: 'assignee', size: 180, hideable: true, loading: 'avatar' },
    { id: 'priority', size: 130, hideable: true, loading: 'badge' },
    { id: 'project', size: 170, hideable: true, loading: 'badge' },
  ],
  sorts: projectsQueueSorts,
  filters: {
    priority: { options: projectsPriorities, icon: 'priority' },
    project: { options: 'projects', icon: 'project' },
  },
  events: {
    search: collectionViewType<string>(),
    view: collectionViewType<ProjectsQueueView>(),
  },
  create: {},
  pagination: true,
  pageSizes: [5, 10, 20],
  defaults: { pageSize: 5, showSubRecords: true },
  labels: {
    columns: {
      task: 'Tarefa',
      status: 'Status',
      assignee: 'Responsável',
      priority: 'Prioridade',
      project: 'Projeto',
    },
    sorts: {
      task: 'Tarefa',
      status: 'Status',
      assignee: 'Responsável',
      priority: 'Prioridade',
      project: 'Projeto',
    },
    filters: { priority: 'Prioridade', project: 'Projeto' },
    options: {
      priority: {
        urgent: 'Urgente',
        high: 'Alta',
        medium: 'Média',
        low: 'Baixa',
      },
    },
    anyValue: { priority: 'Todas', project: 'Todas' },
  },
  texts: {
    collapseRecord: 'Recolher subtarefas de {label}',
    create: 'Nova tarefa',
    display: 'Configurações',
    empty: 'Nenhuma tarefa para exibir.',
    emptyFiltered: 'Nenhuma tarefa para exibir.',
    errorTitle: 'Não foi possível carregar as tarefas',
    expandRecord: 'Expandir subtarefas de {label}',
    loading: 'Carregando tarefas',
    organizeBy: 'Exibição',
    pagination: 'Paginação da tabela',
    search: 'Buscar tarefas',
    showAllColumns: 'Mostrar todas as colunas',
    showSubRecords: 'Mostrar subtarefas',
    statuses: {
      backlog: 'Backlog',
      todo: 'A fazer',
      'in-progress': 'Em andamento',
      'in-review': 'Em revisão',
      done: 'Concluído',
    },
    title: 'Entrega de tarefas',
    toolbar: 'Controles das tarefas',
    views: { all: 'Todas', active: 'Ativas', backlog: 'Backlog' },
    viewsLabel: 'Visões das tarefas',
  },
})
