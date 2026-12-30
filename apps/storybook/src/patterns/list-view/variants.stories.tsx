import { DotsThreeIcon } from '@phosphor-icons/react'
import {
  DateProperty,
  ListRow,
  ListRowAction,
  ListRowBody,
  ListRowField,
  ListRowOpenTrigger,
  type ListRowProps,
  ListRowTitle,
  ListRowTrailing,
  ListView,
  PersonProperty,
  SelectProperty,
  ptBRPropertyLabels,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'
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
import { ListViewCanvas, listViewControls } from './list-view-fixtures'

function TaskRow({
  onChange,
  task,
  ...props
}: Readonly<
  Omit<ListRowProps, 'children' | 'onChange'> & {
    onChange: (change: TaskChange) => void
    task: Task
  }
>) {
  return (
    <ListRow {...props}>
      <ListRowBody>
        <ListRowTitle>
          <ListRowOpenTrigger onClick={() => undefined}>
            {task.title}
          </ListRowOpenTrigger>
        </ListRowTitle>
      </ListRowBody>
      <ListRowTrailing>
        <ListRowField always>
          <div>
            <SelectProperty
              ariaLabel="Status"
              onValueChange={(value) => {
                if (value && isStatus(value)) onChange({ status: value })
              }}
              options={statusOptions}
              value={task.status}
              variant="plain"
            />
          </div>
          <div>
            <SelectProperty
              ariaLabel="Prioridade"
              onValueChange={(value) => {
                if (value && isPriority(value)) onChange({ priority: value })
              }}
              options={priorityOptions}
              value={task.priority}
              variant="plain"
            />
          </div>
          <div>
            <DateProperty
              allowClear={false}
              ariaLabel="Prazo"
              isOverdue={
                task.status !== 'done' &&
                Date.parse(dueOf(task)) < NOW.getTime()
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
          </div>
          <PersonProperty
            ariaLabel="Responsável"
            display="avatar"
            onValueChange={(assigneeId) => onChange({ assigneeId })}
            options={personOptions}
            placeholder="Sem responsável"
            value={task.assigneeId}
            variant="plain"
          />
        </ListRowField>
        <ListRowAction>
          <Button
            aria-label={`Mais ações de ${task.title}`}
            size="icon-sm"
            variant="ghost"
          >
            <DotsThreeIcon aria-hidden="true" />
          </Button>
        </ListRowAction>
      </ListRowTrailing>
    </ListRow>
  )
}

const meta = preview.meta({
  args: {
    collection: createCollection(initialTasks),
    emptyMessage: 'Nenhuma tarefa para exibir.',
    grouping: null,
    loadingAnatomy: { action: true, lines: 1, media: 'none', pills: 3 },
    loadingLabel: 'Carregando tarefa',
    renderRecord: (task: Task) => (
      <TaskRow onChange={() => undefined} task={task} />
    ),
  },
  component: ListView<Task>,
  decorators: [ListViewCanvas],
  parameters: {
    controls: listViewControls,
  },
  render: function Render(args) {
    const [tasks, setTasks] = useState(args.collection.records)
    const change = (id: string, next: TaskChange) =>
      setTasks((current) =>
        current.map((task) => (task.id === id ? { ...task, ...next } : task)),
      )
    return (
      <ListView
        {...args}
        collection={createCollection(tasks)}
        renderRecord={(task) => (
          <TaskRow onChange={(next) => change(task.id, next)} task={task} />
        )}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/ListView/Variants',
})

/** For rows without an icon, where the space between them does not tell them apart. */
export const Separated = meta.story({ args: { separated: true } })

/** For the row whose record is marked or open beside the list. */
export const RowSelected = meta.story({
  render: function Render(args) {
    const [tasks, setTasks] = useState(args.collection.records)
    const change = (id: string, next: TaskChange) =>
      setTasks((current) =>
        current.map((task) => (task.id === id ? { ...task, ...next } : task)),
      )
    return (
      <ListView
        {...args}
        collection={createCollection(tasks)}
        renderRecord={(task) => (
          <TaskRow
            selected={task.id === tasks[0]?.id}
            onChange={(next) => change(task.id, next)}
            task={task}
          />
        )}
      />
    )
  },
})
