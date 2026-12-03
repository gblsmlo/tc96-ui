import { ptBR } from '@daypicker/react/locale'
import {
  calendarDateFromDate,
  calendarDateKey,
} from '@tc96/ui/helpers/calendar-date'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import {
  dataPriorities,
  dataPriorityAppearance,
} from '../shared/properties/data-priority'
import {
  DataOwner,
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import type { DataPropertyVariant } from '../shared/properties/types'
import {
  projectsTasksStatusAppearance,
  projectsTasksStatuses,
} from './projects-tasks-options'
import type {
  ProjectsTask,
  ProjectsTasksLabels,
  ProjectsTasksOption,
  ProjectsTasksPerson,
  ProjectsTasksPriority,
  ProjectsTasksStatus,
} from './types'

export interface ProjectsTasksFieldContext {
  assignees: readonly ProjectsTasksPerson[]
  labels: ProjectsTasksLabels
  locale: string
  onAssigneeChange?: (taskId: string, assigneeId: string) => void
  onDueChange?: (taskId: string, dueAt: string | null) => void
  onOpen?: (taskId: string) => void
  onPriorityChange?: (
    taskId: string,
    priority: ProjectsTasksPriority | null,
  ) => void
  onStartChange?: (taskId: string, startAt: string) => void
  onStatusChange?: (taskId: string, status: ProjectsTasksStatus) => void
  onTagsChange?: (taskId: string, tagIds: string[]) => void
  onTypeChange?: (taskId: string, type: string) => void
  tags: readonly ProjectsTasksOption[]
  tagsLoading: boolean
  timeZone: string
  types: readonly ProjectsTasksOption[]
}

interface FieldProps {
  context: ProjectsTasksFieldContext
  item: ProjectsTask
  variant?: DataPropertyVariant
}

const serializeDay = (date: Date) => calendarDateKey(calendarDateFromDate(date))

const calendarDay = /^\d{4}-\d{2}-\d{2}$/

const dateDisplayOf = (value: string | null, timeZone: string) =>
  value && calendarDay.test(value)
    ? { timeZone: 'UTC', value: `${value}T12:00:00.000Z` }
    : { timeZone, value }

const findPriority = (value: string | null): ProjectsTasksPriority | null =>
  dataPriorities.find((priority) => priority === value) ?? null

/**
 * Editable Tipo field of a task: a select with the type catalog, read-only
 * without `onTypeChange`.
 */
export function ProjectsTasksTypeField({ context, item, variant }: FieldProps) {
  const { labels, onTypeChange, types } = context
  return (
    <DataSelect<string>
      ariaLabel={labels.columns.type}
      onChange={
        onTypeChange
          ? (type) => {
              if (type !== item.type) onTypeChange(item.id, type)
            }
          : undefined
      }
      options={types.map((type) => ({ label: type.label, value: type.id }))}
      value={item.type}
      variant={variant}
    />
  )
}

/**
 * Editable Status field of a task: a select with the statuses, read-only
 * without `onStatusChange`.
 */
export function ProjectsTasksStatusField({
  context,
  item,
  variant,
}: FieldProps) {
  const { labels, onStatusChange } = context
  return (
    <DataSelect<ProjectsTasksStatus>
      ariaLabel={labels.columns.status}
      onChange={
        onStatusChange
          ? (status) => {
              if (status !== item.status) onStatusChange(item.id, status)
            }
          : undefined
      }
      options={dataSelectOptions(
        projectsTasksStatuses,
        labels.statuses,
        projectsTasksStatusAppearance,
      )}
      value={item.status}
      variant={variant}
    />
  )
}

/**
 * Editable Prioridade field of a task, with Sem prioridade, read-only without
 * `onPriorityChange`.
 */
export function ProjectsTasksPriorityField({
  context,
  item,
  variant,
}: FieldProps) {
  const { labels, onPriorityChange } = context
  return (
    <SelectProperty
      ariaLabel={labels.columns.priority}
      onValueChange={
        onPriorityChange
          ? (value) => {
              const priority = findPriority(value)
              if (priority !== item.priority)
                onPriorityChange(item.id, priority)
            }
          : undefined
      }
      options={dataSelectOptions(
        dataPriorities,
        labels.priorities,
        dataPriorityAppearance,
      )}
      placeholder={labels.noPriority}
      value={item.priority}
      variant={variant}
      allowEmpty={Boolean(onPriorityChange)}
      labels={{ emptyOption: labels.noPriority }}
    />
  )
}

/**
 * Editable Responsável field of a task, read-only without `onAssigneeChange`.
 */
export function ProjectsTasksAssigneeField({
  context,
  item,
  variant,
}: FieldProps) {
  const { assignees, labels, onAssigneeChange } = context
  return (
    <DataOwner
      ariaLabel={labels.columns.assignee}
      onChange={
        onAssigneeChange
          ? (assigneeId) => {
              if (assigneeId !== item.assigneeId)
                onAssigneeChange(item.id, assigneeId)
            }
          : undefined
      }
      owners={assignees}
      placeholder={labels.unassigned}
      value={item.assigneeId}
      variant={variant}
    />
  )
}

/**
 * Editable Início field of a task: a date picker, read-only without
 * `onStartChange`.
 */
export function ProjectsTasksStartField({
  context,
  item,
  variant,
}: FieldProps) {
  const { labels, locale, onStartChange, timeZone } = context
  return (
    <DateProperty
      allowClear={false}
      ariaLabel={labels.columns.start}
      calendarLocale={ptBR}
      locale={locale}
      onValueChange={
        onStartChange
          ? (startAt) => {
              if (startAt) onStartChange(item.id, startAt)
            }
          : undefined
      }
      readOnly={!onStartChange}
      serializeDate={serializeDay}
      {...dateDisplayOf(item.startAt, timeZone)}
      variant={variant}
      labels={{ fallback: labels.noStart }}
    />
  )
}

/**
 * Editable Vencimento field of a task, with the overdue look and Limpar data,
 * read-only without `onDueChange`.
 */
export function ProjectsTasksDueField({ context, item, variant }: FieldProps) {
  const { labels, locale, onDueChange, timeZone } = context
  return (
    <DateProperty
      ariaLabel={labels.columns.due}
      calendarLocale={ptBR}
      isOverdue={Boolean(item.overdue)}
      locale={locale}
      onValueChange={
        onDueChange ? (dueAt) => onDueChange(item.id, dueAt) : undefined
      }
      readOnly={!onDueChange}
      serializeDate={serializeDay}
      {...dateDisplayOf(item.dueAt, timeZone)}
      variant={variant}
      labels={{ clear: labels.clearDate, fallback: labels.noDue }}
    />
  )
}

/** Editable Tags field of a task, read-only without `onTagsChange`. */
export function ProjectsTasksTagsField({ context, item, variant }: FieldProps) {
  const { labels, onTagsChange, tags, tagsLoading } = context
  const options = tags.map((tag) => ({ label: tag.label, value: tag.id }))
  if (!onTagsChange) {
    const selected = options.filter((option) =>
      item.tagIds.includes(option.value),
    )
    if (selected.length === 0) return null
    return (
      <TagsProperty
        ariaLabel={labels.columns.tags}
        display="count"
        options={selected}
        readOnly
        value={selected.map((option) => option.value)}
        variant={variant ?? 'badge'}
      />
    )
  }
  return (
    <TagsProperty
      ariaLabel={labels.columns.tags}
      display="count"
      isLoading={tagsLoading}
      labels={labels.tagPicker}
      onValueChange={(tagIds) => onTagsChange(item.id, [...tagIds])}
      options={options}
      placeholder={labels.noTags}
      value={item.tagIds}
      variant={variant ?? 'badge'}
    />
  )
}

/** Shows the archived label for an archived task and nothing for any other. */
export function ProjectsTasksArchivedMark({
  context,
  item,
}: Readonly<{
  /** Shared data and callbacks of the table, read by the mark. */
  context: ProjectsTasksFieldContext
  /** The task the mark is for. */
  item: ProjectsTask
}>) {
  if (!item.archived) return null
  return (
    <span
      className="shrink-0 text-muted-foreground"
      data-slot="projects-tasks-archived"
    >
      {context.labels.archived}
    </span>
  )
}
