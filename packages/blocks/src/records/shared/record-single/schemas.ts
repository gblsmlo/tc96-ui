import { defineActivity } from '@tc96/patterns/activity/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  emptyValueLabels,
  propertyLabels,
  stateLabels,
} from '@tc96/primitives/lib/vocabulary'

const empty = emptyValueLabels.display

export const activityLabelsSchema = {
  clearFilters: 'Clear filters',
  commented: 'commented',
  edited: 'edited',
  empty: 'No activity yet',
  entryActions: 'Actions',
  filter: 'Filter',
  markEntryRead: 'Mark as read',
  markRead: 'Mark all as read',
  sending: 'Sending…',
  title: 'Activity',
  unreadCount: { one: '{count} new', other: '{count} new' },
  updates: '{count} updates by {actors}',
} as const

/** The filters, the grouping and the sort of an activity whose header menu has all three. */
export const activityViewSchema = {
  comment: { variant: 'plain' },
  filters: [
    { allLabel: 'All', id: 'kind', label: propertyLabels.type },
    { allLabel: 'All', id: 'actor', label: 'Who' },
  ],
  groupBy: {
    default: 'none',
    label: 'Group by',
    options: [
      { label: 'None', value: 'none' },
      { label: 'Day', value: 'day' },
      { label: 'Person', value: 'actor' },
      { label: propertyLabels.type, value: 'kind' },
    ],
  },
  sort: {
    default: 'newest',
    label: 'Sort',
    options: [
      { label: 'Newest', value: 'newest' },
      { label: 'Oldest', value: 'oldest' },
    ],
  },
  version: 1,
} as const

export const activityViewLabelsSchema = {
  ...activityLabelsSchema,
  filter: 'Filter, group and sort',
  filterSection: 'Filter',
} as const

/** The activity of a record that the team and its e-mails share, newest first. */
export const emailActivitySchema = defineActivity({
  ...activityViewSchema,
  connectors: [{ icon: 'email', id: 'email', label: 'Email' }],
  connectorStates: [
    { category: 'blocked', id: 'unanswered', label: 'Not answered' },
    { category: 'done', id: 'answered', label: 'Answered' },
  ],
  labels: {
    ...activityViewLabelsSchema,
    kind: {
      action: 'Changes',
      comment: 'Comments',
      connector: 'Emails',
    },
  },
})

export const documentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'document',
  iconVariant: 'plain',
  labels: {
    add: 'New document',
    empty: 'No documents yet',
    loading: 'Loading documents',
  },
  title: 'Documents',
})

export const recordInfoSchema = defineRecordGroup({
  display: 'fields',
  fields: [
    {
      id: 'createdAt',
      kind: 'dateTime',
      label: propertyLabels.createdAt,
      readOnly: true,
    },
    { id: 'updatedAt', kind: 'dateTime', label: 'Updated', readOnly: true },
  ],
  labels: { loading: 'Loading record' },
  title: 'Record',
})

/** `recordInfoSchema` with who created the record. */
export const authoredRecordInfoSchema = defineRecordGroup({
  ...recordInfoSchema,
  fields: [
    ...recordInfoSchema.fields,
    { id: 'createdBy', kind: 'text', label: 'Created by', readOnly: true },
  ],
})

export const moneyFields = [
  {
    currency: 'USD',
    id: 'received',
    kind: 'money',
    label: 'Received',
    readOnly: true,
  },
  {
    currency: 'USD',
    id: 'open',
    kind: 'money',
    label: stateLabels.open,
    readOnly: true,
  },
  { id: 'overdue', kind: 'badge', label: stateLabels.overdue },
  {
    currency: 'USD',
    id: 'successFee',
    kind: 'money',
    label: 'Expected success fee',
    readOnly: true,
  },
] as const

export const addressSchema = defineRecordGroup({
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
