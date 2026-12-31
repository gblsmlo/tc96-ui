import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesLegal1Texts = {
  properties: {
    plaintiff: {
      label: 'Autor',
    },
    defendant: {
      label: 'Réu',
    },
    phase: {
      label: vocabulary.property.phase,
    },
    owner: {
      label: vocabulary.property.owner,
    },
    contract: {
      label: vocabulary.property.contract,
    },
    tags: {
      label: vocabulary.property.tags,
    },
  },
} satisfies TextTree
