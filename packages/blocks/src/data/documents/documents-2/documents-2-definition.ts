import { extendCollection } from '@tc96/patterns/collection/core'
import { documentsDefinition } from '../shared/documents-definition'

// `extendCollection` does not change `pageSizes`. These sizes fill the rows of the four-column gallery.
const galleryDefinition = {
  ...documentsDefinition,
  key: 'documents-2',
  pageSizes: [12, 24, 48],
  defaults: { ...documentsDefinition.defaults, pageSize: 12 },
} as const

export const documents2Definition = extendCollection(galleryDefinition, {
  remove: { layouts: ['datatable'], selection: true },
})
