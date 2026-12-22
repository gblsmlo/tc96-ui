'use client'

import { Collection } from '@tc96/patterns/collection/composition/collection/collection'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type { ReactNode } from 'react'
import {
  type TasksBlockProps,
  useTasksCollectionProps,
} from '../shared/use-tasks-collection-props'
import { tasks1Definition } from './tasks-1-definition'
import { tasks1Parts } from './tasks-1-parts'

export type Tasks1Props<
  D extends CollectionDefinition = typeof tasks1Definition,
> = TasksBlockProps<D>

/** A flat list of tasks as Lista, Kanban or Tabela, on `Collection` with `tasks1Definition` and `tasks1Parts` by default. Controlled: it never fetches, filters, sorts, pages or edits tasks. */
export function Tasks1<
  const D extends CollectionDefinition = typeof tasks1Definition,
>(props: Tasks1Props<D>): ReactNode {
  const { catalogs, definition, now, parts, records, tags, ...rest } =
    props as unknown as Tasks1Props
  const tasks = useTasksCollectionProps({
    catalogs,
    definition: definition ?? tasks1Definition,
    now,
    parts: parts ?? tasks1Parts,
    records,
    tags,
  })
  return <Collection {...rest} {...tasks} />
}
