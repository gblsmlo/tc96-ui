import { defineRecordProperties } from '@tc96/patterns/properties/core'
import {
  accountRoleLabels,
  emptyValueLabels,
  propertyLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import { settledOption, stateSchemaOptions } from './options'

const empty = emptyValueLabels.display

export const financeEntryRecordPropertiesSchema = defineRecordProperties({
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
      hideEmpty: true,
      id: 'discountReason',
      kind: 'text',
      label: 'Discount reason',
      readOnly: true,
    },
    {
      currency: 'USD',
      icon: 'moneyIn',
      hideEmpty: true,
      id: 'paidAmount',
      kind: 'money',
      label: 'Amount paid',
      readOnly: true,
    },
    {
      allowNegative: true,
      currency: 'USD',
      icon: 'difference',
      hideEmpty: true,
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
      hideEmpty: true,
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
      hideEmpty: true,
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
})
