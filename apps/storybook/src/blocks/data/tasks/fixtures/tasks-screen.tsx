import {
  RecordDialogTasks1,
  type RecordDialogTasks1Values,
} from '@tc96/blocks/application/record-dialog/tasks/record-dialog-tasks-1'
import {
  Tasks1,
  type Tasks1Props,
  type TasksTask,
  tasksPriorities,
} from '@tc96/blocks/data/tasks/tasks-1'
import { Tasks2 } from '@tc96/blocks/data/tasks/tasks-2'
import {
  type CollectionDefinition,
  initialCollectionState,
} from '@tc96/patterns/collection/core'
import { type ComponentType, useMemo, useRef, useState } from 'react'
import { recordDialogTasks1PtBr } from '../../../../vocabulary/pt-br/blocks/application/record-dialog/tasks/record-dialog-tasks-1.ts'
import { tasks1DefinitionPtBr } from '../../../../vocabulary/pt-br/blocks/data/tasks/tasks-1/tasks-1-definition.ts'
import { tasks2DefinitionPtBr } from '../../../../vocabulary/pt-br/blocks/data/tasks/tasks-2/tasks-2-definition.ts'

type State = ReturnType<
  typeof initialCollectionState<typeof tasks1DefinitionPtBr>
>

interface Action {
  readonly action?: string
  readonly choice?: string
  readonly field?: string
  readonly groupBy?: string
  readonly id?: string
  readonly ids?: readonly string[]
  readonly parentId?: string
  readonly title?: string
  readonly to?: string | null
  readonly type: string
  readonly value?: unknown
  readonly values?: Partial<TasksTask> & { readonly completed?: boolean }
}

type TasksScreenProps = Omit<
  Tasks1Props,
  'definition' | 'pageCount' | 'parts' | 'records' | 'state' | 'total'
> & {
  records: readonly TasksTask[]
}

interface TasksBlock {
  block: ComponentType<Tasks1Props>
  definition: CollectionDefinition
}

const rankOf = (priority: TasksTask['priority']) =>
  priority === null ? tasksPriorities.length : tasksPriorities.indexOf(priority)

const compare: Record<string, (a: TasksTask, b: TasksTask) => number> = {
  due: (a, b) => (a.dueAt ?? '9999').localeCompare(b.dueAt ?? '9999'),
  kind: (a, b) => (a.kindId ?? '~').localeCompare(b.kindId ?? '~'),
  priority: (a, b) => rankOf(a.priority) - rankOf(b.priority),
  title: (a, b) => a.title.localeCompare(b.title, 'pt-BR'),
  updated: (a, b) => a.updatedAt.localeCompare(b.updatedAt),
}

const groupKey: Record<string, (task: TasksTask) => string> = {
  kind: (task) => task.kindId ?? 'none',
  priority: (task) => task.priority ?? 'none',
  status: (task) => task.status,
}

const matches = (
  value: string | readonly string[] | undefined,
  candidates: readonly string[],
) => {
  if (value === undefined || value.length === 0) return true
  const wanted = typeof value === 'string' ? [value] : value
  return wanted.some((id) => candidates.includes(id))
}

function project(
  records: readonly TasksTask[],
  state: State,
  fallbackPageSize: number | undefined,
) {
  const { filters, groupBy, layout, page, sort } = state
  const pageSize = state.pageSize ?? fallbackPageSize ?? null
  const filtered = records.filter(
    (task) =>
      matches(filters.status, [task.status]) &&
      matches(filters.priority, [task.priority ?? 'none']) &&
      matches(filters.assignee, task.assigneeIds) &&
      matches(filters.kind, [task.kindId ?? 'none']),
  )
  const sorted = sort
    ? [...filtered].sort(
        (a, b) =>
          (compare[sort.id]?.(a, b) ?? 0) * (sort.direction === 'asc' ? 1 : -1),
      )
    : filtered
  const grouping = groupBy === null ? undefined : groupKey[groupBy]
  const grouped = grouping
    ? [...sorted].sort((a, b) => grouping(a).localeCompare(grouping(b)))
    : sorted
  if (layout === 'kanban' || pageSize === null) {
    return { page: grouped, pageCount: 1, total: grouped.length }
  }
  const start = (page - 1) * pageSize
  return {
    page: grouped.slice(start, start + pageSize),
    pageCount: Math.max(1, Math.ceil(grouped.length / pageSize)),
    total: grouped.length,
  }
}

const updateTask = (
  records: readonly TasksTask[],
  ids: readonly string[],
  patch: (task: TasksTask) => TasksTask,
): TasksTask[] =>
  records.map((task) => {
    const next = ids.includes(task.id) ? patch(task) : task
    return next.subtasks
      ? { ...next, subtasks: updateTask(next.subtasks, ids, patch) }
      : next
  })

const removeTasks = (
  records: readonly TasksTask[],
  ids: readonly string[],
): TasksTask[] =>
  records
    .filter((task) => !ids.includes(task.id))
    .map((task) =>
      task.subtasks
        ? { ...task, subtasks: removeTasks(task.subtasks, ids) }
        : task,
    )

const orNull = (choice: string | undefined) =>
  choice === undefined || choice === 'none' ? null : choice

const subtaskOf = (parent: TasksTask, action: Action): TasksTask => {
  const { completed, subtasks: _, ...values } = action.values ?? {}
  return {
    ...parent,
    ...values,
    id: `${parent.id}-${(parent.subtasks?.length ?? 0) + 1}`,
    status: completed ? 'done' : (values.status ?? parent.status),
    subtasks: undefined,
    title: action.title ?? '',
    updatedAt: new Date().toISOString(),
  }
}

const taskOf = (id: string, values: RecordDialogTasks1Values): TasksTask => ({
  assigneeIds: [...values.assigneeIds],
  creatorId: null,
  dueAt: values.dueAt,
  id,
  kindId: values.kindId,
  priority: values.priority,
  status: values.status ?? 'todo',
  tagIds: [...values.tagIds],
  title: values.title,
  updatedAt: new Date().toISOString(),
})

function apply(records: readonly TasksTask[], action: Action): TasksTask[] {
  const id = action.id ?? ''
  switch (action.type) {
    case 'createSubRecord':
      return updateTask(records, [action.parentId ?? ''], (parent) => ({
        ...parent,
        subtasks: [...(parent.subtasks ?? []), subtaskOf(parent, action)],
      }))
    case 'edit':
      return updateTask(records, [id], (task) => ({
        ...task,
        [action.field ?? '']: action.value,
      }))
    case 'move': {
      const field = action.groupBy === 'kind' ? 'kindId' : action.groupBy
      return updateTask(records, [id], (task) => ({
        ...task,
        [field ?? '']: action.to,
      }))
    }
    case 'run': {
      const { choice } = action
      const ids = action.ids ?? []
      switch (action.action) {
        case 'complete':
          return updateTask(records, ids, (task) => ({
            ...task,
            status: 'done',
          }))
        case 'delete':
          return removeTasks(records, ids)
        case 'assignees':
          return updateTask(records, ids, (task) => ({
            ...task,
            assigneeIds: choice && choice !== 'none' ? [choice] : [],
          }))
        case 'kind':
          return updateTask(records, ids, (task) => ({
            ...task,
            kindId: orNull(choice),
          }))
        case 'priority':
          return updateTask(records, ids, (task) => ({
            ...task,
            priority: orNull(choice) as TasksTask['priority'],
          }))
        case 'status':
          return updateTask(records, ids, (task) => ({
            ...task,
            status: (choice ?? task.status) as TasksTask['status'],
          }))
      }
      return [...records]
    }
    default:
      return [...records]
  }
}

export const Tasks1Screen = (props: TasksScreenProps) => (
  <TasksScreen
    locale="pt-BR"
    {...props}
    block={Tasks1}
    definition={tasks1DefinitionPtBr}
  />
)

export const Tasks2Screen = (props: TasksScreenProps) => (
  <TasksScreen
    locale="pt-BR"
    {...props}
    block={Tasks2 as unknown as TasksBlock['block']}
    definition={tasks2DefinitionPtBr}
  />
)

function TasksScreen({
  block: Block,
  defaultState,
  definition,
  onAction,
  onStateChange,
  records: initialRecords,
  ...rest
}: TasksScreenProps & TasksBlock) {
  const [records, setRecords] = useState(initialRecords)
  const [creating, setCreating] = useState(false)
  const nextId = useRef(1)
  const [state, setState] = useState<State>(
    () =>
      ({
        ...initialCollectionState(definition as never),
        ...defaultState,
      }) as State,
  )
  const shown = useMemo(
    () => project(records, state, rest.pageSize),
    [records, state, rest.pageSize],
  )
  return (
    <>
      <Block
        {...rest}
        defaultState={defaultState}
        definition={definition as typeof tasks1DefinitionPtBr}
        onAction={(action) => {
          const { option, type } = action as Action & { option?: string }
          if (type === 'create' && (option === undefined || option === 'task'))
            setCreating(true)
          setRecords((current) => apply(current, action as Action))
          onAction?.(action)
        }}
        onStateChange={(next, change) => {
          setState(next as State)
          onStateChange?.(next, change)
        }}
        pageCount={shown.pageCount}
        records={shown.page}
        total={shown.total}
      />
      <RecordDialogTasks1
        {...recordDialogTasks1PtBr}
        locale="pt-BR"
        defaultValues={{ status: 'todo', visibility: 'workspace' }}
        onCreate={(values) => {
          const id = `nova-${nextId.current++}`
          setRecords((current) => [taskOf(id, values), ...current])
        }}
        onOpenChange={setCreating}
        open={creating}
        options={{
          assigneeIds: (rest.catalogs?.people ?? []).map((person) => ({
            imageUrl: person.imageUrl,
            label: person.label,
            value: person.id,
          })),
          kindId: (rest.catalogs?.kinds ?? []).map((kind) => ({
            label: kind.label,
            value: kind.id,
          })),
          tagIds: (rest.tags ?? []).map((tag) => ({
            label: tag.label,
            tone: tag.tone,
            value: tag.id,
          })),
        }}
      />
    </>
  )
}
