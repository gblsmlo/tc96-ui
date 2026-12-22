import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

const empty = emptyValueLabels.display

export const partiesRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'client',
      id: 'client',
      kind: 'person',
      label: propertyLabels.client,
      placeholder: empty(propertyLabels.client),
    },
    {
      icon: 'type',
      id: 'pole',
      kind: 'select',
      label: 'Polo',
      options: [
        { label: 'Polo ativo', value: 'plaintiff' },
        { label: 'Polo passivo', value: 'defendant' },
        { label: 'Terceiro', value: 'third_party' },
      ],
      placeholder: empty('Polo'),
    },
    {
      icon: 'person',
      id: 'otherParty',
      kind: 'text',
      label: 'Outra parte',
      placeholder: empty('Outra parte'),
    },
  ],
  labels: { loading: 'Carregando partes' },
  title: 'Partes',
})

export type PartiesRecordGroupSchema = typeof partiesRecordGroupSchema
