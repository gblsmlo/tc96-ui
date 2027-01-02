import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import {
  eventAvailabilityLabels,
  eventCalendarLabels,
  eventTypeLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'

const eventTypeIcons = {
  call: 'phone',
  meeting: 'meeting',
  video: 'video',
} as const

const eventTypes = ['meeting', 'video', 'call'] as const

const calendars = ['personal', 'sales', 'appointments'] as const

const availabilities = ['busy', 'free'] as const

export const calendarRecordDialogSchema = defineRecordDialog({
  key: 'calendar',
  headline: {
    title: {
      label: 'Event title',
      placeholder: 'Add title',
      required: true,
    },
    description: {
      label: propertyLabels.notes,
      placeholder: 'Notes or meeting link',
    },
  },
  properties: [
    {
      icon: 'schedule',
      id: 'schedule',
      kind: 'schedule',
      label: propertyLabels.schedule,
    },
    {
      icon: 'type',
      id: 'eventType',
      kind: 'select',
      label: propertyLabels.type,
      options: eventTypes.map((value) => ({
        icon: eventTypeIcons[value],
        label: eventTypeLabels[value],
        value,
      })),
    },
    {
      icon: 'location',
      id: 'location',
      kind: 'text',
      label: propertyLabels.location,
    },
    {
      display: 'stack',
      icon: 'person',
      id: 'guestIds',
      kind: 'people',
      label: propertyLabels.guests,
    },
    {
      icon: 'category',
      id: 'calendar',
      kind: 'select',
      label: propertyLabels.calendar,
      options: calendars.map((value) => ({
        label: eventCalendarLabels[value],
        value,
      })),
    },
    {
      icon: 'status',
      id: 'availability',
      kind: 'select',
      label: propertyLabels.availability,
      options: availabilities.map((value) => ({
        label: eventAvailabilityLabels[value],
        value,
      })),
    },
  ],
  defaults: ['schedule', 'eventType', 'location', 'guestIds'],
  createMore: true,
  texts: {
    titleAncestor: 'Calendar',
    discardCancel: 'Keep editing',
    discardConfirm: 'Discard',
    discardDescription: 'What you wrote will be lost.',
    discardTitle: 'Discard the event?',
    cancel: 'Cancel',
    close: 'Close',
    emptyValue: 'No {property}',
    createMore: 'Create another',
    moreProperties: 'More properties',
    saveFailed: 'Could not save the event.',
    submit: 'Save',
    submitting: 'Saving',
    title: 'New event',
    titleRequired: 'Give the event a title.',
  },
})

export type CalendarRecordDialogSchema = typeof calendarRecordDialogSchema
