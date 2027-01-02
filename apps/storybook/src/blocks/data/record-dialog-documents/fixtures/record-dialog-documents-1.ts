import { recordDialogDocuments1Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-documents'
import { defineRecordDialog } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const noteSchema = defineRecordDialog({
  key: 'notes',
  headline: {
    title: { ...recordDialogDocuments1Texts.headline.title, required: true },
  },
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: recordDialogDocuments1Texts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'backlog' },
          label:
            recordDialogDocuments1Texts.properties.status.options.backlog.label,
          value: 'backlog',
        },
        {
          appearance: { kind: 'status', value: 'todo' },
          label:
            recordDialogDocuments1Texts.properties.status.options.todo.label,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordDialogDocuments1Texts.properties.status.options['in-progress']
              .label,
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label:
            recordDialogDocuments1Texts.properties.status.options.done.label,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label:
            recordDialogDocuments1Texts.properties.status.options.canceled
              .label,
          value: 'canceled',
        },
      ],
    },
    {
      allowEmpty: true,
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: recordDialogDocuments1Texts.properties.priority.label,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label:
            recordDialogDocuments1Texts.properties.priority.options.urgent
              .label,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label:
            recordDialogDocuments1Texts.properties.priority.options.high.label,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label:
            recordDialogDocuments1Texts.properties.priority.options.medium
              .label,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label:
            recordDialogDocuments1Texts.properties.priority.options.low.label,
          value: 'low',
        },
      ],
    },
    {
      icon: 'person',
      id: 'responsible',
      kind: 'person',
      label: recordDialogDocuments1Texts.properties.responsible.label,
    },
  ],
  defaults: ['status', 'priority', 'responsible'],
  texts: recordDialogDocuments1Texts.texts,
})

export const noteOwners = [
  { imageUrl: avatarUrl('Ana Souza'), label: 'Ana Souza', value: 'ana' },
  {
    imageUrl: avatarUrl('Gabriel Melo'),
    label: 'Gabriel Melo',
    value: 'gabriel',
  },
]
