import { collectionType, defineCollection } from '@tc96/patterns'

interface SubRecordTask {
  readonly assignee: string
  readonly done: boolean
  readonly id: string
  readonly subtasks?: readonly SubRecordTask[]
  readonly title: string
}

export const assignees = ['Ana Lima', 'Marina Costa', 'Paulo Reis', 'Rui Matos']

export const tasksView = defineCollection({
  columns: [
    { grow: true, id: 'title', size: 320 },
    { id: 'assignee', size: 180 },
  ],
  defaults: { layout: 'datatable' },
  edits: ['assignee'],
  groupings: {
    assignee: { field: 'assignee', options: assignees },
  },
  key: 'tasks',
  labels: {
    columns: { assignee: 'Responsável', title: 'Tarefa' },
    groupings: { assignee: 'Responsável' },
  },
  layouts: {
    datagrid: true,
    datatable: true,
    kanban: { groupBy: 'assignee' },
    list: true,
  },
  record: {
    key: 'id',
    label: 'title',
    subRecords: {
      completed: 'done',
      create: { fields: [{ id: 'assignee' }] },
      field: 'subtasks',
      hideable: true,
    },
    type: collectionType<SubRecordTask>(),
  },
  selection: true,
  texts: {
    expandRecord: 'Expandir subtarefas de {label}',
    collapseRecord: 'Recolher subtarefas de {label}',
    addSubRecord: 'Adicionar subtarefa',
    createSubRecord: 'Criar subtarefa',
    newSubRecord: 'Nova subtarefa',
    showSubRecords: 'Mostrar subtarefas',
    subRecordTitle: 'Título da subtarefa',
    subRecordsOf: 'Subtarefas de {label}',
    title: 'Fila de tarefas',
    viewSubRecords: 'Ver subtarefas',
  },
})

export const taskRows: readonly SubRecordTask[] = [
  {
    assignee: 'Ana Lima',
    done: false,
    id: 't1',
    subtasks: [
      {
        assignee: 'Rui Matos',
        done: true,
        id: 't1-1',
        title: 'Revisar textos',
      },
      {
        assignee: 'Ana Lima',
        done: false,
        id: 't1-2',
        title: 'Publicar páginas',
      },
    ],
    title: 'Lançar o site',
  },
  {
    assignee: 'Paulo Reis',
    done: false,
    id: 't2',
    title: 'Fechar o orçamento',
  },
  {
    assignee: 'Marina Costa',
    done: false,
    id: 't3',
    subtasks: [
      {
        assignee: 'Marina Costa',
        done: false,
        id: 't3-1',
        title: 'Listar fornecedores',
      },
    ],
    title: 'Trocar o fornecedor',
  },
]
