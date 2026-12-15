import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  financeRecordDialogChoose,
  financeRecordDialogCommonTexts,
  financeRecordDialogFieldLabels,
  financeRecordDialogMessages,
} from './finance-labels'

export const financeTransferRecordDialogSchema = defineRecordDialog({
  key: 'finance-transfer',
  headline: {
    title: {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: propertyLabels.amount,
      min: 1,
      required: true,
    },
  },
  properties: [
    {
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: financeRecordDialogFieldLabels.date,
      notAfterToday: true,
      placeholder: financeRecordDialogChoose(
        financeRecordDialogFieldLabels.date,
      ),
      required: true,
    },
    {
      id: 'accountId',
      kind: 'select',
      label: financeRecordDialogFieldLabels.originAccount,
      placeholder: financeRecordDialogChoose(
        financeRecordDialogFieldLabels.originAccount,
      ),
      required: true,
    },
    {
      id: 'counterpartAccountId',
      kind: 'select',
      label: financeRecordDialogFieldLabels.destinationAccount,
      placeholder: financeRecordDialogChoose(
        financeRecordDialogFieldLabels.destinationAccount,
      ),
      required: true,
    },
    {
      allowEmpty: true,
      id: 'categoryId',
      kind: 'select',
      label: propertyLabels.category,
      placeholder: financeRecordDialogChoose(propertyLabels.category),
    },
  ],
  defaults: ['dueOn', 'accountId', 'counterpartAccountId', 'categoryId'],
  texts: {
    ...financeRecordDialogCommonTexts,
    submit: 'Transferir',
    submitting: 'Transferindo…',
    title: 'Nova transferência',
    titleRequired: financeRecordDialogMessages.amount,
  },
})

export type FinanceTransferRecordDialogSchema =
  typeof financeTransferRecordDialogSchema
