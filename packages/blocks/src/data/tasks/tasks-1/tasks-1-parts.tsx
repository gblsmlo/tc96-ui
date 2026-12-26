'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { tasksParts } from '../shared/tasks-parts'
import type { TasksPartsOptions } from '../shared/types'
import { tasks1Definition } from './tasks-1-definition'

export const tasks1Parts = defineCollectionParts<
  typeof tasks1Definition,
  TasksPartsOptions
>(tasks1Definition, {
  ...tasksParts,
  records: { kanban: tasksParts.records.kanban },
})
