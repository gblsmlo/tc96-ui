'use client'

import {
  BellIcon,
  CalendarBlankIcon,
  CalendarCheckIcon,
  RepeatIcon,
} from '@phosphor-icons/react'
import { defaultPropertyLabels } from '@tc96/ui/patterns/properties/core'
import { DateProperty } from '@tc96/ui/patterns/properties/display/date/date-property'
import { ScheduleProperty } from '@tc96/ui/patterns/properties/display/schedule/schedule-property'
import { SelectProperty } from '@tc96/ui/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/ui/patterns/properties/display/tags/tags-property'
import { RecordGroup } from '@tc96/ui/patterns/records/group/composition/record-group/record-group'
import { RecordGroupRow } from '@tc96/ui/patterns/records/group/composition/record-group-row/record-group-row'
import { useMemo } from 'react'
import { resolveRecordGroup1Labels } from './labels'
import { noRepeat, recurrenceOptions, reminderOptions } from './options'
import type { RecordGroup1Props } from './types'

const withoutValueIcon = '[&_[data-slot=property-icon]]:hidden'

export function RecordGroup1({
  className,
  collapsible = false,
  labels: labelsProp,
  leading = false,
  locale = 'en-US',
  onValueChange,
  timeZone,
  today,
  value,
  variant = 'plain',
}: Readonly<RecordGroup1Props>) {
  const labels = useMemo(
    () => resolveRecordGroup1Labels(labelsProp),
    [labelsProp],
  )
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
      className={className}
      collapsible={collapsible}
      title={labels.title}
      variant={variant}
    >
      <RecordGroupRow
        label={labels.fields.start}
        leading={leading ? <CalendarBlankIcon aria-hidden="true" /> : undefined}
      >
        <ScheduleProperty
          ariaLabel={labels.fields.start}
          className={withoutValueIcon}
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
          className={withoutValueIcon}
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
