import {
  type TasksBaseProps,
  tasksColumnIds,
  tasksFilterIds,
  tasksGroupBys,
  tasksSorts,
} from '@tc96/ui/blocks/data/tasks/shared'
import { fn } from 'storybook/test'
import { kinds, now, people, tags, tasks } from './tasks-shared.ts'

const dueFirst = [...tasks].sort((a, b) =>
  (a.dueAt ?? '9999').localeCompare(b.dueAt ?? '9999'),
)

export const tasksArgs = {
  filters: [...tasksFilterIds],
  groupBys: [...tasksGroupBys],
  kinds,
  now,
  onAssigneeFilterChange: fn(),
  onAssigneesChange: fn(),
  onBulkAssigneesChange: fn(),
  onBulkDelete: fn(),
  onBulkKindChange: fn(),
  onBulkPriorityChange: fn(),
  onBulkStatusChange: fn(),
  onCollapsedGroupIdsChange: fn(),
  onDueChange: fn(),
  onGroupByChange: fn(),
  onKindChange: fn(),
  onKindFilterChange: fn(),
  onModeChange: fn(),
  onOpen: fn(),
  onPriorityChange: fn(),
  onPriorityFilterChange: fn(),
  onRetry: fn(),
  onSelectedIdsChange: fn(),
  onSortChange: fn(),
  onStatusChange: fn(),
  onStatusFilterChange: fn(),
  onTagsChange: fn(),
  onVisibleColumnsChange: fn(),
  people,
  selectedIds: [],
  sort: 'due',
  sortDirection: 'asc',
  sorts: [...tasksSorts],
  tags,
  tasks: dueFirst,
  visibleColumns: [...tasksColumnIds],
} satisfies Partial<TasksBaseProps>
