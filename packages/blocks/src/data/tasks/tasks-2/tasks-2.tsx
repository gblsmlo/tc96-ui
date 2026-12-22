'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import {
  type TasksBlockProps,
  useTasksCollectionProps,
} from '../shared/use-tasks-collection-props'
import { tasks2Definition } from './tasks-2-definition'
import { tasks2Parts } from './tasks-2-parts'

export type Tasks2Props<
  D extends CollectionDefinition = typeof tasks2Definition,
> = TasksBlockProps<D>

/** Tasks with sub-tasks as Tabela, Lista or Kanban, on `Collection` with `tasks2Definition` and `tasks2Parts` by default. A task lists its own in `subtasks` and has a toggle before its title. The toggle and the sub-task checklist both report an `edit` of `status`, `done` or back to `todo`. Controlled: it never fetches, filters, sorts, pages or edits tasks. */
export function Tasks2<
  const D extends CollectionDefinition = typeof tasks2Definition,
>(props: Tasks2Props<D>): ReactNode {
  const { catalogs, definition, now, onAction, parts, records, tags, ...rest } =
    props as unknown as Tasks2Props
  const tasks = useTasksCollectionProps({
    catalogs,
    definition: definition ?? tasks2Definition,
    now,
    parts: parts ?? tasks2Parts,
    records,
    tags,
  })
  const report =
    onAction && ((action: Tasks2Action) => onAction(statusEditOf(action)))
  return <Collection {...rest} {...tasks} onAction={report} />
}

type Tasks2Action = Parameters<NonNullable<Tasks2Props['onAction']>>[0]

function statusEditOf(action: Tasks2Action): Tasks2Action {
  const edit = action as { field?: string; type: string; value?: unknown }
  return edit.type === 'edit' && edit.field === 'completed'
    ? ({
        ...edit,
        field: 'status',
        value: edit.value ? 'done' : 'todo',
      } as Tasks2Action)
    : action
}
