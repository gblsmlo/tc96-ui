import {
  priorityLabels,
  propertyLabels,
  statusLabels,
  viewSettingsLabels,
} from '@tc96/ui/lib/vocabulary'
import {
  defaultDataCollectionLoadLabels,
  defaultDataCollectionModeLabels,
  defaultDataCollectionSavedViewLabels,
} from '../shared/collection/labels'
import { defaultDataPriorityLabels } from '../shared/properties/data-priority'
import type { ProjectsTasksLabels, ProjectsTasksLabelsOverride } from './types'

export const defaultProjectsTasksLabels: ProjectsTasksLabels = {
  ...defaultDataCollectionLoadLabels,
  allAssignees: 'Todos os responsáveis',
  allStatuses: 'Todos os status',
  allTasks: 'Todas as tarefas',
  archive: 'Arquivar',
  archived: 'Arquivada',
  archivedFilter: 'Arquivadas',
  archivedOptions: {
    exclude: 'Ocultar arquivadas',
    include: 'Incluir arquivadas',
    only: 'Somente arquivadas',
  },
  clearDate: 'Limpar data',
  clearFilters: viewSettingsLabels.clearFilters,
  clearSelection: 'Limpar seleção',
  collapse: (title) => `Recolher subtarefas de ${title}`,
  columns: {
    assignee: propertyLabels.owner,
    due: 'Vencimento',
    priority: propertyLabels.priority,
    start: 'Início',
    status: propertyLabels.status,
    tags: propertyLabels.tags,
    title: 'Tarefa',
    type: 'Tipo',
  },
  complete: 'Concluídas',
  create: 'Nova tarefa',
  display: viewSettingsLabels.display,
  empty: 'Nenhuma tarefa ainda.',
  emptyColumn: 'Nenhuma tarefa nesta coluna.',
  errorTitle: 'Não foi possível carregar as tarefas',
  expand: (title) => `Expandir subtarefas de ${title}`,
  filterCount: (label, count) => `${label} (${count})`,
  filters: viewSettingsLabels.filters,
  groupBy: viewSettingsLabels.groupBy,
  grouping: viewSettingsLabels.groupBy,
  groupings: {
    assignee: propertyLabels.owner,
    none: 'Nenhum',
    priority: propertyLabels.priority,
    status: propertyLabels.status,
  },
  groupToggle: (group, collapsed) =>
    collapsed ? `Expandir ${group}` : `Recolher ${group}`,
  loading: 'Carregando tarefas',
  modes: defaultDataCollectionModeLabels,
  moreOptions: 'Mais opções',
  noDue: 'Sem vencimento',
  noPriority: priorityLabels.none,
  noResult: 'Nenhuma tarefa com esses filtros.',
  noStart: 'Sem início',
  noTags: 'Sem tags',
  tagPicker: {
    add: 'Adicionar tag',
    count: (count) => `${count} ${count === 1 ? 'tag' : 'tags'}`,
    empty: 'Nenhuma tag encontrada.',
    loading: 'Carregando tags…',
    remove: 'Remover tag',
  },
  openTask: (title) => `Abrir detalhes da tarefa: ${title}`,
  pageRange: (first, last, total) =>
    total === 0 ? '0 de 0' : `${first}–${last} de ${total}`,
  pagination: 'Paginação de tarefas',
  paginationButtons: {
    first: 'Primeira página',
    last: 'Última página',
    next: 'Próxima página',
    previous: 'Página anterior',
  },
  priorities: defaultDataPriorityLabels,
  savedViews: defaultDataCollectionSavedViewLabels,
  reset: 'Redefinir',
  savePreference: viewSettingsLabels.savePreference,
  search: 'Buscar tarefas',
  selectAll: 'Selecionar todas as tarefas',
  selectedCount: (count) =>
    `${count} ${count === 1 ? 'selecionada' : 'selecionadas'}`,
  selectionActions: 'Ações das tarefas selecionadas',
  selectTask: (title) => `Selecionar ${title}`,
  sort: 'Ordenar',
  sortBy: viewSettingsLabels.sortBy,
  sorts: {
    due: 'Vencimento',
    newest: 'Mais recentes',
    priority: propertyLabels.priority,
  },
  statuses: statusLabels,
  title: 'Tarefas',
  toolbar: 'Controles das tarefas',
  unassigned: 'Sem responsável',
  viewList: 'Visualizações',
}

export function resolveProjectsTasksLabels(
  labels: ProjectsTasksLabelsOverride | undefined,
): ProjectsTasksLabels {
  const base = defaultProjectsTasksLabels
  return {
    ...base,
    ...labels,
    archivedOptions: { ...base.archivedOptions, ...labels?.archivedOptions },
    columns: { ...base.columns, ...labels?.columns },
    groupings: { ...base.groupings, ...labels?.groupings },
    modes: { ...base.modes, ...labels?.modes },
    paginationButtons: {
      ...base.paginationButtons,
      ...labels?.paginationButtons,
    },
    priorities: { ...base.priorities, ...labels?.priorities },
    savedViews: { ...base.savedViews, ...labels?.savedViews },
    sorts: { ...base.sorts, ...labels?.sorts },
    tagPicker: { ...base.tagPicker, ...labels?.tagPicker },
    statuses: { ...base.statuses, ...labels?.statuses },
  }
}
