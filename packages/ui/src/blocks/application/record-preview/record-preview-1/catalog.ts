import {
  enVocabularyLabels,
  priorityAppearance,
  statusAppearance,
} from '@tc96/ui/lib/vocabulary'
import type {
  RecordPreview1Catalog,
  RecordPreview1CatalogLabels,
} from './types'

export const defaultRecordPreview1CatalogLabels: RecordPreview1CatalogLabels = {
  priority: enVocabularyLabels.priority,
  status: enVocabularyLabels.status,
  tags: {
    civil: 'Civil',
    deadline: 'Deadline',
    labor: 'Labor',
    urgent: 'Urgent',
  },
  type: {
    filing: 'Filing',
    hearing: 'Hearing',
    petition: 'Petition',
    review: 'Review',
  },
}

const statusOrder = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
] as const

const priorityOrder = ['urgent', 'high', 'medium', 'low'] as const

const typeOrder = ['filing', 'hearing', 'petition', 'review'] as const

const tagOrder = ['deadline', 'urgent', 'civil', 'labor'] as const

export function createRecordPreview1Catalog(
  labels?: {
    readonly [TKey in keyof RecordPreview1CatalogLabels]?: Partial<
      RecordPreview1CatalogLabels[TKey]
    >
  },
): RecordPreview1Catalog {
  const base = defaultRecordPreview1CatalogLabels
  const priority = { ...base.priority, ...labels?.priority }
  const status = { ...base.status, ...labels?.status }
  const tags = { ...base.tags, ...labels?.tags }
  const type = { ...base.type, ...labels?.type }

  return {
    priority: priorityOrder.map((value) => ({
      ...priorityAppearance[value],
      label: priority[value],
      value,
    })),
    status: statusOrder.map((value) => ({
      ...statusAppearance[value],
      label: status[value],
      value,
    })),
    tags: tagOrder.map((value) => ({ label: tags[value], value })),
    type: typeOrder.map((value) => ({ label: type[value], value })),
  }
}

export const defaultRecordPreview1Catalog = createRecordPreview1Catalog()
