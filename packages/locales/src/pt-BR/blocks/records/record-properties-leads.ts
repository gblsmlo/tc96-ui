import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesLeads1Texts = {
  properties: {
    stage: {
      label: vocabulary.property.stage,
    },
    owner: {
      label: vocabulary.property.owner,
    },
    phone: {
      label: vocabulary.property.phone,
    },
    amount: {
      label: vocabulary.property.amount,
    },
    source: {
      label: vocabulary.property.source,
    },
    tags: {
      label: vocabulary.property.tags,
    },
  },
} satisfies TextTree
