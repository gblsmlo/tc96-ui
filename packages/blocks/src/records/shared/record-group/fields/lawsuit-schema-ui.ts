import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

const empty = emptyValueLabels.display

export const lawsuitRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      copyable: true,
      icon: 'case',
      id: 'number',
      kind: 'text',
      label: 'Number',
      placeholder: empty('Number'),
      readOnly: true,
    },
    {
      icon: 'action',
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
      icon: 'court',
      id: 'court',
      kind: 'text',
      label: 'Court',
      placeholder: empty('Court'),
      readOnly: true,
    },
    {
      icon: 'courtDivision',
      id: 'division',
      kind: 'text',
      label: 'Court division',
      placeholder: empty('Court division'),
      readOnly: true,
    },
    {
      icon: 'location',
      id: 'venue',
      kind: 'text',
      label: 'Venue',
      placeholder: empty('Venue'),
      readOnly: true,
    },
    {
      icon: 'type',
      id: 'actionClass',
      kind: 'text',
      label: 'Action',
      placeholder: empty('Action'),
      readOnly: true,
    },
    {
      icon: 'subject',
      id: 'subject',
      kind: 'text',
      label: 'Subject',
      placeholder: empty('Subject'),
      readOnly: true,
    },
    {
      icon: 'appeal',
      id: 'instance',
      kind: 'select',
      label: 'Instance',
      options: [
        { label: 'First instance', value: 'first' },
        { label: 'Second instance', value: 'second' },
        { label: 'Higher court', value: 'higher' },
      ],
      placeholder: empty('Instance'),
    },
    {
      currency: 'USD',
      icon: 'amount',
      id: 'claimAmount',
      kind: 'money',
      label: propertyLabels.amount,
      placeholder: empty(propertyLabels.amount),
    },
  ],
  labels: { loading: 'Loading lawsuit information' },
  title: 'Lawsuit information',
})

export type LawsuitRecordGroupSchema = typeof lawsuitRecordGroupSchema
