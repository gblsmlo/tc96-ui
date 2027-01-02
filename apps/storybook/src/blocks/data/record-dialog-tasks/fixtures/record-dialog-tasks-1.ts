import { recordDialogTasks1Texts } from '@tc96/locales/pt-BR/blocks/records/record-dialog-tasks'
import { defineRecordDialog, type PropertyOption } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const taskSchema = defineRecordDialog({
  key: 'tasks',
  headline: {
    title: { ...recordDialogTasks1Texts.headline.title, required: true },
    description: recordDialogTasks1Texts.headline.description,
  },
  properties: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: recordDialogTasks1Texts.properties.status.label,
      options: [
        {
          appearance: { kind: 'status', value: 'todo' },
          label: recordDialogTasks1Texts.properties.status.options.todo.label,
          value: 'todo',
        },
        {
          appearance: { kind: 'status', value: 'in-progress' },
          label:
            recordDialogTasks1Texts.properties.status.options['in-progress']
              .label,
          value: 'in-progress',
        },
        {
          appearance: { kind: 'status', value: 'done' },
          label: recordDialogTasks1Texts.properties.status.options.done.label,
          value: 'done',
        },
        {
          appearance: { kind: 'status', value: 'canceled' },
          label:
            recordDialogTasks1Texts.properties.status.options.canceled.label,
          value: 'canceled',
        },
      ],
    },
    {
      display: 'stack',
      icon: 'person',
      id: 'assigneeIds',
      kind: 'people',
      label: recordDialogTasks1Texts.properties.assigneeIds.label,
      placeholder: recordDialogTasks1Texts.properties.assigneeIds.placeholder,
    },
    {
      allowEmpty: true,
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: recordDialogTasks1Texts.properties.priority.label,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label:
            recordDialogTasks1Texts.properties.priority.options.urgent.label,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: recordDialogTasks1Texts.properties.priority.options.high.label,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label:
            recordDialogTasks1Texts.properties.priority.options.medium.label,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: recordDialogTasks1Texts.properties.priority.options.low.label,
          value: 'low',
        },
      ],
    },
    {
      allowClear: true,
      icon: 'due',
      id: 'dueAt',
      kind: 'date',
      label: recordDialogTasks1Texts.properties.dueAt.label,
    },
    {
      allowEmpty: true,
      icon: 'project',
      id: 'kindId',
      kind: 'select',
      label: recordDialogTasks1Texts.properties.kindId.label,
    },
    {
      icon: 'tags',
      id: 'tagIds',
      kind: 'tags',
      label: recordDialogTasks1Texts.properties.tagIds.label,
    },
    {
      icon: 'visibility',
      id: 'visibility',
      kind: 'select',
      label: recordDialogTasks1Texts.properties.visibility.label,
      options: [
        {
          icon: 'workspace',
          label:
            recordDialogTasks1Texts.properties.visibility.options.workspace
              .label,
          value: 'workspace',
        },
        {
          icon: 'restricted',
          label:
            recordDialogTasks1Texts.properties.visibility.options.restricted
              .label,
          value: 'restricted',
        },
      ],
    },
  ],
  defaults: ['status', 'assigneeIds', 'priority'],
  createMore: true,
  texts: recordDialogTasks1Texts.texts,
})

export const taskAssignees = [
  {
    imageUrl: avatarUrl('Marina Peres'),
    label: 'Marina Peres',
    value: 'marina',
  },
  {
    imageUrl: avatarUrl('Jonas Ribeiro'),
    label: 'Jonas Ribeiro',
    value: 'jonas',
  },
  {
    imageUrl: avatarUrl('Emílio Novaes'),
    label: 'Emílio Novaes',
    value: 'emilio',
  },
]

export const taskProjects = [
  { label: 'API de registro', value: 'api-de-registro' },
  { label: 'Faturamento', value: 'faturamento' },
]

export const taskTags: readonly PropertyOption[] = [
  { label: 'Cliente', tone: 'teal', value: 'cliente' },
  { label: 'Interno', tone: 'neutral', value: 'interno' },
]
