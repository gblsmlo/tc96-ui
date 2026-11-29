import { statusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type {
  Projects3Archived,
  Projects3GroupBy,
  Projects3KanbanGroupBy,
  Projects3Mode,
  Projects3Sort,
  Projects3Status,
} from './types'

export const projects3Modes: readonly Projects3Mode[] = ['table', 'kanban']

export const projects3Statuses: readonly Projects3Status[] = [
  'todo',
  'in-progress',
  'done',
  'canceled',
]

export const projects3StatusAppearance: Record<
  Projects3Status,
  DataOptionAppearance
> = statusAppearance

export const projects3Sorts: readonly Projects3Sort[] = [
  'newest',
  'due',
  'priority',
]

export const projects3GroupBys: readonly Projects3GroupBy[] = [
  'status',
  'priority',
  'assignee',
]

export const projects3KanbanGroupBys: readonly Projects3KanbanGroupBy[] = [
  'status',
  'priority',
]

export const projects3ArchivedChoices: readonly Projects3Archived[] = [
  'include',
  'only',
]

export const projects3NoGroup = 'none'
