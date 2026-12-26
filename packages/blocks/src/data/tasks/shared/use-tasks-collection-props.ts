'use client'

import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import type {
  CollectionParts,
  CollectionProps,
} from '@tc96/patterns/collection/parts'
import { useMemo } from 'react'
import { tasksRowOf } from './options'
import type { tasksDefinition } from './tasks-definition'
import type { TasksPartsOptions, TasksTag, TasksTask } from './types'

type TasksCollection<D extends CollectionDefinition> = CollectionProps<
  D,
  TasksPartsOptions
>

/** The props every tasks block takes: the ones of `Collection`, with the tasks as they come from the consumer. */
export type TasksBlockProps<D extends CollectionDefinition> = Omit<
  TasksCollection<D>,
  'definition' | 'parts' | 'records'
> & {
  /** Overrides the definition of the block, typically produced with `extendCollection`. */
  definition?: D
  /** Overrides the parts map of the block, typically produced with `defineCollectionParts`. */
  parts?: CollectionParts<NoInfer<D>, TasksPartsOptions>
  /** The people and projects (`kinds`) the cells, filters and bulk actions offer. The Project and Assignees bulk actions also offer "No project" and "No owner" first: a run reports `choice: 'none'`, which clears the field. */
  catalogs?: CollectionProps<D, TasksPartsOptions>['catalogs']
  /** The tag catalog: the tags a task shows and the Tags picker offers. */
  tags?: readonly TasksTag[]
  /** ISO instant Atualizada measures today against; defaults to the time of the render. */
  now?: string
  /** The page to show. */
  records: readonly TasksTask[]
}

interface TasksCollectionInput<D extends CollectionDefinition> extends Pick<
  TasksBlockProps<D>,
  'catalogs' | 'now' | 'records' | 'tags'
> {
  definition: D
  parts: CollectionParts<D, TasksPartsOptions>
}

/** Turns the tasks props into the ones `Collection` takes: the "none" choices of the bulk actions, `tags` and `now` for the cells, and the rows. */
export function useTasksCollectionProps<D extends CollectionDefinition>({
  catalogs,
  definition,
  now,
  parts,
  records,
  tags,
}: TasksCollectionInput<D>) {
  const { noKind, unassigned } =
    definition.texts as unknown as (typeof tasksDefinition)['texts']
  const { kinds, people } = (catalogs ?? {}) as NonNullable<
    TasksCollection<typeof tasksDefinition>['catalogs']
  >
  const choiceCatalogs = useMemo(
    () => ({
      ...catalogs,
      assigneeChoices: [{ id: 'none', label: unassigned }, ...(people ?? [])],
      kindChoices: [{ id: 'none', label: noKind }, ...(kinds ?? [])],
    }),
    [catalogs, kinds, noKind, people, unassigned],
  )
  const mountedParts = useMemo(
    () => ({
      ...parts,
      options: { ...parts.options, now, tags: tags ?? parts.options.tags },
    }),
    [now, parts, tags],
  )
  const rows = useMemo(() => records.map(tasksRowOf), [records])
  return {
    catalogs: choiceCatalogs,
    definition,
    parts: mountedParts,
    records: rows,
  } as unknown as Pick<
    TasksCollection<D>,
    'catalogs' | 'definition' | 'parts' | 'records'
  >
}

/** Turns the `edit` of `completed`, reported by the sub-task checklist, into an `edit` of `status`: `done`, or back to `todo`. */
export function withStatusEdits<TAction>(
  onAction: ((action: TAction) => void) | undefined,
): ((action: TAction) => void) | undefined {
  return onAction && ((action) => onAction(statusEditOf(action)))
}

function statusEditOf<TAction>(action: TAction): TAction {
  const edit = action as { field?: string; type: string; value?: unknown }
  return edit.type === 'edit' && edit.field === 'completed'
    ? ({
        ...edit,
        field: 'status',
        value: edit.value ? 'done' : 'todo',
      } as TAction)
    : action
}
