import {
  ArchiveIcon,
  CheckCircleIcon,
  CircleIcon,
  FolderIcon,
} from '@phosphor-icons/react'
import {
  calendarDateFromDate,
  calendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import {
  Collection,
  type CollectionCellProps,
  CollectionKanbanCard,
  type CollectionProps,
  CollectionSearchField,
  DateProperty,
  defineCollectionParts,
  initialCollectionState,
  PersonProperty,
  SelectProperty,
  TagsProperty,
  TextProperty,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  type CollectionRules,
  pageOfRecords,
} from '../shared/collection-records.ts'
import {
  queueCollection,
  queuePriorityOptions,
  queueProjects,
  queueRules,
  queueStatusOptions,
  queueTasks,
} from './fixtures/queue.ts'
import {
  teamMembers,
  teamTaskCatalogs,
  teamTaskPriorities,
  teamTaskPriorityOptions,
  teamTasks,
  teamTaskSavedViews,
  teamTasksCollection,
  teamTasksRules,
  teamTaskStatuses,
  teamTaskStatusOptions,
  teamTaskTags,
  teamTaskTypes,
  withGroups,
} from './fixtures/tasks.ts'

interface SearchOptions {
  readonly search: string
}

interface SearchProps {
  options: SearchOptions
  report: (action: { event: 'search'; payload: string; type: 'event' }) => void
  texts: { search: string }
}

function Search({ options, report, texts }: SearchProps) {
  return (
    <CollectionSearchField
      label={texts.search}
      onCommit={(payload) =>
        report({ event: 'search', payload, type: 'event' })
      }
      placeholder={texts.search}
      value={options.search}
    />
  )
}

type QueueCell = CollectionCellProps<typeof queueCollection, SearchOptions>

function QueueTaskCell({ record }: QueueCell) {
  const done = record.status === 'done'
  return (
    <Stack align="center" className="min-w-0" direction="row">
      {done ? (
        <CheckCircleIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-foreground"
          weight="fill"
        />
      ) : (
        <CircleIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground"
        />
      )}
      <Text
        className={done ? 'line-through' : undefined}
        foreground={done ? 'muted' : 'inherit'}
        leading="none"
        size="sm"
        truncate
      >
        {record.title}
      </Text>
    </Stack>
  )
}

function QueueAssigneeCell({ labels, record }: QueueCell) {
  const { id, imageUrl, label } = record.assignee
  return (
    <PersonProperty
      ariaLabel={labels.columns.assignee}
      options={[{ imageUrl, label, value: id }]}
      value={id}
      variant="plain"
    />
  )
}

const queueParts = defineCollectionParts<typeof queueCollection, SearchOptions>(
  queueCollection,
  {
    cells: {
      assignee: QueueAssigneeCell,
      priority: ({ labels, record }) => (
        <SelectProperty
          ariaLabel={labels.columns.priority}
          options={queuePriorityOptions}
          value={record.priority}
          variant="plain"
        />
      ),
      project: ({ labels, record }) => (
        <TextProperty
          ariaLabel={labels.columns.project}
          icon={FolderIcon}
          value={record.project}
          variant="plain"
        />
      ),
      status: ({ labels, record }) => (
        <SelectProperty
          ariaLabel={labels.columns.status}
          options={queueStatusOptions}
          value={record.status}
          variant="plain"
        />
      ),
      task: QueueTaskCell,
    },
    options: { search: '' },
    slots: { toolbarStart: Search },
  },
)

type TeamTaskCell = CollectionCellProps<
  typeof teamTasksCollection,
  SearchOptions
>

const dayOf = (date: Date) => calendarDateKey(calendarDateFromDate(date))

function TitleCell({ record, texts }: TeamTaskCell) {
  return (
    <Stack align="center" className="min-w-0" direction="row">
      <PropertyMetaIcon
        className="size-4 shrink-0"
        meta={statusAppearance[record.status]}
      />
      <Stack className="min-w-0 gap-0.5" gap="0">
        <Stack align="center" className="min-w-0" direction="row">
          <Text
            foreground="inherit"
            leading="none"
            size="sm"
            truncate
            weight="medium"
          >
            {record.title}
          </Text>
          {record.archived ? (
            <Text
              className="shrink-0"
              foreground="muted"
              leading="none"
              size="sm"
            >
              {texts.archived}
            </Text>
          ) : null}
        </Stack>
        {record.description ? (
          <Text foreground="muted" leading="none" size="sm" truncate>
            {record.description}
          </Text>
        ) : null}
      </Stack>
    </Stack>
  )
}

function TypeCell({ labels, record, report }: TeamTaskCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.type}
      onValueChange={(value) => {
        if (value) report({ field: 'type', id: record.id, type: 'edit', value })
      }}
      options={teamTaskTypes.map(({ id, label }) => ({ label, value: id }))}
      value={record.type}
      variant="plain"
    />
  )
}

function StatusCell({ labels, record, report }: TeamTaskCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.status}
      onValueChange={(next) => {
        const value = teamTaskStatuses.find((status) => status === next)
        if (value)
          report({ field: 'status', id: record.id, type: 'edit', value })
      }}
      options={teamTaskStatusOptions}
      value={record.status}
      variant="plain"
    />
  )
}

function PriorityCell({ labels, record, report, texts }: TeamTaskCell) {
  const { none } = texts.priorities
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
          value: teamTaskPriorities.find((level) => level === next) ?? null,
        })
      }
      options={teamTaskPriorityOptions}
      placeholder={none}
      value={record.priority}
      variant="plain"
    />
  )
}

function StartCell({
  labels,
  locale,
  record,
  report,
  texts,
  timeZone,
}: TeamTaskCell) {
  return (
    <DateProperty
      allowClear={false}
      ariaLabel={labels.columns.start}
      labels={{ fallback: texts.noStart }}
      locale={locale}
      onValueChange={(value) =>
        report({ field: 'startAt', id: record.id, type: 'edit', value })
      }
      serializeDate={dayOf}
      timeZone={timeZone}
      value={record.startAt}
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
}: TeamTaskCell) {
  return (
    <DateProperty
      ariaLabel={labels.columns.due}
      isOverdue={record.overdue}
      labels={{ clear: texts.clearDate, fallback: texts.noDue }}
      locale={locale}
      onValueChange={(value) =>
        report({ field: 'dueAt', id: record.id, type: 'edit', value })
      }
      serializeDate={dayOf}
      timeZone={timeZone}
      value={record.dueAt}
      variant="plain"
    />
  )
}

function AssigneeCell({ labels, record, report, texts }: TeamTaskCell) {
  return (
    <PersonProperty
      ariaLabel={labels.columns.assignee}
      onValueChange={(value) =>
        report({ field: 'assigneeId', id: record.id, type: 'edit', value })
      }
      options={teamMembers.map(({ id, imageUrl, label }) => ({
        imageUrl,
        label,
        value: id,
      }))}
      placeholder={texts.unassigned}
      value={record.assigneeId}
      variant="plain"
    />
  )
}

function TagsCell({ labels, record, report, texts }: TeamTaskCell) {
  const { count, ...picker } = texts.tagPicker
  return (
    <TagsProperty
      ariaLabel={labels.columns.tags}
      display="count"
      labels={{
        ...picker,
        count: (total) =>
          (total === 1 ? count.one : count.other).replace(
            '{count}',
            String(total),
          ),
      }}
      onValueChange={(value) =>
        report({
          field: 'tagIds',
          id: record.id,
          type: 'edit',
          value: [...value],
        })
      }
      options={teamTaskTags.map(({ id, label }) => ({ label, value: id }))}
      placeholder={texts.noTags}
      value={record.tagIds}
      variant="plain"
    />
  )
}

const teamTasksParts = defineCollectionParts<
  typeof teamTasksCollection,
  SearchOptions
>(teamTasksCollection, {
  cells: {
    assignee: AssigneeCell,
    due: DueCell,
    priority: PriorityCell,
    start: StartCell,
    status: StatusCell,
    tags: TagsCell,
    title: TitleCell,
    type: TypeCell,
  },
  icons: { archive: ArchiveIcon, complete: CheckCircleIcon },
  options: { search: '' },
  records: {
    kanban: (props) => (
      <CollectionKanbanCard {...props} caption={props.record.description} />
    ),
  },
  slots: { toolbarStart: Search },
})

function useProjectRecords<
  D extends CollectionDefinition,
  TRecord extends { readonly id: string },
>(
  definition: D,
  sample: readonly TRecord[],
  rules: CollectionRules<TRecord>,
  expandedIds: readonly string[] = [],
) {
  const [state, setState] = useState(() => ({
    ...initialCollectionState(definition),
    expandedIds,
  }))
  const [records, setRecords] = useState(sample)
  const [search, setSearch] = useState('')
  const { page, ...shown } = pageOfRecords(records, state, { ...rules, search })
  return {
    apply: (action: object) =>
      setRecords((current) => applyRecordsAction(current, action, rules)),
    onSearch: (text: string) => {
      setSearch(text)
      setState((current) => ({ ...current, page: 1 }))
    },
    search,
    setState,
    shown: { ...shown, state: { ...state, page } },
  }
}

/** The work of a team across its projects: the queue of what to deliver and the tasks of each person. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 900 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/Projects',
})

/** For a queue read in order, where each task opens into its sub-tasks and nothing is changed in the row. */
export const Default = meta
  .type<{ args: CollectionProps<typeof queueCollection, SearchOptions> }>()
  .story({
    args: {
      catalogs: { projects: queueProjects },
      definition: queueCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: queueParts,
      records: queueTasks,
    },
    name: 'Projects',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { onSearch, search, setState, shown } = useProjectRecords(
        queueCollection,
        args.records,
        queueRules,
        ['task-1'],
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            if (action.type === 'event') onSearch(action.payload)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            setState(next)
            onStateChange?.(next, change)
          }}
          parts={{ ...queueParts, options: { search } }}
        />
      )
    },
  })

/** For the tasks of a team, changed in place or many at a time, in a table with groups or on a board by status. */
export const Tasks = meta
  .type<{ args: CollectionProps<typeof teamTasksCollection, SearchOptions> }>()
  .story({
    args: {
      catalogs: teamTaskCatalogs,
      definition: teamTasksCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: teamTasksParts,
      records: teamTasks,
      savedViews: teamTaskSavedViews,
    },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, onSearch, search, setState, shown } = useProjectRecords(
        teamTasksCollection,
        args.records,
        teamTasksRules,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            const archived = shown.records.filter((task) => task.archived)
            if (
              action.type === 'move' &&
              archived.some(({ id }) => id === action.id)
            )
              return
            if (action.type === 'event') onSearch(action.payload)
            else if (action.type === 'run' && action.action === 'complete')
              apply({ ...action, action: 'status', choice: 'done' })
            else apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            const saved = teamTaskSavedViews.find(
              ({ id }) =>
                change.type === 'savedView' && id === change.savedViewId,
            )
            setState(
              saved
                ? {
                    ...initialCollectionState(teamTasksCollection),
                    ...saved.settings,
                    savedViewId: saved.id,
                  }
                : next,
            )
            onStateChange?.(next, change)
          }}
          parts={{ ...teamTasksParts, options: { search } }}
          records={shown.records.map(withGroups)}
        />
      )
    },
  })
