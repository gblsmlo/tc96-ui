import {
  ArchiveIcon,
  CheckCircleIcon,
  DotsThreeIcon,
} from '@phosphor-icons/react'
import type {
  ActionBarGroup,
  ActionBarItem,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import { dataPriorities } from '../shared/properties/data-priority'
import type {
  ProjectsTask,
  ProjectsTasksLabels,
  ProjectsTasksOption,
  ProjectsTasksPerson,
  ProjectsTasksPriority,
  ProjectsTasksStatus,
} from './types'

export interface ProjectsTasksSelectionActionsOptions {
  assignees: readonly ProjectsTasksPerson[]
  labels: ProjectsTasksLabels
  onBulkArchive?: (taskIds: string[]) => void
  onBulkAssigneeChange?: (taskIds: string[], assigneeId: string | null) => void
  onBulkPriorityChange?: (
    taskIds: string[],
    priority: ProjectsTasksPriority | null,
  ) => void
  onBulkStatusChange?: (taskIds: string[], status: ProjectsTasksStatus) => void
  onBulkTypeChange?: (taskIds: string[], type: string) => void
  onDone: () => void
  selectedRows: readonly ProjectsTask[]
  types: readonly ProjectsTasksOption[]
}

export function createProjectsTasksSelectionActions({
  assignees,
  labels,
  onBulkArchive,
  onBulkAssigneeChange,
  onBulkPriorityChange,
  onBulkStatusChange,
  onBulkTypeChange,
  onDone,
  selectedRows,
  types,
}: ProjectsTasksSelectionActionsOptions): ActionBarGroup<ProjectsTask>[] {
  const ids = selectedRows.map((task) => task.id)
  const apply =
    (report: () => void): ActionBarItem<ProjectsTask>['onSelect'] =>
    () => {
      onDone()
      report()
    }

  const more: ActionBarGroup<ProjectsTask>[] = []
  if (onBulkPriorityChange)
    more.push({
      id: 'priority',
      items: [
        ...dataPriorities.map((priority) => ({
          id: `priority:${priority}`,
          label: labels.priorities[priority],
          onSelect: apply(() => onBulkPriorityChange(ids, priority)),
        })),
        {
          id: 'priority:none',
          label: labels.noPriority,
          onSelect: apply(() => onBulkPriorityChange(ids, null)),
        },
      ],
      label: labels.columns.priority,
    })
  if (onBulkTypeChange && types.length)
    more.push({
      id: 'type',
      items: types.map((type) => ({
        id: `type:${type.id}`,
        label: type.label,
        onSelect: apply(() => onBulkTypeChange(ids, type.id)),
      })),
      label: labels.columns.type,
    })
  if (onBulkAssigneeChange)
    more.push({
      id: 'assignee',
      items: [
        ...assignees.map((assignee) => ({
          id: `assignee:${assignee.id}`,
          label: assignee.label,
          onSelect: apply(() => onBulkAssigneeChange(ids, assignee.id)),
        })),
        {
          id: 'assignee:none',
          label: labels.unassigned,
          onSelect: apply(() => onBulkAssigneeChange(ids, null)),
        },
      ],
      label: labels.columns.assignee,
    })

  const items: ActionBarItem<ProjectsTask>[] = []
  if (onBulkStatusChange)
    items.push({
      icon: <CheckCircleIcon aria-hidden="true" />,
      id: 'complete',
      label: labels.complete,
      onSelect: apply(() => onBulkStatusChange(ids, 'done')),
    })
  if (more.length)
    items.push({
      icon: <DotsThreeIcon aria-hidden="true" />,
      id: 'more',
      label: labels.moreOptions,
      submenu: more,
    })
  if (onBulkArchive)
    items.push({
      icon: <ArchiveIcon aria-hidden="true" />,
      id: 'archive',
      label: labels.archive,
      onSelect: apply(() => onBulkArchive(ids)),
    })

  return items.length ? [{ id: 'bulk', items }] : []
}
