'use client'

import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { tasksParts } from '../shared/tasks-parts'
import type { TasksPartsOptions } from '../shared/types'
import { tasks2Definition } from './tasks-2-definition'

export const tasks2Parts = defineCollectionParts<
  typeof tasks2Definition,
  TasksPartsOptions
>(tasks2Definition, {
  ...tasksParts,
  options: { ...tasksParts.options, completable: true },
})
