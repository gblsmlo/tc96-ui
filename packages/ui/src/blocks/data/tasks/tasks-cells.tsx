'use client'

import { ptBR } from '@daypicker/react/locale'
import { Button } from '@tc96/ui/button'
import {
  calendarDateFromDate,
  calendarDateKey,
} from '@tc96/ui/helpers/calendar-date'
import {
  dayOffsetInTimeZone,
  formatDate,
  resolveTimeZone,
} from '@tc96/ui/helpers/date'
import { propertyIcons, statusAppearance } from '@tc96/ui/lib/vocabulary'
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@tc96/ui/menu'
import type { CollectionViewPluralText } from '@tc96/ui/patterns/collection-view/core'
import type {
  CollectionViewCell,
  CollectionViewCellProps,
} from '@tc96/ui/patterns/collection-view/parts'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { IconLabelProperty } from '@tc96/ui/patterns/properties/display/icon-label/icon-label-property'
import { PeopleProperty } from '@tc96/ui/patterns/properties/display/people/people-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { PropertyMetaIcon } from '@tc96/ui/property-meta'
import { dataPriorityAppearance } from '../shared/properties/data-priority'
import { dataSelectOptions } from '../shared/properties/data-properties'
import { tasksPriorities, tasksStatuses } from './options'
import type { tasksView } from './tasks-view'
import type { TasksPartsOptions, TasksStatus } from './types'

export type TasksCellProps = CollectionViewCellProps<
  typeof tasksView,
  TasksPartsOptions
>

type TasksCell = CollectionViewCell<typeof tasksView, TasksPartsOptions>

const serializeDay = (date: Date) => calendarDateKey(calendarDateFromDate(date))

const calendarDay = /^\d{4}-\d{2}-\d{2}$/

const dateDisplayOf = (value: string | null, timeZone: string | undefined) =>
  value && calendarDay.test(value)
    ? { timeZone: 'UTC', value: `${value}T12:00:00.000Z` }
    : { timeZone, value }

const countText = (text: CollectionViewPluralText, count: number) =>
  (count === 1 ? text.one : text.other).replace('{count}', String(count))

function TasksStatusIcon({ status }: Readonly<{ status: TasksStatus }>) {
  return <PropertyMetaIcon className="size-4" meta={statusAppearance[status]} />
}

/** Renders the status of a task as an icon menu; choosing another status reports an `edit` action for `status`. */
export const TasksStatusMenu: TasksCell = ({ record, report, texts }) => (
  <Menu>
    <MenuTrigger
      aria-label={texts.changeStatus.replace(
        '{status}',
        texts.statuses[record.status],
      )}
      className="relative z-10 -m-2 sm:-m-1.5"
      data-slot="tasks-status"
      render={<Button size="icon-sm" type="button" variant="ghost" />}
    >
      <TasksStatusIcon status={record.status} />
    </MenuTrigger>
    <MenuPopup align="start">
      <MenuRadioGroup
        aria-label={texts.fields.status}
        onValueChange={(value) => {
          const status = tasksStatuses.find((item) => item === value)
          if (status && status !== record.status)
            report({
              field: 'status',
              id: record.id,
              type: 'edit',
              value: status,
            })
        }}
        value={record.status}
      >
        {tasksStatuses.map((status) => (
          <MenuRadioItem key={status} value={status}>
            <TasksStatusIcon status={status} />
            {texts.statuses[status]}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
)

/** Renders the title of a task after its status menu. */
export const TasksTitleCell: TasksCell = (props) => (
  <IconLabelProperty
    className="gap-2 font-medium text-foreground"
    label={props.record.title}
    leading={<TasksStatusMenu {...props} />}
    variant="plain"
  />
)

/** Renders the tags of a task as a count; changing them reports an `edit` action for `tagIds`. */
export const TasksTagsCell: TasksCell = ({
  options,
  record,
  report,
  texts,
}) => (
  <span className="flex min-w-0 items-center" data-slot="tasks-tags">
    <TagsProperty
      ariaLabel={texts.fields.tags}
      display="count"
      labels={{
        ...texts.tagPicker,
        count: (count) => countText(texts.tagPicker.count, count),
      }}
      onValueChange={(tagIds) =>
        report({
          field: 'tagIds',
          id: record.id,
          type: 'edit',
          value: [...tagIds],
        })
      }
      options={options.tags.map((tag) => ({ label: tag.label, value: tag.id }))}
      value={record.tagIds}
      variant="plain"
    />
  </span>
)

/** Renders the due day of a task, with the overdue look; picking or clearing a day reports an `edit` action for `dueAt`. */
export const TasksDueCell: TasksCell = ({
  locale,
  record,
  report,
  texts,
  timeZone,
}) => (
  <DateProperty
    ariaLabel={texts.fields.due}
    calendarLocale={ptBR}
    className={record.overdue ? 'text-warning-foreground' : undefined}
    isOverdue={Boolean(record.overdue)}
    labels={{ clear: texts.clearDate, fallback: texts.noDue }}
    locale={locale}
    onValueChange={(dueAt) =>
      report({ field: 'dueAt', id: record.id, type: 'edit', value: dueAt })
    }
    serializeDate={serializeDay}
    {...dateDisplayOf(record.dueAt, timeZone)}
    variant="plain"
  />
)

/** Renders the project of a task from the `kinds` catalog; choosing another reports an `edit` action for `kindId`. */
export const TasksKindCell: TasksCell = ({
  catalogs,
  record,
  report,
  texts,
}) => (
  <SelectProperty
    allowEmpty
    ariaLabel={texts.fields.kind}
    labels={{ emptyOption: texts.noKind }}
    onValueChange={(kindId) => {
      if (kindId !== record.kindId)
        report({ field: 'kindId', id: record.id, type: 'edit', value: kindId })
    }}
    options={(catalogs.kinds ?? []).map((kind) => ({
      icon: propertyIcons.type,
      label: kind.label,
      tone: 'neutral',
      value: kind.id,
    }))}
    placeholder={texts.noKind}
    value={record.kindId}
    variant="plain"
  />
)

/** Renders the assignees of a task as an avatar stack from the `people` catalog; changing them reports an `edit` action for `assigneeIds`. */
export const TasksAssigneesCell: TasksCell = ({
  catalogs,
  record,
  report,
  texts,
}) => (
  <PeopleProperty
    ariaLabel={texts.fields.assignees}
    display="stack"
    labels={{
      ...texts.peoplePicker,
      count: (count) => countText(texts.peoplePicker.count, count),
    }}
    onValueChange={(assigneeIds) =>
      report({
        field: 'assigneeIds',
        id: record.id,
        type: 'edit',
        value: [...assigneeIds],
      })
    }
    options={(catalogs.people ?? []).map((person) => ({
      imageUrl: person.imageUrl,
      label: person.label,
      value: person.id,
    }))}
    placeholder={texts.unassigned}
    value={record.assigneeIds}
    variant="plain"
  />
)

/** Renders the priority of a task; choosing another reports an `edit` action for `priority`, `null` for none. */
export const TasksPriorityCell: TasksCell = ({ record, report, texts }) => (
  <SelectProperty
    allowEmpty
    ariaLabel={texts.fields.priority}
    labels={{ emptyOption: texts.priorities.none }}
    onValueChange={(value) => {
      const priority = tasksPriorities.find((item) => item === value) ?? null
      if (priority !== record.priority)
        report({
          field: 'priority',
          id: record.id,
          type: 'edit',
          value: priority,
        })
    }}
    options={dataSelectOptions(
      tasksPriorities,
      texts.priorities,
      dataPriorityAppearance,
    )}
    placeholder={texts.priorities.none}
    value={record.priority}
    variant="plain"
  />
)

/** Renders when a task changed: the time when it changed today, the day otherwise. */
export const TasksUpdatedCell: TasksCell = ({
  locale,
  options,
  record,
  timeZone,
}) => {
  const date = new Date(record.updatedAt)
  const zone = resolveTimeZone(timeZone)
  const today = options.now ? new Date(options.now) : new Date()
  const label = Number.isNaN(date.getTime())
    ? ''
    : formatDate(
        date,
        dayOffsetInTimeZone(today, date, zone) === 0 ? 'time' : 'day',
        { locale, timeZone: zone },
      )
  return (
    <IconLabelProperty
      className="text-muted-foreground tabular-nums"
      label={<time dateTime={record.updatedAt}>{label}</time>}
      variant="plain"
    />
  )
}
