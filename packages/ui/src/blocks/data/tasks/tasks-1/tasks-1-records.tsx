import {
  ListRow,
  ListRowBody,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
} from '@tc96/ui/patterns/list-view/components/list-row'
import {
  ListViewHeader,
  ListViewHeaderCell,
  ListViewHeaderSelect,
} from '@tc96/ui/patterns/list-view/components/list-view-header'
import { IconLabelProperty } from '@tc96/ui/patterns/properties/display/icon-label/icon-label-property'
import { cn } from '@tc96/utils'
import { DataCollectionKanbanCard } from '../../shared/collection/data-collection-record-parts'
import type {
  TasksSort,
  TasksSortColumn,
  TasksSortDirection,
  TasksTask,
} from '../shared'
import {
  TasksAssigneesField,
  TasksDueField,
  type TasksFieldContext,
  TasksPriorityField,
  TasksPriorityMark,
  TasksStatusMark,
  TasksTags,
} from '../shared/tasks-fields'
import { TasksListRowFields } from '../shared/tasks-records'
import { tasks1LeadingWidth } from './tasks-1-options'
import type { Tasks1Labels } from './types'

export interface Tasks1ListHeaderSelection {
  checked: boolean
  indeterminate: boolean
  onCheckedChange: (checked: boolean) => void
}

export interface Tasks1ListHeaderProps {
  /** Resolved texts of the block, with every key present. */
  labels: Tasks1Labels
  /**
   * State of the select-all checkbox; without it the checkbox does not render.
   */
  selection?: Tasks1ListHeaderSelection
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
export function Tasks1ListHeader({
  labels,
  onSort,
  selection,
  sort,
  sortDirection,
}: Readonly<Tasks1ListHeaderProps>) {
  const sortable = (column: TasksSortColumn) => {
    const direction = sort === column ? sortDirection : null
    return {
      onSort: onSort ? () => onSort(column) : undefined,
      sortDirection: direction,
      sortLabel: onSort ? labels.sortColumn(column, direction) : undefined,
    }
  }

  return (
    <ListViewHeader data-slot="tasks-1-list-header">
      {selection ? (
        <ListViewHeaderSelect
          aria-label={labels.selectAll}
          checked={selection.checked}
          className={cn(tasks1LeadingWidth, '-me-0.5 ps-1')}
          indeterminate={selection.indeterminate}
          onCheckedChange={(checked) =>
            selection.onCheckedChange(checked === true)
          }
        />
      ) : (
        <ListViewHeaderCell
          always
          className={cn(tasks1LeadingWidth, '-me-0.5 ps-1')}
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

export const renderTasks3ListRow =
  (context: TasksFieldContext) => (task: TasksTask) => {
    const { labels, onOpen, onSelectedChange, selectedIds } = context
    const selected = selectedIds.has(task.id)
    return (
      <ListRow
        data-slot="tasks-1-row"
        interactive={Boolean(onOpen)}
        selected={selected}
      >
        <ListRowLeading className={cn(tasks1LeadingWidth, '-me-0.5 ps-1')}>
          {onSelectedChange ? (
            <ListRowSelect
              aria-label={labels.selectTask(task.title)}
              checked={selected}
              className="me-0"
              onCheckedChange={(checked) =>
                onSelectedChange(task.id, checked === true)
              }
            />
          ) : (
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
                leading={<TasksStatusMark context={context} item={task} />}
                variant="plain"
              />
            </ListRowTitle>
          </ListRowHeader>
        </ListRowBody>
        <TasksListRowFields context={context} item={task} />
      </ListRow>
    )
  }

export const renderTasks3KanbanCard =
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
