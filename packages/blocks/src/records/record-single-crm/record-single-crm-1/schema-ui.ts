import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import {
  documentsSchema,
  emailActivitySchema,
  recordInfoSchema,
} from '../../shared/record-single/schemas'

const empty = emptyValueLabels.display

export const recordSingleCrm1Schemas = {
  activity: emailActivitySchema,
  groups: {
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
          icon: 'schedule',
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
    related: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'link',
      labels: {
        add: 'New related record',
        empty: 'No related records yet',
        loading: 'Loading related records',
      },
      title: 'Related records',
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

export type RecordSingleCrm1Schemas = typeof recordSingleCrm1Schemas
