'use client'

import { CheckCircleIcon, TrashIcon } from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/ui/patterns/collection/parts'
import {
  TasksAssigneesCell,
  TasksDueCell,
  TasksKindCell,
  TasksPriorityCell,
  TasksTagsCell,
  TasksTitleCell,
  TasksUpdatedCell,
} from './tasks-cells'
import { tasksDefinition } from './tasks-definition'
import { TasksKanbanCard, TasksListRow } from './tasks-records'
import type { TasksPartsOptions } from './types'

export const tasksParts = defineCollectionParts<
  typeof tasksDefinition,
  TasksPartsOptions
>(tasksDefinition, {
  cells: {
    title: TasksTitleCell,
    tags: TasksTagsCell,
    due: TasksDueCell,
    kind: TasksKindCell,
    assignees: TasksAssigneesCell,
    priority: TasksPriorityCell,
    updated: TasksUpdatedCell,
  },
  icons: { complete: CheckCircleIcon, delete: TrashIcon },
  options: { tags: [] },
  records: { kanban: TasksKanbanCard, list: TasksListRow },
})
