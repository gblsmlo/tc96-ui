import { Tasks2, tasksTableModes } from '@tc96/ui/blocks/data/tasks/tasks-2'
import { useMemo } from 'react'
import { tasksLabelsPtBR } from '../fixtures/tasks-labels.ts'
import { kinds, now, people, tags, tasks } from '../fixtures/tasks-shared.ts'
import {
  type TasksStoryCallbacks,
  useTasksStory,
  withTasksModes,
} from '../tasks-story.ts'
import type { Tasks2Controls } from './tasks-2-controls.ts'

export interface ComposedTasks2Props
  extends Tasks2Controls,
    TasksStoryCallbacks {
  error?: boolean
  onCreate?: () => void
  pending?: boolean
}

const noop = () => undefined

export const ComposedTasks2 = ({
  create,
  error = false,
  headerActions,
  onCreate,
  pending = false,
  title,
  ...controls
}: Readonly<ComposedTasks2Props>) => {
  const { matching, props } = useTasksStory({ ...controls, tasks })
  const labels = useMemo(
    () => ({
      ...tasksLabelsPtBR,
      create,
      description:
        'Acompanhe prazos, prioridades e responsáveis de cada tarefa.',
      title,
    }),
    [create, title],
  )

  return (
    <Tasks2
      {...withTasksModes(tasksTableModes, props)}
      error={error}
      kinds={kinds}
      labels={labels}
      now={now}
      onCreate={headerActions ? (onCreate ?? noop) : undefined}
      pending={pending}
      people={people}
      tags={tags}
      tasks={matching}
    />
  )
}
