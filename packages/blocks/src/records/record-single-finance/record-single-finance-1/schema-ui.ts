import { defineActivity } from '@tc96/patterns/activity/core'
import { defineRecordProperties } from '@tc96/patterns/properties/core'
import { defineRecordGroup } from '@tc96/patterns/record-group/core'
import {
  accountRoleLabels,
  emptyValueLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import { stateSchemaOptions } from '../../shared/record-properties/options'
import {
  activityViewLabelsSchema,
  activityViewSchema,
  authoredRecordInfoSchema,
  documentsSchema,
} from '../../shared/record-single/schemas'
import {
  casesGroupSchema,
  clientGroupSchema,
  settledOption,
} from '../shared/schemas'

const empty = emptyValueLabels.display

export const recordSingleFinance1Schemas = {
  activity: defineActivity({
    comment: activityViewSchema.comment,
    filters: [{ allLabel: 'All', id: 'actor', label: 'Who' }],
    groupBy: {
      default: 'none',
      label: 'Group by',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Day', value: 'day' },
        { label: 'Person', value: 'actor' },
      ],
    },
    labels: activityViewLabelsSchema,
    sort: activityViewSchema.sort,
    version: activityViewSchema.version,
  }),
  groups: {
    case: casesGroupSchema,
    charge: defineRecordGroup({
      display: 'fields',
      fields: [
        { id: 'status', kind: 'badge', label: propertyLabels.status },
        {
          id: 'lastContact',
          kind: 'text',
          label: 'Last contact',
          readOnly: true,
        },
        { id: 'failedOn', kind: 'date', label: 'Failed on', readOnly: true },
        { id: 'contract', kind: 'slot', label: propertyLabels.contract },
      ],
      labels: { loading: 'Loading charge' },
      title: 'Charge and contract',
    }),
    client: clientGroupSchema,
    documents: defineRecordGroup({
      ...documentsSchema,
      actions: [
        { icon: 'download', id: 'download', label: 'Download' },
        { icon: 'rename', id: 'rename', label: 'Rename' },
        { icon: 'pin', id: 'pin', label: 'Pin' },
        { icon: 'unpin', id: 'unpin', label: 'Unpin' },
        { destructive: true, icon: 'delete', id: 'delete', label: 'Delete' },
      ],
    }),
    expected: defineRecordGroup({
      display: 'list',
      icon: 'amount',
      iconVariant: 'plain',
      labels: {
        empty: 'Nothing expected',
        loading: 'Loading expected fees',
      },
      title: 'Expected fees',
    }),
    installments: defineRecordGroup({
      actions: [
        { icon: 'settle', id: 'settle', label: 'Record payment' },
        { icon: 'contact', id: 'contact', label: 'Collect' },
        { icon: 'charge', id: 'issueCharge', label: 'Issue charge' },
        { icon: 'reissue', id: 'reissueCharge', label: 'Reissue charge' },
        { icon: 'email', id: 'receipt', label: 'Send receipt' },
        {
          destructive: true,
          icon: 'refund',
          id: 'reverse',
          label: 'Reverse payment',
        },
      ],
      display: 'list',
      icon: 'installment',
      iconVariant: 'plain',
      labels: {
        empty: 'No installments',
        loading: 'Loading installments',
      },
      title: 'Installments',
    }),
    record: authoredRecordInfoSchema,
  },
  properties: defineRecordProperties({
    properties: [
      {
        icon: 'type',
        id: 'kind',
        kind: 'select',
        label: propertyLabels.entryKind,
        options: [
          { icon: 'moneyIn', label: 'Revenue', value: 'fee' },
          { icon: 'moneyIn', label: 'Revenue', value: 'other_income' },
          {
            icon: 'moneyIn',
            label: 'Expense reimbursement',
            value: 'expense_reimbursement',
          },
          { icon: 'moneyIn', label: 'Client money', value: 'client_money_in' },
          { icon: 'moneyOut', label: 'Expense', value: 'expense' },
          {
            icon: 'moneyOut',
            label: 'Payout to client',
            value: 'client_money_out',
          },
          { icon: 'transfer', label: 'Transfer', value: 'transfer' },
        ],
        readOnly: true,
      },
      {
        icon: 'status',
        id: 'status',
        kind: 'select',
        label: propertyLabels.status,
        options: [
          ...stateSchemaOptions(['open', 'overdue']),
          settledOption,
          ...stateSchemaOptions(['renegotiated']),
          {
            appearance: { kind: 'status', value: 'canceled' },
            label: statusLabels.canceled,
            value: 'canceled',
          },
        ],
      },
      {
        currency: 'USD',
        icon: 'amount',
        id: 'amount',
        kind: 'money',
        label: propertyLabels.amount,
      },
      {
        currency: 'USD',
        icon: 'discount',
        id: 'discount',
        kind: 'money',
        label: 'Discount',
        placeholder: empty('Discount'),
      },
      {
        icon: 'reason',
        id: 'discountReason',
        kind: 'text',
        label: 'Discount reason',
        readOnly: true,
      },
      {
        currency: 'USD',
        icon: 'moneyIn',
        id: 'paidAmount',
        kind: 'money',
        label: 'Amount paid',
        readOnly: true,
      },
      {
        allowNegative: true,
        currency: 'USD',
        icon: 'difference',
        id: 'paidDifference',
        kind: 'money',
        label: 'Difference',
        readOnly: true,
      },
      {
        calendarDay: true,
        icon: 'due',
        id: 'dueOn',
        kind: 'date',
        label: propertyLabels.due,
      },
      {
        icon: 'account',
        id: 'account',
        kind: 'select',
        label: propertyLabels.account,
        placeholder: empty(propertyLabels.account),
      },
      {
        icon: 'transfer',
        id: 'counterpartAccount',
        kind: 'select',
        label: accountRoleLabels.counterpart(propertyLabels.account),
      },
      {
        allowEmpty: true,
        icon: 'category',
        id: 'category',
        kind: 'select',
        label: propertyLabels.category,
        placeholder: empty(propertyLabels.category),
      },
      {
        allowEmpty: true,
        icon: 'costCenter',
        id: 'costCenter',
        kind: 'select',
        label: propertyLabels.costCenter,
        placeholder: empty(propertyLabels.costCenter),
      },
      {
        icon: 'feeType',
        id: 'feeType',
        kind: 'select',
        label: propertyLabels.feeType,
        options: [
          { label: 'Contractual', value: 'contractual' },
          { label: 'Success', value: 'success' },
          { label: 'Award of legal fees', value: 'sucumbencia' },
        ],
        readOnly: true,
      },
      {
        icon: 'person',
        id: 'owner',
        kind: 'person',
        label: propertyLabels.owner,
        placeholder: empty(propertyLabels.owner),
      },
    ],
  }),
}

export type RecordSingleFinance1Schemas = typeof recordSingleFinance1Schemas
