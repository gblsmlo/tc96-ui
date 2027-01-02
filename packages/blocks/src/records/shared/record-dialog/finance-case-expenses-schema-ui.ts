import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  financeRecordDialogChoose,
  financeRecordDialogCommonTexts,
  financeRecordDialogFieldLabels,
  financeRecordDialogSteps,
} from './finance-labels'

export const financeCaseExpenseRecordDialogSchema = defineRecordDialog({
  key: 'finance-case-expense',
  headline: {
    title: {
      label: 'Description',
      placeholder: 'Expense description',
      required: true,
    },
  },
  properties: [
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: propertyLabels.amount,
      min: 1,
      required: true,
    },
    {
      allowClear: true,
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: financeRecordDialogFieldLabels.paidOn,
      notAfterToday: true,
      placeholder: financeRecordDialogChoose(propertyLabels.schedule),
    },
    {
      id: 'accountId',
      kind: 'select',
      label: propertyLabels.account,
      placeholder: financeRecordDialogChoose(propertyLabels.account),
      required: true,
    },
    {
      allowEmpty: true,
      id: 'categoryId',
      kind: 'select',
      label: propertyLabels.category,
      placeholder: financeRecordDialogChoose(propertyLabels.category),
    },
    {
      allowEmpty: true,
      id: 'costCenterId',
      kind: 'select',
      label: propertyLabels.costCenter,
      placeholder: financeRecordDialogChoose(propertyLabels.costCenter),
    },
    {
      id: 'reimbursable',
      kind: 'toggle',
      label: financeRecordDialogFieldLabels.reimbursable,
    },
    {
      id: 'receipts',
      kind: 'files',
      label: financeRecordDialogFieldLabels.receipts,
    },
  ],
  defaults: [
    'amountCents',
    'dueOn',
    'accountId',
    'categoryId',
    'costCenterId',
    'reimbursable',
    'receipts',
  ],
  groups: [
    {
      id: 'payment',
      label: financeRecordDialogSteps.payment,
      properties: ['amountCents', 'dueOn', 'accountId'],
    },
    {
      id: 'classification',
      label: financeRecordDialogSteps.classification,
      properties: ['categoryId', 'costCenterId', 'reimbursable', 'receipts'],
    },
  ],
  texts: {
    ...financeRecordDialogCommonTexts,
    submit: 'Add expense',
    submitting: 'Adding…',
    title: 'New expense',
    titleRequired: 'Give the expense a description.',
  },
})

export type FinanceCaseExpenseRecordDialogSchema =
  typeof financeCaseExpenseRecordDialogSchema
