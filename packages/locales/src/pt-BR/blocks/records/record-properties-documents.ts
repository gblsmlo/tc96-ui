import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesDocuments1Texts = {
  properties: {
    owner: {
      label: 'Autor',
    },
    tags: {
      label: vocabulary.property.tags,
    },
    createdAt: {
      label: vocabulary.property.createdAt,
    },
    updatedAt: {
      label: vocabulary.property.updatedAt,
    },
  },
} satisfies TextTree
