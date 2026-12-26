'use client'

import type { CollectionRecordProps } from '@tc96/patterns/collection/parts'
import {
  KanbanCard,
  KanbanCardBody,
  KanbanCardDescription,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
} from '@tc96/patterns/kanban-card/components/kanban-card'
import type { projectsTasksDefinition } from './projects-tasks-definition'
import type { ProjectsTasksPartsOptions } from './types'

type ProjectsTasksRecordProps = CollectionRecordProps<
  typeof projectsTasksDefinition,
  ProjectsTasksPartsOptions
>

/** Renders a task as a Kanban card: the title that opens it, the description and the `fields` the collection draws from `layouts.kanban`, each editable in place. */
export function ProjectsTasksKanbanCard({
  fields,
  record,
  report,
  texts,
}: ProjectsTasksRecordProps) {
  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label={texts.openRecord.replace('{label}', record.title)}
        onClick={() => report({ id: record.id, type: 'open' })}
      />
      <KanbanCardHeader>
        <KanbanCardTitle className="min-w-0 truncate">
          {record.title}
        </KanbanCardTitle>
        <KanbanCardDescription className="truncate tabular-nums">
          {record.description ? <span>{record.description}</span> : null}
        </KanbanCardDescription>
      </KanbanCardHeader>
      <KanbanCardBody>{fields}</KanbanCardBody>
    </KanbanCard>
  )
}
