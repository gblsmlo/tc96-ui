import { recordSingleTask1Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-task'
import {
  defineRecordProperties,
  type RecordPropertiesValue,
} from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

const taskTexts = recordSingleTask1Texts.properties

export const taskSchema = defineRecordProperties({
  properties: [
    {
      id: 'status',
      icon: 'status',
      kind: 'select',
      label: taskTexts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: taskTexts.properties.status.options.todo.label,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label: taskTexts.properties.status.options['in-progress'].label,
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'in-review' },
          label: taskTexts.properties.status.options['in-review'].label,
          value: 'in-review',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: taskTexts.properties.status.options.done.label,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label: taskTexts.properties.status.options.canceled.label,
          value: 'canceled',
        },
      ],
    },
    {
      id: 'priority',
      icon: 'priority',
      kind: 'select',
      label: taskTexts.properties.priority.label,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: taskTexts.properties.priority.options.urgent.label,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: taskTexts.properties.priority.options.high.label,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: taskTexts.properties.priority.options.medium.label,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: taskTexts.properties.priority.options.low.label,
          value: 'low',
        },
      ],
    },
    {
      id: 'owner',
      icon: 'person',
      kind: 'person',
      label: taskTexts.properties.owner.label,
    },
    {
      id: 'dueDate',
      calendarDay: true,
      icon: 'due',
      kind: 'date',
      label: taskTexts.properties.dueDate.label,
    },
  ],
})

const teamMembers = [
  {
    imageUrl: avatarUrl('Marina Costa'),
    label: 'Marina Costa',
    value: 'marina',
  },
  { imageUrl: avatarUrl('Bruno Lima'), label: 'Bruno Lima', value: 'bruno' },
]

export const taskOptions = { owner: teamMembers }

export const taskValue: RecordPropertiesValue<typeof taskSchema> = {
  dueDate: '2026-11-19',
  owner: 'bruno',
  priority: 'high',
  status: 'todo',
}
