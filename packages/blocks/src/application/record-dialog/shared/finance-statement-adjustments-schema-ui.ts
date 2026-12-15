import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  financeRecordDialogChoose,
  financeRecordDialogCommonTexts,
  financeRecordDialogDirectionLabels,
  financeRecordDialogFieldLabels,
  financeRecordDialogPlaceholders,
  financeRecordDialogSteps,
} from './finance-labels'

const directions = ['in', 'out'] as const

export const financeStatementAdjustmentRecordDialogSchema = defineRecordDialog({
  key: 'finance-statement-adjustment',
  properties: [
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
      label: financeRecordDialogFieldLabels.direction,
      options: directions.map((value) => ({
        label: financeRecordDialogDirectionLabels[value],
        value,
      })),
      placeholder: financeRecordDialogChoose(
        financeRecordDialogFieldLabels.direction,
      ),
      required: true,
    },
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: propertyLabels.amount,
      min: 1,
      placeholder: financeRecordDialogPlaceholders.amount,
      required: true,
    },
    {
      id: 'reason',
      kind: 'text',
      label: financeRecordDialogFieldLabels.reason,
      placeholder: financeRecordDialogPlaceholders.reason,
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
    'accountId',
    'day',
    'direction',
    'amountCents',
    'reason',
    'entryId',
    'categoryId',
  ],
  groups: [
    {
      id: 'adjustment',
      label: financeRecordDialogSteps.adjustment,
      properties: ['accountId', 'day', 'direction', 'amountCents', 'reason'],
    },
    {
      id: 'links',
      label: financeRecordDialogSteps.links,
      properties: ['entryId', 'categoryId'],
    },
  ],
  texts: {
    ...financeRecordDialogCommonTexts,
    submit: 'Adicionar ajuste',
    submitting: 'Salvando…',
    title: 'Novo ajuste',
  },
})

export type FinanceStatementAdjustmentRecordDialogSchema =
  typeof financeStatementAdjustmentRecordDialogSchema
