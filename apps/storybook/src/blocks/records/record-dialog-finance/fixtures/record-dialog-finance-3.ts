import { formatAmount } from '@tc96/core/helpers/format'
import {
  recordDialogFinance3Texts,
  recordDialogFinanceLabels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog, defineRecordProperties } from '@tc96/patterns'

export const alvaraSchema = defineRecordDialog({
  key: 'finance-alvara',
  properties: [
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: recordDialogFinance3Texts.properties.amountCents.label,
      min: 1,
      required: true,
    },
    {
      calendarDay: true,
      id: 'receivedOn',
      kind: 'date',
      label: recordDialogFinance3Texts.properties.receivedOn.label,
      notAfterToday: true,
      placeholder: recordDialogFinance3Texts.properties.receivedOn.placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'accountId',
      kind: 'select',
      label: recordDialogFinance3Texts.properties.accountId.label,
      placeholder: recordDialogFinance3Texts.properties.accountId.placeholder,
    },
    {
      id: 'alvaraNumber',
      kind: 'text',
      label: recordDialogFinance3Texts.properties.alvaraNumber.label,
      placeholder:
        recordDialogFinance3Texts.properties.alvaraNumber.placeholder,
    },
    {
      currency: 'BRL',
      id: 'sucumbenciaCents',
      kind: 'money',
      label: recordDialogFinance3Texts.properties.sucumbenciaCents.label,
    },
    {
      allowEmpty: true,
      id: 'sucumbenciaPayerId',
      kind: 'select',
      label: recordDialogFinance3Texts.properties.sucumbenciaPayerId.label,
      placeholder:
        recordDialogFinance3Texts.properties.sucumbenciaPayerId.placeholder,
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
      label: recordDialogFinance3Texts.groups.alvara.label,
      properties: ['amountCents', 'receivedOn', 'accountId', 'alvaraNumber'],
    },
    {
      id: 'sucumbencia',
      label: recordDialogFinance3Texts.groups.sucumbencia.label,
      properties: ['sucumbenciaCents', 'sucumbenciaPayerId'],
    },
    {
      id: 'division',
      label: recordDialogFinance3Texts.groups.division.label,
      properties: [],
    },
  ],
  texts: recordDialogFinance3Texts.texts,
})

export const alvaraToday = '2026-12-01'

export const alvaraLawsuit = 'Inventário de Joaquim Prado'

export const alvaraValues = {
  accountId: 'itau',
  amountCents: 10_000_000,
  receivedOn: '2026-12-01',
  sucumbenciaCents: 1_000_000,
  sucumbenciaPayerId: 'meridional',
}

export const alvaraAccounts = [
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

export const alvaraPayers = [
  { label: 'Banco Meridional S.A.', value: 'meridional' },
  { label: 'Seguradora Atlântico S.A.', value: 'atlantico' },
]

export const alvaraDivisionSchema = defineRecordProperties({
  properties: [
    {
      currency: 'BRL',
      id: 'successFee',
      kind: 'money',
      label: recordDialogFinanceLabels.division.successFee,
    },
    {
      allowEmpty: true,
      id: 'reimbursement',
      kind: 'select',
      label: recordDialogFinanceLabels.division.reimbursement,
      options: [
        {
          label: `Custas de preparo do recurso · ${formatAmount(1250, { currency: 'BRL', locale: 'pt-BR' })}`,
          value: 'lanc-120',
        },
      ],
      placeholder: recordDialogFinanceLabels.division.noReimbursement,
    },
    {
      currency: 'BRL',
      id: 'sucumbencia',
      kind: 'money',
      label: recordDialogFinanceLabels.division.sucumbencia,
    },
    {
      currency: 'BRL',
      id: 'remainder',
      kind: 'money',
      label: recordDialogFinanceLabels.division.remainder,
    },
    {
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: recordDialogFinanceLabels.division.dueOn,
    },
  ],
})

export const alvaraDivision = {
  dueOn: '2026-12-15',
  reimbursement: null,
  remainder: 6_000_000,
  successFee: 3_000_000,
  sucumbencia: 1_000_000,
}

export const alvaraReimbursedDivision = {
  dueOn: '2026-12-15',
  reimbursement: 'lanc-120',
  remainder: 5_875_000,
  successFee: 3_000_000,
  sucumbencia: 1_000_000,
}
