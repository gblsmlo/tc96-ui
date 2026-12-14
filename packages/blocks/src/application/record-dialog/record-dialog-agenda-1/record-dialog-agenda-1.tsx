'use client'

import { RecordDialogForm } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-form'
import { useMemo } from 'react'
import {
  recordDialogAgendaMessages,
  resolveRecordDialogAgendaDisplayLabels,
} from '../shared/agenda-labels'
import {
  defaultRecordDialogAgendaSlot,
  RECORD_DIALOG_AGENDA_TIME_ZONE,
  recordDialogAgendaEventWindow,
  recordDialogAgendaScheduleDay,
  recordDialogAgendaSlotSchedule,
} from '../shared/agenda-schedule'
import { agendaRecordDialogSchema } from '../shared/agenda-schema-ui'
import type { RecordDialogAgendaProps } from '../shared/agenda-types'

/** The create dialog of an agenda event with one labeled row per property: `RecordDialogForm` in its row layout, drawn from `agendaRecordDialogSchema` (`shared/agenda-schema-ui.ts`, the file to edit), each value a `badge` with the property icon inside it. Date (day, time window, repeat and reminders), Tipo, Local and Convidados show first; the menu adds Agenda and Disponibilidade. Labels and icons come from the vocabulary; texts are pt-BR. It never saves and never fetches: `onCreate` receives the values with the day and time window already turned into ISO `start` and `end`, and a missing time or an end before the start shows its message in the dialog instead of calling it. */
export function RecordDialogAgenda1({
  displayLabels,
  locale = 'pt-BR',
  onCreate,
  people,
  slot = defaultRecordDialogAgendaSlot,
  timeZone = RECORD_DIALOG_AGENDA_TIME_ZONE,
  titleAncestor = 'Agenda',
  ...props
}: Readonly<RecordDialogAgendaProps>) {
  const defaultValues = useMemo(
    () => ({
      availability: 'busy' as const,
      calendar: 'personal' as const,
      eventType: 'meeting' as const,
      schedule: recordDialogAgendaSlotSchedule(slot),
    }),
    [slot],
  )

  return (
    <RecordDialogForm
      {...props}
      defaultValues={defaultValues}
      displayLabels={resolveRecordDialogAgendaDisplayLabels(displayLabels)}
      layout="row"
      locale={locale}
      onCreate={async (values) => {
        const { schedule } = values
        const window = recordDialogAgendaEventWindow({
          allDay: schedule.allDay,
          day: recordDialogAgendaScheduleDay(schedule),
          end: schedule.endTime,
          start: schedule.startTime,
          timeZone,
        })
        if (!window.start || !window.end) {
          throw new Error(recordDialogAgendaMessages.missingTime)
        }
        if (window.end <= window.start) {
          throw new Error(recordDialogAgendaMessages.endBeforeStart)
        }
        await onCreate({
          allDay: schedule.allDay,
          availability: values.availability ?? defaultValues.availability,
          calendar: values.calendar ?? defaultValues.calendar,
          description: values.description,
          end: window.end,
          eventType: values.eventType ?? defaultValues.eventType,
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
      schema={agendaRecordDialogSchema}
      timeZone={timeZone}
      titleAncestor={titleAncestor}
      variant="badge"
    />
  )
}
