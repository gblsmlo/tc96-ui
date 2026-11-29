import {
  enVocabularyLabels,
  propertyIcons,
  propertyLabels,
} from '@tc96/ui/lib/vocabulary'
import type {
  RecordProperties3Catalog,
  RecordProperties3CatalogLabels,
  RecordProperties3DefaultKey,
} from './types'

export const defaultRecordProperties3CatalogLabels: RecordProperties3CatalogLabels =
  {
    createdAt: enVocabularyLabels.property.createdAt,
    dueDate: enVocabularyLabels.property.dueDate,
    owner: enVocabularyLabels.property.owner,
    priority: enVocabularyLabels.property.priority,
    status: propertyLabels.status,
    tags: propertyLabels.tags,
    type: 'Type',
  }

export function createRecordProperties3Catalog(
  labels?: Partial<RecordProperties3CatalogLabels>,
): RecordProperties3Catalog<RecordProperties3DefaultKey> {
  const resolved = { ...defaultRecordProperties3CatalogLabels, ...labels }
  return {
    createdAt: { label: resolved.createdAt },
    dueDate: { label: resolved.dueDate },
    owner: { label: resolved.owner },
    priority: { label: resolved.priority },
    status: { label: resolved.status },
    tags: { icon: propertyIcons.tags, label: resolved.tags },
    type: { icon: propertyIcons.type, label: resolved.type },
  }
}

export const defaultRecordProperties3Catalog = createRecordProperties3Catalog()
