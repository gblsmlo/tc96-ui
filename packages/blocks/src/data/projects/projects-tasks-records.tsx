'use client'

import { CollectionKanbanCard } from '@tc96/patterns/collection/composition/collection-record/collection-kanban-card'
import type { CollectionRecordProps } from '@tc96/patterns/collection/parts'
import type { projectsTasksDefinition } from './projects-tasks-definition'
import type { ProjectsTasksPartsOptions } from './types'

/** Renders a task as a Kanban card, with the description as caption. */
export function ProjectsTasksKanbanCard(
  props: CollectionRecordProps<
    typeof projectsTasksDefinition,
    ProjectsTasksPartsOptions
  >,
) {
  return <CollectionKanbanCard {...props} caption={props.record.description} />
}
