import type { Decorator } from '@storybook/react-vite'
import type { CollectionRecords, ListViewProps } from '@tc96/patterns'
import { initialTasks } from '../collection/fixtures/tasks'

export const listViewControls = {
  include: [
    'separated',
    'loading',
    'loadingCount',
  ] satisfies (keyof ListViewProps<unknown>)[],
}

export const ListViewCanvas: Decorator = (Story) => (
  <div className="w-5xl max-w-full min-w-0 p-4">
    <Story />
  </div>
)

export const tasksWithoutInProgress = initialTasks.filter(
  (task) => task.status !== 'in-progress',
)

export interface SubTask {
  assignee: string
  id: string
  subtasks?: readonly SubTask[]
  title: string
}

const subTaskRecords: readonly SubTask[] = [
  {
    assignee: 'Ana Lima',
    id: 't1',
    subtasks: [
      { assignee: 'Rui Matos', id: 't1-1', title: 'Revisar textos' },
      { assignee: 'Ana Lima', id: 't1-2', title: 'Publicar páginas' },
    ],
    title: 'Lançar o site',
  },
  { assignee: 'Paulo Reis', id: 't2', title: 'Fechar o orçamento' },
  {
    assignee: 'Marina Costa',
    id: 't3',
    subtasks: [
      { assignee: 'Marina Costa', id: 't3-1', title: 'Listar fornecedores' },
    ],
    title: 'Trocar o fornecedor',
  },
]

export const subTaskCollection: CollectionRecords<SubTask> = {
  getKey: (record) => record.id,
  getLabel: (record) => record.title,
  groupings: [],
  records: subTaskRecords,
}
