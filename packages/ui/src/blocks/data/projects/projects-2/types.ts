import type { StatusCategory } from '@tc96/ui/lib/vocabulary'
import type { DataPriority } from '../../shared/properties/data-priority'
import type {
  TableLoadLabels,
  TableLoadProps,
  TablePerson,
  TableSort,
} from '../../shared/table/types'

export type Projects2View = 'active' | 'all' | 'backlog'

export type Projects2Status = Extract<
  StatusCategory,
  'backlog' | 'done' | 'in-progress' | 'in-review' | 'todo'
>

export type Projects2Priority = DataPriority

export type Projects2ColumnId =
  | 'actions'
  | 'assignee'
  | 'priority'
  | 'project'
  | 'status'
  | 'task'

export type Projects2SortKey =
  | 'assignee'
  | 'priority'
  | 'project'
  | 'status'
  | 'task'

export type Projects2Person = TablePerson

export interface Projects2Task {
  assignee: Projects2Person
  id: string
  priority: Projects2Priority
  project: string
  status: Projects2Status
  subtasks?: Projects2Task[]
  title: string
}

export type Projects2Expanded = true | Record<string, boolean>

export type Projects2Sort = TableSort<Projects2SortKey>

export type Projects2ViewCounts = Record<Projects2View, number>

export interface Projects2RowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface Projects2Labels extends TableLoadLabels {
  allOptions: string
  clearFilters: string
  clearSort: string
  collapse: (task: string) => string
  columns: Record<Projects2ColumnId, string>
  columnsMenu: string
  create: string
  display: string
  empty: string
  expand: (task: string) => string
  filters: string
  filtersTrigger: (label: string, activeFilters: number) => string
  priorities: Record<Projects2Priority, string>
  rowActionsFor: (task: string) => string
  rowsPerPage: string
  search: string
  settings: string
  showSubtasks: string
  sortBy: string
  sortOption: (column: string, direction: 'asc' | 'desc') => string
  statuses: Record<Projects2Status, string>
  summary: (total: number, showSubtasks: boolean) => string
  title: string
  toolbar: string
  views: Record<Projects2View, string>
  viewsLabel: string
}

export type Projects2LabelsOverride = Partial<
  Omit<Projects2Labels, 'columns' | 'priorities' | 'statuses' | 'views'>
> & {
  columns?: Partial<Projects2Labels['columns']>
  priorities?: Partial<Projects2Labels['priorities']>
  statuses?: Partial<Projects2Labels['statuses']>
  views?: Partial<Projects2Labels['views']>
}

export interface Projects2Props extends TableLoadProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls which parents show their sub-tasks, keyed by task id; without it
   * the table keeps it locally.
   */
  expanded?: Projects2Expanded
  /**
   * Overrides the texts; `columns`, `statuses`, `priorities` and `views` merge
   * key by key. Keep the object stable, because the columns are rebuilt when it
   * changes.
   */
  labels?: Projects2LabelsOverride
  /** The Nova tarefa button renders only with this callback. */
  onCreate?: () => void
  /** Called with the resolved state on every toggle. */
  onExpandedChange?: (expanded: Projects2Expanded) => void
  /** The menu column renders only with this callback and `rowActions`. */
  onRowAction?: (actionId: string, taskId: string) => void
  /**
   * The Mostrar subtarefas switch of Configurações renders only with this
   * callback.
   */
  onShowSubtasksChange?: (showSubtasks: boolean) => void
  /** Called once per sort change, from Ordenação or from a column menu. */
  onSortChange?: (sort: Projects2Sort | null) => void
  /**
   * The tabs render only with this callback. The block does not filter `tasks`.
   */
  onViewChange?: (view: Projects2View) => void
  /**
   * Initial rows per page. Pages count top-level tasks; sub-tasks ride with
   * their parent.
   */
  pageSize?: number
  /** The options of the rows per page selector. */
  pageSizeOptions?: readonly number[]
  /** The items of the row menu (`{ id, label, destructive? }`). */
  rowActions?: Projects2RowAction[]
  /**
   * Off, the table shows only the top-level tasks and the summary says the
   * sub-tasks are hidden.
   */
  showSubtasks?: boolean
  /**
   * Controls the sort; status and priority sort by their workflow order, not
   * alphabetically.
   */
  sort?: Projects2Sort | null
  /**
   * The top-level tasks of the current view, each with its `subtasks`. Keep the
   * array stable between renders, or the page resets.
   */
  tasks: Projects2Task[]
  /** The selected tab. */
  view?: Projects2View
  /** The count badge of each tab; without it the tabs show only their names. */
  viewCounts?: Projects2ViewCounts
}
