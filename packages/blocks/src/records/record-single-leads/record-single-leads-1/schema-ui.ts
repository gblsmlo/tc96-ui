import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import {
  agendaSchema,
  documentsSchema,
  recordInfoSchema,
  recordSingleActivitySchema,
} from '../../shared/record-single/schemas'

const empty = emptyValueLabels.display

export const recordSingleLeads1Schemas = {
  activity: recordSingleActivitySchema,
  groups: {
    agenda: agendaSchema,
    contact: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'person',
      labels: {
        add: 'New contact',
        empty: 'No contact yet',
        loading: 'Loading contact',
      },
      title: 'Contact',
    }),
    documents: documentsSchema,
    firstContact: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          icon: 'lead',
          id: 'arrivedAt',
          kind: 'dateTime',
          label: 'Arrived',
          readOnly: true,
        },
        {
          icon: 'answered',
          id: 'answeredAt',
          kind: 'dateTime',
          label: 'Answered',
          placeholder: 'Not answered',
          readOnly: true,
        },
        {
          icon: 'due',
          id: 'wait',
          kind: 'text',
          label: 'Wait',
          readOnly: true,
        },
      ],
      labels: { loading: 'Loading first contact' },
      title: 'First contact',
    }),
    origin: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          icon: 'campaign',
          id: 'campaign',
          kind: 'select',
          label: 'Campaign',
          placeholder: empty('Campaign'),
        },
        {
          icon: 'person',
          id: 'referredBy',
          kind: 'person',
          label: 'Referred by',
          placeholder: 'Nobody',
        },
      ],
      labels: { loading: 'Loading referral and campaign' },
      title: 'Referral and campaign',
    }),
    outcome: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'contract',
      labels: {
        add: 'New contract or case',
        empty: 'No contract and no case. They appear when the lead is won.',
        loading: 'Loading contract and case',
      },
      title: 'Contract and case',
    }),
    record: recordInfoSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        icon: 'phase',
        id: 'stage',
        kind: 'select',
        label: propertyLabels.stage,
      },
      {
        icon: 'person',
        id: 'owner',
        kind: 'person',
        label: propertyLabels.owner,
      },
      { icon: 'phone', id: 'phone', kind: 'phone', label: 'Phone' },
      {
        currency: 'USD',
        icon: 'amount',
        id: 'amount',
        kind: 'money',
        label: propertyLabels.amount,
      },
      { icon: 'link', id: 'source', kind: 'select', label: 'Source' },
      {
        icon: 'tags',
        display: 'count',
        id: 'tags',
        kind: 'tags',
        label: propertyLabels.tags,
      },
    ],
  }),
}

export type RecordSingleLeads1Schemas = typeof recordSingleLeads1Schemas
