import type { FinanceRecordDialogFormDefinition } from './definition'

export const financeAlvaraRecordDialog: FinanceRecordDialogFormDefinition = {
  headline: false,
  rows: [
    {
      control: 'money',
      id: 'amountCents',
      min: 1,
      required: true,
    },
    {
      control: 'date',
      id: 'receivedOn',
      maxToday: true,
      required: true,
    },
    { catalog: 'accounts', control: 'select', id: 'accountId' },
    { control: 'money', id: 'sucumbenciaCents' },
    {
      catalog: 'sucumbenciaPayers',
      control: 'select',
      id: 'sucumbenciaPayerId',
    },
    { control: 'text', id: 'alvaraNumber' },
  ],
}
