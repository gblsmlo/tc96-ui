import { recordDialogCalendar1Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-calendar'
import { defineRecordDialog } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const eventSchema = defineRecordDialog({
  key: 'calendar',
  headline: {
    title: { ...recordDialogCalendar1Texts.headline.title, required: true },
    description: recordDialogCalendar1Texts.headline.description,
  },
  properties: [
    {
      icon: 'schedule',
      id: 'schedule',
      kind: 'schedule',
      label: recordDialogCalendar1Texts.properties.schedule.label,
    },
    {
      icon: 'type',
      id: 'eventType',
      kind: 'select',
      label: recordDialogCalendar1Texts.properties.eventType.label,
      options: [
        {
          icon: 'meeting',
          label:
            recordDialogCalendar1Texts.properties.eventType.options.meeting
              .label,
          value: 'meeting',
        },
        {
          icon: 'video',
          label:
            recordDialogCalendar1Texts.properties.eventType.options.video.label,
          value: 'video',
        },
        {
          icon: 'phone',
          label:
            recordDialogCalendar1Texts.properties.eventType.options.call.label,
          value: 'call',
        },
      ],
    },
    {
      icon: 'location',
      id: 'location',
      kind: 'text',
      label: recordDialogCalendar1Texts.properties.location.label,
    },
    {
      display: 'stack',
      icon: 'person',
      id: 'guestIds',
      kind: 'people',
      label: recordDialogCalendar1Texts.properties.guestIds.label,
    },
    {
      icon: 'category',
      id: 'calendar',
      kind: 'select',
      label: recordDialogCalendar1Texts.properties.calendar.label,
      options: [
        {
          label:
            recordDialogCalendar1Texts.properties.calendar.options.personal
              .label,
          value: 'personal',
        },
        {
          label:
            recordDialogCalendar1Texts.properties.calendar.options.sales.label,
          value: 'sales',
        },
        {
          label:
            recordDialogCalendar1Texts.properties.calendar.options.appointments
              .label,
          value: 'appointments',
        },
      ],
    },
    {
      icon: 'status',
      id: 'availability',
      kind: 'select',
      label: recordDialogCalendar1Texts.properties.availability.label,
      options: [
        {
          label:
            recordDialogCalendar1Texts.properties.availability.options.busy
              .label,
          value: 'busy',
        },
        {
          label:
            recordDialogCalendar1Texts.properties.availability.options.free
              .label,
          value: 'free',
        },
      ],
    },
  ],
  defaults: ['schedule', 'eventType', 'location', 'guestIds'],
  createMore: true,
  texts: recordDialogCalendar1Texts.texts,
})

export const eventValues = {
  availability: 'busy',
  calendar: 'personal',
  eventType: 'meeting',
  schedule: {
    allDay: false,
    endTime: '10:00',
    frequency: null,
    from: new Date(2026, 9, 14),
    reminders: ['30'],
    startTime: '09:00',
    until: null,
  },
}

export const eventGuests = [
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
  {
    imageUrl: avatarUrl('Carla Mendes'),
    label: 'Carla Mendes',
    value: 'carla',
  },
]
