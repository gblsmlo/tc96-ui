import { DataGridSearch } from '@tc96/ui/patterns/data-grid/components/data-grid-search'
import type { DataGridColumnMeta } from '@tc96/ui/patterns/data-grid/types'
import type { UseDataTableReturn } from '@tc96/ui/patterns/data-table/use-data-table'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import {
  ViewSettingsMenu,
  type ViewSettingsSchemaOption,
  type ViewSettingsValue,
} from '@tc96/ui/patterns/view-settings/components'
import { useMemo } from 'react'
import { dataPriorities } from '../shared/properties/data-priority'
import { TableToolbar, TableToolbarButton } from '../shared/table/table-toolbar'
import {
  createProjectsQueueViewSettings,
  type ProjectsQueueHideableColumnId,
  type ProjectsQueueViewSettingsSchema,
} from './projects-queue-schema-ui'
import type { ProjectsQueueLabels, ProjectsQueueTask } from './types'

export interface ProjectsQueueToolbarProps {
  /** Description shown under the title in the toolbar heading. */
  description: string
  /** Resolved texts of the block, with every key present. */
  labels: ProjectsQueueLabels
  /** Renders the primary create button; called when it is pressed. */
  onCreate?: () => void
  /** Called when the Mostrar subtarefas switch changes. */
  onShowSubtasksChange?: (showSubtasks: boolean) => void
  /** The projects the Projeto filter offers. */
  projects: readonly string[]
  /** Whether sub-tasks show under their task. */
  showSubtasks: boolean
  /**
   * The table instance whose sort, columns, density and filters the toolbar
   * menus read and change.
   */
  table: UseDataTableReturn<ProjectsQueueTask>['table']
  /** The Configurações menu as data; built from `labels` when absent. */
  viewSettingsSchema?: ProjectsQueueViewSettingsSchema
}

const hideableColumns: readonly ProjectsQueueHideableColumnId[] = [
  'status',
  'assignee',
  'priority',
  'project',
]

const sameIds = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((id) => b.includes(id))

/**
 * Toolbar of `ProjectsQueue`: the heading on the left and the controls (search,
 * view settings menu and the action buttons) on the right. The block builds it
 * from its own props, so it is not meant to be mounted alone.
 */
export function ProjectsQueueToolbar({
  description,
  labels,
  onCreate,
  onShowSubtasksChange,
  projects,
  showSubtasks,
  table,
  viewSettingsSchema,
}: Readonly<ProjectsQueueToolbarProps>) {
  const hasSubtasksToggle = Boolean(onShowSubtasksChange)
  const schema = useMemo(
    () =>
      viewSettingsSchema ??
      createProjectsQueueViewSettings({
        columns: hideableColumns,
        labels,
        showSubtasksToggle: hasSubtasksToggle,
      }),
    [hasSubtasksToggle, labels, viewSettingsSchema],
  )
  const filters = table.store.state.columnFilters
  const filterValue = (id: string) => {
    const value = filters.find((filter) => filter.id === id)?.value
    return typeof value === 'string' && value !== '' ? value : null
  }
  const setFilter = (id: string, value: string | null) => {
    table.getColumn(id)?.setFilterValue(value || undefined)
    table.setPageIndex(0)
  }
  const sortColumns = table
    .getAllLeafColumns()
    .filter((column) => column.getCanSort())
  const sortOptions = sortColumns.flatMap((column) => {
    const meta = (column.columnDef.meta ?? {}) as DataGridColumnMeta
    const columnLabel = meta.label ?? column.id
    return (['asc', 'desc'] as const).map(
      (direction): ViewSettingsSchemaOption => ({
        label: labels.sortOption(columnLabel, direction),
        value: `${column.id}-${direction}`,
      }),
    )
  })
  const activeSort = table.store.state.sorting[0]
  const sortValue = activeSort
    ? `${activeSort.id}-${activeSort.desc ? 'desc' : 'asc'}`
    : null
  const visibleColumnIds = hideableColumns.filter(
    (id) => table.getColumn(id)?.getIsVisible() ?? false,
  )
  const value: ViewSettingsValue<typeof schema> = {
    columns: visibleColumnIds,
    priority:
      dataPriorities.find((item) => item === filterValue('priority')) ?? null,
    project: filterValue('project'),
    sort: sortOptions.some((option) => option.value === sortValue)
      ? sortValue
      : null,
    subtasks: showSubtasks,
  }

  return (
    <TableToolbar
      aria-label={labels.toolbar}
      left={
        <CollectionToolbarHeading>
          <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
          <CollectionToolbarDescription>
            {description}
          </CollectionToolbarDescription>
        </CollectionToolbarHeading>
      }
      right={
        <>
          <DataGridSearch
            aria-label={labels.search}
            className="w-40 sm:w-64"
            placeholder={labels.search}
            table={table}
          />
          <ViewSettingsMenu
            formatTriggerLabel={labels.filtersTrigger}
            onValueChange={(next, details) => {
              if (details.reason === 'clear') {
                table.resetColumnFilters()
                table.setPageIndex(0)
                return
              }
              if (
                'subtasks' in next &&
                next.subtasks !== showSubtasks &&
                onShowSubtasksChange
              ) {
                onShowSubtasksChange(next.subtasks)
              }
              if (next.sort !== value.sort) {
                const column = sortColumns.find(
                  (entry) =>
                    next.sort === `${entry.id}-asc` ||
                    next.sort === `${entry.id}-desc`,
                )
                if (next.sort === null || !column) table.resetSorting()
                else column.toggleSorting(next.sort.endsWith('-desc'))
              }
              if (!sameIds(next.columns, value.columns)) {
                for (const id of hideableColumns) {
                  const visible = next.columns.includes(id)
                  if (visible !== value.columns.includes(id)) {
                    table.getColumn(id)?.toggleVisibility(visible)
                  }
                }
              }
              if (next.priority !== value.priority) {
                setFilter('priority', next.priority)
              }
              if (next.project !== value.project) {
                setFilter('project', next.project)
              }
            }}
            options={{
              project: projects.map((project) => ({
                label: project,
                value: project,
              })),
              sort: sortOptions,
            }}
            schema={schema}
            value={value}
          />
          {onCreate ? (
            <TableToolbarButton onClick={onCreate} variant="default">
              {labels.create}
            </TableToolbarButton>
          ) : null}
        </>
      }
    />
  )
}
