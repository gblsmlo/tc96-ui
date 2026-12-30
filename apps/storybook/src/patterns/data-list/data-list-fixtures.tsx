import type { Decorator } from '@storybook/react-vite'
import type {
  CollectionRecords,
  DataListColumn,
  DataListHeaderSelectProps,
  DataListProps,
  DataListSortDirection,
} from '@tc96/patterns'
import { useMemo, useState } from 'react'
import { propertyLabels } from '../../config/vocabulary.ts'
import {
  comparePriority,
  compareStatus,
  dueOf,
  type TaskChange,
} from '../collection/fixtures/task-fields'
import {
  initialTasks,
  peopleById,
  type Task,
} from '../collection/fixtures/tasks'

export const dataListControls = {
  include: [
    'enableColumnResizing',
    'separated',
    'loading',
    'loadingCount',
  ] satisfies (keyof DataListProps<unknown>)[],
}

export const dataListPtBr = {
  getResizeLabel: (columnLabel: string) =>
    `Redimensionar coluna ${columnLabel}`,
  loadingLabel: 'Carregando tarefa',
}

export const taskColumnWidths = {
  assignee: 'w-40',
  due: 'w-32',
  estimate: 'w-28',
  priority: 'w-32',
  status: 'w-36',
} as const

export const taskLoadingAnatomy = {
  fields: (['status', 'priority', 'assignee', 'due', 'estimate'] as const).map(
    (columnId) => ({ className: taskColumnWidths[columnId], columnId }),
  ),
  lines: 1,
  media: 'checkbox',
} as const

const nameOf = (task: Task) => peopleById.get(task.assigneeId)?.name ?? ''

const compareBy = {
  assignee: (a: Task, b: Task) => nameOf(a).localeCompare(nameOf(b), 'pt-BR'),
  due: (a: Task, b: Task) => dueOf(a).localeCompare(dueOf(b)),
  estimate: (a: Task, b: Task) => a.estimate - b.estimate,
  priority: comparePriority,
  status: compareStatus,
  title: (a: Task, b: Task) => a.title.localeCompare(b.title, 'pt-BR'),
}

type TaskSort = {
  direction: DataListSortDirection
  id: keyof typeof compareBy
}

/** The tasks of a story, with the change of one of them, the rows it marks and the sort its header asks for. */
export function useTaskList(
  records: readonly Task[],
  initialSelected: readonly string[] = [],
) {
  const [tasks, setTasks] = useState(records)
  const [sort, setSort] = useState<TaskSort | null>(null)
  const [selected, setSelected] = useState<ReadonlySet<string>>(
    () => new Set(initialSelected),
  )
  const change = (id: string, next: TaskChange) =>
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, ...next } : task)),
    )
  const select = (id: string, checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
  const sorted = useMemo(() => {
    if (sort === null) return tasks
    const factor = sort.direction === 'asc' ? 1 : -1
    return [...tasks].sort((a, b) => compareBy[sort.id](a, b) * factor)
  }, [sort, tasks])
  const sortable = (id: TaskSort['id'], label: string) => ({
    always: true,
    id,
    label,
    onSort: () =>
      setSort((current) => ({
        direction:
          current?.id === id && current.direction === 'asc' ? 'desc' : 'asc',
        id,
      })),
    sortDirection: sort?.id === id ? sort.direction : null,
  })
  const field = (id: keyof typeof taskColumnWidths, label: string) => ({
    ...sortable(id, label),
    className: taskColumnWidths[id],
  })
  const columns: readonly DataListColumn[] = [
    sortable('title', 'Tarefa'),
    field('status', propertyLabels.status),
    field('priority', propertyLabels.priority),
    field('assignee', propertyLabels.owner),
    field('due', propertyLabels.dueDate),
    field('estimate', 'Estimativa'),
  ]
  const allSelected = tasks.length > 0 && selected.size === tasks.length
  const selection: DataListHeaderSelectProps = {
    'aria-label': 'Selecionar todas as tarefas',
    checked: allSelected,
    indeterminate: selected.size > 0 && !allSelected,
    onCheckedChange: (checked) =>
      setSelected(new Set(checked ? tasks.map((task) => task.id) : [])),
  }
  return { change, columns, select, selected, selection, tasks: sorted }
}

export const DataListCanvas: Decorator = (Story) => (
  <div className="w-[calc(100vw-2rem)] max-w-[1280px] p-4">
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
