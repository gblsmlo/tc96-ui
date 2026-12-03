import { statusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../shared/properties/types'
import type { ProjectsQueueStatus } from './types'

export const projectsQueueStatuses: readonly ProjectsQueueStatus[] = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
]

export const projectsQueueStatusAppearance: Record<
  ProjectsQueueStatus,
  DataOptionAppearance
> = statusAppearance
