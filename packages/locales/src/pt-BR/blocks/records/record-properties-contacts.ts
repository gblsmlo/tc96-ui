import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesContacts1Texts = {
  properties: {
    phone: {
      label: vocabulary.property.phone,
    },
    email: {
      label: vocabulary.property.email,
    },
    company: {
      label: vocabulary.property.company,
      placeholder: 'Nenhuma empresa vinculada',
    },
    taxId: {
      label: vocabulary.property.taxId,
    },
    tags: {
      label: vocabulary.property.tags,
    },
  },
} satisfies TextTree
