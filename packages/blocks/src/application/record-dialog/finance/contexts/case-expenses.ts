import type { FinanceRecordDialogFormDefinition } from './definition'

export const financeCaseExpenseRecordDialog: FinanceRecordDialogFormDefinition =
  {
    rows: [
      {
        catalog: 'accounts',
        control: 'select',
        id: 'accountId',
        required: true,
      },
      {
        catalog: 'categories',
        control: 'select',
        id: 'categoryId',
      },
      {
        catalog: 'costCenters',
        control: 'select',
        id: 'costCenterId',
      },
      { control: 'toggle', id: 'reimbursable' },
      {
        control: 'money',
        id: 'amountCents',
        min: 1,
        required: true,
      },
      {
        control: 'date',
        id: 'dueOn',
        labelId: 'paidOn',
        maxToday: true,
      },
      { control: 'files', id: 'receipts' },
    ],
  }
