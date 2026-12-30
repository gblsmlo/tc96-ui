import { DotsThreeIcon, FileTextIcon } from '@phosphor-icons/react'
import {
  type CollectionDensity,
  type CollectionRecords,
  DateProperty,
  DataListRow,
  DataListRowAction,
  DataListRowBody,
  DataListRowDescription,
  DataListRowExpandToggle,
  DataListRowField,
  DataListRowLeading,
  DataListRowOpenTrigger,
  DataListRowSelect,
  DataListRowTitle,
  DataListRowTrailing,
  DataList,
  type DataListColumn,
  type DataListColumnSizing,
  DataListHeader,
  DataListHeaderCell,
  type DataListSortDirection,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { propertyLabels } from '../../config/vocabulary.ts'
import { DescriptionSegments } from '../collection/collection-harness/description-segments'
import {
  AssigneeField,
  DueField,
  PriorityField,
  StatusField,
} from '../collection/collection-harness/task-columns'
import { type UpdateTask } from '../collection/fixtures/task-fields'
import { useTasks } from '../collection/collection-harness/use-tasks'
import {
  createCollection,
  initialTasks,
  statusOptions,
  type Task,
} from '../collection/fixtures/tasks'
import { ptBRPropertyLabels } from '../properties/properties-labels.ts'
import {
  dataListPtBr,
  type SubTask,
  subTaskCollection,
} from './data-list-fixtures'

type ListSelection = 'none' | 'checkbox' | 'icon'

export interface ListControls {
  action: boolean
  addAction: boolean
  collapseEmptyGroups: boolean
  density: CollectionDensity
  description: boolean
  empty: boolean
  emptyGroupLabel: string
  emptyMessage: string
  field: boolean
  groupIcon: boolean
  grouped: boolean
  header: boolean
  interactive: boolean
  leading: boolean
  loading: boolean
  selectedRow: boolean
  selection: ListSelection
  separated: boolean
  trigger: boolean
}

export const dataListArgs: ListControls = {
  action: true,
  addAction: false,
  collapseEmptyGroups: false,
  density: 'medium',
  description: false,
  empty: false,
  emptyGroupLabel: 'Nenhuma tarefa neste grupo.',
  emptyMessage: 'Nenhuma tarefa para exibir.',
  field: true,
  groupIcon: true,
  grouped: false,
  header: false,
  interactive: true,
  leading: false,
  loading: false,
  selectedRow: false,
  selection: 'none',
  separated: false,
  trigger: true,
}

export const groupedListArgs: ListControls = {
  ...dataListArgs,
  description: true,
  grouped: true,
  leading: true,
}

const createTaskCollection = (records: readonly Task[], groupIcon: boolean) => {
  const collection = createCollection(records)
  if (!groupIcon) return collection
  return {
    ...collection,
    groupings: collection.groupings.map((grouping) => {
      if (grouping.id !== 'status') return grouping
      return {
        ...grouping,
        options: grouping.options.map((option) => {
          const Icon = statusOptions.find(
            (status) => status.value === option.id,
          )?.icon
          return Icon
            ? { ...option, icon: <Icon aria-hidden="true" /> }
            : option
        }),
      }
    }),
  }
}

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
}>): readonly DataListColumn[] => [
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
    <DataListRow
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
        <DataListRowLeading>
          <DataListRowSelect {...selectProps}>{icon}</DataListRowSelect>
        </DataListRowLeading>
      ) : selection === 'checkbox' || icon ? (
        <DataListRowLeading>
          {selection === 'none' ? null : <DataListRowSelect {...selectProps} />}
          {icon}
        </DataListRowLeading>
      ) : null}
      <DataListRowBody>
        <DataListRowTitle>
          {trigger ? (
            <DataListRowOpenTrigger onClick={ignore}>
              {task.title}
            </DataListRowOpenTrigger>
          ) : (
            task.title
          )}
        </DataListRowTitle>
        {description ? (
          <DataListRowDescription>
            <DescriptionSegments segments={[task.id, task.description]} />
          </DataListRowDescription>
        ) : null}
      </DataListRowBody>
      {field || action ? (
        <DataListRowTrailing>
          {field ? (
            <DataListRowField
              always
              className={fieldColumns ? 'gap-3' : undefined}
            >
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
            </DataListRowField>
          ) : null}
          {action ? (
            <DataListRowAction>
              <Button
                aria-label={`Mais ações de ${task.title}`}
                size="icon-sm"
                variant="ghost"
              >
                <DotsThreeIcon aria-hidden="true" />
              </Button>
            </DataListRowAction>
          ) : null}
        </DataListRowTrailing>
      ) : null}
    </DataListRow>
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
  interactive,
  leading,
  loading,
  onRecordAdd = ignore,
  selectedRow,
  selection,
  separated,
  trigger,
}: Readonly<PlaygroundListProps>) => {
  const { tasks, updateTask } = useTasks(initialTasks)
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(
    () =>
      new Set(selectedRow ? initialTasks.slice(0, 1).map(({ id }) => id) : []),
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
    <DataList<Task>
      collapseEmptyGroups={collapseEmptyGroups}
      columns={header ? headerColumnsOf({ action, field }) : undefined}
      selection={
        header && selection !== 'none'
          ? {
              ...(selection === 'icon' && leading
                ? {}
                : { inset: SELECT_INSET }),
              ...(leading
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

const renderTaskListRow =
  (
    updateTask: UpdateTask,
    density: CollectionDensity = 'medium',
    onOpen: (task: Task) => void = () => undefined,
  ) =>
  (task: Task) => {
    const StatusIcon = statusOptions.find(
      (option) => option.value === task.status,
    )?.icon

    return (
      <DataListRow density={density} key={task.id}>
        {StatusIcon ? (
          <DataListRowLeading>
            <IconFrame shape="rounded">
              <StatusIcon aria-hidden="true" />
            </IconFrame>
          </DataListRowLeading>
        ) : null}
        <DataListRowBody>
          <DataListRowTitle>
            <DataListRowOpenTrigger onClick={() => onOpen(task)}>
              {task.title}
            </DataListRowOpenTrigger>
          </DataListRowTitle>
          <DataListRowDescription>
            <DescriptionSegments segments={[task.id, task.description]} />
          </DataListRowDescription>
        </DataListRowBody>
        <DataListRowTrailing>
          <DataListRowField always>
            <StatusField onChange={updateTask} task={task} />
            <PriorityField onChange={updateTask} task={task} />
            <DueField onChange={updateTask} task={task} />
            <AssigneeField display="avatar" onChange={updateTask} task={task} />
          </DataListRowField>
        </DataListRowTrailing>
      </DataListRow>
    )
  }

interface TasksListProps {
  collapseEmptyGroups?: boolean
  getGroupToggleLabel?: (group: string, collapsed: boolean) => string
  grouping: string | null
  loading?: boolean
  onRecordAdd?: (groupId: string) => void
  onCollapsedGroupIdsChange?: (groupIds: readonly string[]) => void
  onOpen?: (task: Task) => void
  startingTasks?: readonly Task[]
}

export function TasksList({
  collapseEmptyGroups = false,
  getGroupToggleLabel,
  grouping,
  loading = false,
  onRecordAdd,
  onCollapsedGroupIdsChange,
  onOpen = ignore,
  startingTasks = initialTasks,
}: Readonly<TasksListProps>) {
  const { tasks, updateTask } = useTasks(startingTasks)

  return (
    <DataList<Task>
      collapseEmptyGroups={collapseEmptyGroups}
      collection={createCollection(loading ? [] : tasks)}
      emptyGroupLabel="Nenhuma tarefa neste grupo."
      emptyMessage="Nenhuma tarefa para exibir."
      {...(onRecordAdd ? { getGroupActions: () => ({ onRecordAdd }) } : {})}
      {...(getGroupToggleLabel ? { getGroupToggleLabel } : {})}
      grouping={grouping}
      loading={loading}
      loadingAnatomy={{ media: 'icon', pills: 4 }}
      loadingLabel="Carregando tarefa"
      {...(onCollapsedGroupIdsChange ? { onCollapsedGroupIdsChange } : {})}
      renderGroupTitle={(group) => group.label}
      renderRecord={renderTaskListRow(updateTask, 'medium', onOpen)}
    />
  )
}

interface DocumentRecord {
  id: string
}

const documentCollection: CollectionRecords<DocumentRecord> = {
  getKey: (record) => record.id,
  getLabel: (record) => record.id,
  groupings: [],
  records: [{ id: 'contract' }],
}

export function DocumentRow({
  disabled = false,
  loading = false,
  onMenu = ignore,
  onOpen = ignore,
}: Readonly<{
  disabled?: boolean
  loading?: boolean
  onMenu?: () => void
  onOpen?: () => void
}>) {
  return (
    <DataList<DocumentRecord>
      collection={documentCollection}
      grouping={null}
      loading={loading}
      loadingAnatomy={{ action: true, lines: 2, media: 'icon', pills: 1 }}
      loadingLabel="Carregando documento"
      renderRecord={() => (
        <DataListRow>
          <DataListRowLeading>
            <IconFrame shape="rounded">
              <FileTextIcon aria-hidden="true" />
            </IconFrame>
          </DataListRowLeading>
          <DataListRowBody>
            <DataListRowTitle>
              <DataListRowOpenTrigger disabled={disabled} onClick={onOpen}>
                Contrato de prestação de serviços
              </DataListRowOpenTrigger>
            </DataListRowTitle>
            <DataListRowDescription>Mariana Souza</DataListRowDescription>
          </DataListRowBody>
          <DataListRowTrailing>
            <DataListRowField always>
              <DateProperty
                ariaLabel="Criado em"
                displayLabel="há 4 dias"
                locale="pt-BR"
                readOnly
                timeZone="America/Sao_Paulo"
                tooltip
                value="2026-11-10T13:00:00.000Z"
                variant="plain"
                labels={ptBRPropertyLabels.date}
              />
            </DataListRowField>
            <DataListRowAction>
              <Button
                aria-label="Mais ações"
                onClick={onMenu}
                size="icon-sm"
                variant="ghost"
              >
                <DotsThreeIcon aria-hidden="true" />
              </Button>
            </DataListRowAction>
          </DataListRowTrailing>
        </DataListRow>
      )}
    />
  )
}

export const SortableHeaderList = ({
  onColumnSizingChange,
  onSort,
}: Readonly<{
  onColumnSizingChange?: (columnSizing: DataListColumnSizing) => void
  onSort?: (column: string, direction: DataListSortDirection) => void
}>) => {
  const [sort, setSort] = useState<{
    column: string
    direction: DataListSortDirection
  }>({ column: 'created', direction: 'desc' })
  const sortBy = (column: string) => {
    const direction =
      sort.column === column && sort.direction === 'asc' ? 'desc' : 'asc'
    setSort({ column, direction })
    onSort?.(column, direction)
  }
  const cell = (column: string, label: string) => {
    const direction = sort.column === column ? sort.direction : null
    return {
      onSort: () => sortBy(column),
      sortDirection: direction,
      sortLabel:
        direction === 'asc'
          ? `Ordenar por ${label}, crescente`
          : direction === 'desc'
            ? `Ordenar por ${label}, decrescente`
            : `Ordenar por ${label}`,
    }
  }

  return (
    <DataList<Task>
      collection={createTaskCollection(initialTasks, false)}
      enableColumnResizing={onColumnSizingChange !== undefined}
      getResizeLabel={dataListPtBr.getResizeLabel}
      grouping={null}
      onColumnSizingChange={onColumnSizingChange}
      header={
        <DataListHeader>
          <DataListHeaderCell
            always
            className="min-w-80 flex-1"
            {...cell('title', 'Registro')}
          >
            Registro
          </DataListHeaderCell>
          <DataListHeaderCell
            always
            className="w-24"
            columnId="created"
            {...cell('created', 'Criado em')}
          >
            Criado em
          </DataListHeaderCell>
        </DataListHeader>
      }
      renderRecord={(record) => (
        <DataListRow>
          <DataListRowBody>
            <DataListRowTitle>{record.title}</DataListRowTitle>
          </DataListRowBody>
          <DataListRowField always className="w-24" columnId="created">
            <Text foreground="muted" size="sm">
              20 nov.
            </Text>
          </DataListRowField>
        </DataListRow>
      )}
    />
  )
}

export function SubTaskList({
  defaultExpandedIds,
  header = false,
  onExpandedIdsChange,
}: Readonly<{
  defaultExpandedIds?: readonly string[]
  header?: boolean
  onExpandedIdsChange?: (ids: readonly string[]) => void
}>) {
  return (
    <DataList<SubTask>
      collection={subTaskCollection}
      {...(header
        ? { columns: [{ always: true, id: 'title', label: 'Tarefa' }] }
        : {})}
      {...(defaultExpandedIds ? { defaultExpandedIds } : {})}
      getExpandToggleLabel={(record, expanded) =>
        `${expanded ? 'Recolher' : 'Expandir'} ${record.title}`
      }
      getSubRecords={(record) => record.subtasks}
      grouping={null}
      {...(onExpandedIdsChange ? { onExpandedIdsChange } : {})}
      renderRecord={(record) => (
        <DataListRow>
          <DataListRowExpandToggle />
          <DataListRowBody>
            <DataListRowTitle>
              <DataListRowOpenTrigger onClick={ignore}>
                {record.title}
              </DataListRowOpenTrigger>
            </DataListRowTitle>
          </DataListRowBody>
          <DataListRowTrailing>
            <DataListRowField always>
              <Text foreground="muted" size="sm">
                {record.assignee}
              </Text>
            </DataListRowField>
          </DataListRowTrailing>
        </DataListRow>
      )}
    />
  )
}
