import {
  CheckCircleIcon,
  ListChecksIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import {
  calendarDateFromDate,
  calendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import { formatDate } from '@tc96/core/helpers/date'
import {
  Collection,
  type CollectionCellProps,
  CollectionCompleteToggle,
  CollectionKanbanCard,
  CollectionListRow,
  type CollectionProps,
  type CollectionRecordProps,
  DateProperty,
  defineCollectionParts,
  IconLabelProperty,
  initialCollectionState,
  PeopleProperty,
  SelectProperty,
  TagsProperty,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { pageOfRecords } from '../shared/collection-records.ts'
import {
  applyTaskAction,
  taskCatalogs,
  taskKinds,
  taskPeople,
  taskPriorities,
  taskPriorityOptions,
  type TaskRecord,
  taskRules,
  tasks,
  taskStatuses,
  taskStatusOptions,
  taskTagOptions,
  withCompleted,
} from './fixtures/tasks.ts'
import { tasks1Collection } from './fixtures/tasks-1.ts'
import { tasks2Collection } from './fixtures/tasks-2.ts'

type TaskCell = CollectionCellProps<typeof tasks1Collection>

const countText = (text: { one: string; other: string }) => (count: number) =>
  (count === 1 ? text.one : text.other).replace('{count}', String(count))

function CompleteToggle({
  labels,
  record,
  report,
}: Pick<TaskCell, 'labels' | 'record' | 'report'>) {
  return (
    <CollectionCompleteToggle
      done={record.status === 'done'}
      label={`${labels.actions.complete}: ${record.title}`}
      onDoneChange={(done) =>
        report({
          field: 'status',
          id: record.id,
          type: 'edit',
          value: done ? 'done' : 'todo',
        })
      }
    />
  )
}

function TitleCell(props: TaskCell) {
  return (
    <IconLabelProperty
      className="font-medium text-foreground"
      label={props.record.title}
      leading={<CompleteToggle {...props} />}
      trailing={props.marks}
      trailingVisibility="always"
      variant="plain"
    />
  )
}

function StatusCell({ labels, record, report }: TaskCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.status}
      onValueChange={(next) => {
        const value = taskStatuses.find((status) => status === next)
        if (value)
          report({ field: 'status', id: record.id, type: 'edit', value })
      }}
      options={taskStatusOptions}
      value={record.status}
      variant="plain"
    />
  )
}

function PriorityCell({ labels, record, report }: TaskCell) {
  const { none } = labels.options.priority
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={labels.columns.priority}
      labels={{ emptyOption: none }}
      onValueChange={(next) =>
        report({
          field: 'priority',
          id: record.id,
          type: 'edit',
          value: taskPriorities.find((priority) => priority === next) ?? null,
        })
      }
      options={taskPriorityOptions}
      placeholder={none}
      value={record.priority}
      variant="plain"
    />
  )
}

function DueCell({
  labels,
  locale,
  record,
  report,
  texts,
  timeZone,
}: TaskCell) {
  return (
    <DateProperty
      ariaLabel={labels.columns.due}
      className={record.overdue ? 'text-warning-foreground' : undefined}
      isOverdue={record.overdue}
      labels={{ clear: texts.clearDate, fallback: texts.noDue }}
      locale={locale}
      onValueChange={(value) =>
        report({ field: 'dueAt', id: record.id, type: 'edit', value })
      }
      serializeDate={(date) => calendarDateKey(calendarDateFromDate(date))}
      timeZone={timeZone}
      value={record.dueAt}
      variant="plain"
    />
  )
}

function AssigneesCell({ labels, record, report, texts }: TaskCell) {
  const { count, ...picker } = texts.peoplePicker
  return (
    <PeopleProperty
      ariaLabel={labels.columns.assignees}
      display="stack"
      labels={{ ...picker, count: countText(count) }}
      onValueChange={(value) =>
        report({
          field: 'assigneeIds',
          id: record.id,
          type: 'edit',
          value: [...value],
        })
      }
      options={taskPeople.map(({ id, imageUrl, label }) => ({
        imageUrl,
        label,
        value: id,
      }))}
      placeholder={texts.unassigned}
      value={record.assigneeIds}
      variant="plain"
    />
  )
}

function KindCell({ labels, record, report, texts }: TaskCell) {
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={labels.columns.kind}
      labels={{ emptyOption: texts.noKind }}
      onValueChange={(value) =>
        report({ field: 'kindId', id: record.id, type: 'edit', value })
      }
      options={taskKinds.map(({ id, label }) => ({
        icon: propertyIcons.type,
        label,
        tone: 'neutral',
        value: id,
      }))}
      placeholder={texts.noKind}
      value={record.kindId}
      variant="plain"
    />
  )
}

function TagsCell({ labels, record, report, texts }: TaskCell) {
  const { count, ...picker } = texts.tagPicker
  return (
    <TagsProperty
      ariaLabel={labels.columns.tags}
      display="count"
      labels={{ ...picker, count: countText(count) }}
      onValueChange={(value) =>
        report({
          field: 'tagIds',
          id: record.id,
          type: 'edit',
          value: [...value],
        })
      }
      options={taskTagOptions.map(({ label, value }) => ({ label, value }))}
      value={record.tagIds}
      variant="plain"
    />
  )
}

function UpdatedCell({ locale, record, timeZone }: TaskCell) {
  return (
    <IconLabelProperty
      className="text-muted-foreground tabular-nums"
      label={
        <time dateTime={record.updatedAt}>
          {formatDate(
            new Date(record.updatedAt),
            record.updatedToday ? 'time' : 'day',
            { locale, timeZone },
          )}
        </time>
      }
      variant="plain"
    />
  )
}

function TaskCard(props: CollectionRecordProps<typeof tasks1Collection>) {
  const { record, visibleColumns } = props
  const kind = taskKinds.find(({ id }) => id === record.kindId)
  return (
    <CollectionKanbanCard
      {...props}
      caption={visibleColumns.includes('kind') ? kind?.label : undefined}
    />
  )
}

const taskCells = {
  assignees: AssigneesCell,
  due: DueCell,
  kind: KindCell,
  priority: PriorityCell,
  status: StatusCell,
  tags: TagsCell,
  title: TitleCell,
  updated: UpdatedCell,
}

const taskIcons = {
  all: ListChecksIcon,
  complete: CheckCircleIcon,
  delete: TrashIcon,
}

const tasks1Parts = defineCollectionParts(tasks1Collection, {
  cells: taskCells,
  icons: taskIcons,
  records: { kanban: TaskCard },
})

const tasks2Parts = defineCollectionParts(tasks2Collection, {
  cells: taskCells,
  icons: taskIcons,
  records: {
    kanban: TaskCard,
    list: (props) => (
      <CollectionListRow {...props} leading={<CompleteToggle {...props} />} />
    ),
  },
})

function useTasks<D extends CollectionDefinition>(
  definition: D,
  sample: readonly TaskRecord[],
) {
  const [state, setState] = useState(() => ({
    ...initialCollectionState(definition),
    expandedIds: ['task-1'] as readonly string[],
  }))
  const [records, setRecords] = useState(sample)
  const rules = { ...taskRules, definition }
  const { page, ...shown } = pageOfRecords(records, state, rules)
  return {
    apply: (action: object) =>
      setRecords((current) => applyTaskAction(current, action, rules)),
    setState,
    shown: {
      ...shown,
      records: shown.records.map(withCompleted),
      state: { ...state, page },
    },
  }
}

/** The tasks of a team, each with its sub-tasks, marked as done without leaving the list. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 1100 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/Tasks',
})

/** For tasks a person compares and changes column by column, in a table with the sub-tasks under each one, or on a board. */
export const Tasks1 = meta
  .type<{ args: CollectionProps<typeof tasks1Collection> }>()
  .story({
    args: {
      catalogs: taskCatalogs,
      definition: tasks1Collection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: tasks1Parts,
      records: tasks,
    },
    name: 'Tasks1',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useTasks(
        tasks1Collection,
        args.records,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })

/** For tasks a person goes through one by one, in a list with the sub-tasks under each one, or on a board. */
export const Tasks2 = meta
  .type<{ args: CollectionProps<typeof tasks2Collection> }>()
  .story({
    args: {
      catalogs: taskCatalogs,
      definition: tasks2Collection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: tasks2Parts,
      records: tasks,
    },
    name: 'Tasks2',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, setState, shown } = useTasks(
        tasks2Collection,
        args.records,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })
