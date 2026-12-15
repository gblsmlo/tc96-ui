import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  financeRecordDialogChoose,
  financeRecordDialogCommonTexts,
  financeRecordDialogFieldLabels,
  financeRecordDialogPlaceholders,
  financeRecordDialogSteps,
} from './finance-labels'

const headline = {
  title: { label: 'Descrição', placeholder: 'Descrição', required: true },
} as const

const client = {
  id: 'clientId',
  kind: 'select',
  label: propertyLabels.client,
  placeholder: financeRecordDialogChoose(propertyLabels.client),
  required: true,
} as const

const amount = {
  currency: 'BRL',
  id: 'amountCents',
  kind: 'money',
  label: propertyLabels.amount,
  min: 1,
  placeholder: financeRecordDialogPlaceholders.amount,
  required: true,
} as const

const account = {
  allowEmpty: true,
  id: 'accountId',
  kind: 'select',
  label: propertyLabels.account,
  placeholder: financeRecordDialogChoose(propertyLabels.account),
} as const

const caseLink = {
  allowEmpty: true,
  id: 'caseId',
  kind: 'select',
  label: propertyLabels.case,
  placeholder: financeRecordDialogChoose(propertyLabels.case),
} as const

const owner = {
  id: 'ownerId',
  kind: 'person',
  label: propertyLabels.owner,
  placeholder: financeRecordDialogChoose(propertyLabels.owner),
} as const

const defaults = [
  'amountCents',
  'dueOn',
  'accountId',
  'clientId',
  'caseId',
  'ownerId',
] as const

const groups = [
  {
    id: 'values',
    label: financeRecordDialogSteps.values,
    properties: ['amountCents', 'dueOn', 'accountId'],
  },
  {
    id: 'links',
    label: financeRecordDialogSteps.links,
    properties: ['clientId', 'caseId', 'ownerId'],
  },
] as const

const texts = {
  ...financeRecordDialogCommonTexts,
  submitting: 'Salvando…',
  titleRequired: 'Dê uma descrição ao valor.',
} as const

export const financeClientMoneyReceivedRecordDialogSchema = defineRecordDialog({
  key: 'finance-client-money-received',
  headline,
  properties: [
    amount,
    {
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: financeRecordDialogFieldLabels.receivedOn,
      notAfterToday: true,
      placeholder: financeRecordDialogChoose(propertyLabels.schedule),
      required: true,
    },
    account,
    client,
    caseLink,
    owner,
  ],
  defaults,
  groups,
  texts: {
    ...texts,
    submit: 'Registrar recebimento',
    title: 'Valor de cliente recebido',
  },
})

export const financeClientMoneyTransferRecordDialogSchema = defineRecordDialog({
  key: 'finance-client-money-transfer',
  headline,
  properties: [
    amount,
    {
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: financeRecordDialogFieldLabels.transferOn,
      placeholder: financeRecordDialogChoose(propertyLabels.schedule),
      required: true,
    },
    account,
    client,
    caseLink,
    owner,
  ],
  defaults,
  groups,
  texts: {
    ...texts,
    submit: 'Registrar repasse',
    title: 'Repasse ao cliente',
  },
})

export const financeClientMoneyRecordDialogSchemas = {
  received: financeClientMoneyReceivedRecordDialogSchema,
  transfer: financeClientMoneyTransferRecordDialogSchema,
} as const

export type FinanceClientMoneyRecordDialogSchema =
  | typeof financeClientMoneyReceivedRecordDialogSchema
  | typeof financeClientMoneyTransferRecordDialogSchema
