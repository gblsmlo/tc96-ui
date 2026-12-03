import {
  DataTableExpandToggle,
  type DataTableExpandToggleProps,
} from '@tc96/ui/patterns/data-table/data-table-expand-toggle'
import type { DataTableColumnDef } from '@tc96/ui/patterns/data-table/data-table-features'
import { createDataTableSelectColumn } from '@tc96/ui/patterns/data-table/data-table-select-column'
import { PropertyMetaIcon } from '@tc96/ui/property-meta'
import {
  ProjectsTasksArchivedMark,
  ProjectsTasksAssigneeField,
  ProjectsTasksDueField,
  type ProjectsTasksFieldContext,
  ProjectsTasksPriorityField,
  ProjectsTasksStartField,
  ProjectsTasksStatusField,
  ProjectsTasksTagsField,
  ProjectsTasksTypeField,
} from './projects-tasks-fields'
import { projectsTasksStatusAppearance } from './projects-tasks-options'
import type { ProjectsTask, ProjectsTasksColumnId } from './types'

type TaskRow = DataTableExpandToggleProps<ProjectsTask>['row']

function ProjectsTasksTitleCell({
  context,
  row,
}: Readonly<{ context: ProjectsTasksFieldContext; row: TaskRow }>) {
  const { labels } = context
  const task = row.original
  return (
    <DataTableExpandToggle
      getLabel={(current, expanded) =>
        expanded
          ? labels.collapse(current.original.title)
          : labels.expand(current.original.title)
      }
      row={row}
    >
      <span className="flex min-w-0 items-center gap-2">
        <PropertyMetaIcon
          className="size-4 shrink-0"
          meta={projectsTasksStatusAppearance[task.status]}
        />
        <span className="grid min-w-0 gap-0.5" data-slot="projects-tasks-title">
          <span className="flex min-w-0 items-center gap-2">
            <span className="min-w-0 truncate font-medium">{task.title}</span>
            <ProjectsTasksArchivedMark context={context} item={task} />
          </span>
          {task.description ? (
            <span className="truncate text-muted-foreground">
              {task.description}
            </span>
          ) : null}
        </span>
      </span>
    </DataTableExpandToggle>
  )
}

function createProjectsTasksSelectColumn(
  context: ProjectsTasksFieldContext,
): DataTableColumnDef<ProjectsTask> {
  const { labels } = context
  const column = createDataTableSelectColumn<ProjectsTask>({
    getRowLabel: (task) => labels.selectTask(task.title),
    selectAllLabel: labels.selectAll,
  })
  const { cell } = column
  return {
    ...column,
    cell: (cellContext) =>
      cellContext.row.getCanSelect() && typeof cell === 'function'
        ? cell(cellContext)
        : null,
  }
}

export function createProjectsTasksColumns(
  context: ProjectsTasksFieldContext,
  selectable: boolean,
): DataTableColumnDef<ProjectsTask>[] {
  const { labels } = context
  const column = (id: ProjectsTasksColumnId) => ({
    header: labels.columns[id],
    id,
    meta: { label: labels.columns[id] },
  })

  return [
    ...(selectable ? [createProjectsTasksSelectColumn(context)] : []),
    {
      ...column('title'),
      accessorFn: (task) => task.title,
      cell: ({ row }) => <ProjectsTasksTitleCell context={context} row={row} />,
      size: 360,
    },
    {
      ...column('type'),
      accessorFn: (task) => task.type,
      cell: ({ row }) => (
        <ProjectsTasksTypeField context={context} item={row.original} />
      ),
      size: 170,
    },
    {
      ...column('priority'),
      accessorFn: (task) => task.priority,
      cell: ({ row }) => (
        <ProjectsTasksPriorityField context={context} item={row.original} />
      ),
      size: 150,
    },
    {
      ...column('status'),
      accessorFn: (task) => task.status,
      cell: ({ row }) => (
        <ProjectsTasksStatusField context={context} item={row.original} />
      ),
      size: 170,
    },
    {
      ...column('start'),
      accessorFn: (task) => task.startAt,
      cell: ({ row }) => (
        <ProjectsTasksStartField context={context} item={row.original} />
      ),
      size: 140,
    },
    {
      ...column('due'),
      accessorFn: (task) => task.dueAt,
      cell: ({ row }) => (
        <ProjectsTasksDueField context={context} item={row.original} />
      ),
      size: 150,
    },
    {
      ...column('assignee'),
      accessorFn: (task) => task.assigneeId,
      cell: ({ row }) => (
        <ProjectsTasksAssigneeField context={context} item={row.original} />
      ),
      size: 190,
    },
    {
      ...column('tags'),
      accessorFn: (task) => task.tagIds,
      cell: ({ row }) => (
        <ProjectsTasksTagsField context={context} item={row.original} />
      ),
      size: 220,
    },
  ]
}
