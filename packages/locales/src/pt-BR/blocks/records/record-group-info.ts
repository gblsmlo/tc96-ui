import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordGroupInfo1Texts = {
  fields: {
    id: {
      label: vocabulary.property.id,
    },
    createdAt: {
      label: vocabulary.property.createdAt,
    },
    updatedAt: {
      label: vocabulary.property.updatedAt,
    },
    createdBy: {
      label: 'Criado por',
    },
  },
  labels: {
    loading: 'Carregando registro',
  },
  title: 'Registro',
} satisfies TextTree
