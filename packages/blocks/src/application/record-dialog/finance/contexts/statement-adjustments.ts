import type { FinanceRecordDialogFormDefinition } from './definition'

export const financeStatementAdjustmentRecordDialog: FinanceRecordDialogFormDefinition =
  {
    headline: false,
    rows: [
      {
        catalog: 'accounts',
        control: 'select',
        id: 'accountId',
        required: true,
      },
      {
        control: 'date',
        id: 'day',
        maxToday: true,
        required: true,
      },
      {
        catalog: 'directions',
        control: 'select',
        id: 'direction',
        required: true,
      },
      {
        control: 'money',
        id: 'amountCents',
        min: 1,
        required: true,
      },
      { control: 'text', id: 'reason', required: true },
      { catalog: 'entries', control: 'select', id: 'entryId' },
      {
        catalog: 'categories',
        control: 'select',
        id: 'categoryId',
      },
    ],
  }
