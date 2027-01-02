import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/records/record-group/core'

const empty = emptyValueLabels.display

export const matterRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      copyable: true,
      icon: 'case',
      id: 'number',
      kind: 'text',
      label: 'Number',
      placeholder: empty('Number'),
    },
    {
      icon: 'phase',
      id: 'phase',
      kind: 'select',
      label: propertyLabels.phase,
      placeholder: empty(propertyLabels.phase),
    },
    {
      icon: 'category',
      id: 'area',
      kind: 'select',
      label: 'Area',
      options: [
        { label: 'Civil', value: 'civil' },
        { label: 'Consumer', value: 'consumer' },
        { label: 'Corporate', value: 'corporate' },
        { label: 'Labor', value: 'labor' },
        { label: 'Tax', value: 'tax' },
      ],
      placeholder: empty('Area'),
    },
    {
      icon: 'contract',
      id: 'contract',
      kind: 'select',
      label: propertyLabels.contract,
      placeholder: empty(propertyLabels.contract),
    },
    {
      icon: 'client',
      id: 'client',
      kind: 'person',
      label: propertyLabels.client,
      placeholder: empty(propertyLabels.client),
    },
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
    {
      icon: 'due',
      id: 'dueDate',
      kind: 'date',
      label: propertyLabels.dueDate,
      placeholder: empty(propertyLabels.dueDate),
    },
    {
      display: 'count',
      icon: 'tags',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
      placeholder: empty(propertyLabels.tags),
    },
  ],
  labels: { loading: 'Loading properties' },
  title: 'Properties',
})

export type MatterRecordGroupSchema = typeof matterRecordGroupSchema
