import {
  createPriorityOptions,
  createStatusOptions,
  enVocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import type { PropertyOption } from '@tc96/patterns'
import { z } from 'zod'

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
