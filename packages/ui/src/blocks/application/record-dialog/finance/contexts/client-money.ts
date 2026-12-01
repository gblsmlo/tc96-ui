import type { FinanceRecordDialogClientMoneyKind } from '../types'
import type {
  FinanceRecordDialogFormDefinition,
  FinanceRecordDialogRow,
} from './definition'

const rows = (
  dateRow: FinanceRecordDialogRow,
): FinanceRecordDialogFormDefinition => ({
  rows: [
    {
      catalog: 'clients',
      control: 'select',
      id: 'clientId',
      labelId: 'client',
      required: true,
    },
    {
      control: 'money',
      id: 'amountCents',
      min: 1,
      required: true,
    },
    dateRow,
    { catalog: 'accounts', control: 'select', id: 'accountId' },
    { catalog: 'cases', control: 'select', id: 'caseId' },
    { catalog: 'owners', control: 'person', id: 'ownerId' },
  ],
})

export const financeClientMoneyRecordDialog: Record<
  FinanceRecordDialogClientMoneyKind,
  FinanceRecordDialogFormDefinition
> = {
  received: rows({
    control: 'date',
    id: 'dueOn',
    labelId: 'receivedOn',
    maxToday: true,
    required: true,
  }),
  transfer: rows({
    control: 'date',
    id: 'dueOn',
    labelId: 'transferOn',
    required: true,
  }),
}
