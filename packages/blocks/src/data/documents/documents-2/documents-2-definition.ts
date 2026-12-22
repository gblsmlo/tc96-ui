import { extendCollection } from '@tc96/patterns/collection/core'
import { documentsDefinition } from '../shared/documents-definition'

export const documents2Definition = extendCollection(documentsDefinition, {
  remove: { layouts: ['datatable'] },
})
