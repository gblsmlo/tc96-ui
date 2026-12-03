import { DataCollectionKanbanCard } from '../shared/collection/data-collection-record-parts'
import {
  ProjectsTasksDueField,
  type ProjectsTasksFieldContext,
  ProjectsTasksPriorityField,
  ProjectsTasksTagsField,
} from './projects-tasks-fields'
import type { ProjectsTask } from './types'

export const renderProjectsTasksKanbanCard =
  (context: ProjectsTasksFieldContext) => (task: ProjectsTask) => {
    const { labels, onDueChange, onOpen, onPriorityChange, onTagsChange } =
      context
    return (
      <DataCollectionKanbanCard
        caption={task.description ? [task.description] : []}
        fields={[
          {
            id: 'due',
            interactive: Boolean(onDueChange),
            label: labels.columns.due,
            value: (
              <ProjectsTasksDueField
                context={context}
                item={task}
                variant="plain"
              />
            ),
          },
          {
            id: 'priority',
            interactive: Boolean(onPriorityChange),
            label: labels.columns.priority,
            value: (
              <ProjectsTasksPriorityField
                context={context}
                item={task}
                variant="plain"
              />
            ),
          },
          {
            id: 'tags',
            interactive: Boolean(onTagsChange),
            label: labels.columns.tags,
            value: (
              <ProjectsTasksTagsField
                context={context}
                item={task}
                variant="plain"
              />
            ),
          },
        ]}
        onOpen={onOpen ? () => onOpen(task.id) : undefined}
        openLabel={labels.openTask(task.title)}
        title={task.title}
      />
    )
  }
