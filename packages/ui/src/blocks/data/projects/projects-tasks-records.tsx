'use client'

import type { CollectionRecordProps } from '@tc96/ui/patterns/collection/parts'
import {
  KanbanCard,
  KanbanCardBody,
  KanbanCardDescription,
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
} from '@tc96/ui/patterns/kanban-card/components/kanban-card'
import {
  ProjectsTasksDueCell,
  ProjectsTasksPriorityCell,
  ProjectsTasksTagsCell,
} from './projects-tasks-cells'
import type { projectsTasksDefinition } from './projects-tasks-definition'
import type { ProjectsTasksPartsOptions } from './types'

type ProjectsTasksRecordProps = CollectionRecordProps<
  typeof projectsTasksDefinition,
  ProjectsTasksPartsOptions
>

const cardFields = [
  { Cell: ProjectsTasksDueCell, id: 'due' },
  { Cell: ProjectsTasksPriorityCell, id: 'priority' },
  { Cell: ProjectsTasksTagsCell, id: 'tags' },
] as const

/** Renders a task as a Kanban card: the title that opens it, the description and Vencimento, Prioridade and Tags, each editable in place. */
export function ProjectsTasksKanbanCard(props: ProjectsTasksRecordProps) {
  const { labels, record, report, texts } = props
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
      <KanbanCardBody>
        {cardFields.map(({ Cell, id }) => (
          <KanbanCardField key={id}>
            <KanbanCardFieldLabel>{labels.columns[id]}</KanbanCardFieldLabel>
            <KanbanCardFieldValue interactive>
              <Cell {...props} variant="plain" />
            </KanbanCardFieldValue>
          </KanbanCardField>
        ))}
      </KanbanCardBody>
    </KanbanCard>
  )
}
