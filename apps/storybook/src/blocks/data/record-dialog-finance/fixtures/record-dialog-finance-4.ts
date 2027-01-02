import {
  recordDialogFinance4ReceivedTexts,
  recordDialogFinanceLabels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import { defineRecordDialog } from '@tc96/patterns'
import { avatarUrl } from '../../../../test-utils/avatar-url.ts'

export const clientMoneySchema = defineRecordDialog({
  key: 'finance-client-money-received',
  headline: {
    title: {
      ...recordDialogFinance4ReceivedTexts.headline.title,
      required: true,
    },
  },
  properties: [
    {
      currency: 'BRL',
      id: 'amountCents',
      kind: 'money',
      label: recordDialogFinance4ReceivedTexts.properties.amountCents.label,
      min: 1,
      required: true,
    },
    {
      calendarDay: true,
      id: 'dueOn',
      kind: 'date',
      label: recordDialogFinance4ReceivedTexts.properties.dueOn.label,
      notAfterToday: true,
      placeholder:
        recordDialogFinance4ReceivedTexts.properties.dueOn.placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'accountId',
      kind: 'select',
      label: recordDialogFinance4ReceivedTexts.properties.accountId.label,
      placeholder:
        recordDialogFinance4ReceivedTexts.properties.accountId.placeholder,
    },
    {
      id: 'clientId',
      kind: 'select',
      label: recordDialogFinance4ReceivedTexts.properties.clientId.label,
      placeholder:
        recordDialogFinance4ReceivedTexts.properties.clientId.placeholder,
      required: true,
    },
    {
      allowEmpty: true,
      id: 'caseId',
      kind: 'select',
      label: recordDialogFinance4ReceivedTexts.properties.caseId.label,
      placeholder:
        recordDialogFinance4ReceivedTexts.properties.caseId.placeholder,
    },
    {
      id: 'ownerId',
      kind: 'person',
      label: recordDialogFinance4ReceivedTexts.properties.ownerId.label,
      placeholder:
        recordDialogFinance4ReceivedTexts.properties.ownerId.placeholder,
    },
  ],
  defaults: [
    'amountCents',
    'dueOn',
    'accountId',
    'clientId',
    'caseId',
    'ownerId',
  ],
  groups: [
    {
      id: 'values',
      label: recordDialogFinance4ReceivedTexts.groups.values.label,
      properties: ['amountCents', 'dueOn', 'accountId'],
    },
    {
      id: 'links',
      label: recordDialogFinance4ReceivedTexts.groups.links.label,
      properties: ['clientId', 'caseId', 'ownerId'],
    },
  ],
  texts: recordDialogFinance4ReceivedTexts.texts,
})

export const clientMoneyToday = '2026-12-01'

export const clientMoneyValues = {
  accountId: 'itau',
  dueOn: '2026-12-01',
  ownerId: 'beatriz',
}

export const clientMoneyAccounts = [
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

export const clientMoneyClients = [
  { label: 'Moinho Santa Clara Ltda.', value: 'moinho' },
  { label: 'TransVale Logística S.A.', value: 'transvale' },
  { label: 'Helena Prado', value: 'helena' },
  { label: 'Orion Tecnologia Ltda.', value: 'orion' },
  { label: 'Clínica Vida Plena', value: 'clinica' },
]

export const clientMoneyCases = [
  { label: 'Ação de cobrança', value: 'cobranca-farinha' },
  { label: 'Reclamação trabalhista', value: 'trabalhista-motorista' },
  { label: 'Inventário de Joaquim Prado', value: 'inventario-prado' },
  { label: 'Consultoria societária', value: 'consultoria-orion' },
]

export const clientMoneyOwners = [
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
