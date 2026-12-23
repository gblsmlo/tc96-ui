import { DotsThreeIcon, StarIcon } from '@phosphor-icons/react'
import {
  ListRow,
  ListRowAction,
  ListRowBody,
  ListRowDescription,
  ListRowField,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
  ListView,
  type ListViewColumn,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { useState } from 'react'
import { DescriptionSegments } from '../collection/fixtures/description-segments'
import {
  AssigneeField,
  DueField,
  PriorityField,
  StatusField,
  type UpdateTask,
} from '../collection/fixtures/task-fields'
import { useTasks } from '../collection/fixtures/task-renderers'
import {
  initialTasks,
  statusOptions,
  type Task,
} from '../collection/fixtures/tasks'
import type { ListControls } from './list-view-controls.ts'
import { createTaskCollection } from './list-view-data.tsx'
import { propertyLabels } from '../../vocabulary/pt-br/vocabulary.ts'

const ignore = () => undefined

const SELECT_INSET = 10

const fieldWidths = {
  due: 'w-[100px]',
  priority: 'w-[90px]',
  status: 'w-[130px]',
} as const

const headerColumnsOf = ({
  action,
  field,
}: Readonly<{
  action: boolean
  field: boolean
}>): readonly ListViewColumn[] => [
  { always: true, id: 'title', label: 'Tarefa' },
  ...(field
    ? [
        {
          always: true,
          className: fieldWidths.status,
          id: 'status',
          label: propertyLabels.status,
        },
        {
          always: true,
          className: fieldWidths.priority,
          id: 'priority',
          label: propertyLabels.priority,
        },
        {
          always: true,
          className: fieldWidths.due,
          id: 'due',
          label: propertyLabels.dueDate,
        },
        {
          always: true,
          className: action ? 'w-[52px]' : 'w-6',
          id: 'trailing',
          label: '',
        },
      ]
    : []),
]

type RowControls = Pick<
  ListControls,
  | 'action'
  | 'density'
  | 'description'
  | 'field'
  | 'iconButton'
  | 'interactive'
  | 'leading'
  | 'selection'
  | 'trigger'
>

function TaskListRow({
  action,
  density,
  description,
  field,
  fieldColumns,
  iconButton,
  interactive,
  leading,
  onChange,
  onSelectedChange,
  selected,
  selection,
  task,
  trigger,
}: Readonly<
  RowControls & {
    fieldColumns: boolean
    onChange: UpdateTask
    onSelectedChange: (selected: boolean) => void
    selected: boolean
    task: Task
  }
>) {
  const StatusIcon = statusOptions.find(
    (option) => option.value === task.status,
  )?.icon
  const icon =
    leading && StatusIcon ? (
      <IconFrame shape="rounded">
        <StatusIcon aria-hidden="true" />
      </IconFrame>
    ) : null
  const selectProps = {
    'aria-label': `Selecionar ${task.title}`,
    checked: selected,
    onCheckedChange: onSelectedChange,
  }

  return (
    <ListRow
      className={
        fieldColumns && selection !== 'none' && !(selection === 'icon' && icon)
          ? 'ps-4'
          : undefined
      }
      density={density}
      interactive={interactive}
      selected={selected}
    >
      {selection === 'icon' && icon ? (
        <ListRowLeading>
          <ListRowSelect {...selectProps}>{icon}</ListRowSelect>
        </ListRowLeading>
      ) : selection === 'checkbox' || icon || iconButton ? (
        <ListRowLeading className={iconButton ? '-me-2' : undefined}>
          {selection === 'none' ? null : <ListRowSelect {...selectProps} />}
          {icon}
          {iconButton ? (
            <Button
              aria-label={`Favoritar ${task.title}`}
              size="icon-sm"
              variant="ghost"
            >
              <StarIcon aria-hidden="true" />
            </Button>
          ) : null}
        </ListRowLeading>
      ) : null}
      <ListRowBody>
        <ListRowTitle>
          {trigger ? (
            <ListRowOpenTrigger onClick={ignore}>
              {task.title}
            </ListRowOpenTrigger>
          ) : (
            task.title
          )}
        </ListRowTitle>
        {description ? (
          <ListRowDescription>
            <DescriptionSegments segments={[task.id, task.description]} />
          </ListRowDescription>
        ) : null}
      </ListRowBody>
      {field || action ? (
        <ListRowTrailing>
          {field ? (
            <ListRowField always className={fieldColumns ? 'gap-3' : undefined}>
              <div className={fieldColumns ? fieldWidths.status : undefined}>
                <StatusField onChange={onChange} task={task} variant="plain" />
              </div>
              <div className={fieldColumns ? fieldWidths.priority : undefined}>
                <PriorityField
                  onChange={onChange}
                  task={task}
                  variant="plain"
                />
              </div>
              <div className={fieldColumns ? fieldWidths.due : undefined}>
                <DueField onChange={onChange} task={task} variant="plain" />
              </div>
              <AssigneeField
                display="avatar"
                onChange={onChange}
                task={task}
                variant="plain"
              />
            </ListRowField>
          ) : null}
          {action ? (
            <ListRowAction>
              <Button
                aria-label={`Mais ações de ${task.title}`}
                size="icon-sm"
                variant="ghost"
              >
                <DotsThreeIcon aria-hidden="true" />
              </Button>
            </ListRowAction>
          ) : null}
        </ListRowTrailing>
      ) : null}
    </ListRow>
  )
}

export interface PlaygroundListProps extends ListControls {
  onRecordAdd?: (groupId: string) => void
}

export const PlaygroundList = ({
  action,
  addAction,
  collapseEmptyGroups,
  density,
  description,
  empty,
  emptyGroupLabel,
  emptyMessage,
  field,
  groupIcon,
  grouped,
  header,
  iconButton,
  interactive,
  leading,
  loading,
  onRecordAdd = ignore,
  selection,
  separated,
  trigger,
}: Readonly<PlaygroundListProps>) => {
  const { tasks, updateTask } = useTasks(initialTasks)
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  )
  const toggle = (id: string, next: boolean) =>
    setSelectedIds((current) => {
      const updated = new Set(current)
      if (next) updated.add(id)
      else updated.delete(id)
      return updated
    })

  const records = empty ? [] : tasks
  const allSelected =
    records.length > 0 && records.every((task) => selectedIds.has(task.id))

  return (
    <ListView<Task>
      collapseEmptyGroups={collapseEmptyGroups}
      columns={header ? headerColumnsOf({ action, field }) : undefined}
      selection={
        header && selection !== 'none'
          ? {
              ...(selection === 'icon' && leading
                ? {}
                : { inset: SELECT_INSET }),
              ...(leading && !iconButton
                ? {
                    mediaSize: 36,
                    overlay: selection === 'icon',
                  }
                : {}),
              'aria-label': 'Selecionar todas as tarefas',
              checked: allSelected,
              indeterminate: selectedIds.size > 0 && !allSelected,
              onCheckedChange: (checked) =>
                setSelectedIds(
                  new Set(checked ? records.map((task) => task.id) : []),
                ),
            }
          : undefined
      }
      collection={createTaskCollection(records, groupIcon)}
      emptyGroupLabel={emptyGroupLabel}
      emptyMessage={emptyMessage}
      getGroupActions={() => (addAction ? { onRecordAdd } : undefined)}
      grouping={grouped ? 'status' : null}
      loading={loading}
      loadingAnatomy={{
        action,
        lines: description ? 2 : 1,
        media: leading ? 'icon' : 'none',
        pills: field ? 3 : 0,
      }}
      loadingLabel="Carregando tarefa"
      renderRecord={(task) => (
        <TaskListRow
          action={action}
          density={density}
          description={description}
          field={field}
          fieldColumns={header}
          iconButton={iconButton}
          interactive={interactive}
          leading={leading}
          onChange={updateTask}
          onSelectedChange={(next) => toggle(task.id, next)}
          selected={selectedIds.has(task.id)}
          selection={selection}
          task={task}
          trigger={trigger}
        />
      )}
      separated={separated}
    />
  )
}
