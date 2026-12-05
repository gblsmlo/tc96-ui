'use client'

import { Badge } from '@tc96/ui/badge'
import { DataGridPagination } from '@tc96/ui/patterns/data-grid/components/data-grid-pagination'
import { DataTable } from '@tc96/ui/patterns/data-table/data-table'
import { useDataTable } from '@tc96/ui/patterns/data-table/use-data-table'
import {
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/ui/tabs'
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import {
  DataCollectionReloading,
  isDataCollectionReloading,
} from '../shared/collection/data-collection-load-state'
import { TableFrame } from '../shared/table/table-frame'
import { tableLoadState } from '../shared/table/table-load-state'
import { sortFromSorting, sortingFromSort } from '../shared/table/table-state'
import { TableToolbar } from '../shared/table/table-toolbar'
import { createProjectsQueueColumns } from './projects-queue-columns'
import { resolveProjectsQueueLabels } from './projects-queue-labels'
import { ProjectsQueueSkeleton } from './projects-queue-skeleton'
import { ProjectsQueueToolbar } from './projects-queue-toolbar'
import type {
  ProjectsQueueProps,
  ProjectsQueueTask,
  ProjectsQueueView,
} from './types'

const projectsQueueViews: readonly ProjectsQueueView[] = [
  'all',
  'active',
  'backlog',
]

const defaultPageSizeOptions: readonly number[] = [5, 10, 20]

const subtasksOf = (task: ProjectsQueueTask) => task.subtasks

function collectProjects(tasks: readonly ProjectsQueueTask[]): string[] {
  const projects = new Set<string>()
  const visit = (list: readonly ProjectsQueueTask[]) => {
    for (const task of list) {
      projects.add(task.project)
      if (task.subtasks) visit(task.subtasks)
    }
  }
  visit(tasks)
  return [...projects]
}

/**
 * A task queue on the collection Data Table (a semantic `<table>`, the `table`
 * layout) where a task carries its sub-tasks: a toolbar with the title, the
 * count and the sub-tasks state, the search, a Configurações menu and Nova
 * tarefa, then Todas, Ativas and Backlog tabs with their counts and a table
 * with the task, its status, the assignee, the priority and the project. Reach
 * for it on a delivery or backlog screen where work splits into smaller steps
 * that ride with their parent.
 *
 * It is a section, not a page: it renders no `main` landmark. The tabs, the
 * expanded rows, the sub-tasks switch and the sort are the consumer's, so they
 * are controlled (`view`, `expanded`, `showSubtasks`, `sort`) and reported
 * (`onViewChange`, `onExpandedChange`, `onShowSubtasksChange`, `onSortChange`).
 */
export function ProjectsQueue({
  className,
  error,
  expanded,
  labels: labelsProp,
  onCreate,
  onExpandedChange,
  onRetry,
  onRowAction,
  onShowSubtasksChange,
  onSortChange,
  onViewChange,
  pageSize = 5,
  pageSizeOptions = defaultPageSizeOptions,
  pending,
  rowActions,
  showSubtasks = true,
  sort,
  tasks,
  view = 'all',
  viewCounts,
  viewSettingsSchema,
}: Readonly<ProjectsQueueProps>) {
  const labels = useMemo(
    () => resolveProjectsQueueLabels(labelsProp),
    [labelsProp],
  )
  const rowActionRef = useRef(onRowAction)
  useLayoutEffect(() => {
    rowActionRef.current = onRowAction
  })
  const handleRowAction = useCallback(
    (actionId: string, taskId: string) =>
      rowActionRef.current?.(actionId, taskId),
    [],
  )
  const hasRowMenu = Boolean(onRowAction)
  const columns = useMemo(
    () =>
      createProjectsQueueColumns({
        labels,
        onRowAction: hasRowMenu ? handleRowAction : undefined,
        rowActions,
      }),
    [handleRowAction, hasRowMenu, labels, rowActions],
  )
  const projects = useMemo(() => collectProjects(tasks), [tasks])
  const rows = useMemo(
    () =>
      showSubtasks ? tasks : tasks.map(({ subtasks: _, ...task }) => task),
    [showSubtasks, tasks],
  )

  const controlledSorting = useMemo(
    () => (sort === undefined ? undefined : sortingFromSort(sort)),
    [sort],
  )
  const { table } = useDataTable<ProjectsQueueTask>({
    columns,
    data: rows,
    density: 'medium',
    enableExpanding: showSubtasks,
    enablePagination: true,
    enableSorting: true,
    expanded,
    getRowId: (task) => task.id,
    getSubRows: subtasksOf,
    onExpandedChange,
    onSortingChange: onSortChange
      ? (sorting) => onSortChange(sortFromSorting(sorting))
      : undefined,
    pageSize,
    sorting: controlledSorting,
  })

  const isReloading = isDataCollectionReloading(pending, tasks.length)

  const loadState = tableLoadState({
    error,
    labels,
    onRetry,
    pending: pending && !isReloading,
    skeleton: <ProjectsQueueSkeleton label={labels.loading} />,
  })

  const content = (
    <div className="grid gap-4">
      <DataTable
        aria-label={labels.title}
        emptyMessage={labels.empty}
        table={table}
      />
      <DataGridPagination
        pageSizeLabel={labels.rowsPerPage}
        pageSizeOptions={pageSizeOptions}
        table={table}
      />
    </div>
  )

  return (
    <TableFrame
      className={className}
      data-block="projects"
      title={labels.title}
      toolbar={
        loadState ? (
          <TableToolbar
            aria-label={labels.toolbar}
            left={
              <CollectionToolbarHeading>
                <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
              </CollectionToolbarHeading>
            }
          />
        ) : (
          <ProjectsQueueToolbar
            description={labels.summary(tasks.length, showSubtasks)}
            labels={labels}
            onCreate={onCreate}
            onShowSubtasksChange={onShowSubtasksChange}
            projects={projects}
            showSubtasks={showSubtasks}
            table={table}
            viewSettingsSchema={viewSettingsSchema}
          />
        )
      }
    >
      {loadState ?? (
        <DataCollectionReloading label={labels.loading} reloading={isReloading}>
          {onViewChange ? (
            <Tabs
              onValueChange={(next) => onViewChange(next as ProjectsQueueView)}
              value={view}
            >
              <TabsList aria-label={labels.viewsLabel} variant="underline">
                {projectsQueueViews.map((id) => (
                  <TabsTab data-view={id} key={id} value={id}>
                    {labels.views[id]}
                    {viewCounts ? (
                      <Badge className="tabular-nums" variant="secondary">
                        {viewCounts[id]}
                      </Badge>
                    ) : null}
                  </TabsTab>
                ))}
              </TabsList>
              <TabsPanel className="pt-2" value={view}>
                {content}
              </TabsPanel>
            </Tabs>
          ) : (
            content
          )}
        </DataCollectionReloading>
      )}
    </TableFrame>
  )
}
