import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  emptyValueLabels,
  eventAvailabilityLabels,
  eventCalendarLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { infoRecordGroupSchema } from '../../shared/record-group/fields/info-schema-ui'
import { documentsRecordGroupSchema } from '../../shared/record-group/list/documents-schema-ui'
import {
  calendarEventAttendees,
  calendarEventLocation,
  calendarEventModality,
  calendarEventOwner,
} from '../../shared/record-properties/calendar-event-schema-ui'
import { emailActivitySchema } from '../../shared/record-single/schemas'

const empty = emptyValueLabels.display

export const recordSingleCalendar1Schemas = {
  activity: emailActivitySchema,
  groups: {
    documents: documentsRecordGroupSchema,
    record: infoRecordGroupSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        icon: 'schedule',
        id: 'schedule',
        kind: 'schedule',
        label: propertyLabels.schedule,
      },
      {
        allowClear: false,
        calendarDay: true,
        hideEmpty: true,
        icon: 'dateRange',
        id: 'endsOn',
        kind: 'date',
        label: propertyLabels.end,
      },
      {
        hideEmpty: true,
        icon: 'cancel',
        id: 'canceledOn',
        kind: 'date',
        label: 'Canceled on',
        readOnly: true,
      },
      {
        ...calendarEventModality,
        allowEmpty: true,
        placeholder: empty(calendarEventModality.label),
      },
      {
        ...calendarEventLocation,
        placeholder: empty(calendarEventLocation.label),
      },
      {
        copyable: true,
        icon: 'link',
        id: 'meetingUrl',
        kind: 'text',
        label: 'Meeting link',
        link: true,
        placeholder: empty('Meeting link'),
      },
      {
        copyable: true,
        icon: 'phone',
        id: 'phone',
        kind: 'phone',
        label: propertyLabels.phone,
        placeholder: empty(propertyLabels.phone),
      },
      {
        ...calendarEventAttendees,
        placeholder: empty(calendarEventAttendees.label),
      },
      calendarEventOwner,
      {
        icon: 'date',
        id: 'calendar',
        kind: 'select',
        label: propertyLabels.calendar,
        options: [
          { label: eventCalendarLabels.personal, value: 'personal' },
          { label: eventCalendarLabels.sales, value: 'sales' },
          { label: eventCalendarLabels.appointments, value: 'appointments' },
        ],
      },
      {
        icon: 'status',
        id: 'availability',
        kind: 'select',
        label: propertyLabels.availability,
        options: [
          { label: eventAvailabilityLabels.busy, value: 'busy' },
          { label: eventAvailabilityLabels.free, value: 'free' },
        ],
      },
      {
        display: 'count',
        icon: 'tags',
        id: 'tags',
        kind: 'tags',
        label: propertyLabels.tags,
        placeholder: empty(propertyLabels.tags),
      },
    ],
  }),
}

export type RecordSingleCalendar1Schemas = typeof recordSingleCalendar1Schemas
