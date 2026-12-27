import { defineActivity } from '@tc96/patterns/activity/core'
import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  emptyValueLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import {
  activityLabelsSchema,
  agendaSchema,
  documentsSchema,
  feesSchema,
  installmentsSchema,
  moneyFields,
  recordInfoSchema,
} from '../../shared/record-single/schemas'

const empty = emptyValueLabels.display

export const recordSingleLegal1Schemas = {
  activity: defineActivity({
    comment: { variant: 'plain' },
    connectors: [
      { icon: 'publication', id: 'publications', label: 'Court gazette' },
    ],
    connectorStates: [
      { category: 'blocked', id: 'undecided', label: 'Not decided' },
      { category: 'done', id: 'decided', label: 'Decided' },
    ],
    filters: [
      { allLabel: 'All', id: 'kind', label: propertyLabels.type },
      { allLabel: 'All', id: 'actor', label: 'Who' },
    ],
    labels: {
      ...activityLabelsSchema,
      kind: {
        action: 'Court events and changes',
        comment: 'Comments',
        connector: 'Publications',
      },
    },
    version: 1,
  }),
  groups: {
    accountability: defineRecordGroup({
      display: 'list',
      icon: 'amount',
      labels: {
        empty: 'No court payout registered',
        loading: 'Loading accountability',
      },
      title: 'Client accountability',
    }),
    agenda: agendaSchema,
    documents: documentsSchema,
    expenses: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'feeType',
      labels: {
        add: 'New expense',
        empty: 'No expenses yet',
        loading: 'Loading expenses',
      },
      title: 'Expenses',
    }),
    fees: feesSchema,
    installments: installmentsSchema,
    lawsuit: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          copyable: true,
          icon: 'case',
          id: 'number',
          kind: 'text',
          label: 'Number',
          placeholder: empty('Number'),
          readOnly: true,
        },
        {
          icon: 'action',
          id: 'justice',
          kind: 'select',
          label: 'Justice branch',
          options: [
            { label: 'State', value: 'state' },
            { label: 'Federal', value: 'federal' },
            { label: 'Labor', value: 'labor' },
          ],
          placeholder: empty('Justice branch'),
        },
        {
          icon: 'court',
          id: 'court',
          kind: 'text',
          label: 'Court',
          placeholder: empty('Court'),
          readOnly: true,
        },
        {
          icon: 'courtDivision',
          id: 'division',
          kind: 'text',
          label: 'Court division',
          placeholder: empty('Court division'),
          readOnly: true,
        },
        {
          icon: 'location',
          id: 'venue',
          kind: 'text',
          label: 'Venue',
          placeholder: empty('Venue'),
          readOnly: true,
        },
        {
          icon: 'type',
          id: 'actionClass',
          kind: 'text',
          label: 'Action',
          placeholder: empty('Action'),
          readOnly: true,
        },
        {
          icon: 'subject',
          id: 'subject',
          kind: 'text',
          label: 'Subject',
          placeholder: empty('Subject'),
          readOnly: true,
        },
        {
          icon: 'appeal',
          id: 'instance',
          kind: 'select',
          label: 'Instance',
          options: [
            { label: 'First instance', value: 'first' },
            { label: 'Second instance', value: 'second' },
            { label: 'Higher court', value: 'higher' },
          ],
          placeholder: empty('Instance'),
        },
        {
          currency: 'USD',
          icon: 'amount',
          id: 'claimAmount',
          kind: 'money',
          label: propertyLabels.amount,
          placeholder: empty(propertyLabels.amount),
        },
      ],
      labels: { loading: 'Loading lawsuit information' },
      title: 'Lawsuit information',
    }),
    money: defineRecordGroup({
      display: 'fields',
      fields: [
        ...moneyFields,
        {
          currency: 'USD',
          id: 'expenses',
          kind: 'money',
          label: 'Expenses',
          readOnly: true,
        },
        {
          currency: 'USD',
          id: 'refundable',
          kind: 'money',
          label: 'To refund',
          readOnly: true,
        },
      ],
      labels: { empty: 'No amounts yet', loading: 'Loading amounts' },
      title: 'Money',
    }),
    parties: defineRecordGroup({
      add: {},
      display: 'list',
      icon: 'person',
      labels: {
        add: 'New party or appeal',
        empty: 'No parties yet',
        loading: 'Loading parties',
      },
      title: 'Parties and appeals',
    }),
    record: recordInfoSchema,
    refund: defineRecordGroup({
      display: 'fields',
      fields: [
        {
          currency: 'USD',
          id: 'refunded',
          kind: 'money',
          label: 'Refunded',
          readOnly: true,
        },
        {
          currency: 'USD',
          id: 'refundable',
          kind: 'money',
          label: 'To refund',
          readOnly: true,
        },
        {
          currency: 'USD',
          id: 'total',
          kind: 'money',
          label: 'Total',
          readOnly: true,
        },
      ],
      labels: { empty: 'Nothing to refund', loading: 'Loading refund' },
      title: 'Expense refund',
    }),
  },
  properties: defineRecordProperties({
    properties: [
      {
        icon: 'person',
        id: 'plaintiff',
        kind: 'text',
        label: 'Plaintiff',
        readOnly: true,
      },
      {
        icon: 'person',
        id: 'defendant',
        kind: 'text',
        label: 'Defendant',
        readOnly: true,
      },
      {
        icon: 'phase',
        id: 'phase',
        kind: 'select',
        label: propertyLabels.phase,
      },
      {
        icon: 'person',
        id: 'owner',
        kind: 'person',
        label: propertyLabels.owner,
      },
      {
        icon: 'contract',
        id: 'contract',
        kind: 'select',
        label: propertyLabels.contract,
      },
      {
        icon: 'tags',
        display: 'count',
        id: 'tags',
        kind: 'tags',
        label: propertyLabels.tags,
      },
    ],
  }),
  publication: defineRecordGroup({
    display: 'fields',
    fields: [
      { id: 'status', kind: 'badge', label: propertyLabels.status },
      {
        icon: 'date',
        id: 'publishedAt',
        kind: 'date',
        label: 'Published on',
        readOnly: true,
      },
      {
        icon: 'courtDivision',
        id: 'division',
        kind: 'text',
        label: 'Court division',
        readOnly: true,
      },
    ],
    labels: { loading: 'Loading publication' },
    title: 'Publication',
  }),
}

export type RecordSingleLegal1Schemas = typeof recordSingleLegal1Schemas
