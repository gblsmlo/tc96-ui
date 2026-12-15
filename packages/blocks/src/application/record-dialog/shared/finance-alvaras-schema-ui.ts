import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  financeRecordDialogChoose,
  financeRecordDialogCommonTexts,
  financeRecordDialogFieldLabels,
  financeRecordDialogPlaceholders,
  financeRecordDialogSteps,
} from './finance-labels'

export const financeAlvaraRecordDialogSchema = defineRecordDialog({
  key: 'finance-alvara',
  properties: [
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
      calendarDay: true,
      id: 'receivedOn',
      kind: 'date',
      label: financeRecordDialogFieldLabels.receivedOn,
      notAfterToday: true,
      placeholder: financeRecordDialogChoose(propertyLabels.schedule),
      required: true,
    },
    {
      allowEmpty: true,
      id: 'accountId',
      kind: 'select',
      label: propertyLabels.account,
      placeholder: financeRecordDialogChoose(propertyLabels.account),
    },
    {
      id: 'alvaraNumber',
      kind: 'text',
      label: financeRecordDialogFieldLabels.alvaraNumber,
      placeholder: financeRecordDialogPlaceholders.number,
    },
    {
      currency: 'BRL',
      id: 'sucumbenciaCents',
      kind: 'money',
      label: financeRecordDialogFieldLabels.sucumbencia,
      placeholder: financeRecordDialogPlaceholders.amount,
    },
    {
      allowEmpty: true,
      id: 'sucumbenciaPayerId',
      kind: 'select',
      label: financeRecordDialogFieldLabels.sucumbenciaPayer,
      placeholder: 'Escolher pagador',
    },
  ],
  defaults: [
    'amountCents',
    'receivedOn',
    'accountId',
    'alvaraNumber',
    'sucumbenciaCents',
    'sucumbenciaPayerId',
  ],
  groups: [
    {
      id: 'alvara',
      label: financeRecordDialogSteps.alvara,
      properties: ['amountCents', 'receivedOn', 'accountId', 'alvaraNumber'],
    },
    {
      id: 'sucumbencia',
      label: financeRecordDialogSteps.sucumbencia,
      properties: ['sucumbenciaCents', 'sucumbenciaPayerId'],
    },
    {
      id: 'division',
      label: financeRecordDialogSteps.division,
      properties: [],
    },
  ],
  texts: {
    ...financeRecordDialogCommonTexts,
    submit: 'Confirmar divisão',
    submitting: 'Confirmando…',
    title: 'Registrar alvará',
  },
})

export type FinanceAlvaraRecordDialogSchema =
  typeof financeAlvaraRecordDialogSchema
