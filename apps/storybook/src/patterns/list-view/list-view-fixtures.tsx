import { DotsThreeIcon, FileTextIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  type CollectionDensity,
  type CollectionRecords,
  DateProperty,
  ListRow,
  ListRowAction,
  ListRowBody,
  ListRowContent,
  ListRowDescription,
  ListRowExpandToggle,
  ListRowField,
  ListRowFooter,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
  ListView,
  type ListViewColumn,
  ListViewHeader,
  ListViewHeaderCell,
  type ListViewSortDirection,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { propertyLabels } from '../../config/vocabulary.ts'
import { DescriptionSegments } from '../collection/fixtures/description-segments'
import {
  AssigneeField,
  dayKey,
  DueField,
  dueOf,
  PriorityField,
  StatusField,
  type UpdateTask,
} from '../collection/fixtures/task-fields'
import {
  renderTaskListRow,
  useTasks,
} from '../collection/fixtures/task-renderers'
import {
  createCollection,
  initialTasks,
  statusOptions,
  type Task,
} from '../collection/fixtures/tasks'
import { ptBRPropertyLabels } from '../properties/properties-labels.ts'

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

export const listViewArgs: ListControls = {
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
  ...listViewArgs,
  description: true,
  grouped: true,
  leading: true,
}

export const listViewArgTypes = {
  density: {
    control: 'inline-radio',
    options: ['compact', 'medium', 'comfortable'],
  },
  selection: {
    control: 'inline-radio',
    description: 'Draws `ListRowSelect` alone or over the icon of the row.',
    options: ['none', 'checkbox', 'icon'],
  },
} as const

export const ListViewCanvas: Decorator = (Story) => (
  <div className="w-5xl max-w-full min-w-0 p-4">
    <Story />
  </div>
)

export const tasksWithoutInProgress = initialTasks.filter(
  (task) => task.status !== 'in-progress',
)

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
      ) : selection === 'checkbox' || icon ? (
        <ListRowLeading>
          {selection === 'none' ? null : <ListRowSelect {...selectProps} />}
          {icon}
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
    <ListView<Task>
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

export const SingleLineList = () => (
  <ListView<Task>
    collection={createTaskCollection(initialTasks, false)}
    grouping={null}
    renderRecord={(task) => (
      <ListRow>
        <ListRowHeader>
          <ListRowTitle>
            <ListRowOpenTrigger onClick={ignore}>
              {task.title}
            </ListRowOpenTrigger>
          </ListRowTitle>
          <ListRowContent>{task.description}</ListRowContent>
        </ListRowHeader>
        <ListRowFooter>{dayKey(dueOf(task))}</ListRowFooter>
      </ListRow>
    )}
  />
)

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
    <ListView<Task>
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
    <ListView<DocumentRecord>
      collection={documentCollection}
      grouping={null}
      loading={loading}
      loadingAnatomy={{ action: true, lines: 2, media: 'icon', pills: 1 }}
      loadingLabel="Carregando documento"
      renderRecord={() => (
        <ListRow>
          <ListRowLeading>
            <IconFrame shape="rounded">
              <FileTextIcon aria-hidden="true" />
            </IconFrame>
          </ListRowLeading>
          <ListRowBody>
            <ListRowTitle>
              <ListRowOpenTrigger disabled={disabled} onClick={onOpen}>
                Contrato de prestação de serviços
              </ListRowOpenTrigger>
            </ListRowTitle>
            <ListRowDescription>Mariana Souza</ListRowDescription>
          </ListRowBody>
          <ListRowTrailing>
            <ListRowField always>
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
            </ListRowField>
            <ListRowAction>
              <Button
                aria-label="Mais ações"
                onClick={onMenu}
                size="icon-sm"
                variant="ghost"
              >
                <DotsThreeIcon aria-hidden="true" />
              </Button>
            </ListRowAction>
          </ListRowTrailing>
        </ListRow>
      )}
    />
  )
}

export const SortableHeaderList = ({
  onSort,
}: Readonly<{
  onSort: (column: string, direction: ListViewSortDirection) => void
}>) => {
  const [sort, setSort] = useState<{
    column: string
    direction: ListViewSortDirection
  }>({ column: 'created', direction: 'desc' })
  const sortBy = (column: string) => {
    const direction =
      sort.column === column && sort.direction === 'asc' ? 'desc' : 'asc'
    setSort({ column, direction })
    onSort(column, direction)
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
    <ListView<Task>
      collection={createTaskCollection(initialTasks, false)}
      grouping={null}
      header={
        <ListViewHeader>
          <ListViewHeaderCell
            always
            className="min-w-80 flex-1"
            {...cell('title', 'Registro')}
          >
            Registro
          </ListViewHeaderCell>
          <ListViewHeaderCell
            always
            className="w-24"
            {...cell('created', 'Criado em')}
          >
            Criado em
          </ListViewHeaderCell>
        </ListViewHeader>
      }
      renderRecord={(record) => (
        <ListRow>
          <ListRowBody>
            <ListRowTitle>{record.title}</ListRowTitle>
          </ListRowBody>
          <ListRowField always className="w-24">
            <Text foreground="muted" size="sm">
              20 nov.
            </Text>
          </ListRowField>
        </ListRow>
      )}
    />
  )
}

interface SubTask {
  assignee: string
  id: string
  subtasks?: readonly SubTask[]
  title: string
}

const subTaskRecords: readonly SubTask[] = [
  {
    assignee: 'Ana Lima',
    id: 't1',
    subtasks: [
      { assignee: 'Rui Matos', id: 't1-1', title: 'Revisar textos' },
      { assignee: 'Ana Lima', id: 't1-2', title: 'Publicar páginas' },
    ],
    title: 'Lançar o site',
  },
  { assignee: 'Paulo Reis', id: 't2', title: 'Fechar o orçamento' },
  {
    assignee: 'Marina Costa',
    id: 't3',
    subtasks: [
      { assignee: 'Marina Costa', id: 't3-1', title: 'Listar fornecedores' },
    ],
    title: 'Trocar o fornecedor',
  },
]

const subTaskCollection: CollectionRecords<SubTask> = {
  getKey: (record) => record.id,
  getLabel: (record) => record.title,
  groupings: [],
  records: subTaskRecords,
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
    <ListView<SubTask>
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
        <ListRow>
          <ListRowExpandToggle />
          <ListRowBody>
            <ListRowTitle>
              <ListRowOpenTrigger onClick={ignore}>
                {record.title}
              </ListRowOpenTrigger>
            </ListRowTitle>
          </ListRowBody>
          <ListRowTrailing>
            <ListRowField always>
              <Text foreground="muted" size="sm">
                {record.assignee}
              </Text>
            </ListRowField>
          </ListRowTrailing>
        </ListRow>
      )}
    />
  )
}
