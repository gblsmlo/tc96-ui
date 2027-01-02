import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'
import { stateSchemaOptions } from '../../shared/record-properties/options'

export const recordGroupProperties1LeadsSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'status',
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      options: stateSchemaOptions(['open', 'won', 'lost']),
    },
    { icon: 'phase', id: 'stage', kind: 'select', label: propertyLabels.stage },
    {
      icon: 'amount',
      id: 'amount',
      kind: 'text',
      label: propertyLabels.amount,
    },
    {
      icon: 'link',
      id: 'origin',
      kind: 'select',
      label: 'Source',
      options: [
        { label: 'Referral', value: 'referral' },
        { label: 'Website', value: 'website' },
        { label: 'Social media', value: 'social-media' },
        { label: 'Paid ads', value: 'paid-ads' },
        { label: 'Event', value: 'event' },
        { label: 'Current client', value: 'existing-client' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
    },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
    },
    {
      icon: 'schedule',
      id: 'createdAt',
      kind: 'date',
      label: propertyLabels.createdAt,
      readOnly: true,
    },
  ],
  labels: { loading: 'Loading properties' },
  title: 'Properties',
})

export type RecordGroupProperties1LeadsSchema =
  typeof recordGroupProperties1LeadsSchema
