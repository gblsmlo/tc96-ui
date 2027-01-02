import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

const empty = emptyValueLabels.display

export const detailsRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'date',
      id: 'birthDate',
      kind: 'date',
      label: 'Birth date',
      placeholder: empty('Birth date'),
    },
    {
      copyable: true,
      icon: 'type',
      id: 'cpf',
      kind: 'text',
      label: 'CPF',
      placeholder: 'No CPF',
    },
    {
      icon: 'case',
      id: 'occupation',
      kind: 'text',
      label: 'Occupation',
      placeholder: empty('Occupation'),
    },
    {
      icon: 'link',
      id: 'source',
      kind: 'select',
      label: 'Source',
      placeholder: empty('Source'),
      options: [
        { label: 'Instagram', value: 'instagram' },
        { label: 'Referral', value: 'referral' },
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
    empty: 'No information yet',
    loading: 'Loading information',
  },
  title: 'More information',
})

export type DetailsRecordGroupSchema = typeof detailsRecordGroupSchema
