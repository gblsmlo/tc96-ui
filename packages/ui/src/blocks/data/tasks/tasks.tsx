'use client'

import { CollectionView } from '@tc96/ui/patterns/collection-view/composition/collection-view/collection-view'
import type { CollectionViewInput } from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewParts,
  CollectionViewProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { type ReactNode, useMemo } from 'react'
import { tasksParts } from './tasks-parts'
import { tasksView } from './tasks-view'
import type { TasksPartsOptions, TasksTag } from './types'

export type TasksProps<D extends CollectionViewInput = typeof tasksView> = Omit<
  CollectionViewProps<D, TasksPartsOptions>,
  'definition' | 'parts'
> & {
  /** Overrides the default `tasksView` definition, typically produced with `extendCollectionView`. */
  definition?: D
  /** Overrides the default `tasksParts` map, typically produced with `defineCollectionParts`. */
  parts?: CollectionViewParts<NoInfer<D>, TasksPartsOptions>
  /** The people and projects (`kinds`) the cells, filters and bulk actions offer. The Projeto and Responsáveis bulk actions also offer "Sem projeto" and "Sem responsável" first: a run reports `choice: 'none'`, which clears the field. */
  catalogs?: CollectionViewProps<D, TasksPartsOptions>['catalogs']
  /** The tag catalog: the tags a task shows and the Tags picker offers. */
  tags?: readonly TasksTag[]
  /** ISO instant Atualizada measures today against; defaults to the time of the render. */
  now?: string
}

/** The tasks as Lista, Kanban or Tabela, built on `CollectionView` with `tasksView` and `tasksParts` by default; `tags` and `now` reach the cells through the parts options. Controlled: it never fetches, filters, sorts, pages or edits tasks. */
export function Tasks<const D extends CollectionViewInput = typeof tasksView>(
  props: TasksProps<D>,
): ReactNode {
  const { catalogs, definition, now, parts, tags, ...rest } =
    props as unknown as TasksProps<typeof tasksView>
  const activeDefinition = definition ?? tasksView
  const { noKind, unassigned } = activeDefinition.texts
  const choiceCatalogs = useMemo(
    () => ({
      ...catalogs,
      assigneeChoices: [
        { id: 'none', label: unassigned },
        ...(catalogs?.people ?? []),
      ],
      kindChoices: [{ id: 'none', label: noKind }, ...(catalogs?.kinds ?? [])],
    }),
    [catalogs, noKind, unassigned],
  )
  const base = parts ?? tasksParts
  const mountedParts = useMemo(
    () => ({
      ...base,
      options: { ...base.options, now, tags: tags ?? base.options.tags },
    }),
    [base, now, tags],
  )
  const mounted = {
    ...rest,
    catalogs: choiceCatalogs,
    definition: activeDefinition,
    parts: mountedParts,
  } as unknown as CollectionViewProps<typeof tasksView, TasksPartsOptions>
  return <CollectionView {...mounted} />
}
