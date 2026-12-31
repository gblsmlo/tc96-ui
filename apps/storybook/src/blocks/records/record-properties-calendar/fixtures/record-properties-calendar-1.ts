import { recordPropertiesCalendar1Texts } from '@tc96/locales/pt-BR/blocks/records/record-properties-calendar'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const eventSchema = defineRecordProperties({
  properties: [
    {
      id: 'kind',
      icon: 'type',
      kind: 'select',
      label: recordPropertiesCalendar1Texts.properties.kind.label,
      options: [
        {
          icon: 'schedule',
          label:
            recordPropertiesCalendar1Texts.properties.kind.options.appointment
              .label,
          value: 'appointment',
        },
        {
          icon: 'date',
          label:
            recordPropertiesCalendar1Texts.properties.kind.options.task.label,
          value: 'task',
        },
        {
          icon: 'due',
          label:
            recordPropertiesCalendar1Texts.properties.kind.options.due.label,
          value: 'due',
        },
        {
          icon: 'due',
          label:
            recordPropertiesCalendar1Texts.properties.kind.options.deadline
              .label,
          value: 'deadline',
        },
      ],
    },
    {
      id: 'modality',
      icon: 'meeting',
      kind: 'select',
      label: recordPropertiesCalendar1Texts.properties.modality.label,
      options: [
        {
          icon: 'location',
          label:
            recordPropertiesCalendar1Texts.properties.modality.options[
              'in-person'
            ].label,
          value: 'in-person',
        },
        {
          icon: 'video',
          label:
            recordPropertiesCalendar1Texts.properties.modality.options.video
              .label,
          value: 'video',
        },
        {
          icon: 'phone',
          label:
            recordPropertiesCalendar1Texts.properties.modality.options.phone
              .label,
          value: 'phone',
        },
      ],
    },
    {
      id: 'date',
      calendarDay: true,
      icon: 'date',
      kind: 'date',
      label: recordPropertiesCalendar1Texts.properties.date.label,
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: recordPropertiesCalendar1Texts.properties.owner.label,
    },
    {
      id: 'attendees',
      display: 'stack',
      icon: 'meeting',
      kind: 'people',
      label: recordPropertiesCalendar1Texts.properties.attendees.label,
    },
    {
      id: 'location',
      copyable: true,
      icon: 'location',
      kind: 'text',
      label: recordPropertiesCalendar1Texts.properties.location.label,
    },
  ],
})

const teamMembers = [
  {
    imageUrl: avatarUrl('Gabriel Melo'),
    label: 'Gabriel Melo',
    value: 'gabriel',
  },
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
]

export const eventOptions = { attendees: teamMembers, owner: teamMembers }

export const eventValue: RecordPropertiesValue<typeof eventSchema> = {
  attendees: ['ana', 'gabriel'],
  date: '2026-12-10',
  kind: 'appointment',
  location: 'Sala 3, Av. Paulista 1000',
  modality: 'in-person',
  owner: 'ana',
}
