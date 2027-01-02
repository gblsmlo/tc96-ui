import {
  recordDialogFinance1LawtechIncomeTexts,
  recordDialogFinanceLabels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const incomeSchema = defineRecordDialog({
  key: 'finance-entry-lawtech-income',
  headline: {
    title: {
      ...recordDialogFinance1LawtechIncomeTexts.headline.title,
      required: true,
    },
  },
  properties: [
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label:
        recordDialogFinance1LawtechIncomeTexts.properties.amountCents.label,
      min: 1,
      required: true,
    },
    {
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: recordDialogFinance1LawtechIncomeTexts.properties.dueOn.label,
      labelWhen: {
        label:
          recordDialogFinance1LawtechIncomeTexts.properties.dueOn.labelWhen
            .label,
        when: { above: 1, property: 'installments' },
      },
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.dueOn.placeholder,
      required: true,
    },
    {
      id: 'installments',
      kind: 'select',
      label:
        recordDialogFinance1LawtechIncomeTexts.properties.installments.label,
      options: Object.entries(
        recordDialogFinance1LawtechIncomeTexts.properties.installments.options,
      ).map(([value, { label }]) => ({ label, value })),
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.installments
          .placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'accountId',
      kind: 'select',
      label: recordDialogFinance1LawtechIncomeTexts.properties.accountId.label,
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.accountId.placeholder,
    },
    {
      id: 'clientId',
      kind: 'select',
      label: recordDialogFinance1LawtechIncomeTexts.properties.clientId.label,
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.clientId.placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'contractId',
      kind: 'select',
      label: recordDialogFinance1LawtechIncomeTexts.properties.contractId.label,
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.contractId
          .placeholder,
    },
    {
      id: 'feeType',
      kind: 'select',
      label: recordDialogFinance1LawtechIncomeTexts.properties.feeType.label,
      options: [
        {
          label:
            recordDialogFinance1LawtechIncomeTexts.properties.feeType.options
              .contractual.label,
          value: 'contractual',
        },
        {
          label:
            recordDialogFinance1LawtechIncomeTexts.properties.feeType.options
              .sucumbencia.label,
          value: 'sucumbencia',
        },
      ],
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.feeType.placeholder,
      visibleWhen: { filled: true, property: 'contractId' },
    },
    {
      allowEmpty: true,
      id: 'caseId',
      kind: 'select',
      label: recordDialogFinance1LawtechIncomeTexts.properties.caseId.label,
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.caseId.placeholder,
    },
    {
      id: 'categoryId',
      kind: 'select',
      label: recordDialogFinance1LawtechIncomeTexts.properties.categoryId.label,
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.categoryId
          .placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'costCenterId',
      kind: 'select',
      label:
        recordDialogFinance1LawtechIncomeTexts.properties.costCenterId.label,
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.costCenterId
          .placeholder,
    },
    {
      id: 'ownerId',
      kind: 'person',
      label: recordDialogFinance1LawtechIncomeTexts.properties.ownerId.label,
      placeholder:
        recordDialogFinance1LawtechIncomeTexts.properties.ownerId.placeholder,
    },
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
    {
      id: 'values',
      label: recordDialogFinance1LawtechIncomeTexts.groups.values.label,
      properties: ['amountCents', 'dueOn', 'installments', 'accountId'],
    },
    {
      id: 'links',
      label: recordDialogFinance1LawtechIncomeTexts.groups.links.label,
      properties: ['clientId', 'contractId', 'feeType', 'caseId'],
    },
    {
      id: 'classification',
      label: recordDialogFinance1LawtechIncomeTexts.groups.classification.label,
      properties: ['categoryId', 'costCenterId', 'ownerId'],
    },
  ],
  texts: recordDialogFinance1LawtechIncomeTexts.texts,
})

export const incomeValues = {
  accountId: 'itau',
  dueOn: '2026-12-01',
  feeType: 'contractual',
  installments: '1',
  ownerId: 'beatriz',
}

export const incomeAccounts = [
  {
    label: `Itaú PJ · ${recordDialogFinanceLabels.accountTypes.bank}`,
    value: 'itau',
  },
  {
    label: `Banco do Brasil · ${recordDialogFinanceLabels.accountTypes.bank}`,
    value: 'bb',
  },
  {
    label: `Caixa do escritório · ${recordDialogFinanceLabels.accountTypes.cash}`,
    value: 'caixa',
  },
]

export const incomeCategories = [
  { label: 'Honorários', value: 'honorarios' },
  { label: 'Reembolsos', value: 'reembolsos' },
]

export const incomeClients = [
  { label: 'Moinho Santa Clara Ltda.', value: 'moinho' },
  { label: 'TransVale Logística S.A.', value: 'transvale' },
  { label: 'Helena Prado', value: 'helena' },
  { label: 'Orion Tecnologia Ltda.', value: 'orion' },
  { label: 'Clínica Vida Plena', value: 'clinica' },
]

export const incomeContracts = [
  { label: 'Contrato de honorários 2025/014', value: 'contrato-moinho' },
  { label: 'Contrato de consultoria 2026/003', value: 'contrato-orion' },
]

export const incomeCases = [
  { label: 'Ação de cobrança', value: 'cobranca-farinha' },
  { label: 'Reclamação trabalhista', value: 'trabalhista-motorista' },
  { label: 'Inventário de Joaquim Prado', value: 'inventario-prado' },
  { label: 'Consultoria societária', value: 'consultoria-orion' },
]

export const incomeCostCenters = [
  { label: 'Contencioso cível', value: 'civel' },
  { label: 'Trabalhista', value: 'trabalhista' },
  { label: 'Consultivo', value: 'consultivo' },
]

export const incomeOwners = [
  {
    imageUrl: avatarUrl('Beatriz Nogueira'),
    label: 'Beatriz Nogueira',
    value: 'beatriz',
  },
  {
    imageUrl: avatarUrl('Rafael Antunes'),
    label: 'Rafael Antunes',
    value: 'rafael',
  },
  {
    imageUrl: avatarUrl('Camila Duarte'),
    label: 'Camila Duarte',
    value: 'camila',
  },
  {
    imageUrl: avatarUrl('Thiago Freitas'),
    label: 'Thiago Freitas',
    value: 'thiago',
  },
]
