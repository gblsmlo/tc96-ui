import { defineRecordDialog, type PropertyOption } from '@tc96/patterns'
import {
  createPriorityOptions,
  createStatusOptions,
  enVocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { z } from 'zod'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'

export const statusOptions: PropertyOption[] = createStatusOptions(
  ['backlog', 'todo', 'in-progress', 'done', 'canceled'],
  enVocabularyLabels.status,
)

export const priorityOptions: PropertyOption[] = createPriorityOptions(
  ['none', 'urgent', 'high', 'medium', 'low'],
  enVocabularyLabels.priority,
)

export const people = [
  { fallback: 'AS', label: 'Ana Souza', value: 'ana' },
  { fallback: 'BL', label: 'Bruno Lima', value: 'bruno' },
  { fallback: 'CM', label: 'Carla Mendes', value: 'carla' },
]

export const repos = [
  'lemind/web',
  'lemind/api',
  'lemind/docs',
  'lemind/design',
]

export const extraProperties = [
  { id: 'startDate', label: 'Start date' },
  { id: 'targetDate', label: 'Target date' },
] as const

export const projectSchema = z.object({
  description: z.string().trim(),
  lead: z.string().nullable(),
  priority: z.enum(['none', 'urgent', 'high', 'medium', 'low']),
  repos: z.array(z.string()),
  startDate: z.string().nullable(),
  status: z.enum(['backlog', 'todo', 'in-progress', 'done', 'canceled']),
  targetDate: z.string().nullable(),
  title: z.string().trim().min(1),
})

export type ProjectValues = z.infer<typeof projectSchema>

export function reposLabel(selected: readonly string[]) {
  const [first] = selected
  if (!first) return 'Repos'
  const name = first.split('/')[1] ?? first
  return selected.length > 1 ? `${name} +${selected.length - 1}` : name
}

const projectStatuses = ['backlog', 'todo', 'in-progress', 'done'] as const

const projectPriorities = ['urgent', 'high', 'medium', 'low'] as const

const projectProperties = [
  {
    icon: 'status',
    id: 'status',
    kind: 'select',
    label: propertyLabels.status,
    options: projectStatuses.map((value) => ({
      appearance: { kind: 'status' as const, value },
      label: statusLabels[value],
      value,
    })),
  },
  {
    allowEmpty: true,
    icon: 'priority',
    id: 'priority',
    kind: 'select',
    label: propertyLabels.priority,
    options: projectPriorities.map((value) => ({
      appearance: { kind: 'priority' as const, value },
      label: priorityLabels[value],
      value,
    })),
  },
  {
    icon: 'person',
    id: 'leadId',
    kind: 'person',
    label: 'Lead',
    options: people,
  },
  {
    icon: 'link',
    id: 'repository',
    kind: 'text',
    label: 'Repositório',
  },
  {
    allowClear: true,
    icon: 'schedule',
    id: 'startAt',
    kind: 'date',
    label: propertyLabels.start,
  },
  {
    allowClear: true,
    icon: 'due',
    id: 'targetAt',
    kind: 'date',
    label: propertyLabels.dueDate,
  },
] as const

const projectTexts = {
  cancel: enVocabularyLabels.collection.cancel,
  createMore: 'Create more',
  moreProperties: 'More properties',
  submit: 'Create project',
  submitting: 'Creating',
  title: 'New project',
  titleRequired: 'Give the project a title.',
} as const

const projectHeadline = {
  title: {
    label: 'Project title',
    placeholder: 'Project title',
    required: true,
  },
  description: { label: 'Description', placeholder: 'Add description...' },
} as const

export const projectHeadlineRecordDialogSchema = defineRecordDialog({
  key: 'project-headline',
  headline: projectHeadline,
  properties: [],
  defaults: [],
  createMore: true,
  texts: projectTexts,
})

export const projectRecordDialogSchema = defineRecordDialog({
  key: 'project',
  headline: projectHeadline,
  properties: projectProperties,
  defaults: ['status', 'priority', 'leadId'],
  createMore: true,
  texts: projectTexts,
})

export const projectBriefRecordDialogSchema = defineRecordDialog({
  key: 'project-brief',
  headline: { title: projectHeadline.title },
  properties: projectProperties,
  defaults: ['status', 'priority', 'leadId'],
  texts: projectTexts,
})

export const projectDetailsRecordDialogSchema = defineRecordDialog({
  key: 'project-details',
  properties: projectProperties,
  defaults: ['status', 'priority', 'leadId', 'repository'],
  texts: {
    ...projectTexts,
    description: 'Fill in the project before it goes live.',
  },
})

export const renameDocumentRecordDialogSchema = defineRecordDialog({
  key: 'rename-document',
  properties: [],
  defaults: [],
  texts: {
    cancel: enVocabularyLabels.collection.cancel,
    description: 'Choose the new name of the document.',
    submit: 'Rename',
    submitting: 'Renaming',
    title: 'Rename document',
  },
})
