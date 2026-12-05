'use client'

import { ActionBar } from '@tc96/ui/patterns/action-bar/components/action-bar'
import type { CollectionKanbanViewProps } from '@tc96/ui/patterns/collection/composition/collection-layout-outlet'
import { CollectionPagination } from '@tc96/ui/patterns/collection-pagination/components/collection-pagination'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import { useMemo } from 'react'
import {
  DataCollection,
  type DataCollectionDefinition,
} from '../shared/collection/data-collection'
import { DataCollectionFrame } from '../shared/collection/data-collection-frame'
import {
  DataCollectionReloading,
  dataCollectionLoadState,
  disableWhileReloading,
  isDataCollectionReloading,
} from '../shared/collection/data-collection-load-state'
import { DataCollectionViewSwitcher } from '../shared/collection/data-collection-view-switcher'
import {
  defaultDataCollectionLocale,
  defaultDataCollectionTimeZone,
} from '../shared/collection/labels'
import {
  useControllable,
  useStableHandler,
} from '../shared/collection/use-controllable'
import { dataPriorities } from '../shared/properties/data-priority'
import { createProjectsTasksColumns } from './projects-tasks-columns'
import type { ProjectsTasksFieldContext } from './projects-tasks-fields'
import { resolveProjectsTasksLabels } from './projects-tasks-labels'
import {
  projectsTasksGroupBys,
  projectsTasksNoGroup,
  projectsTasksStatuses,
} from './projects-tasks-options'
import { renderProjectsTasksKanbanCard } from './projects-tasks-records'
import { createProjectsTasksSelectionActions } from './projects-tasks-selection-actions'
import { ProjectsTasksSkeleton } from './projects-tasks-skeleton'
import { ProjectsTasksToolbar } from './projects-tasks-toolbar'
import type {
  ProjectsTask,
  ProjectsTasksArchived,
  ProjectsTasksExpanded,
  ProjectsTasksGroupBy,
  ProjectsTasksKanbanGroupBy,
  ProjectsTasksLabels,
  ProjectsTasksMode,
  ProjectsTasksPerson,
  ProjectsTasksProps,
  ProjectsTasksSort,
  ProjectsTasksStatus,
} from './types'

export {
  projectsTasksGroupBys,
  projectsTasksModes,
  projectsTasksSorts,
  projectsTasksStatuses,
} from './projects-tasks-options'

type ProjectsTasksGrouping =
  DataCollectionDefinition<ProjectsTask>['groupings'][number]

const noAssignees: NonNullable<ProjectsTasksProps['assignees']> = []
const noOptions: NonNullable<ProjectsTasksProps['tags']> = []
const noIds: string[] = []
const noExpanded: ProjectsTasksExpanded = {}
const allTasksView = ['all'] as const

const subtasksOf = (task: ProjectsTask) => task.subtasks

const subtaskIdsOf = (tasks: readonly ProjectsTask[]) => {
  const ids = new Set<string>()
  const visit = (list: readonly ProjectsTask[]) => {
    for (const task of list) {
      ids.add(task.id)
      if (task.subtasks) visit(task.subtasks)
    }
  }
  for (const task of tasks) if (task.subtasks) visit(task.subtasks)
  return ids
}

function createProjectsTasksGroupings(
  labels: ProjectsTasksLabels,
  assignees: readonly ProjectsTasksPerson[],
  subtaskIds: ReadonlySet<string>,
): ProjectsTasksGrouping[] {
  const topLevel =
    (read: (task: ProjectsTask) => string) =>
    (task: ProjectsTask): string | null =>
      subtaskIds.has(task.id) ? null : read(task)
  return [
    {
      getGroupId: topLevel((task) => task.status),
      id: 'status',
      label: labels.groupings.status,
      options: projectsTasksStatuses.map((status) => ({
        id: status,
        label: labels.statuses[status],
      })),
    },
    {
      getGroupId: topLevel((task) => task.priority ?? projectsTasksNoGroup),
      id: 'priority',
      label: labels.groupings.priority,
      options: [
        ...dataPriorities.map((priority) => ({
          id: priority,
          label: labels.priorities[priority],
        })),
        { id: projectsTasksNoGroup, label: labels.noPriority },
      ],
    },
    {
      getGroupId: topLevel((task) => task.assigneeId ?? projectsTasksNoGroup),
      id: 'assignee',
      label: labels.groupings.assignee,
      options: [
        ...assignees.map((assignee) => ({
          id: assignee.id,
          label: assignee.label,
        })),
        { id: projectsTasksNoGroup, label: labels.unassigned },
      ],
    },
  ]
}

function orderByGrouping(
  tasks: ProjectsTask[],
  grouping: ProjectsTasksGrouping | undefined,
): ProjectsTask[] {
  if (!grouping) return tasks
  const rank = new Map(
    grouping.options.map((option, index) => [option.id, index]),
  )
  const rankOf = (task: ProjectsTask) =>
    rank.get(grouping.getGroupId(task) ?? '') ?? grouping.options.length
  return [...tasks].sort((a, b) => rankOf(a) - rankOf(b))
}

const pickGroupBy = (value: string | null): ProjectsTasksGroupBy | null =>
  projectsTasksGroupBys.find((item) => item === value) ?? null

/**
 * A team's task collection: title with its description, type, priority, status,
 * start, due date, assignee and tags, shown as a Tabela or a Kanban, with
 * sub-tasks that expand under their task and groups that collapse. Reach for it
 * on a Tasks screen that is filtered, sorted and paged by the server.
 *
 * The block is controlled and renders what it gets. Mode, search, sort,
 * grouping, collapsed groups, expanded rows, every filter, the selection, the
 * saved view and the page are a value and a callback; without the value the
 * block keeps it locally. The block does **not** filter, sort or page `tasks`:
 * the consumer sends each change to its server and passes the resulting page
 * back, with `filtered` saying whether any filter or search is active.
 */
export function ProjectsTasks({
  archivedFilter: archivedFilterProp,
  assigneeFilter: assigneeFilterProp,
  assignees = noAssignees,
  assigneesLoading = false,
  className,
  collapsedGroupIds: collapsedGroupIdsProp,
  error,
  expanded: expandedProp,
  filtered = false,
  groupBy: groupByProp,
  labels: labelsProp,
  locale = defaultDataCollectionLocale,
  mode: modeProp,
  onArchivedFilterChange,
  onAssigneeChange,
  onAssigneeFilterChange,
  onBulkArchive,
  onBulkAssigneeChange,
  onBulkPriorityChange,
  onBulkStatusChange,
  onBulkTypeChange,
  onCollapsedGroupIdsChange,
  onCreate,
  onDueChange,
  onExpandedChange,
  onGroupByChange,
  onModeChange,
  onOpen,
  onPageChange,
  onPriorityChange,
  onRetry,
  onSavedViewChange,
  onSavedViewCreate,
  onSavedViewDelete,
  onSavedViewDuplicate,
  onSavedViewRename,
  onSavedViewUpdate,
  onSavePreference,
  onSearchChange,
  onSelectedIdsChange,
  onSortChange,
  onStartChange,
  onStatusChange,
  onStatusFilterChange,
  onTagFilterChange,
  onTagsChange,
  onTypeChange,
  page: pageProp,
  pageCount,
  pageSize,
  pending,
  savedViewId: savedViewIdProp,
  savedViewModified = false,
  savedViews,
  savedViewsLoading = false,
  search: searchProp,
  selectedIds: selectedIdsProp,
  sort: sortProp,
  statusFilter: statusFilterProp,
  tagFilter: tagFilterProp,
  tags = noOptions,
  tagsLoading = false,
  tasks,
  timeZone = defaultDataCollectionTimeZone,
  total,
  types = noOptions,
  viewSettingsSchema,
}: Readonly<ProjectsTasksProps>) {
  const labels = useMemo(
    () => resolveProjectsTasksLabels(labelsProp),
    [labelsProp],
  )
  const [mode, setMode] = useControllable<ProjectsTasksMode>(
    modeProp,
    'table',
    onModeChange,
  )
  const [search, setSearch] = useControllable(searchProp, '', onSearchChange)
  const [sort, setSort] = useControllable<ProjectsTasksSort>(
    sortProp,
    'newest',
    onSortChange,
  )
  const [groupBy, setGroupBy] = useControllable<ProjectsTasksGroupBy | null>(
    groupByProp,
    null,
    onGroupByChange,
  )
  const [collapsedGroupIds, setCollapsedGroupIds] = useControllable<string[]>(
    collapsedGroupIdsProp,
    noIds,
    onCollapsedGroupIdsChange,
  )
  const [expanded, setExpanded] = useControllable<ProjectsTasksExpanded>(
    expandedProp,
    noExpanded,
    onExpandedChange,
  )
  const [statusFilter, setStatusFilter] =
    useControllable<ProjectsTasksStatus | null>(
      statusFilterProp,
      null,
      onStatusFilterChange,
    )
  const [assigneeFilter, setAssigneeFilter] = useControllable<string | null>(
    assigneeFilterProp,
    null,
    onAssigneeFilterChange,
  )
  const [archivedFilter, setArchivedFilter] =
    useControllable<ProjectsTasksArchived | null>(
      archivedFilterProp,
      null,
      onArchivedFilterChange,
    )
  const [tagFilter, setTagFilter] = useControllable<string[]>(
    tagFilterProp,
    noIds,
    onTagFilterChange,
  )
  const [selectedIds, setSelectedIds] = useControllable<string[]>(
    selectedIdsProp,
    noIds,
    onSelectedIdsChange,
  )
  const [savedViewId, setSavedViewId] = useControllable<string | null>(
    savedViewIdProp,
    null,
    onSavedViewChange,
  )
  const [page, setPage] = useControllable(pageProp, 1, onPageChange)

  const openTask = useStableHandler(onOpen)
  const changeAssignee = useStableHandler(onAssigneeChange)
  const changeDue = useStableHandler(onDueChange)
  const changePriority = useStableHandler(onPriorityChange)
  const changeStart = useStableHandler(onStartChange)
  const changeStatus = useStableHandler(onStatusChange)
  const changeTags = useStableHandler(onTagsChange)
  const changeType = useStableHandler(onTypeChange)

  const context = useMemo<ProjectsTasksFieldContext>(
    () => ({
      assignees,
      labels,
      locale,
      onAssigneeChange: changeAssignee,
      onDueChange: changeDue,
      onOpen: openTask,
      onPriorityChange: changePriority,
      onStartChange: changeStart,
      onStatusChange: changeStatus,
      onTagsChange: changeTags,
      onTypeChange: changeType,
      tags,
      tagsLoading,
      timeZone,
      types,
    }),
    [
      assignees,
      changeAssignee,
      changeDue,
      changePriority,
      changeStart,
      changeStatus,
      changeTags,
      changeType,
      labels,
      locale,
      openTask,
      tags,
      tagsLoading,
      timeZone,
      types,
    ],
  )

  const selectable = Boolean(
    selectedIdsProp ||
      onSelectedIdsChange ||
      onBulkArchive ||
      onBulkAssigneeChange ||
      onBulkPriorityChange ||
      onBulkStatusChange ||
      onBulkTypeChange,
  )

  const kanbanGroupBy: ProjectsTasksKanbanGroupBy =
    groupBy === 'priority' ? 'priority' : 'status'
  const activeGroupBy = mode === 'kanban' ? kanbanGroupBy : groupBy

  const subtaskIds = useMemo(() => subtaskIdsOf(tasks), [tasks])
  const groupings = useMemo(
    () => createProjectsTasksGroupings(labels, assignees, subtaskIds),
    [assignees, labels, subtaskIds],
  )
  const tableTasks = useMemo(
    () =>
      mode === 'table'
        ? orderByGrouping(
            tasks,
            groupings.find(({ id }) => id === groupBy),
          )
        : tasks,
    [groupBy, groupings, mode, tasks],
  )
  const collection = useMemo<DataCollectionDefinition<ProjectsTask>>(
    () => ({
      getKey: (task) => task.id,
      getLabel: (task) => task.title,
      groupings,
      records: tasks,
    }),
    [groupings, tasks],
  )

  const columns = useMemo(
    () => createProjectsTasksColumns(context, selectable),
    [context, selectable],
  )
  const rowSelection = useMemo(
    () => Object.fromEntries(selectedIds.map((id) => [id, true as const])),
    [selectedIds],
  )
  const { table } = useDataTable<ProjectsTask>({
    columns,
    data: tableTasks,
    enableExpanding: true,
    enableRowSelection: selectable,
    expanded,
    getRowId: (task) => task.id,
    getSubRows: subtasksOf,
    onExpandedChange: setExpanded,
    onRowSelectionChange: (selection) =>
      setSelectedIds(Object.keys(selection).filter((id) => selection[id])),
    rowSelection,
    tableOptions: {
      enableRowSelection: (row) => selectable && row.depth === 0,
      enableSubRowSelection: false,
    },
  })

  const kanban = useMemo<CollectionKanbanViewProps<ProjectsTask>>(
    () => ({
      emptyGroupLabel: labels.emptyColumn,
      onRecordMove:
        changeStatus && kanbanGroupBy === 'status'
          ? ({ card, sourceGroup, targetGroup }) => {
              if (card.archived || targetGroup.grouping !== 'status')
                return false
              if (sourceGroup.id === targetGroup.id) return false
              const status = projectsTasksStatuses.find(
                (item) => item === targetGroup.value,
              )
              if (status && status !== card.status)
                changeStatus(card.id, status)
              return false
            }
          : undefined,
    }),
    [changeStatus, kanbanGroupBy, labels.emptyColumn],
  )

  const isReloading = isDataCollectionReloading(pending, tasks.length)

  const loadState = dataCollectionLoadState({
    error,
    labels,
    onRetry,
    pending: pending && !isReloading,
    skeleton: <ProjectsTasksSkeleton label={labels.loading} />,
  })

  const hasTasks = total === undefined ? tasks.length > 0 : total > 0
  const showSavedViews = savedViews !== undefined || savedViewsLoading

  return (
    <DataCollectionFrame
      className={className}
      data-block="projects"
      title={labels.title}
      toolbar={
        <ProjectsTasksToolbar
          archivedFilter={archivedFilter}
          assigneeFilter={assigneeFilter}
          assignees={assignees}
          assigneesLoading={assigneesLoading}
          groupBy={groupBy}
          kanbanGroupBy={kanbanGroupBy}
          labels={labels}
          left={
            showSavedViews ? (
              <DataCollectionViewSwitcher<(typeof allTasksView)[number]>
                label={labels.viewList}
                locale={locale}
                modified={savedViewModified}
                onSavedViewCreate={onSavedViewCreate}
                onSavedViewDelete={onSavedViewDelete}
                onSavedViewDuplicate={onSavedViewDuplicate}
                onSavedViewRename={onSavedViewRename}
                onSavedViewSelect={setSavedViewId}
                onSavedViewUpdate={onSavedViewUpdate}
                onViewChange={() => setSavedViewId(null)}
                savedViewId={savedViewId}
                savedViewLabels={labels.savedViews}
                savedViews={savedViews}
                savedViewsLoading={savedViewsLoading}
                view="all"
                viewLabels={{ all: labels.allTasks }}
                views={allTasksView}
              />
            ) : undefined
          }
          loading={Boolean(loadState)}
          mode={mode}
          onArchivedFilterChange={
            onArchivedFilterChange ? setArchivedFilter : undefined
          }
          onAssigneeFilterChange={
            onAssigneeFilterChange ? setAssigneeFilter : undefined
          }
          onCreate={onCreate}
          onGroupByChange={setGroupBy}
          onModeChange={setMode}
          onSavePreference={onSavePreference}
          onSearchChange={onSearchChange ? setSearch : undefined}
          onSortChange={onSortChange ? setSort : undefined}
          onStatusFilterChange={
            onStatusFilterChange ? setStatusFilter : undefined
          }
          onTagFilterChange={onTagFilterChange ? setTagFilter : undefined}
          search={search}
          sort={sort}
          statusFilter={statusFilter}
          tagFilter={tagFilter}
          tags={tags}
          tagsLoading={tagsLoading}
          viewSettingsSchema={viewSettingsSchema}
        />
      }
    >
      {loadState ?? (
        <DataCollectionReloading label={labels.loading} reloading={isReloading}>
          <DataCollection<ProjectsTask>
            collapsedGroupIds={collapsedGroupIds}
            collection={collection}
            emptyMessage={filtered ? labels.noResult : labels.empty}
            footer={
              pageCount !== undefined && hasTasks ? (
                <CollectionPagination
                  buttonLabels={labels.paginationButtons}
                  formatRange={labels.pageRange}
                  label={labels.pagination}
                  onPageChange={setPage}
                  page={page}
                  pageCount={pageCount}
                  pageSize={pageSize}
                  total={total}
                />
              ) : undefined
            }
            getGroupToggleLabel={labels.groupToggle}
            getRowOpenLabel={(task) => labels.openTask(task.title)}
            groupBy={activeGroupBy}
            kanban={kanban}
            label={labels.title}
            mode={mode}
            onCollapsedGroupIdsChange={(groupIds) =>
              setCollapsedGroupIds([...groupIds])
            }
            onGroupByChange={(next) => setGroupBy(pickGroupBy(next))}
            onOpen={openTask ? (task) => openTask(task.id) : undefined}
            renderKanbanRecord={renderProjectsTasksKanbanCard(context)}
            selectionActions={
              selectable
                ? ({ clearSelection, selectedCount, selectedRows }) => (
                    <ActionBar
                      actions={disableWhileReloading(
                        createProjectsTasksSelectionActions({
                          assignees,
                          labels,
                          onBulkArchive,
                          onBulkAssigneeChange,
                          onBulkPriorityChange,
                          onBulkStatusChange,
                          onBulkTypeChange,
                          onDone: clearSelection,
                          selectedRows,
                          types,
                        }),
                        isReloading,
                      )}
                      clearSelectionLabel={labels.clearSelection}
                      formatSelection={labels.selectedCount}
                      label={labels.selectionActions}
                      onClearSelection={clearSelection}
                      selectedCount={selectedCount}
                      selectedRows={selectedRows}
                    />
                  )
                : undefined
            }
            table={table}
          />
        </DataCollectionReloading>
      )}
    </DataCollectionFrame>
  )
}
