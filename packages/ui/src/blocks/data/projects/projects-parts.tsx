'use client'

import { ArchiveIcon, CheckCircleIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection/parts'
import {
  ProjectsQueueAssigneeCell,
  ProjectsQueuePriorityCell,
  ProjectsQueueProjectCell,
  ProjectsQueueSearch,
  ProjectsQueueStatusCell,
  ProjectsQueueTabs,
  ProjectsQueueTaskCell,
} from './projects-queue-cells'
import { projectsQueueDefinition } from './projects-queue-definition'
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
import { projectsTasksDefinition } from './projects-tasks-definition'
import { ProjectsTasksKanbanCard } from './projects-tasks-records'
import type {
  ProjectsQueuePartsOptions,
  ProjectsTasksPartsOptions,
} from './types'

export const projectsQueueParts = defineCollectionParts<
  typeof projectsQueueDefinition,
  ProjectsQueuePartsOptions
>(projectsQueueDefinition, {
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
  typeof projectsTasksDefinition,
  ProjectsTasksPartsOptions
>(projectsTasksDefinition, {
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
