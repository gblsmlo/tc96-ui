import { extendCollection } from '@tc96/patterns/collection/core'
import { documentsDefinition } from '../shared/documents-definition'

const galleryDefinition = {
  ...documentsDefinition,
  key: 'documents-2',
} as const

export const documents2Definition = extendCollection(galleryDefinition, {
  remove: { layouts: ['datatable'], selection: true },
})
