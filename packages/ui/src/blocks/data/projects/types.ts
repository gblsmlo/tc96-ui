import type { StatusCategory } from '@tc96/ui/lib/vocabulary'
import type { CollectionPaginationButtonLabels } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import type { TagsPropertyLabels } from '@tc96/ui/patterns/properties/core'
import type {
  DataCollectionFormatProps,
  DataCollectionLoadLabels,
  DataCollectionLoadProps,
  DataCollectionModeLabels,
  DataCollectionPerson,
  DataCollectionSavedView,
  DataCollectionSavedViewLabels,
  DataCollectionSettingsToolbarLabels,
} from '../shared/collection/types'
import type { DataPriority } from '../shared/properties/data-priority'
import type {
  TableLoadLabels,
  TableLoadProps,
  TablePerson,
  TableSort,
} from '../shared/table/types'
import type { ProjectsQueueViewSettingsSchema } from './projects-queue-schema-ui'
import type {
  ProjectsTasksGroupBy,
  ProjectsTasksKanbanGroupBy,
  ProjectsTasksMode,
} from './projects-tasks-ids'
import type { ProjectsTasksViewSettingsSchema } from './projects-tasks-schema-ui'

export type ProjectsQueueView = 'active' | 'all' | 'backlog'

export type ProjectsQueueStatus = Extract<
  StatusCategory,
  'backlog' | 'done' | 'in-progress' | 'in-review' | 'todo'
>

export type ProjectsQueuePriority = DataPriority

export type ProjectsQueueColumnId =
  | 'actions'
  | 'assignee'
  | 'priority'
  | 'project'
  | 'status'
  | 'task'

export type ProjectsQueueSortKey =
  | 'assignee'
  | 'priority'
  | 'project'
  | 'status'
  | 'task'

export type ProjectsQueuePerson = TablePerson

export interface ProjectsQueueTask {
  assignee: ProjectsQueuePerson
  id: string
  priority: ProjectsQueuePriority
  project: string
  status: ProjectsQueueStatus
  subtasks?: ProjectsQueueTask[]
  title: string
}

export type ProjectsQueueExpanded = true | Record<string, boolean>

export type ProjectsQueueSort = TableSort<ProjectsQueueSortKey>

export type ProjectsQueueViewCounts = Record<ProjectsQueueView, number>

export interface ProjectsQueueRowAction {
  destructive?: boolean
  id: string
  label: string
}

export interface ProjectsQueueLabels extends TableLoadLabels {
  allOptions: string
  clearFilters: string
  clearSort: string
  collapse: (task: string) => string
  columns: Record<ProjectsQueueColumnId, string>
  columnsMenu: string
  create: string
  display: string
  empty: string
  expand: (task: string) => string
  filters: string
  filtersTrigger: (label: string, activeFilters: number) => string
  priorities: Record<ProjectsQueuePriority, string>
  reset: string
  rowActionsFor: (task: string) => string
  rowsPerPage: string
  search: string
  settings: string
  showAllColumns: string
  showSubtasks: string
  sortBy: string
  sortOption: (column: string, direction: 'asc' | 'desc') => string
  statuses: Record<ProjectsQueueStatus, string>
  summary: (total: number, showSubtasks: boolean) => string
  title: string
  toolbar: string
  views: Record<ProjectsQueueView, string>
  viewsLabel: string
}

export type ProjectsQueueLabelsOverride = Partial<
  Omit<ProjectsQueueLabels, 'columns' | 'priorities' | 'statuses' | 'views'>
> & {
  columns?: Partial<ProjectsQueueLabels['columns']>
  priorities?: Partial<ProjectsQueueLabels['priorities']>
  statuses?: Partial<ProjectsQueueLabels['statuses']>
  views?: Partial<ProjectsQueueLabels['views']>
}

export interface ProjectsQueueProps extends TableLoadProps {
  /** Merged into the root classes. */
  className?: string
  /**
   * Controls which parents show their sub-tasks, keyed by task id; without it
   * the table keeps it locally.
   */
  expanded?: ProjectsQueueExpanded
  /**
   * Overrides the texts; `columns`, `statuses`, `priorities` and `views` merge
   * key by key. Keep the object stable, because the columns are rebuilt when it
   * changes.
   */
  labels?: ProjectsQueueLabelsOverride
  /** The Nova tarefa button renders only with this callback. */
  onCreate?: () => void
  /** Called with the resolved state on every toggle. */
  onExpandedChange?: (expanded: ProjectsQueueExpanded) => void
  /** The menu column renders only with this callback and `rowActions`. */
  onRowAction?: (actionId: string, taskId: string) => void
  /**
   * The Mostrar subtarefas switch of Configurações renders only with this
   * callback.
   */
  onShowSubtasksChange?: (showSubtasks: boolean) => void
  /** Called once per sort change, from Ordenação or from a column menu. */
  onSortChange?: (sort: ProjectsQueueSort | null) => void
  /**
   * The tabs render only with this callback. The block does not filter `tasks`.
   */
  onViewChange?: (view: ProjectsQueueView) => void
  /**
   * Initial rows per page. Pages count top-level tasks; sub-tasks ride with
   * their parent.
   */
  pageSize?: number
  /** The options of the rows per page selector. */
  pageSizeOptions?: readonly number[]
  /** The items of the row menu (`{ id, label, destructive? }`). */
  rowActions?: ProjectsQueueRowAction[]
  /**
   * Off, the table shows only the top-level tasks and the summary says the
   * sub-tasks are hidden.
   */
  showSubtasks?: boolean
  /**
   * Controls the sort; status and priority sort by their workflow order, not
   * alphabetically.
   */
  sort?: ProjectsQueueSort | null
  /**
   * The top-level tasks of the current view, each with its `subtasks`. Keep the
   * array stable between renders, or the page resets.
   */
  tasks: ProjectsQueueTask[]
  /** The selected tab. */
  view?: ProjectsQueueView
  /** The count badge of each tab; without it the tabs show only their names. */
  viewCounts?: ProjectsQueueViewCounts
  /**
   * The Configurações menu as data; defaults to a schema built from `labels`
   * and `onShowSubtasksChange`. A custom schema must keep the item ids
   * `subtasks` (Mostrar subtarefas, only with `onShowSubtasksChange`), `sort`
   * (Ordenação), `priority` and `project` (the filters) and the fields group
   * `columns`, whose ids are table column ids; the block maps them to the
   * table sorting, column filters and column visibility, and supplies the
   * options of `sort` and `project`. With a custom schema, `labels` no longer
   * shapes the menu texts and items. Spread `projectsQueueViewSettingsSchema`
   * to change only some of it.
   */
  viewSettingsSchema?: ProjectsQueueViewSettingsSchema
}

export type ProjectsTasksStatus = Extract<
  StatusCategory,
  'canceled' | 'done' | 'in-progress' | 'todo'
>

export type ProjectsTasksPriority = DataPriority

export type ProjectsTasksSort = 'due' | 'newest' | 'priority'

export type {
  ProjectsTasksGroupBy,
  ProjectsTasksKanbanGroupBy,
  ProjectsTasksMode,
}

export type ProjectsTasksArchived = 'exclude' | 'include' | 'only'

export type ProjectsTasksExpanded = true | Record<string, boolean>

export type ProjectsTasksPerson = DataCollectionPerson

export type ProjectsTasksSavedView = DataCollectionSavedView

export interface ProjectsTasksOption {
  id: string
  label: string
}

export interface ProjectsTask {
  archived?: boolean
  assigneeId: string | null
  description?: string
  dueAt: string | null
  id: string
  overdue?: boolean
  priority: ProjectsTasksPriority | null
  startAt: string | null
  status: ProjectsTasksStatus
  subtasks?: ProjectsTask[]
  tagIds: string[]
  title: string
  type: string
}

export type ProjectsTasksColumnId =
  | 'assignee'
  | 'due'
  | 'priority'
  | 'start'
  | 'status'
  | 'tags'
  | 'title'
  | 'type'

export interface ProjectsTasksLabels
  extends DataCollectionLoadLabels,
    DataCollectionSettingsToolbarLabels {
  allAssignees: string
  allStatuses: string
  allTasks: string
  archive: string
  archived: string
  archivedFilter: string
  archivedOptions: Record<ProjectsTasksArchived, string>
  clearDate: string
  clearSelection: string
  collapse: (title: string) => string
  columns: Record<ProjectsTasksColumnId, string>
  complete: string
  create: string
  empty: string
  emptyColumn: string
  expand: (title: string) => string
  filters: string
  groupBy: string
  grouping: string
  groupings: Record<ProjectsTasksGroupBy | 'none', string>
  groupToggle: (group: string, collapsed: boolean) => string
  modes: DataCollectionModeLabels
  moreOptions: string
  noDue: string
  noPriority: string
  noResult: string
  noStart: string
  noTags: string
  openTask: (title: string) => string
  pageRange: (first: number, last: number, total: number) => string
  pagination: string
  paginationButtons: CollectionPaginationButtonLabels
  priorities: Record<ProjectsTasksPriority, string>
  reset: string
  savedViews: DataCollectionSavedViewLabels
  savePreference: string
  search: string
  selectAll: string
  selectedCount: (count: number) => string
  selectionActions: string
  selectTask: (title: string) => string
  sort: string
  sortBy: string
  sorts: Record<ProjectsTasksSort, string>
  statuses: Record<ProjectsTasksStatus, string>
  unassigned: string
  viewList: string
  tagPicker: TagsPropertyLabels
}

type ProjectsTasksLabelGroup =
  | 'archivedOptions'
  | 'columns'
  | 'groupings'
  | 'modes'
  | 'paginationButtons'
  | 'priorities'
  | 'savedViews'
  | 'sorts'
  | 'tagPicker'
  | 'statuses'

export type ProjectsTasksLabelsOverride = Partial<
  Omit<ProjectsTasksLabels, ProjectsTasksLabelGroup>
> & {
  [TGroup in ProjectsTasksLabelGroup]?: Partial<ProjectsTasksLabels[TGroup]>
}

export interface ProjectsTasksProps
  extends DataCollectionLoadProps,
    DataCollectionFormatProps {
  /** The Arquivadas filter; `null` and `'exclude'` are Ocultar arquivadas. */
  archivedFilter?: ProjectsTasksArchived | null
  /** The Responsável filter. */
  assigneeFilter?: string | null
  /**
   * The options of Responsável in a row, in the filter, in the action bar and
   * in the Responsável grouping.
   */
  assignees?: ProjectsTasksPerson[]
  /**
   * Show the skeleton rows of the Responsável and Tags filter submenus (and of
   * the Tags editor).
   */
  assigneesLoading?: boolean
  /** Merged into the root classes. */
  className?: string
  /**
   * The controllable collapsed groups of the Tabela, as `<grouping>:<option
   * id>`.
   */
  collapsedGroupIds?: string[]
  /**
   * The controllable expanded tasks, keyed by task id; `true` expands every
   * task.
   */
  expanded?: ProjectsTasksExpanded
  /**
   * Picks `labels.noResult` instead of `labels.empty` for the empty message.
   */
  filtered?: boolean
  /**
   * The controllable grouping. The Tabela groups by it; the Kanban uses it when
   * it is `status` or `priority`, otherwise Status.
   */
  groupBy?: ProjectsTasksGroupBy | null
  /**
   * Overrides the texts; `archivedOptions`, `columns`, `groupings`, `modes`,
   * `paginationButtons`, `priorities`, `savedViews`, `sorts`, `statuses` and
   * `tagPicker` merge key by key. `tagPicker` holds the texts of the editable
   * tags (Adicionar tag, Remover tag).
   */
  labels?: ProjectsTasksLabelsOverride
  /** The controllable layout. */
  mode?: ProjectsTasksMode
  /** Called when `archivedFilter` changes. */
  onArchivedFilterChange?: (archived: ProjectsTasksArchived | null) => void
  /** Makes Responsável editable in a row; the cell cannot clear it. */
  onAssigneeChange?: (taskId: string, assigneeId: string) => void
  /** Called when `assigneeFilter` changes. */
  onAssigneeFilterChange?: (assigneeId: string | null) => void
  /** Renders Arquivar. */
  onBulkArchive?: (taskIds: string[]) => void
  /**
   * Render Prioridade, Tipo and Responsável under Mais opções; Sem prioridade
   * and Sem responsável report `null`.
   */
  onBulkAssigneeChange?: (taskIds: string[], assigneeId: string | null) => void
  /**
   * Render Prioridade, Tipo and Responsável under Mais opções; Sem prioridade
   * and Sem responsável report `null`.
   */
  onBulkPriorityChange?: (
    taskIds: string[],
    priority: ProjectsTasksPriority | null,
  ) => void
  /** Renders Concluídas, which reports `'done'`. */
  onBulkStatusChange?: (taskIds: string[], status: ProjectsTasksStatus) => void
  /**
   * Render Prioridade, Tipo and Responsável under Mais opções; Sem prioridade
   * and Sem responsável report `null`.
   */
  onBulkTypeChange?: (taskIds: string[], type: string) => void
  /** Called when `collapsedGroupIds` changes. */
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  /** Renders Nova tarefa. */
  onCreate?: () => void
  /**
   * Makes Vencimento editable in a row and on a card; the value is the chosen
   * day as `YYYY-MM-DD`, `null` when cleared.
   */
  onDueChange?: (taskId: string, dueAt: string | null) => void
  /** Called when `expanded` changes. */
  onExpandedChange?: (expanded: ProjectsTasksExpanded) => void
  /** Called when `groupBy` changes. */
  onGroupByChange?: (groupBy: ProjectsTasksGroupBy | null) => void
  /** Called when `mode` changes. */
  onModeChange?: (mode: ProjectsTasksMode) => void
  /** Makes a row, a sub-task row and a card open the task. */
  onOpen?: (taskId: string) => void
  /** Called when `page` changes. */
  onPageChange?: (page: number) => void
  /** Makes Prioridade editable in a row and on a card. */
  onPriorityChange?: (
    taskId: string,
    priority: ProjectsTasksPriority | null,
  ) => void
  /** Called when `savedViewId` changes. */
  onSavedViewChange?: (savedViewId: string | null) => void
  /** The actions of the view switcher, each rendered with its callback. */
  onSavedViewCreate?: () => void
  /** The actions of the view switcher, each rendered with its callback. */
  onSavedViewDelete?: (savedViewId: string) => void
  /** The actions of the view switcher, each rendered with its callback. */
  onSavedViewDuplicate?: (savedViewId: string) => void
  /** The actions of the view switcher, each rendered with its callback. */
  onSavedViewRename?: (savedViewId: string) => void
  /** The actions of the view switcher, each rendered with its callback. */
  onSavedViewUpdate?: () => void
  /** Renders Salvar preferência at the end of Exibição. */
  onSavePreference?: () => void
  /** Called when `search` changes. */
  onSearchChange?: (search: string) => void
  /** Called when `selectedIds` changes. */
  onSelectedIdsChange?: (taskIds: string[]) => void
  /** Called when `sort` changes. */
  onSortChange?: (sort: ProjectsTasksSort) => void
  /** Makes Início editable; the value is the chosen day as `YYYY-MM-DD`. */
  onStartChange?: (taskId: string, startAt: string) => void
  /**
   * Make Tipo and Status editable in a row. `onStatusChange` also takes the
   * Kanban drop.
   */
  onStatusChange?: (taskId: string, status: ProjectsTasksStatus) => void
  /** Called when `statusFilter` changes. */
  onStatusFilterChange?: (status: ProjectsTasksStatus | null) => void
  /** Called when `tagFilter` changes. */
  onTagFilterChange?: (tagIds: string[]) => void
  /** Makes Tags editable in a row and on a card, with the whole new list. */
  onTagsChange?: (taskId: string, tagIds: string[]) => void
  /**
   * Make Tipo and Status editable in a row. `onStatusChange` also takes the
   * Kanban drop.
   */
  onTypeChange?: (taskId: string, type: string) => void
  /** The controllable page, starting at 1. */
  page?: number
  /** Renders the pagination footer while there are tasks. */
  pageCount?: number
  /**
   * Together they show the range summary (`1–20 de 57`); `total` of 0 hides the
   * footer.
   */
  pageSize?: number
  /** The controllable active saved view; Todas as tarefas is `null`. */
  savedViewId?: string | null
  /**
   * Marks the active saved view as changed and, with `onSavedViewUpdate`,
   * offers to update it.
   */
  savedViewModified?: boolean
  /** Replace the heading with the view switcher. */
  savedViews?: ProjectsTasksSavedView[]
  /** Replace the heading with the view switcher. */
  savedViewsLoading?: boolean
  /**
   * The search field, rendered with `onSearchChange`; called on submit and when
   * emptied.
   */
  search?: string
  /**
   * The controllable selection of the Tabela. Either one, or a bulk callback,
   * adds the select column.
   */
  selectedIds?: string[]
  /** Ordenação, rendered with `onSortChange`. */
  sort?: ProjectsTasksSort
  /** The Status filter. */
  statusFilter?: ProjectsTasksStatus | null
  /** The Tags filter. */
  tagFilter?: string[]
  /** The tag catalog: the tags of a row and the Tags filter. */
  tags?: ProjectsTasksOption[]
  /**
   * Show the skeleton rows of the Responsável and Tags filter submenus (and of
   * the Tags editor).
   */
  tagsLoading?: boolean
  /**
   * The page of tasks, already filtered, sorted and paged. Keep the array
   * stable between renders.
   */
  tasks: ProjectsTask[]
  /**
   * Together they show the range summary (`1–20 de 57`); `total` of 0 hides the
   * footer.
   */
  total?: number
  /** The type catalog: the options of Tipo in a row and in the action bar. */
  types?: ProjectsTasksOption[]
  /**
   * The Exibição menu as data; defaults to a schema built from `labels`. A
   * custom schema must keep the item ids `sort` (Ordenação), `groupBy`
   * (Agrupamento), `status`, `assignee`, `archived` and `tags` (the filters),
   * with the modes `table` and `kanban`; the block maps them to the matching
   * props and supplies the options of `sort`, `status`, `assignee`, `archived`
   * and `tags`. With a custom schema, `labels` no longer shapes the menu
   * texts and items. Spread `projectsTasksViewSettingsSchema` to change only
   * some of it.
   */
  viewSettingsSchema?: ProjectsTasksViewSettingsSchema
}

export type ProjectsProps =
  | ({
      /** What the block lists: the task queue or the team's task collection. */
      context: 'queue'
    } & ProjectsQueueProps)
  | ({
      /** What the block lists: the task queue or the team's task collection. */
      context: 'tasks'
    } & ProjectsTasksProps)
