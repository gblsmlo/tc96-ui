import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  financeRecordDialogAdjustmentReasonLabels,
  financeRecordDialogChoose,
  financeRecordDialogCommonTexts,
  financeRecordDialogDirectionLabels,
  financeRecordDialogFieldLabels,
  financeRecordDialogSteps,
} from './finance-labels'

const directions = ['in', 'out'] as const

const reasons = [
  'bank_fee',
  'interest',
  'reversal',
  'correction',
  'other',
] as const

export const financeStatementAdjustmentRecordDialogSchema = defineRecordDialog({
  key: 'finance-statement-adjustment',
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
      id: 'accountId',
      kind: 'select',
      label: propertyLabels.account,
      placeholder: financeRecordDialogChoose(propertyLabels.account),
      required: true,
    },
    {
      calendarDay: true,
      id: 'day',
      kind: 'date',
      label: financeRecordDialogFieldLabels.date,
      notAfterToday: true,
      placeholder: financeRecordDialogChoose(
        financeRecordDialogFieldLabels.date,
      ),
      required: true,
    },
    {
      id: 'direction',
      kind: 'select',
      label: propertyLabels.type,
      options: directions.map((value) => ({
        label: financeRecordDialogDirectionLabels[value],
        value,
      })),
      placeholder: financeRecordDialogChoose(propertyLabels.type),
      required: true,
    },
    {
      id: 'reason',
      kind: 'select',
      label: financeRecordDialogFieldLabels.reason,
      options: reasons.map((value) => ({
        label: financeRecordDialogAdjustmentReasonLabels[value],
        value,
      })),
      placeholder: financeRecordDialogChoose(
        financeRecordDialogFieldLabels.reason,
      ),
      required: true,
    },
    {
      allowEmpty: true,
      id: 'entryId',
      kind: 'select',
      label: financeRecordDialogFieldLabels.entry,
      placeholder: financeRecordDialogChoose(
        financeRecordDialogFieldLabels.entry,
      ),
    },
    {
      allowEmpty: true,
      id: 'categoryId',
      kind: 'select',
      label: propertyLabels.category,
      placeholder: financeRecordDialogChoose(propertyLabels.category),
    },
  ],
  defaults: [
    'amountCents',
    'accountId',
    'day',
    'direction',
    'reason',
    'entryId',
    'categoryId',
  ],
  groups: [
    {
      id: 'adjustment',
      label: financeRecordDialogSteps.adjustment,
      properties: ['amountCents', 'accountId', 'day', 'direction', 'reason'],
    },
    {
      id: 'links',
      label: financeRecordDialogSteps.links,
      properties: ['entryId', 'categoryId'],
    },
  ],
  texts: {
    titleAncestor: 'Statement',
    ...financeRecordDialogCommonTexts,
    submit: 'Add adjustment',
    submitting: 'Saving…',
    title: 'New adjustment',
  },
})

export type FinanceStatementAdjustmentRecordDialogSchema =
  typeof financeStatementAdjustmentRecordDialogSchema
