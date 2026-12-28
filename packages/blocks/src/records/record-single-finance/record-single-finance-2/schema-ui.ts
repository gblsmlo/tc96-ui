import { defineActivity } from '@tc96/patterns/activity/core'
import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  emptyValueLabels,
  paymentMethodLabels,
  propertyLabels,
  stateLabels,
} from '@tc96/primitives/lib/vocabulary'
import { stateSchemaOptions } from '../../shared/record-properties/options'
import {
  activityViewLabelsSchema,
  activityViewSchema,
  authoredRecordInfoSchema,
  documentsSchema,
} from '../../shared/record-single/schemas'
import { clientGroupSchema, settledOption } from '../shared/schemas'

export const recordSingleFinance2Schemas = {
  activity: defineActivity({
    ...activityViewSchema,
    connectors: [{ icon: 'method', id: 'provider', label: 'Payment provider' }],
    connectorStates: [
      { category: 'blocked', id: 'failed', label: stateLabels.failed },
      { category: 'done', id: 'confirmed', label: 'Confirmed' },
    ],
    labels: {
      ...activityViewLabelsSchema,
      kind: {
        action: 'Changes',
        comment: 'Comments',
        connector: 'Provider events',
      },
    },
  }),
  groups: {
    client: clientGroupSchema,
    documents: documentsSchema,
    entries: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'charge',
      iconVariant: 'plain',
      labels: {
        add: 'Link an entry',
        empty: 'No linked entry',
        loading: 'Loading entries',
      },
      title: 'Entries of this payment',
    }),
    record: authoredRecordInfoSchema,
    refund: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          currency: 'USD',
          id: 'amount',
          kind: 'money',
          label: propertyLabels.amount,
          readOnly: true,
        },
        {
          id: 'refundedOn',
          kind: 'date',
          label: 'Refunded on',
          readOnly: true,
        },
        { id: 'reason', kind: 'text', label: 'Reason', readOnly: true },
      ],
      labels: { loading: 'Loading refund' },
      title: 'Refund',
    }),
    transaction: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          copyable: true,
          id: 'id',
          kind: 'text',
          label: propertyLabels.id,
          readOnly: true,
        },
        {
          copyable: true,
          id: 'authorization',
          kind: 'text',
          label: 'Authorization',
          readOnly: true,
        },
        {
          id: 'card',
          kind: 'text',
          label: paymentMethodLabels.card,
          readOnly: true,
        },
        {
          id: 'availableOn',
          kind: 'date',
          label: 'Available on',
          readOnly: true,
        },
      ],
      labels: {
        empty: 'No transaction data',
        loading: 'Loading transaction',
      },
      title: 'Transaction',
    }),
  },
  properties: defineRecordProperties({
    properties: [
      {
        icon: 'status',
        id: 'status',
        kind: 'select',
        label: propertyLabels.status,
        options: [
          settledOption,
          ...stateSchemaOptions(['pending', 'refunded', 'failed']),
        ],
      },
      {
        currency: 'USD',
        icon: 'amount',
        id: 'amount',
        kind: 'money',
        label: propertyLabels.amount,
        readOnly: true,
      },
      {
        icon: 'date',
        id: 'paidAt',
        kind: 'date',
        label: propertyLabels.schedule,
        readOnly: true,
      },
      {
        icon: 'method',
        id: 'method',
        kind: 'select',
        label: propertyLabels.method,
        options: [
          { icon: 'pix', label: paymentMethodLabels.pix, value: 'pix' },
          {
            icon: 'boleto',
            label: paymentMethodLabels.boleto,
            value: 'boleto',
          },
          { icon: 'card', label: paymentMethodLabels.card, value: 'card' },
        ],
        readOnly: true,
      },
      {
        icon: 'account',
        id: 'account',
        kind: 'select',
        label: propertyLabels.account,
        placeholder: emptyValueLabels.display(propertyLabels.account),
        readOnly: true,
      },
    ],
  }),
}

export type RecordSingleFinance2Schemas = typeof recordSingleFinance2Schemas
