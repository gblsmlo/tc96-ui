import { enVocabularyLabels, propertyIcons } from '@tc96/ui/lib/vocabulary'

;('use client')

import { BellIcon, CalendarCheckIcon, RepeatIcon } from '@phosphor-icons/react'
import {
  type DatePropertyLabels,
  defaultPropertyLabels,
  type PropertyOption,
  type SchedulePropertyLabels,
  type ScheduleValue,
  type SelectPropertyLabels,
  type TagsPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { ScheduleProperty } from '@tc96/ui/patterns/properties/display/schedule/schedule-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { useMemo } from 'react'
import { recordGroupWithoutValueIcon } from '../../shared/classes'
import { defaultRecordGroupBlockLabels } from '../../shared/labels'
import { recordGroupShell } from '../../shared/record-group-shell'
import type {
  RecordGroupBlockLabels,
  RecordGroupBlockProps,
} from '../../shared/types'

export interface RecordGroupDetails2Value {
  /** ISO due date, or null when there is none. */
  due: string | null
  /** Marks the due date as overdue. */
  overdue?: boolean
  /** Start, end, recurrence and reminders of the record. */
  schedule: ScheduleValue
}

export type RecordGroupDetails2Changes = Partial<
  Pick<RecordGroupDetails2Value, 'due' | 'schedule'>
>

export type RecordGroupDetails2Field = 'due' | 'reminders' | 'repeat' | 'start'

export interface RecordGroupDetails2Labels extends RecordGroupBlockLabels {
  date: Partial<DatePropertyLabels>
  fields: Record<RecordGroupDetails2Field, string>
  reminderCount: (count: number) => string
  schedule: Partial<SchedulePropertyLabels>
  select: Partial<SelectPropertyLabels>
  tagPicker: Partial<TagsPropertyLabels>
}

export type RecordGroupDetails2LabelsOverride = Partial<
  Omit<RecordGroupDetails2Labels, 'fields'>
> & { fields?: Partial<RecordGroupDetails2Labels['fields']> }

export interface RecordGroupDetails2Props extends RecordGroupBlockProps {
  /** Lets the user fold the group; it never folds by default. */
  collapsible?: boolean
  /** Overrides for the default English labels; `fields` merges per key. */
  labels?: RecordGroupDetails2LabelsOverride
  /** Shows the icon of each row as its leading. */
  leading?: boolean
  /** Locale of the dates and the schedule. */
  locale?: string
  /** Called with the part of the value that changed, `due` or `schedule`. */
  onValueChange: (changes: RecordGroupDetails2Changes) => void
  /** Time zone of the due date. */
  timeZone?: string
  /** Reference day of the schedule calendar; defaults to the current day. */
  today?: Date
  /** Current schedule and due date. */
  value: RecordGroupDetails2Value
}

export const defaultRecordGroupDetails2Labels: RecordGroupDetails2Labels = {
  ...defaultRecordGroupBlockLabels,
  date: {},
  empty: 'No schedule yet',
  fields: {
    due: enVocabularyLabels.property.dueDate,
    reminders: 'Reminders',
    repeat: 'Repeat',
    start: 'Start',
  },
  loading: 'Loading schedule',
  reminderCount: (count) => {
    if (count === 0) return 'No reminders'
    return count === 1 ? '1 reminder' : `${count} reminders`
  },
  schedule: {},
  select: {},
  tagPicker: {},
  title: 'Schedule',
}

const noRepeat = 'none'

const recurrenceOptions = (
  labels: SchedulePropertyLabels,
): readonly PropertyOption[] => [
  { label: labels.noRepeat, value: noRepeat },
  { label: labels.daily, value: 'daily' },
  { label: labels.weekdays, value: 'weekdays' },
  { label: labels.weekly, value: 'weekly' },
  { label: labels.monthly, value: 'monthly' },
  { label: labels.yearly, value: 'yearly' },
]

const reminderOptions = (
  labels: SchedulePropertyLabels,
): readonly PropertyOption[] => [
  { label: labels.tenMinutesBefore, value: '10' },
  { label: labels.thirtyMinutesBefore, value: '30' },
  { label: labels.oneHourBefore, value: '60' },
  { label: labels.oneDayBefore, value: '1440' },
]

/** The schedule of a record in a `RecordGroup` with no count: start, due date, repeat and reminders as `RecordGroupRow` rows with schedule, date, select and tags properties. Repeat and reminders stay disabled until the schedule has a start. It holds no state; every change leaves through `onValueChange` as a partial. */
export function RecordGroupDetails2({
  collapsible = false,
  labels: labelsProp,
  leading = false,
  locale = 'en-US',
  onValueChange,
  timeZone,
  today,
  value,
  ...props
}: Readonly<RecordGroupDetails2Props>) {
  const labels = {
    ...defaultRecordGroupDetails2Labels,
    ...labelsProp,
    fields: {
      ...defaultRecordGroupDetails2Labels.fields,
      ...labelsProp?.fields,
    },
  }
  const scheduleLabels = useMemo(
    () => ({ ...defaultPropertyLabels.schedule, ...labels.schedule }),
    [labels.schedule],
  )
  const recurrences = useMemo(
    () => recurrenceOptions(scheduleLabels),
    [scheduleLabels],
  )
  const reminders = useMemo(
    () => reminderOptions(scheduleLabels),
    [scheduleLabels],
  )
  const { schedule } = value
  const anchored = schedule.from !== null

  return (
    <RecordGroup
      {...recordGroupShell(props, labels, 4, { count: false })}
      collapsible={collapsible}
    >
      <RecordGroupRow
        label={labels.fields.start}
        leading={
          leading ? <propertyIcons.schedule aria-hidden="true" /> : undefined
        }
      >
        <ScheduleProperty
          ariaLabel={labels.fields.start}
          className={recordGroupWithoutValueIcon}
          labels={labels.schedule}
          locale={locale}
          onValueChange={(next) => onValueChange({ schedule: next })}
          recurrenceEnabled={false}
          remindersEnabled={false}
          today={today}
          value={schedule}
          variant="plain"
        />
      </RecordGroupRow>
      <RecordGroupRow
        label={labels.fields.due}
        leading={leading ? <CalendarCheckIcon aria-hidden="true" /> : undefined}
      >
        <DateProperty
          allowClear={false}
          ariaLabel={labels.fields.due}
          className={recordGroupWithoutValueIcon}
          isOverdue={value.overdue}
          labels={labels.date}
          locale={locale}
          onValueChange={(due) => onValueChange({ due })}
          timeZone={timeZone}
          value={value.due}
          variant="plain"
        />
      </RecordGroupRow>
      <RecordGroupRow
        label={labels.fields.repeat}
        leading={leading ? <RepeatIcon aria-hidden="true" /> : undefined}
      >
        <SelectProperty
          ariaLabel={labels.fields.repeat}
          disabled={!anchored}
          labels={labels.select}
          onValueChange={(next) =>
            onValueChange({
              schedule: {
                ...schedule,
                frequency: next === noRepeat ? null : next,
              },
            })
          }
          options={recurrences}
          value={schedule.frequency ?? noRepeat}
          variant="plain"
        />
      </RecordGroupRow>
      <RecordGroupRow
        label={labels.fields.reminders}
        leading={leading ? <BellIcon aria-hidden="true" /> : undefined}
      >
        <TagsProperty
          ariaLabel={labels.fields.reminders}
          disabled={!anchored}
          display="count"
          labels={{ ...labels.tagPicker, count: labels.reminderCount }}
          onValueChange={(selected) =>
            onValueChange({ schedule: { ...schedule, reminders: selected } })
          }
          options={reminders}
          value={schedule.reminders}
          variant="plain"
        />
      </RecordGroupRow>
    </RecordGroup>
  )
}
