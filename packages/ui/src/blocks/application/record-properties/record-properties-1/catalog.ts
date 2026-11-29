import {
  enVocabularyLabels,
  propertyIcons,
  propertyLabels,
} from '@tc96/ui/lib/vocabulary'
import type {
  RecordProperties1Catalog,
  RecordProperties1CatalogLabels,
  RecordProperties1DefaultKey,
} from './types'

export const defaultRecordProperties1CatalogLabels: RecordProperties1CatalogLabels =
  {
    createdAt: enVocabularyLabels.property.createdAt,
    dueDate: enVocabularyLabels.property.dueDate,
    owner: enVocabularyLabels.property.owner,
    priority: enVocabularyLabels.property.priority,
    status: propertyLabels.status,
    tags: propertyLabels.tags,
    type: 'Type',
  }

export function createRecordProperties1Catalog(
  labels?: Partial<RecordProperties1CatalogLabels>,
): RecordProperties1Catalog<RecordProperties1DefaultKey> {
  const resolved = { ...defaultRecordProperties1CatalogLabels, ...labels }
  return {
    createdAt: {
      icon: propertyIcons.schedule,
      label: resolved.createdAt,
    },
    dueDate: { icon: propertyIcons.date, label: resolved.dueDate },
    owner: { icon: propertyIcons.person, label: resolved.owner },
    priority: { icon: propertyIcons.priority, label: resolved.priority },
    status: { icon: propertyIcons.status, label: resolved.status },
    tags: { icon: propertyIcons.tags, label: resolved.tags },
    type: { icon: propertyIcons.type, label: resolved.type },
  }
}

export const defaultRecordProperties1Catalog = createRecordProperties1Catalog()
