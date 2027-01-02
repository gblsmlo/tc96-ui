import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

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
      label: 'Side',
      options: [
        { label: 'Plaintiff side', value: 'plaintiff' },
        { label: 'Defendant side', value: 'defendant' },
        { label: 'Third party', value: 'third_party' },
      ],
      placeholder: empty('Side'),
    },
    {
      icon: 'person',
      id: 'otherParty',
      kind: 'text',
      label: 'Other party',
      placeholder: empty('Other party'),
    },
  ],
  labels: { loading: 'Loading parties' },
  title: 'Parties',
})

export type PartiesRecordGroupSchema = typeof partiesRecordGroupSchema
