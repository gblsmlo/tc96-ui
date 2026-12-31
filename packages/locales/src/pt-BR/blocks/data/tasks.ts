import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const tasks1Texts = {
  labels: {
    columns: {
      assignees: vocabulary.property.assignees,
      due: vocabulary.property.dueDate,
      status: vocabulary.property.status,
      kind: vocabulary.property.project,
      priority: vocabulary.property.priority,
      tags: vocabulary.property.tags,
      title: 'Tarefa',
      updated: 'Atualizada',
    },
    sorts: {
      due: vocabulary.property.dueDate,
      updated: 'Atualização',
      priority: vocabulary.property.priority,
      title: 'Título',
      kind: vocabulary.property.project,
    },
    filters: {
      status: vocabulary.property.status,
      priority: vocabulary.property.priority,
      assignee: vocabulary.property.owner,
      kind: vocabulary.property.project,
    },
    options: {
      status: {
        todo: vocabulary.status.todo,
        'in-progress': vocabulary.status['in-progress'],
        done: vocabulary.status.done,
        canceled: vocabulary.status.canceled,
      },
      priority: {
        high: vocabulary.priority.high,
        low: vocabulary.priority.low,
        medium: vocabulary.priority.medium,
        none: vocabulary.priority.none,
        urgent: vocabulary.priority.urgent,
      },
    },
    anyValue: {
      status: 'Todos',
      priority: 'Todas',
      assignee: 'Todos',
      kind: 'Todos',
    },
    groupings: {
      priority: vocabulary.property.priority,
      status: vocabulary.property.status,
      kind: vocabulary.property.project,
    },
    actions: {
      complete: 'Concluir',
      status: vocabulary.property.status,
      priority: vocabulary.property.priority,
      kind: vocabulary.property.project,
      assignees: vocabulary.property.assignees,
      delete: 'Excluir',
    },
    views: {
      all: 'Todas as tarefas',
    },
    create: {
      task: 'Tarefa',
    },
  },
  texts: {
    addSubRecord: 'Adicionar subtarefa',
    clearDate: 'Limpar data',
    collapseRecord: 'Recolher subtarefas de {label}',
    create: 'Nova tarefa',
    createSubRecord: 'Criar subtarefa',
    createSubRecordOne: 'Selecione uma só tarefa',
    display: 'Visualização',
    empty: 'Nenhuma tarefa ainda.',
    emptyColumn: 'Nenhuma tarefa nesta coluna.',
    emptyFiltered: 'Nenhuma tarefa com esses filtros.',
    errorTitle: 'Não foi possível carregar as tarefas',
    expandRecord: 'Expandir subtarefas de {label}',
    loading: 'Carregando tarefas',
    newSubRecord: 'Nova subtarefa',
    noDue: 'Sem prazo',
    noKind: 'Sem projeto',
    openRecord: 'Abrir tarefa: {label}',
    pagination: 'Paginação de tarefas',
    peoplePicker: {
      add: 'Adicionar responsável',
      count: {
        one: '{count} responsável',
        other: '{count} responsáveis',
      },
      empty: 'Nenhuma pessoa encontrada.',
      loading: 'Carregando pessoas…',
      remove: 'Remover',
    },
    selectAll: 'Selecionar todas as tarefas',
    selectedCount: {
      one: '{count} tarefa selecionada',
      other: '{count} tarefas selecionadas',
    },
    selectionActions: 'Ações das tarefas selecionadas',
    showAllColumns: 'Mostrar todas as colunas',
    showSubRecords: 'Mostrar subtarefas',
    subRecordDescription: 'Adicionar descrição…',
    subRecordTitle: 'Título da subtarefa',
    subRecordsOf: 'Subtarefas de {label}',
    tagPicker: {
      add: 'Adicionar tag',
      count: {
        one: '{count} Tag',
        other: '{count} Tags',
      },
      empty: 'Nenhuma tag encontrada.',
      loading: 'Carregando tags…',
      remove: 'Remover tag',
    },
    title: 'Todas as tarefas',
    toolbar: 'Controles das tarefas',
    unassigned: 'Sem responsável',
    viewList: 'Visões',
    viewSubRecords: 'Ver subtarefas',
    visibleColumns: 'Colunas exibidas',
  },
} satisfies TextTree

export const tasks2Texts = tasks1Texts
