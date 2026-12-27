import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import { defineRecordPreview } from '@tc96/patterns/record-preview/core'
import {
  emptyValueLabels,
  priorityLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'

const contact = defineRecordGroup({
  display: 'fields',
  fields: [
    { icon: 'email', id: 'email', kind: 'email', label: 'Email' },
    { icon: 'phone', id: 'phone', kind: 'phone', label: 'Phone' },
    { icon: 'client', id: 'company', kind: 'text', label: 'Company' },
    {
      icon: 'location',
      id: 'location',
      kind: 'text',
      label: propertyLabels.location,
    },
  ],
  title: 'Contact',
})

const conversation = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      icon: 'person',
      id: 'owner',
      kind: 'person',
      label: propertyLabels.owner,
      placeholder: emptyValueLabels.display(propertyLabels.owner),
    },
    { icon: 'team', id: 'team', kind: 'select', label: 'Team' },
    {
      icon: 'priority',
      id: 'priority',
      kind: 'select',
      label: propertyLabels.priority,
      options: [
        {
          appearance: { kind: 'priority', value: 'urgent' },
          label: priorityLabels.urgent,
          value: 'urgent',
        },
        {
          appearance: { kind: 'priority', value: 'high' },
          label: priorityLabels.high,
          value: 'high',
        },
        {
          appearance: { kind: 'priority', value: 'medium' },
          label: priorityLabels.medium,
          value: 'medium',
        },
        {
          appearance: { kind: 'priority', value: 'low' },
          label: priorityLabels.low,
          value: 'low',
        },
      ],
      placeholder: emptyValueLabels.display(propertyLabels.priority),
    },
    { icon: 'tags', id: 'tags', kind: 'tags', label: propertyLabels.tags },
    {
      icon: 'schedule',
      id: 'createdAt',
      kind: 'dateTime',
      label: propertyLabels.createdAt,
    },
  ],
  title: 'Conversation',
})

const history = defineRecordGroup({
  display: 'list',
  icon: 'conversation',
  iconVariant: 'plain',
  labels: { empty: 'No previous conversations' },
  title: 'Previous conversations',
})

export const customerConversation1Schema = defineRecordPreview({
  display: 'tabs',
  tabs: [
    {
      icon: 'person',
      id: 'contact',
      label: 'Contact',
      sections: [
        { group: contact, id: 'contact', kind: 'group' },
        { group: conversation, id: 'conversation', kind: 'group' },
      ],
    },
    {
      icon: 'history',
      id: 'history',
      label: 'History',
      sections: [{ group: history, id: 'history', kind: 'group' }],
    },
  ],
})

export type CustomerConversation1Schema = typeof customerConversation1Schema
