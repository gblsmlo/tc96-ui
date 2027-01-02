import { emptyValueLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

const empty = emptyValueLabels.display

export const addressRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'postalCode',
      kind: 'text',
      label: 'Postal code',
      placeholder: empty('Postal code'),
    },
    {
      id: 'street',
      kind: 'text',
      label: 'Street',
      placeholder: empty('Street'),
    },
    {
      id: 'number',
      kind: 'text',
      label: 'Number',
      placeholder: empty('Number'),
    },
    { id: 'city', kind: 'text', label: 'City', placeholder: empty('City') },
    { id: 'state', kind: 'text', label: 'State', placeholder: empty('State') },
  ],
  labels: { loading: 'Loading address' },
  title: 'Address',
})

export type AddressRecordGroupSchema = typeof addressRecordGroupSchema
