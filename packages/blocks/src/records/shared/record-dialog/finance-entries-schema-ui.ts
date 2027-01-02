import { defineRecordDialog } from '@tc96/patterns/records/record-dialog/core'
import { propertyLabels } from '@tc96/primitives/lib/vocabulary'
import {
  financeRecordDialogChoose,
  financeRecordDialogCommonTexts,
  financeRecordDialogFeeTypeLabels,
  financeRecordDialogFieldLabels,
  financeRecordDialogInstallmentLabel,
  financeRecordDialogSteps,
} from './finance-labels'

export const maxFinanceRecordInstallments = 120

const creatableFeeTypes = ['contractual', 'sucumbencia'] as const

const amount = {
  currency: 'BRL',
  id: 'amountCents',
  kind: 'money',
  label: propertyLabels.amount,
  min: 1,
  required: true,
} as const

const dueOn = {
  calendarDay: true,
  id: 'dueOn',
  kind: 'date',
  label: propertyLabels.due,
  labelWhen: {
    label: financeRecordDialogFieldLabels.firstDue,
    when: { above: 1, property: 'installments' },
  },
  placeholder: financeRecordDialogChoose(propertyLabels.due),
  required: true,
} as const

const installmentCounts = [
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  18,
  24,
  36,
  48,
  60,
  maxFinanceRecordInstallments,
] as const

const installments = {
  id: 'installments',
  kind: 'select',
  label: financeRecordDialogFieldLabels.installments,
  options: installmentCounts.map((count) => ({
    label: financeRecordDialogInstallmentLabel(count),
    value: String(count),
  })),
  placeholder: financeRecordDialogChoose(
    financeRecordDialogFieldLabels.installments,
  ),
  required: true,
} as const

const account = {
  allowEmpty: true,
  id: 'accountId',
  kind: 'select',
  label: propertyLabels.account,
  placeholder: financeRecordDialogChoose(propertyLabels.account),
} as const

const client = {
  id: 'clientId',
  kind: 'select',
  label: propertyLabels.client,
  placeholder: financeRecordDialogChoose(propertyLabels.client),
  required: true,
} as const

const category = {
  id: 'categoryId',
  kind: 'select',
  label: propertyLabels.category,
  placeholder: financeRecordDialogChoose(propertyLabels.category),
  required: true,
} as const

const costCenter = {
  allowEmpty: true,
  id: 'costCenterId',
  kind: 'select',
  label: propertyLabels.costCenter,
  placeholder: financeRecordDialogChoose(propertyLabels.costCenter),
} as const

const owner = {
  id: 'ownerId',
  kind: 'person',
  label: propertyLabels.owner,
  placeholder: financeRecordDialogChoose(propertyLabels.owner),
} as const

const caseOf = <const R extends boolean>(required: R) =>
  ({
    allowEmpty: !required,
    id: 'caseId',
    kind: 'select',
    label: propertyLabels.case,
    placeholder: financeRecordDialogChoose(propertyLabels.case),
    required,
  }) as const

const valuesStep = {
  id: 'values',
  label: financeRecordDialogSteps.values,
  properties: ['amountCents', 'dueOn', 'installments', 'accountId'],
} as const

const entryTexts = {
  titleAncestor: 'Entries',
  ...financeRecordDialogCommonTexts,
  submitting: 'Creating…',
  title: 'New entry',
  titleRequired: 'Give the entry a description.',
} as const

const headlineOf = (placeholder: string) => ({
  title: { label: 'Description', placeholder, required: true },
})

export const financeLawtechIncomeRecordDialogSchema = defineRecordDialog({
  key: 'finance-entry-lawtech-income',
  headline: headlineOf('Revenue description'),
  properties: [
    amount,
    dueOn,
    installments,
    account,
    client,
    {
      allowEmpty: true,
      id: 'contractId',
      kind: 'select',
      label: propertyLabels.contract,
      placeholder: financeRecordDialogChoose(propertyLabels.contract),
    },
    {
      id: 'feeType',
      kind: 'select',
      label: propertyLabels.feeType,
      options: creatableFeeTypes.map((value) => ({
        label: financeRecordDialogFeeTypeLabels[value],
        value,
      })),
      placeholder: financeRecordDialogChoose(propertyLabels.feeType),
      visibleWhen: { filled: true, property: 'contractId' },
    },
    caseOf(false),
    category,
    costCenter,
    owner,
  ],
  defaults: [
    'amountCents',
    'dueOn',
    'installments',
    'accountId',
    'clientId',
    'contractId',
    'feeType',
    'caseId',
    'categoryId',
    'costCenterId',
    'ownerId',
  ],
  groups: [
    valuesStep,
    {
      id: 'links',
      label: financeRecordDialogSteps.links,
      properties: ['clientId', 'contractId', 'feeType', 'caseId'],
    },
    {
      id: 'classification',
      label: financeRecordDialogSteps.classification,
      properties: ['categoryId', 'costCenterId', 'ownerId'],
    },
  ],
  texts: { ...entryTexts, submit: 'Create revenue' },
})

export const financeLawtechExpenseRecordDialogSchema = defineRecordDialog({
  key: 'finance-entry-lawtech-expense',
  headline: headlineOf('Expense description'),
  properties: [
    amount,
    dueOn,
    installments,
    account,
    caseOf(true),
    category,
    costCenter,
    owner,
  ],
  defaults: [
    'amountCents',
    'dueOn',
    'installments',
    'accountId',
    'caseId',
    'categoryId',
    'costCenterId',
    'ownerId',
  ],
  groups: [
    valuesStep,
    {
      id: 'classification',
      label: financeRecordDialogSteps.classification,
      properties: ['caseId', 'categoryId', 'costCenterId', 'ownerId'],
    },
  ],
  texts: { ...entryTexts, submit: 'Create expense' },
})

export const financeSaasIncomeRecordDialogSchema = defineRecordDialog({
  key: 'finance-entry-saas-income',
  headline: headlineOf('Revenue description'),
  properties: [amount, dueOn, installments, account, client, category, owner],
  defaults: [
    'amountCents',
    'dueOn',
    'installments',
    'accountId',
    'clientId',
    'categoryId',
    'ownerId',
  ],
  groups: [
    valuesStep,
    {
      id: 'classification',
      label: financeRecordDialogSteps.classification,
      properties: ['clientId', 'categoryId', 'ownerId'],
    },
  ],
  texts: { ...entryTexts, submit: 'Create revenue' },
})

export const financeSaasExpenseRecordDialogSchema = defineRecordDialog({
  key: 'finance-entry-saas-expense',
  headline: headlineOf('Expense description'),
  properties: [amount, dueOn, installments, account, category, owner],
  defaults: [
    'amountCents',
    'dueOn',
    'installments',
    'accountId',
    'categoryId',
    'ownerId',
  ],
  groups: [
    valuesStep,
    {
      id: 'classification',
      label: financeRecordDialogSteps.classification,
      properties: ['categoryId', 'ownerId'],
    },
  ],
  texts: { ...entryTexts, submit: 'Create expense' },
})

export const financeEntryRecordDialogSchemas = {
  lawtech: {
    expense: financeLawtechExpenseRecordDialogSchema,
    income: financeLawtechIncomeRecordDialogSchema,
  },
  saas: {
    expense: financeSaasExpenseRecordDialogSchema,
    income: financeSaasIncomeRecordDialogSchema,
  },
} as const

export type FinanceEntryRecordDialogSchema =
  | typeof financeLawtechExpenseRecordDialogSchema
  | typeof financeLawtechIncomeRecordDialogSchema
  | typeof financeSaasExpenseRecordDialogSchema
  | typeof financeSaasIncomeRecordDialogSchema
