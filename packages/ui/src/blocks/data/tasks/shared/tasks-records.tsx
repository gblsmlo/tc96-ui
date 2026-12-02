import {
  ListRow,
  ListRowBody,
  ListRowField,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
} from '@tc96/ui/patterns/list-view/components/list-row'
import {
  ListViewHeader,
  ListViewHeaderCell,
  ListViewHeaderSelect,
} from '@tc96/ui/patterns/list-view/components/list-view-header'
import { IconLabelProperty } from '@tc96/ui/patterns/properties/display/icon-label/icon-label-property'
import { cn } from '@tc96/utils'
import { DataCollectionKanbanCard } from '../../shared/collection/data-collection-record-parts'
import {
  TasksAssigneesField,
  TasksDueField,
  type TasksFieldContext,
  TasksKindField,
  TasksPriorityField,
  TasksPriorityMark,
  TasksStatusMark,
  TasksTags,
  TasksTagsField,
} from './tasks-fields'
import type {
  TasksColumnId,
  TasksGroupBy,
  TasksLabels,
  TasksSort,
  TasksSortColumn,
  TasksSortDirection,
  TasksTask,
} from './types'

const tasksLeadingWidth = 'w-5'

export const tasksListToggleableColumns: readonly TasksColumnId[] = [
  'kind',
  'priority',
  'due',
  'tags',
  'assignees',
]

/**
 * The trailing fields of a list row (Projeto, Prioridade, Vencimento, Tags and
 * Responsáveis), without the columns hidden by `visibleColumns` or the one the
 * list is grouped by.
 */
export function TasksListRowFields({
  context,
  groupBy = null,
  item,
}: Readonly<{
  /** Shared data and callbacks of the collection, read by every field. */
  context: TasksFieldContext
  /** The active grouping; the field it groups by is not repeated in the row. */
  groupBy?: TasksGroupBy | null
  /** The task the field renders. */
  item: TasksTask
}>) {
  const { visibleColumns } = context
  const shows = (column: TasksColumnId) =>
    visibleColumns.has(column) && column !== groupBy
  return (
    <ListRowTrailing>
      <ListRowField always>
        {shows('kind') ? (
          <TasksKindField context={context} item={item} />
        ) : null}
        {shows('priority') ? (
          <TasksPriorityField context={context} item={item} />
        ) : null}
        {shows('due') ? <TasksDueField context={context} item={item} /> : null}
        {shows('tags') ? (
          <TasksTagsField context={context} item={item} />
        ) : null}
        {shows('assignees') ? (
          <TasksAssigneesField context={context} item={item} />
        ) : null}
      </ListRowField>
    </ListRowTrailing>
  )
}

export interface TasksListHeaderSelection {
  checked: boolean
  indeterminate: boolean
  onCheckedChange: (checked: boolean) => void
}

export interface TasksListHeaderProps {
  /** Resolved texts of the block, with every key present. */
  labels: TasksLabels
  /**
   * State of the select-all checkbox; without it the checkbox does not render.
   */
  selection?: TasksListHeaderSelection
  /** Called with the column whose header the user clicked. */
  onSort?: (column: TasksSortColumn) => void
  /** The active sort. */
  sort: TasksSort
  /** The direction of the active sort. */
  sortDirection: TasksSortDirection
}

/**
 * Header row of the list layout: the select-all checkbox, when `selection` is
 * passed, and the title column, sortable when `onSort` is passed.
 */
export function TasksListHeader({
  labels,
  onSort,
  selection,
  sort,
  sortDirection,
}: Readonly<TasksListHeaderProps>) {
  const sortable = (column: TasksSortColumn) => {
    const direction = sort === column ? sortDirection : null
    return {
      onSort: onSort ? () => onSort(column) : undefined,
      sortDirection: direction,
      sortLabel: onSort ? labels.sortColumn(column, direction) : undefined,
    }
  }

  return (
    <ListViewHeader data-slot="tasks-list-header">
      {selection ? (
        <ListViewHeaderSelect
          aria-label={labels.selectAll}
          checked={selection.checked}
          className={cn(tasksLeadingWidth, '-me-0.5 ps-1')}
          indeterminate={selection.indeterminate}
          onCheckedChange={(checked) =>
            selection.onCheckedChange(checked === true)
          }
        />
      ) : (
        <ListViewHeaderCell
          always
          className={cn(tasksLeadingWidth, '-me-0.5 ps-1')}
        />
      )}
      <ListViewHeaderCell
        always
        className="min-w-80 flex-1"
        {...sortable('title')}
      >
        {labels.columns.title}
      </ListViewHeaderCell>
    </ListViewHeader>
  )
}

export const renderTasksListRow =
  (context: TasksFieldContext, groupBy: TasksGroupBy | null = null) =>
  (task: TasksTask) => {
    const { labels, onOpen, onSelectedChange, selectedIds } = context
    const selected = selectedIds.has(task.id)
    return (
      <ListRow
        data-slot="tasks-row"
        interactive={Boolean(onOpen)}
        selected={selected}
      >
        <ListRowLeading className={cn(tasksLeadingWidth, '-me-0.5 ps-1')}>
          {onSelectedChange ? (
            <ListRowSelect
              aria-label={labels.selectTask(task.title)}
              checked={selected}
              className="me-0"
              onCheckedChange={(checked) =>
                onSelectedChange(task.id, checked === true)
              }
            />
          ) : groupBy === 'priority' ? null : (
            <TasksPriorityMark context={context} item={task} />
          )}
        </ListRowLeading>
        <ListRowBody>
          <ListRowHeader>
            <ListRowTitle>
              <IconLabelProperty
                className="gap-2 font-medium text-foreground"
                label={
                  onOpen ? (
                    <ListRowOpenTrigger
                      aria-label={labels.openTask(task.title)}
                      onClick={() => onOpen(task.id)}
                    >
                      {task.title}
                    </ListRowOpenTrigger>
                  ) : (
                    task.title
                  )
                }
                leading={
                  groupBy === 'status' ? undefined : (
                    <TasksStatusMark context={context} item={task} />
                  )
                }
                variant="plain"
              />
            </ListRowTitle>
          </ListRowHeader>
        </ListRowBody>
        <TasksListRowFields context={context} groupBy={groupBy} item={task} />
      </ListRow>
    )
  }

export const renderTasksKanbanCard =
  (context: TasksFieldContext) => (task: TasksTask) => {
    const {
      labels,
      onAssigneesChange,
      onDueChange,
      onOpen,
      onPriorityChange,
      kinds,
      visibleColumns,
    } = context
    const kind = visibleColumns.has('kind')
      ? kinds.find((item) => item.id === task.kindId)
      : undefined
    return (
      <DataCollectionKanbanCard
        caption={kind ? [kind.label] : []}
        fields={[
          ...(visibleColumns.has('due')
            ? [
                {
                  id: 'due',
                  interactive: Boolean(onDueChange),
                  label: labels.columns.due,
                  value: <TasksDueField context={context} item={task} />,
                },
              ]
            : []),
          ...(visibleColumns.has('priority')
            ? [
                {
                  id: 'priority',
                  interactive: Boolean(onPriorityChange),
                  label: labels.columns.priority,
                  value: <TasksPriorityField context={context} item={task} />,
                },
              ]
            : []),
          ...(visibleColumns.has('assignees')
            ? [
                {
                  id: 'assignees',
                  interactive: Boolean(onAssigneesChange),
                  label: labels.columns.assignees,
                  value: <TasksAssigneesField context={context} item={task} />,
                },
              ]
            : []),
        ]}
        footer={
          visibleColumns.has('tags') && task.tagIds.length > 0 ? (
            <TasksTags context={context} item={task} />
          ) : undefined
        }
        onOpen={onOpen ? () => onOpen(task.id) : undefined}
        openLabel={labels.openTask(task.title)}
        title={task.title}
      />
    )
  }
