import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

const empty = emptyValueLabels.display

export const recordGroup1DetailsSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'date',
      id: 'birthDate',
      kind: 'date',
      label: 'Nascimento',
      placeholder: empty('Nascimento'),
    },
    {
      copyable: true,
      icon: 'type',
      id: 'cpf',
      kind: 'text',
      label: 'CPF',
      placeholder: 'Sem CPF',
    },
    {
      icon: 'case',
      id: 'occupation',
      kind: 'text',
      label: 'Profissão',
      placeholder: empty('Profissão'),
    },
    {
      icon: 'link',
      id: 'source',
      kind: 'select',
      label: 'Origem',
      placeholder: empty('Origem'),
      options: [
        { label: 'Instagram', value: 'instagram' },
        { label: 'Indicação', value: 'referral' },
        { label: 'Google', value: 'google' },
      ],
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
  ],
  labels: {
    empty: 'Nenhuma informação ainda',
    loading: 'Carregando informações',
  },
  title: 'Mais informações',
})

export type RecordGroup1DetailsSchema = typeof recordGroup1DetailsSchema
