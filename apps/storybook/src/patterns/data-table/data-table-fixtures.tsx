import type { Decorator } from '@storybook/react-vite'
import type { DataTableProps } from '@tc96/patterns'
import type { Task } from '../collection/fixtures/tasks'

export const TASK_PAGE_SIZE = 5

export interface QueueTask {
  id: string
  status: string
  subtasks?: QueueTask[]
  title: string
}

export const queue: QueueTask[] = [
  {
    id: 'T-1',
    status: 'Em andamento',
    subtasks: [
      { id: 'T-1a', status: 'Concluída', title: 'Revisar o contrato' },
      { id: 'T-1b', status: 'A fazer', title: 'Coletar as assinaturas' },
    ],
    title: 'Fechar o contrato de Atlas',
  },
  { id: 'T-2', status: 'A fazer', title: 'Atualizar o painel de renovações' },
  {
    id: 'T-3',
    status: 'A fazer',
    subtasks: [{ id: 'T-3a', status: 'A fazer', title: 'Mapear os riscos' }],
    title: 'Planejar o trimestre',
  },
  { id: 'T-4', status: 'Concluída', title: 'Enviar o resumo semanal' },
]

export const subtasksOf = (task: QueueTask) => task.subtasks

export const dataTableControls = {
  include: [
    'bordered',
    'density',
    'emptyMessage',
    'loading',
    'loadingCount',
  ] satisfies (keyof DataTableProps<Task>)[],
}

export const DataTableCanvas: Decorator = (Story) => (
  <div className="w-[calc(100vw-2rem)] max-w-[1280px] p-4">
    <Story />
  </div>
)
