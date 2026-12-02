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
} from '../../shared/collection/types'
import type { DataPriority } from '../../shared/properties/data-priority'

export type Projects3Mode = 'kanban' | 'table'

export type Projects3Status = Extract<
  StatusCategory,
  'canceled' | 'done' | 'in-progress' | 'todo'
>

export type Projects3Priority = DataPriority

export type Projects3Sort = 'due' | 'newest' | 'priority'

export type Projects3GroupBy = 'assignee' | 'priority' | 'status'

export type Projects3KanbanGroupBy = Extract<
  Projects3GroupBy,
  'priority' | 'status'
>

export type Projects3Archived = 'exclude' | 'include' | 'only'

export type Projects3Expanded = true | Record<string, boolean>

export type Projects3Person = DataCollectionPerson

export type Projects3SavedView = DataCollectionSavedView

export interface Projects3Option {
  id: string
  label: string
}

export interface Projects3Task {
  archived?: boolean
  assigneeId: string | null
  description?: string
  dueAt: string | null
  id: string
  overdue?: boolean
  priority: Projects3Priority | null
  startAt: string | null
  status: Projects3Status
  subtasks?: Projects3Task[]
  tagIds: string[]
  title: string
  type: string
}

export type Projects3ColumnId =
  | 'assignee'
  | 'due'
  | 'priority'
  | 'start'
  | 'status'
  | 'tags'
  | 'title'
  | 'type'

export interface Projects3Labels
  extends DataCollectionLoadLabels,
    DataCollectionSettingsToolbarLabels {
  allAssignees: string
  allStatuses: string
  allTasks: string
  archive: string
  archived: string
  archivedFilter: string
  archivedOptions: Record<Projects3Archived, string>
  clearDate: string
  clearSelection: string
  collapse: (title: string) => string
  columns: Record<Projects3ColumnId, string>
  complete: string
  create: string
  empty: string
  emptyColumn: string
  expand: (title: string) => string
  filters: string
  groupBy: string
  grouping: string
  groupings: Record<Projects3GroupBy | 'none', string>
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
  priorities: Record<Projects3Priority, string>
  savedViews: DataCollectionSavedViewLabels
  savePreference: string
  search: string
  selectAll: string
  selectedCount: (count: number) => string
  selectionActions: string
  selectTask: (title: string) => string
  sort: string
  sortBy: string
  sorts: Record<Projects3Sort, string>
  statuses: Record<Projects3Status, string>
  unassigned: string
  viewList: string
  tagPicker: TagsPropertyLabels
}

type Projects3LabelGroup =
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

export type Projects3LabelsOverride = Partial<
  Omit<Projects3Labels, Projects3LabelGroup>
> & {
  [TGroup in Projects3LabelGroup]?: Partial<Projects3Labels[TGroup]>
}

export interface Projects3Props
  extends DataCollectionLoadProps,
    DataCollectionFormatProps {
  /** The Arquivadas filter; `null` and `'exclude'` are Ocultar arquivadas. */
  archivedFilter?: Projects3Archived | null
  /** The Responsável filter. */
  assigneeFilter?: string | null
  /**
   * The options of Responsável in a row, in the filter, in the action bar and
   * in the Responsável grouping.
   */
  assignees?: Projects3Person[]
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
  expanded?: Projects3Expanded
  /**
   * Picks `labels.noResult` instead of `labels.empty` for the empty message.
   */
  filtered?: boolean
  /**
   * The controllable grouping. The Tabela groups by it; the Kanban uses it when
   * it is `status` or `priority`, otherwise Status.
   */
  groupBy?: Projects3GroupBy | null
  /**
   * Overrides the texts; `archivedOptions`, `columns`, `groupings`, `modes`,
   * `paginationButtons`, `priorities`, `savedViews`, `sorts`, `statuses` and
   * `tagPicker` merge key by key. `tagPicker` holds the texts of the editable
   * tags (Adicionar tag, Remover tag).
   */
  labels?: Projects3LabelsOverride
  /** The controllable layout. */
  mode?: Projects3Mode
  /** Called when `archivedFilter` changes. */
  onArchivedFilterChange?: (archived: Projects3Archived | null) => void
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
    priority: Projects3Priority | null,
  ) => void
  /** Renders Concluídas, which reports `'done'`. */
  onBulkStatusChange?: (taskIds: string[], status: Projects3Status) => void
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
  onExpandedChange?: (expanded: Projects3Expanded) => void
  /** Called when `groupBy` changes. */
  onGroupByChange?: (groupBy: Projects3GroupBy | null) => void
  /** Called when `mode` changes. */
  onModeChange?: (mode: Projects3Mode) => void
  /** Makes a row, a sub-task row and a card open the task. */
  onOpen?: (taskId: string) => void
  /** Called when `page` changes. */
  onPageChange?: (page: number) => void
  /** Makes Prioridade editable in a row and on a card. */
  onPriorityChange?: (
    taskId: string,
    priority: Projects3Priority | null,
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
  onSortChange?: (sort: Projects3Sort) => void
  /** Makes Início editable; the value is the chosen day as `YYYY-MM-DD`. */
  onStartChange?: (taskId: string, startAt: string) => void
  /**
   * Make Tipo and Status editable in a row. `onStatusChange` also takes the
   * Kanban drop.
   */
  onStatusChange?: (taskId: string, status: Projects3Status) => void
  /** Called when `statusFilter` changes. */
  onStatusFilterChange?: (status: Projects3Status | null) => void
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
  savedViews?: Projects3SavedView[]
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
  sort?: Projects3Sort
  /** The Status filter. */
  statusFilter?: Projects3Status | null
  /** The Tags filter. */
  tagFilter?: string[]
  /** The tag catalog: the tags of a row and the Tags filter. */
  tags?: Projects3Option[]
  /**
   * Show the skeleton rows of the Responsável and Tags filter submenus (and of
   * the Tags editor).
   */
  tagsLoading?: boolean
  /**
   * The page of tasks, already filtered, sorted and paged. Keep the array
   * stable between renders.
   */
  tasks: Projects3Task[]
  /**
   * Together they show the range summary (`1–20 de 57`); `total` of 0 hides the
   * footer.
   */
  total?: number
  /** The type catalog: the options of Tipo in a row and in the action bar. */
  types?: Projects3Option[]
}
