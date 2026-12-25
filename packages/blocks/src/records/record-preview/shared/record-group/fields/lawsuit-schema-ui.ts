import { emptyValueLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'

const empty = emptyValueLabels.display

export const lawsuitRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'case',
      id: 'justice',
      kind: 'select',
      label: 'Justice branch',
      options: [
        { label: 'State', value: 'state' },
        { label: 'Federal', value: 'federal' },
        { label: 'Labor', value: 'labor' },
      ],
      placeholder: empty('Justice branch'),
    },
    {
      icon: 'case',
      id: 'court',
      kind: 'text',
      label: 'Court',
      placeholder: empty('Court'),
    },
    {
      icon: 'phase',
      id: 'instance',
      kind: 'text',
      label: 'Instance',
      placeholder: empty('Instance'),
    },
    {
      icon: 'case',
      id: 'jurisdiction',
      kind: 'text',
      label: 'Court division',
      placeholder: empty('Court division'),
    },
    {
      icon: 'case',
      id: 'division',
      kind: 'text',
      label: 'Court division',
      placeholder: empty('Court division'),
    },
    {
      icon: 'location',
      id: 'venue',
      kind: 'text',
      label: 'Venue',
      placeholder: empty('Venue'),
    },
    {
      icon: 'type',
      id: 'actionClass',
      kind: 'text',
      label: 'Action',
      placeholder: empty('Action'),
    },
    {
      icon: 'type',
      id: 'subject',
      kind: 'text',
      label: 'Subject',
      placeholder: empty('Subject'),
    },
    {
      icon: 'amount',
      id: 'claimAmount',
      kind: 'text',
      label: 'Amount',
      placeholder: empty('Amount'),
      readOnly: true,
    },
  ],
  labels: { loading: 'Loading lawsuit information' },
  title: 'Lawsuit information',
})

export type LawsuitRecordGroupSchema = typeof lawsuitRecordGroupSchema
