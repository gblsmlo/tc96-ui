import { defineRecordDialog } from '@tc96/patterns/record-dialog/core'
import {
  paymentMethodLabels,
  propertyLabels,
} from '@tc96/primitives/lib/vocabulary'
import {
  financeRecordDialogChoose,
  financeRecordDialogCommonTexts,
  financeRecordDialogFieldLabels,
  financeRecordDialogPaymentStatusLabels,
  financeRecordDialogPlaceholders,
  financeRecordDialogSteps,
} from './finance-labels'

const methods = ['pix', 'card', 'boleto'] as const

const statuses = ['pending', 'settled'] as const

const shared = [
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
    id: 'occurredAt',
    kind: 'date',
    label: financeRecordDialogFieldLabels.date,
    notAfterToday: true,
    placeholder: financeRecordDialogChoose(financeRecordDialogFieldLabels.date),
    required: true,
  },
  {
    id: 'status',
    kind: 'select',
    label: propertyLabels.status,
    options: statuses.map((value) => ({
      label: financeRecordDialogPaymentStatusLabels[value],
      value,
    })),
    placeholder: financeRecordDialogChoose(propertyLabels.status),
    required: true,
  },
  {
    id: 'method',
    kind: 'select',
    label: propertyLabels.method,
    options: methods.map((value) => ({
      label: paymentMethodLabels[value],
      value,
    })),
    placeholder: financeRecordDialogChoose(propertyLabels.method),
    required: true,
  },
  {
    id: 'lastFour',
    kind: 'text',
    label: financeRecordDialogFieldLabels.lastFour,
    pattern: '^\\d{4}$',
    placeholder: financeRecordDialogPlaceholders.lastFour,
    required: true,
    visibleWhen: { equals: 'card', property: 'method' },
  },
] as const

const headline = {
  title: {
    label: 'Descrição',
    placeholder: 'Descrição do pagamento',
    required: true,
  },
} as const

const texts = {
  ...financeRecordDialogCommonTexts,
  submit: 'Registrar pagamento',
  submitting: 'Salvando…',
  title: 'Novo pagamento',
  titleRequired: 'Dê uma descrição ao pagamento.',
} as const

const groupsOf = <const C extends string>(client: C) =>
  [
    {
      id: 'values',
      label: financeRecordDialogSteps.values,
      properties: ['amountCents', 'occurredAt', 'status'],
    },
    {
      id: 'method',
      label: financeRecordDialogSteps.method,
      properties: [client, 'method', 'lastFour'],
    },
  ] as const

export const financeFintechPaymentRecordDialogSchema = defineRecordDialog({
  key: 'finance-payment-fintech',
  headline,
  properties: [
    ...shared,
    {
      id: 'client',
      kind: 'text',
      label: propertyLabels.client,
      placeholder: financeRecordDialogPlaceholders.client,
      required: true,
    },
  ],
  defaults: [
    'amountCents',
    'occurredAt',
    'status',
    'client',
    'method',
    'lastFour',
  ],
  groups: groupsOf('client'),
  texts,
})

export const financeSaasPaymentRecordDialogSchema = defineRecordDialog({
  key: 'finance-payment-saas',
  headline,
  properties: [
    ...shared,
    {
      id: 'clientId',
      kind: 'select',
      label: propertyLabels.client,
      placeholder: financeRecordDialogChoose(propertyLabels.client),
      required: true,
    },
  ],
  defaults: [
    'amountCents',
    'occurredAt',
    'status',
    'clientId',
    'method',
    'lastFour',
  ],
  groups: groupsOf('clientId'),
  texts,
})

export const financePaymentRecordDialogSchemas = {
  fintech: financeFintechPaymentRecordDialogSchema,
  saas: financeSaasPaymentRecordDialogSchema,
} as const

export type FinancePaymentRecordDialogSchema =
  | typeof financeFintechPaymentRecordDialogSchema
  | typeof financeSaasPaymentRecordDialogSchema
