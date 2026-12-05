import {
  propertyLabels,
  statusLabels,
  viewSettingsLabels,
} from '@tc96/ui/lib/vocabulary'
import { defaultDataPriorityLabels } from '../shared/properties/data-priority'
import { defaultTableLoadLabels } from '../shared/table/labels'
import type { ProjectsQueueLabels, ProjectsQueueLabelsOverride } from './types'

export const defaultProjectsQueueLabels: ProjectsQueueLabels = {
  ...defaultTableLoadLabels,
  allOptions: 'Todas',
  clearFilters: viewSettingsLabels.clearFilters,
  clearSort: 'Limpar ordenação',
  collapse: (task) => `Recolher subtarefas de ${task}`,
  columns: {
    actions: 'Ações',
    assignee: propertyLabels.owner,
    priority: propertyLabels.priority,
    project: 'Projeto',
    status: propertyLabels.status,
    task: 'Tarefa',
  },
  columnsMenu: viewSettingsLabels.columns,
  create: 'Nova tarefa',
  display: viewSettingsLabels.display,
  empty: 'Nenhuma tarefa para exibir.',
  errorTitle: 'Não foi possível carregar as tarefas',
  expand: (task) => `Expandir subtarefas de ${task}`,
  filters: viewSettingsLabels.filters,
  filtersTrigger: (label, activeFilters) => `${label} (${activeFilters})`,
  loading: 'Carregando tarefas',
  priorities: defaultDataPriorityLabels,
  reset: 'Redefinir',
  rowActionsFor: (task) => `Ações de ${task}`,
  rowsPerPage: 'Linhas por página',
  search: 'Buscar tarefas',
  settings: 'Configurações',
  showAllColumns: 'Mostrar todas as colunas',
  showSubtasks: 'Mostrar subtarefas',
  sortBy: viewSettingsLabels.sortBy,
  sortOption: (column, direction) =>
    `${column}: ${direction === 'asc' ? 'crescente' : 'decrescente'}`,
  statuses: statusLabels,
  summary: (total, showSubtasks) =>
    `${total} ${total === 1 ? 'tarefa' : 'tarefas'} / Subtarefas ${showSubtasks ? 'ativas' : 'ocultas'}`,
  title: 'Entrega de tarefas',
  toolbar: 'Controles das tarefas',
  views: {
    active: 'Ativas',
    all: 'Todas',
    backlog: statusLabels.backlog,
  },
  viewsLabel: 'Visões das tarefas',
}

export function resolveProjectsQueueLabels(
  labels: ProjectsQueueLabelsOverride | undefined,
): ProjectsQueueLabels {
  return {
    ...defaultProjectsQueueLabels,
    ...labels,
    columns: { ...defaultProjectsQueueLabels.columns, ...labels?.columns },
    priorities: {
      ...defaultProjectsQueueLabels.priorities,
      ...labels?.priorities,
    },
    statuses: { ...defaultProjectsQueueLabels.statuses, ...labels?.statuses },
    views: { ...defaultProjectsQueueLabels.views, ...labels?.views },
  }
}
