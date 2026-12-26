import { extendCollection } from '@tc96/patterns/collection/core'
import { documentsDefinition } from '../shared/documents-definition'

export const documents1Definition = extendCollection(
  { ...documentsDefinition, key: 'documents-1' },
  {
    change: {
      actions: {
        open: { on: 'selection', max: 1 },
        rename: { on: 'selection' },
        download: { on: 'selection' },
        pin: { on: 'selection' },
        unpin: { on: 'selection' },
        share: { on: 'selection' },
        delete: { on: 'selection' },
      },
    },
    remove: { columns: ['type'] },
  },
)
