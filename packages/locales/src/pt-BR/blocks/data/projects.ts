import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const projectsQueueTexts = {
  labels: {
    columns: {
      task: 'Tarefa',
      status: vocabulary.property.status,
      assignee: vocabulary.property.owner,
      priority: vocabulary.property.priority,
      project: vocabulary.property.project,
    },
    sorts: {
      task: 'Tarefa',
      status: vocabulary.property.status,
      assignee: vocabulary.property.owner,
      priority: vocabulary.property.priority,
      project: vocabulary.property.project,
    },
    filters: {
      priority: vocabulary.property.priority,
      project: vocabulary.property.project,
    },
    options: {
      priority: {
        urgent: vocabulary.priority.urgent,
        high: vocabulary.priority.high,
        medium: vocabulary.priority.medium,
        low: vocabulary.priority.low,
      },
    },
    anyValue: {
      priority: 'Todas',
      project: 'Todas',
    },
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
      backlog: vocabulary.status.backlog,
      todo: vocabulary.status.todo,
      'in-progress': vocabulary.status['in-progress'],
      'in-review': vocabulary.status['in-review'],
      done: vocabulary.status.done,
    },
    title: 'Entrega de tarefas',
    toolbar: 'Controles das tarefas',
    views: {
      all: 'Todas',
      active: 'Ativas',
      backlog: vocabulary.status.backlog,
    },
    viewsLabel: 'Visões das tarefas',
  },
} satisfies TextTree

export const projectsTasksTexts = {
  labels: {
    columns: {
      title: 'Tarefa',
      type: vocabulary.property.type,
      priority: vocabulary.property.priority,
      status: vocabulary.property.status,
      start: vocabulary.property.start,
      due: 'Vencimento',
      assignee: vocabulary.property.owner,
      tags: vocabulary.property.tags,
    },
    sorts: {
      newest: 'Mais recentes',
      due: 'Vencimento',
      priority: vocabulary.property.priority,
    },
    filters: {
      status: vocabulary.property.status,
      assignee: vocabulary.property.owner,
      archived: 'Arquivadas',
      tags: vocabulary.property.tags,
    },
    options: {
      status: {
        todo: vocabulary.status.todo,
        'in-progress': vocabulary.status['in-progress'],
        done: vocabulary.status.done,
        canceled: vocabulary.status.canceled,
      },
      archived: {
        include: 'Incluir arquivadas',
        only: 'Somente arquivadas',
      },
    },
    anyValue: {
      status: 'Todos os status',
      assignee: 'Todos os responsáveis',
      archived: 'Ocultar arquivadas',
    },
    groupings: {
      status: vocabulary.property.status,
      priority: vocabulary.property.priority,
      assignee: vocabulary.property.owner,
    },
    actions: {
      complete: 'Concluídas',
      priority: vocabulary.property.priority,
      type: vocabulary.property.type,
      assignee: vocabulary.property.owner,
      archive: 'Arquivar',
    },
    views: {
      all: 'Todas as tarefas',
    },
  },
  texts: {
    archived: 'Arquivada',
    clearDate: 'Limpar data',
    collapseRecord: 'Recolher subtarefas de {label}',
    create: 'Nova tarefa',
    empty: 'Nenhuma tarefa ainda.',
    emptyColumn: 'Nenhuma tarefa nesta coluna.',
    emptyFiltered: 'Nenhuma tarefa com esses filtros.',
    errorTitle: 'Não foi possível carregar as tarefas',
    expandRecord: 'Expandir subtarefas de {label}',
    loading: 'Carregando tarefas',
    noDue: 'Sem vencimento',
    noGrouping: 'Nenhum',
    noStart: 'Sem início',
    noTags: 'Sem tags',
    priorities: {
      high: vocabulary.priority.high,
      low: vocabulary.priority.low,
      medium: vocabulary.priority.medium,
      none: vocabulary.priority.none,
      urgent: vocabulary.priority.urgent,
    },
    openRecord: 'Abrir detalhes da tarefa: {label}',
    pagination: 'Paginação de tarefas',
    savedViews: {
      create: 'Salvar visualização',
      savedViews: 'Minhas visualizações',
      search: 'Buscar visualizações',
      searchPlaceholder: 'Buscar visualizações...',
      update: 'Atualizar “{label}”',
    },
    search: 'Buscar tarefas',
    selectAll: 'Selecionar todas as tarefas',
    selectedCount: {
      one: '{count} selecionada',
      other: '{count} selecionadas',
    },
    selectionActions: 'Ações das tarefas selecionadas',
    tagPicker: {
      add: 'Adicionar tag',
      count: {
        one: '{count} tag',
        other: '{count} tags',
      },
      empty: 'Nenhuma tag encontrada.',
      loading: 'Carregando tags…',
      remove: 'Remover tag',
    },
    title: 'Tarefas',
    toolbar: 'Controles das tarefas',
    unassigned: 'Sem responsável',
  },
} satisfies TextTree
