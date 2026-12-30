import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import {
  DateProperty,
  DataListRow,
  DataListRowBody,
  DataListRowField,
  DataListRowLeading,
  DataListRowSelect,
  DataListRowOpenTrigger,
  type DataListRowProps,
  DataListRowTitle,
  DataList,
  PersonProperty,
  SelectProperty,
  TextProperty,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import {
  dueOf,
  moveDue,
  personOptions,
  type TaskChange,
} from '../collection/fixtures/task-fields'
import {
  createCollection,
  initialTasks,
  isPriority,
  isStatus,
  NOW,
  priorityOptions,
  statusOptions,
  type Task,
  TIME_ZONE,
} from '../collection/fixtures/tasks'
import {
  DataListCanvas,
  dataListControls,
  dataListPtBr,
  taskColumnWidths,
  taskLoadingAnatomy,
  useTaskList,
} from './data-list-fixtures'

function TaskRow({
  onChange,
  onSelect,
  selected,
  task,
  ...props
}: Readonly<
  Omit<DataListRowProps, 'children' | 'onChange' | 'onSelect'> & {
    onChange: (change: TaskChange) => void
    onSelect: (checked: boolean) => void
    task: Task
  }
>) {
  return (
    <DataListRow selected={selected} {...props}>
      <DataListRowLeading>
        <DataListRowSelect
          aria-label={`Selecionar ${task.title}`}
          checked={selected}
          onCheckedChange={onSelect}
        />
      </DataListRowLeading>
      <DataListRowBody>
        <DataListRowTitle>
          <DataListRowOpenTrigger onClick={() => undefined}>
            {task.title}
          </DataListRowOpenTrigger>
        </DataListRowTitle>
      </DataListRowBody>
      <DataListRowField
        always
        className={taskColumnWidths.status}
        columnId="status"
      >
        <SelectProperty
          ariaLabel="Status"
          onValueChange={(value) => {
            if (value && isStatus(value)) onChange({ status: value })
          }}
          options={statusOptions}
          value={task.status}
          variant="plain"
        />
      </DataListRowField>
      <DataListRowField
        always
        className={taskColumnWidths.priority}
        columnId="priority"
      >
        <SelectProperty
          ariaLabel="Prioridade"
          onValueChange={(value) => {
            if (value && isPriority(value)) onChange({ priority: value })
          }}
          options={priorityOptions}
          value={task.priority}
          variant="plain"
        />
      </DataListRowField>
      <DataListRowField
        always
        className={taskColumnWidths.assignee}
        columnId="assignee"
      >
        <PersonProperty
          ariaLabel="Responsável"
          onValueChange={(assigneeId) => onChange({ assigneeId })}
          options={personOptions}
          placeholder="Sem responsável"
          value={task.assigneeId}
          variant="plain"
        />
      </DataListRowField>
      <DataListRowField always className={taskColumnWidths.due} columnId="due">
        <DateProperty
          allowClear={false}
          ariaLabel="Prazo"
          isOverdue={
            task.status !== 'done' && Date.parse(dueOf(task)) < NOW.getTime()
          }
          labels={ptBRPropertyLabels.date}
          locale="pt-BR"
          onValueChange={(value) => {
            if (value) onChange(moveDue(task, value))
          }}
          timeZone={TIME_ZONE}
          value={dueOf(task)}
          variant="plain"
        />
      </DataListRowField>
      <DataListRowField
        always
        className={taskColumnWidths.estimate}
        columnId="estimate"
      >
        <TextProperty
          ariaLabel="Estimativa"
          editing="inline"
          labels={{
            ...ptBRPropertyLabels.text,
            fallback: 'Sem estimativa',
            inputPlaceholder: 'Ex.: 8 h',
          }}
          onCommit={(value) => {
            const hours = Number.parseFloat(value ?? '')
            onChange({
              estimate: Number.isFinite(hours) && hours >= 0 ? hours : 0,
            })
          }}
          value={`${task.estimate} h`}
          variant="plain"
        />
      </DataListRowField>
    </DataListRow>
  )
}

const meta = preview.meta({
  args: {
    ...dataListPtBr,
    collection: createCollection(initialTasks),
    emptyMessage: 'Nenhuma tarefa para exibir.',
    grouping: null,
    loadingAnatomy: taskLoadingAnatomy,
    renderRecord: (task: Task) => (
      <TaskRow
        onChange={() => undefined}
        onSelect={() => undefined}
        task={task}
      />
    ),
  },
  component: DataList<Task>,
  decorators: [DataListCanvas],
  parameters: {
    controls: dataListControls,
  },
  render: function Render(args) {
    const { change, columns, select, selected, selection, tasks } = useTaskList(
      args.collection.records,
    )
    return (
      <DataList
        {...args}
        collection={createCollection(tasks)}
        columns={columns}
        selection={selection}
        renderRecord={(task) => (
          <TaskRow
            onChange={(next) => change(task.id, next)}
            onSelect={(checked) => select(task.id, checked)}
            selected={selected.has(task.id)}
            task={task}
          />
        )}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/DataList/Variants',
})

/** For rows without an icon, where the space between them does not tell them apart. */
export const Separated = meta.story({ args: { separated: true } })

/** For the row whose record is marked or open beside the list. */
export const RowSelected = meta.story({
  render: function Render(args) {
    const { change, columns, select, selected, selection, tasks } = useTaskList(
      args.collection.records,
      ['TSK-101'],
    )
    return (
      <DataList
        {...args}
        collection={createCollection(tasks)}
        columns={columns}
        selection={selection}
        renderRecord={(task) => (
          <TaskRow
            onChange={(next) => change(task.id, next)}
            onSelect={(checked) => select(task.id, checked)}
            selected={selected.has(task.id)}
            task={task}
          />
        )}
      />
    )
  },
})
