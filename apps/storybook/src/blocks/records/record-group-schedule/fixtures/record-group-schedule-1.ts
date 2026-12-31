import { recordGroupSchedule1Texts } from '@tc96/locales/pt-BR/blocks/records/record-group-schedule'
import { defineRecordGroup, type RecordGroupValue } from '@tc96/patterns'

export const scheduleSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'start',
      kind: 'schedule',
      label: recordGroupSchedule1Texts.fields.start.label,
    },
    {
      id: 'due',
      kind: 'date',
      label: recordGroupSchedule1Texts.fields.due.label,
      placeholder: recordGroupSchedule1Texts.fields.due.placeholder,
    },
    {
      id: 'repeat',
      kind: 'select',
      label: recordGroupSchedule1Texts.fields.repeat.label,
      placeholder: recordGroupSchedule1Texts.fields.repeat.placeholder,
      options: [
        {
          label: recordGroupSchedule1Texts.fields.repeat.options.none.label,
          value: 'none',
        },
        {
          label: recordGroupSchedule1Texts.fields.repeat.options.daily.label,
          value: 'daily',
        },
        {
          label: recordGroupSchedule1Texts.fields.repeat.options.weekly.label,
          value: 'weekly',
        },
        {
          label: recordGroupSchedule1Texts.fields.repeat.options.monthly.label,
          value: 'monthly',
        },
      ],
      valueIcon: 'repeat',
    },
    {
      id: 'reminders',
      countLabel: recordGroupSchedule1Texts.fields.reminders.countLabel,
      display: 'count',
      kind: 'tags',
      label: recordGroupSchedule1Texts.fields.reminders.label,
      placeholder: recordGroupSchedule1Texts.fields.reminders.placeholder,
      options: [
        {
          label: recordGroupSchedule1Texts.fields.reminders.options['10'].label,
          value: '10',
        },
        {
          label: recordGroupSchedule1Texts.fields.reminders.options['30'].label,
          value: '30',
        },
        {
          label: recordGroupSchedule1Texts.fields.reminders.options['60'].label,
          value: '60',
        },
        {
          label:
            recordGroupSchedule1Texts.fields.reminders.options['1440'].label,
          value: '1440',
        },
      ],
      valueIcon: 'reminders',
    },
  ],
  labels: recordGroupSchedule1Texts.labels,
  title: recordGroupSchedule1Texts.title,
})

export const scheduleValue: RecordGroupValue<typeof scheduleSchema> = {
  due: '2026-11-30',
  reminders: ['10', '30', '60', '1440'],
  repeat: 'none',
  start: { day: '2026-11-30', endTime: '01:00', startTime: '00:00' },
}
