import { defineActivity } from '@tc96/patterns/activity/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  emptyValueLabels,
  propertyLabels,
  stateLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'

const empty = emptyValueLabels.display

export const activityLabelsSchema = {
  clearFilters: 'Clear filters',
  commented: 'commented',
  edited: 'edited',
  empty: 'No activity yet',
  filter: 'Filter',
  markRead: 'Mark all as read',
  sending: 'Sending…',
  title: 'Activity',
  unread: 'New since your last visit',
  unreadCount: { one: '{count} new', other: '{count} new' },
  updates: '{count} updates by {actors}',
} as const

export const recordSingleActivitySchema = defineActivity({
  comment: { variant: 'plain' },
  filters: [{ allLabel: 'All', id: 'actor', label: 'Who' }],
  labels: activityLabelsSchema,
  version: 1,
})

export const agendaSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'schedule',
  labels: {
    add: 'New item in the agenda',
    empty: 'Nothing scheduled',
    loading: 'Loading agenda',
  },
  sections: [
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'done', label: statusLabels.done },
  ],
  title: 'Agenda',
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

export const feesSchema = defineRecordGroup({
  display: 'metrics',
  labels: { empty: 'No amounts yet', loading: 'Loading fees' },
  metrics: [
    { icon: 'amount', id: 'received', label: 'Received' },
    { icon: 'due', id: 'open', label: stateLabels.open },
    { icon: 'overdue', id: 'overdue', label: stateLabels.overdue },
    { icon: 'success', id: 'successFee', label: 'Expected success fee' },
  ],
  title: 'Fees',
})

export const installmentsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'amount',
  labels: {
    add: 'New installment',
    empty: 'No installments yet',
    loading: 'Loading installments',
  },
  sections: [
    { id: 'open', label: stateLabels.open },
    { id: 'paid', label: stateLabels.paid },
  ],
  title: 'Installments',
})

export const contractsSchema = defineRecordGroup({
  add: {},
  display: 'list',
  icon: 'contract',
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
