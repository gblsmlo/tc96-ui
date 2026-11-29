import { Tasks5, tasksTableModes } from '@tc96/ui/blocks/data/tasks/tasks-5'
import { useMemo } from 'react'
import { createOptions } from '../fixtures/tasks-5.ts'
import { tasksLabelsPtBR } from '../fixtures/tasks-labels.ts'
import { kinds, now, people, tags, tasks } from '../fixtures/tasks-shared.ts'
import {
  type TasksStoryCallbacks,
  useTasksStory,
  withTasksModes,
} from '../tasks-story.ts'
import type { Tasks5Controls } from './tasks-5-controls.ts'

export interface ComposedTasks5Props
  extends Tasks5Controls,
    TasksStoryCallbacks {
  error?: boolean
  onCreate?: (optionId?: string) => void
  pending?: boolean
}

const noop = () => undefined

export const ComposedTasks5 = ({
  create,
  error = false,
  headerActions,
  onCreate,
  pending = false,
  title,
  ...controls
}: Readonly<ComposedTasks5Props>) => {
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
    <Tasks5
      {...withTasksModes(tasksTableModes, props)}
      createOptions={createOptions}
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
