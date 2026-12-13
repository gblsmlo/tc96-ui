'use client'

import { ptBR } from '@daypicker/react/locale'
import {
  calendarDateFromDate,
  calendarDateKey,
} from '@tc96/core/helpers/calendar-date'
import { statusAppearance } from '@tc96/primitives/lib/vocabulary'
import type {
  CollectionCell,
  CollectionCellProps,
  CollectionSlotProps,
} from '@tc96/patterns/collection/parts'
import { CollectionSearchField } from '@tc96/patterns/collection/shared/components/collection-search-field'
import { DateProperty } from '@tc96/patterns/properties/display/date/date-property'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/patterns/properties/display/tags/tags-property'
import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import { dataPriorityAppearance } from '../shared/properties/data-priority'
import {
  DataOwner,
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import type { DataPropertyVariant } from '../shared/properties/types'
import { projectsPriorities, projectsTasksStatuses } from './options'
import type { projectsTasksDefinition } from './projects-tasks-definition'
import type { ProjectsTasksPartsOptions } from './types'

export type ProjectsTasksCellProps = CollectionCellProps<
  typeof projectsTasksDefinition,
  ProjectsTasksPartsOptions
> & {
  /** `plain` on a Kanban card; the table draws the badge. */
  variant?: DataPropertyVariant
}

type ProjectsTasksCell = CollectionCell<
  typeof projectsTasksDefinition,
  ProjectsTasksPartsOptions
>

const serializeDay = (date: Date) => calendarDateKey(calendarDateFromDate(date))

const calendarDay = /^\d{4}-\d{2}-\d{2}$/

const dateDisplayOf = (value: string | null, timeZone: string | undefined) =>
  value && calendarDay.test(value)
    ? { timeZone: 'UTC', value: `${value}T12:00:00.000Z` }
    : { timeZone, value }

/** Renders the title of a task after its status icon, with the archived mark and the description under it. */
export const ProjectsTasksTitleCell: ProjectsTasksCell = ({
  record,
  texts,
}) => (
  <span className="flex min-w-0 items-center gap-2">
    <PropertyMetaIcon
      className="size-4 shrink-0"
      meta={statusAppearance[record.status]}
    />
    <span className="grid min-w-0 gap-0.5" data-slot="projects-tasks-title">
      <span className="flex min-w-0 items-center gap-2">
        <span className="min-w-0 truncate font-medium">{record.title}</span>
        {record.archived ? (
          <span
            className="shrink-0 text-muted-foreground"
            data-slot="projects-tasks-archived"
          >
            {texts.archived}
          </span>
        ) : null}
      </span>
      {record.description ? (
        <span className="truncate text-muted-foreground">
          {record.description}
        </span>
      ) : null}
    </span>
  </span>
)

/** Renders the type of a task from the `types` catalog; choosing another reports an `edit` action for `type`. */
export const ProjectsTasksTypeCell: ProjectsTasksCell = ({
  catalogs,
  labels,
  record,
  report,
}) => (
  <DataSelect<string>
    ariaLabel={labels.columns.type}
    onChange={(type) => {
      if (type !== record.type)
        report({ field: 'type', id: record.id, type: 'edit', value: type })
    }}
    options={(catalogs.types ?? []).map((type) => ({
      label: type.label,
      value: type.id,
    }))}
    value={record.type}
  />
)

/** Renders the status of a task; choosing another reports an `edit` action for `status`. */
export const ProjectsTasksStatusCell: ProjectsTasksCell = ({
  labels,
  record,
  report,
}) => (
  <DataSelect
    ariaLabel={labels.columns.status}
    onChange={(status) => {
      if (status !== record.status)
        report({ field: 'status', id: record.id, type: 'edit', value: status })
    }}
    options={dataSelectOptions(
      projectsTasksStatuses,
      labels.options.status,
      statusAppearance,
    )}
    value={record.status}
  />
)

/** Renders the priority of a task, with Sem prioridade; choosing another reports an `edit` action for `priority`, `null` for none. */
export function ProjectsTasksPriorityCell({
  labels,
  record,
  report,
  texts,
  variant,
}: ProjectsTasksCellProps) {
  return (
    <SelectProperty
      allowEmpty
      ariaLabel={labels.columns.priority}
      labels={{ emptyOption: texts.priorities.none }}
      onValueChange={(value) => {
        const priority =
          projectsPriorities.find((item) => item === value) ?? null
        if (priority !== record.priority)
          report({
            field: 'priority',
            id: record.id,
            type: 'edit',
            value: priority,
          })
      }}
      options={dataSelectOptions(
        projectsPriorities,
        texts.priorities,
        dataPriorityAppearance,
      )}
      placeholder={texts.priorities.none}
      value={record.priority}
      variant={variant}
    />
  )
}

/** Renders the assignee of a task from the `people` catalog; choosing another reports an `edit` action for `assigneeId`. */
export const ProjectsTasksAssigneeCell: ProjectsTasksCell = ({
  catalogs,
  labels,
  record,
  report,
  texts,
}) => (
  <DataOwner
    ariaLabel={labels.columns.assignee}
    onChange={(assigneeId) => {
      if (assigneeId !== record.assigneeId)
        report({
          field: 'assigneeId',
          id: record.id,
          type: 'edit',
          value: assigneeId,
        })
    }}
    owners={catalogs.people ?? []}
    placeholder={texts.unassigned}
    value={record.assigneeId}
  />
)

/** Renders the start day of a task; picking a day reports an `edit` action for `startAt`. */
export const ProjectsTasksStartCell: ProjectsTasksCell = ({
  labels,
  locale,
  record,
  report,
  texts,
  timeZone,
}) => (
  <DateProperty
    allowClear={false}
    ariaLabel={labels.columns.start}
    calendarLocale={ptBR}
    locale={locale}
    onValueChange={(startAt) => {
      if (startAt)
        report({
          field: 'startAt',
          id: record.id,
          type: 'edit',
          value: startAt,
        })
    }}
    serializeDate={serializeDay}
    {...dateDisplayOf(record.startAt, timeZone)}
    labels={{ fallback: texts.noStart }}
  />
)

/** Renders the due day of a task, with the overdue look; picking or clearing a day reports an `edit` action for `dueAt`. */
export function ProjectsTasksDueCell({
  labels,
  locale,
  record,
  report,
  texts,
  timeZone,
  variant,
}: ProjectsTasksCellProps) {
  return (
    <DateProperty
      ariaLabel={labels.columns.due}
      calendarLocale={ptBR}
      isOverdue={Boolean(record.overdue)}
      locale={locale}
      onValueChange={(dueAt) =>
        report({ field: 'dueAt', id: record.id, type: 'edit', value: dueAt })
      }
      serializeDate={serializeDay}
      {...dateDisplayOf(record.dueAt, timeZone)}
      variant={variant}
      labels={{ clear: texts.clearDate, fallback: texts.noDue }}
    />
  )
}

/** Renders the tags of a task as a count from the `tags` catalog; changing them reports an `edit` action for `tagIds`. */
export function ProjectsTasksTagsCell({
  catalogs,
  labels,
  record,
  report,
  texts,
  variant = 'badge',
}: ProjectsTasksCellProps) {
  const { count, ...tagPicker } = texts.tagPicker
  return (
    <TagsProperty
      ariaLabel={labels.columns.tags}
      display="count"
      labels={{
        ...tagPicker,
        count: (total) =>
          (total === 1 ? count.one : count.other).replace(
            '{count}',
            String(total),
          ),
      }}
      onValueChange={(tagIds) =>
        report({
          field: 'tagIds',
          id: record.id,
          type: 'edit',
          value: [...tagIds],
        })
      }
      options={(catalogs.tags ?? []).map((tag) => ({
        label: tag.label,
        value: tag.id,
      }))}
      placeholder={texts.noTags}
      value={record.tagIds}
      variant={variant}
    />
  )
}

/** The search field of the toolbar, drawn only when `options.search` is set: it shows that text and reports the `search` event on submit and when emptied. */
export function ProjectsTasksSearch({
  options,
  report,
  texts,
}: CollectionSlotProps<
  typeof projectsTasksDefinition,
  ProjectsTasksPartsOptions
>) {
  if (options.search === undefined) return null
  return (
    <CollectionSearchField
      label={texts.search}
      onCommit={(search) =>
        report({ event: 'search', payload: search, type: 'event' })
      }
      placeholder={texts.search}
      value={options.search}
    />
  )
}
