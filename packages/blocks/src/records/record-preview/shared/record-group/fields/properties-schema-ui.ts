import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  prioritySchemaOptions,
  statusSchemaOptions,
} from '../../../../shared/record-properties/options'

const empty = emptyValueLabels.display

export const propertiesRecordGroupSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'status',
      kind: 'select',
      label: propertyLabels.status,
      placeholder: empty(propertyLabels.status),
      options: statusSchemaOptions(['todo', 'in-progress', 'done', 'canceled']),
    },
    {
      id: 'priority',
      kind: 'select',
      label: propertyLabels.priority,
      placeholder: empty(propertyLabels.priority),
      options: prioritySchemaOptions(['urgent', 'high', 'medium', 'low']),
    },
    {
      id: 'type',
      kind: 'select',
      label: propertyLabels.type,
      placeholder: empty(propertyLabels.type),
      options: [
        { label: 'Internal activity', value: 'internal' },
        { label: 'Meeting', value: 'meeting' },
        { label: 'Call', value: 'call' },
      ],
    },
    {
      countLabel: { one: '{count} tag', other: '{count} tags' },
      display: 'count',
      id: 'tags',
      kind: 'tags',
      label: propertyLabels.tags,
      placeholder: empty(propertyLabels.tags),
      options: [
        { label: 'Campaign', value: 'campaign' },
        { label: 'Proposal', value: 'proposal' },
        { label: 'Urgent', value: 'urgent' },
      ],
    },
    {
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: empty(propertyLabels.owner),
    },
    {
      allowEmpty: false,
      display: 'summary',
      id: 'visibility',
      kind: 'tags',
      label: propertyLabels.visibility,
      placeholder: empty(propertyLabels.visibility),
      options: [
        { exclusive: true, icon: 'public', label: 'Public', value: 'public' },
        {
          exclusive: true,
          icon: 'private',
          label: 'Private',
          value: 'private',
        },
        { icon: 'person', label: propertyLabels.owner, value: 'owner' },
        { icon: 'meeting', label: 'Team', value: 'team' },
        { icon: 'visibility', label: 'Followers', value: 'followers' },
      ],
      valueIcon: 'visibility',
    },
  ],
  labels: { loading: 'Loading properties' },
  title: 'Properties',
})

export type PropertiesRecordGroupSchema = typeof propertiesRecordGroupSchema
