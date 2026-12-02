import type { StatusCategory } from '@tc96/ui/lib/vocabulary'
import type {
  GridLoadLabels,
  GridLoadProps,
  GridPerson,
  GridSort,
} from '../../shared/grid/types'
import type { DataPriority } from '../../shared/properties/data-priority'

export type Projects1View = 'active' | 'all' | 'backlog'

export type Projects1Status = Extract<
  StatusCategory,
  'backlog' | 'done' | 'in-progress' | 'in-review' | 'todo'
>

export type Projects1Priority = DataPriority

export type Projects1ColumnId =
  | 'actions'
  | 'assignee'
  | 'priority'
  | 'project'
  | 'status'
  | 'task'

export type Projects1SortKey =
  | 'assignee'
  | 'priority'
  | 'project'
  | 'status'
  | 'task'

export type Projects1Person = GridPerson

export interface Projects1Task {
  assignee: Projects1Person
  id: string
  priority: Projects1Priority
  project: string
  status: Projects1Status
  subtasks?: Projects1Task[]
  title: string
}

export type Projects1Expanded = true | Record<string, boolean>

export type Projects1Sort = GridSort<Projects1SortKey>

export type Projects1ViewCounts = Record<Projects1View, number>

export interface Projects1RowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface Projects1Labels extends GridLoadLabels {
  allOptions: string
  clearFilters: string
  clearSort: string
  collapse: (task: string) => string
  columns: Record<Projects1ColumnId, string>
  columnsMenu: string
  create: string
  display: string
  empty: string
  expand: (task: string) => string
  filters: string
  filtersTrigger: (label: string, activeFilters: number) => string
  priorities: Record<Projects1Priority, string>
  rowActionsFor: (task: string) => string
  rowsPerPage: string
  search: string
  settings: string
  showSubtasks: string
  sortBy: string
  sortOption: (column: string, direction: 'asc' | 'desc') => string
  statuses: Record<Projects1Status, string>
  summary: (total: number, showSubtasks: boolean) => string
  title: string
  toolbar: string
  views: Record<Projects1View, string>
  viewsLabel: string
}

export type Projects1LabelsOverride = Partial<
  Omit<Projects1Labels, 'columns' | 'priorities' | 'statuses' | 'views'>
> & {
  columns?: Partial<Projects1Labels['columns']>
  priorities?: Partial<Projects1Labels['priorities']>
  statuses?: Partial<Projects1Labels['statuses']>
  views?: Partial<Projects1Labels['views']>
}

export interface Projects1Props extends GridLoadProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls which parents show their sub-tasks, keyed by task id; without it
   * the grid keeps it locally.
   */
  expanded?: Projects1Expanded
  /**
   * Overrides the texts; `columns`, `statuses`, `priorities` and `views` merge
   * key by key. Keep the object stable, because the columns are rebuilt when it
   * changes.
   */
  labels?: Projects1LabelsOverride
  /** The Nova tarefa button renders only with this callback. */
  onCreate?: () => void
  /** Called with the resolved state on every toggle. */
  onExpandedChange?: (expanded: Projects1Expanded) => void
  /** The menu column renders only with this callback and `rowActions`. */
  onRowAction?: (actionId: string, taskId: string) => void
  /**
   * The Mostrar subtarefas switch of Configurações renders only with this
   * callback.
   */
  onShowSubtasksChange?: (showSubtasks: boolean) => void
  /** Called once per sort change, from Ordenação or from a column menu. */
  onSortChange?: (sort: Projects1Sort | null) => void
  /**
   * The tabs render only with this callback. The block does not filter `tasks`.
   */
  onViewChange?: (view: Projects1View) => void
  /**
   * Initial rows per page. Pages count top-level tasks; sub-tasks ride with
   * their parent.
   */
  pageSize?: number
  /** The options of the rows per page selector. */
  pageSizeOptions?: readonly number[]
  /** The items of the row menu (`{ id, label, destructive? }`). */
  rowActions?: Projects1RowAction[]
  /**
   * Off, the grid shows only the top-level tasks as a plain grid and the
   * summary says the sub-tasks are hidden.
   */
  showSubtasks?: boolean
  /**
   * Controls the sort; status and priority sort by their workflow order, not
   * alphabetically.
   */
  sort?: Projects1Sort | null
  /**
   * The top-level tasks of the current view, each with its `subtasks`. Keep the
   * array stable between renders, or the page resets.
   */
  tasks: Projects1Task[]
  /** The selected tab. */
  view?: Projects1View
  /** The count badge of each tab; without it the tabs show only their names. */
  viewCounts?: Projects1ViewCounts
}
