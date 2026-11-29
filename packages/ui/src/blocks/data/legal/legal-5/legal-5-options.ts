import type {
  Legal5Archived,
  Legal5ColumnId,
  Legal5GroupBy,
  Legal5Mode,
  Legal5Pole,
  Legal5Situation,
  Legal5Sort,
  Legal5View,
} from './types'

export const legal5Modes: readonly Legal5Mode[] = ['table', 'list']

export const legal5Views: readonly Legal5View[] = ['all', 'matter', 'lawsuit']

export const legal5Groupings: readonly Legal5GroupBy[] = ['phase', 'owner']

export const legal5Sorts: readonly Legal5Sort[] = ['title', 'phase', 'owner']

export const legal5Poles: readonly Legal5Pole[] = [
  'plaintiff',
  'defendant',
  'third_party',
]

export const legal5SituationChoices: readonly Legal5Situation[] = [
  'closed',
  'all',
]

export const legal5ArchivedChoices: readonly Legal5Archived[] = [
  'include',
  'only',
]

export const legal5SituationOptions: readonly Legal5Situation[] = [
  'active',
  ...legal5SituationChoices,
]

export const legal5ArchivedOptions: readonly Legal5Archived[] = [
  'exclude',
  ...legal5ArchivedChoices,
]

export const legal5ColumnIds: readonly Legal5ColumnId[] = [
  'title',
  'clients',
  'number',
  'phase',
  'deadline',
  'owner',
]

export const legal5ToggleableColumns: readonly Legal5ColumnId[] =
  legal5ColumnIds.filter((id) => id !== 'title')
