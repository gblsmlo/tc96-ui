'use client'

import { useLocaleTag } from '@tc96/primitives/lib/locale'
import { RecordDialogForm } from '@tc96/patterns/records/record-dialog/composition/record-dialog/record-dialog-form'
import { useMemo } from 'react'
import {
  recordDialogCalendarMessages,
  resolveRecordDialogCalendarDisplayLabels,
} from '../../shared/record-dialog/calendar-labels'
import {
  defaultRecordDialogCalendarSlot,
  RECORD_DIALOG_CALENDAR_TIME_ZONE,
  recordDialogCalendarEventWindow,
  recordDialogCalendarScheduleDay,
  recordDialogCalendarSlotSchedule,
} from '../../shared/record-dialog/calendar-schedule'
import {
  type CalendarRecordDialogSchema,
  calendarRecordDialogSchema,
} from '../../shared/record-dialog/calendar-schema-ui'
import type { RecordDialogCalendarProps } from '../../shared/record-dialog/calendar-types'

/** The create dialog of a calendar event with one labeled row per property: `RecordDialogForm` in its row layout, drawn from `calendarRecordDialogSchema` (`shared/calendar-schema-ui.ts`, the file to edit), each value a `badge` with the property icon inside it. Date (day, time window, repeat and reminders), Type, Location and Guests show first; the menu adds Calendar and Availability. Labels and icons come from the vocabulary; texts are English. For an edit, `draft` fills the form with the entry and `texts` renames the title and hides Create another (`createMore: ''`). It never saves and never fetches: `onCreate` receives the values with the day and time window already turned into ISO `start` and `end`, and a missing time or an end before the start shows its message in the dialog instead of calling it. */
export function RecordDialogCalendar1({
  displayLabels,
  draft,
  labels,
  locale: localeProp,
  onCreate,
  people,
  schema,
  slot = defaultRecordDialogCalendarSlot,
  timeZone = RECORD_DIALOG_CALENDAR_TIME_ZONE,
  titleAncestor,
  ...props
}: Readonly<RecordDialogCalendarProps>) {
  const locale = useLocaleTag(localeProp)
  const messages = { ...recordDialogCalendarMessages, ...labels }
  const defaults = useMemo(
    () => ({
      availability: 'busy' as const,
      calendar: 'personal' as const,
      eventType: 'meeting' as const,
      schedule: recordDialogCalendarSlotSchedule(slot),
    }),
    [slot],
  )

  return (
    <RecordDialogForm
      {...props}
      defaultValues={{ ...defaults, ...draft }}
      displayLabels={resolveRecordDialogCalendarDisplayLabels(displayLabels)}
      layout="row"
      locale={locale}
      onCreate={async (values) => {
        const { schedule } = values
        const window = recordDialogCalendarEventWindow({
          allDay: schedule.allDay,
          day: recordDialogCalendarScheduleDay(schedule),
          end: schedule.endTime,
          start: schedule.startTime,
          timeZone,
        })
        if (!window.start || !window.end) {
          throw new Error(messages.missingTime)
        }
        if (window.end <= window.start) {
          throw new Error(messages.endBeforeStart)
        }
        await onCreate({
          allDay: schedule.allDay,
          availability: values.availability ?? defaults.availability,
          calendar: values.calendar ?? defaults.calendar,
          description: values.description,
          end: window.end,
          eventType: values.eventType ?? defaults.eventType,
          frequency: schedule.frequency,
          guestIds: values.guestIds,
          location: (values.location ?? '').trim(),
          reminderMinutes: schedule.reminders.map(Number),
          start: window.start,
          title: values.title,
          until: schedule.until,
        })
      }}
      options={{ guestIds: people }}
      schema={
        (schema as CalendarRecordDialogSchema | undefined) ??
        calendarRecordDialogSchema
      }
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      variant="plain"
    />
  )
}
