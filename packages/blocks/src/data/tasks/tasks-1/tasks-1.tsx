'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import {
  type TasksBlockProps,
  useTasksCollectionProps,
  withStatusEdits,
} from '../shared/use-tasks-collection-props'
import { tasks1Definition } from './tasks-1-definition'
import { tasks1Parts } from './tasks-1-parts'

export type Tasks1Props<
  D extends CollectionDefinition = typeof tasks1Definition,
> = TasksBlockProps<D>

/** Tasks with sub-tasks as Table or Kanban, on `Collection` with `tasks1Definition` and `tasks1Parts` by default. A task lists its own in `subtasks` and has a complete toggle before its title in the Table. The toggle and the sub-task checklist both report an `edit` of `status`, `done` or back to `todo`. Controlled: it never fetches, filters, sorts, pages or edits tasks. */
export function Tasks1<
  const D extends CollectionDefinition = typeof tasks1Definition,
>(props: Tasks1Props<D>): ReactNode {
  const { catalogs, definition, now, onAction, parts, records, tags, ...rest } =
    props as unknown as Tasks1Props
  const tasks = useTasksCollectionProps({
    catalogs,
    definition: definition ?? tasks1Definition,
    now,
    parts: parts ?? tasks1Parts,
    records,
    tags,
  })
  return (
    <Collection {...rest} {...tasks} onAction={withStatusEdits(onAction)} />
  )
}
