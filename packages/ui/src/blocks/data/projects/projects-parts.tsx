'use client'

import { ArchiveIcon, CheckCircleIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection-view/parts'
import {
  ProjectsQueueAssigneeCell,
  ProjectsQueuePriorityCell,
  ProjectsQueueProjectCell,
  ProjectsQueueSearch,
  ProjectsQueueStatusCell,
  ProjectsQueueTabs,
  ProjectsQueueTaskCell,
} from './projects-queue-cells'
import { projectsQueueView } from './projects-queue-view'
import {
  ProjectsTasksAssigneeCell,
  ProjectsTasksDueCell,
  ProjectsTasksPriorityCell,
  ProjectsTasksSearch,
  ProjectsTasksStartCell,
  ProjectsTasksStatusCell,
  ProjectsTasksTagsCell,
  ProjectsTasksTitleCell,
  ProjectsTasksTypeCell,
} from './projects-tasks-cells'
import { ProjectsTasksKanbanCard } from './projects-tasks-records'
import { projectsTasksView } from './projects-tasks-view'
import type {
  ProjectsQueuePartsOptions,
  ProjectsTasksPartsOptions,
} from './types'

export const projectsQueueParts = defineCollectionParts<
  typeof projectsQueueView,
  ProjectsQueuePartsOptions
>(projectsQueueView, {
  cells: {
    task: ProjectsQueueTaskCell,
    status: ProjectsQueueStatusCell,
    assignee: ProjectsQueueAssigneeCell,
    priority: ProjectsQueuePriorityCell,
    project: ProjectsQueueProjectCell,
  },
  options: {},
  slots: {
    beforeRecords: ProjectsQueueTabs,
    toolbarStart: ProjectsQueueSearch,
  },
})

export const projectsTasksParts = defineCollectionParts<
  typeof projectsTasksView,
  ProjectsTasksPartsOptions
>(projectsTasksView, {
  cells: {
    title: ProjectsTasksTitleCell,
    type: ProjectsTasksTypeCell,
    priority: ProjectsTasksPriorityCell,
    status: ProjectsTasksStatusCell,
    start: ProjectsTasksStartCell,
    due: ProjectsTasksDueCell,
    assignee: ProjectsTasksAssigneeCell,
    tags: ProjectsTasksTagsCell,
  },
  icons: { archive: ArchiveIcon, complete: CheckCircleIcon },
  options: {},
  records: { kanban: ProjectsTasksKanbanCard },
  slots: { toolbarStart: ProjectsTasksSearch },
})

export const projectsParts = {
  queue: projectsQueueParts,
  tasks: projectsTasksParts,
} as const
