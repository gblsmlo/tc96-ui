'use client'

import { CollectionCard } from '@tc96/patterns/collection/composition/collection-record/collection-card'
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
  return <CollectionCard {...props} caption={props.record.description} />
}
