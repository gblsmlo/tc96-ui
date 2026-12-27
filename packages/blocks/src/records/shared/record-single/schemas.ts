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

export const recordSingleActivitySchema = defineActivity({
  comment: { variant: 'plain' },
  filters: [{ allLabel: 'All', id: 'actor', label: 'Who' }],
  labels: activityLabelsSchema,
  version: 1,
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

export const moneySchema = defineRecordGroup({
  display: 'fields',
  fields: moneyFields,
  labels: { empty: 'No amounts yet', loading: 'Loading amounts' },
  title: 'Money',
})

export const contractsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'contract',
  iconVariant: 'plain',
  labels: {
    add: 'New contract',
    empty: 'No contracts yet',
    loading: 'Loading contracts',
  },
  title: 'Contracts',
})

export const leadsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'lead',
  iconVariant: 'plain',
  labels: {
    add: 'New lead',
    empty: 'No leads yet',
    loading: 'Loading leads',
  },
  title: 'Leads',
})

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
