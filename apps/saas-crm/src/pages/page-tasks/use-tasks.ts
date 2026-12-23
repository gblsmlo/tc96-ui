import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { type Tasks1Props } from '@tc96/blocks/data/tasks/tasks-1'
import { initialCollectionState } from '@tc96/ui/web'
import { useState } from 'react'
import {
  changeTasks,
  createTask,
  deleteTasks,
  taskCatalogsQuery,
  tasksKey,
  tasksQuery,
} from '../../api/tasks.ts'
import { tasks1DefinitionPtBr } from '../../texts/tasks-1-definition.ts'

export const initialTasksState = initialCollectionState(tasks1DefinitionPtBr)

type TasksAction = Parameters<NonNullable<Tasks1Props['onAction']>>[0]

const orNull = (choice: string | undefined) =>
  choice === undefined || choice === 'none' ? null : choice

function valuesOfRun(action: string, choice: string | undefined) {
  switch (action) {
    case 'complete':
      return { status: 'done' }
    case 'assignees':
      return { assigneeIds: choice && choice !== 'none' ? [choice] : [] }
    case 'kind':
      return { kindId: orNull(choice) }
    case 'priority':
      return { priority: orNull(choice) }
    default:
      return { status: choice }
  }
}

export function useTasks({ onCreate }: { onCreate: () => void }) {
  const queryClient = useQueryClient()
  const [state, setState] = useState(initialTasksState)
  const tasks = useQuery(tasksQuery(state))
  const catalogs = useQuery(taskCatalogsQuery)

  const write = {
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: [...tasksKey, 'list'] }),
  }
  const create = useMutation({ ...write, mutationFn: createTask })
  const change = useMutation({ ...write, mutationFn: changeTasks })
  const remove = useMutation({ ...write, mutationFn: deleteTasks })

  const onAction = (action: TasksAction) => {
    switch (action.type) {
      case 'create':
        return onCreate()
      case 'retry':
        return void tasks.refetch()
      case 'edit':
        return change.mutate({
          ids: [action.id],
          values: { [action.field]: action.value },
        })
      case 'move':
        return change.mutate({
          ids: [action.id],
          values: {
            [action.groupBy === 'kind' ? 'kindId' : action.groupBy]: action.to,
          },
        })
      case 'run':
        if (action.action === 'delete') return remove.mutate(action.ids)
        return change.mutate({
          ids: action.ids,
          values: valuesOfRun(action.action, action.choice) as never,
        })
    }
  }

  return {
    catalogs: catalogs.data,
    create: create.mutateAsync,
    error: tasks.isError && !tasks.isFetching,
    onAction,
    onStateChange: setState,
    page: tasks.data,
    pending: tasks.isPending || tasks.isPlaceholderData,
    state,
    writeFailed: change.isError || remove.isError,
  }
}
