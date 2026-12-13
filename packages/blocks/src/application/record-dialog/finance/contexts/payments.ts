import type { FinanceRecordDraft } from '../options'
import type { FinanceRecordDialogFormDefinition } from './definition'

const isCard = (draft: FinanceRecordDraft) => draft.method === 'card'

const shared = [
  {
    catalog: 'methods',
    control: 'select',
    id: 'method',
    required: true,
  },
  {
    control: 'text',
    digits: 4,
    id: 'lastFour',
    required: true,
    visible: isCard,
  },
  {
    control: 'money',
    id: 'amountCents',
    min: 1,
    required: true,
  },
  {
    control: 'date',
    id: 'occurredAt',
    maxToday: true,
    required: true,
  },
  {
    catalog: 'statuses',
    control: 'select',
    id: 'status',
    required: true,
  },
] as const satisfies FinanceRecordDialogFormDefinition['rows']

export const financePaymentRecordDialog: Record<
  'fintech' | 'saas',
  FinanceRecordDialogFormDefinition
> = {
  fintech: {
    rows: [
      {
        control: 'text',
        id: 'client',
        required: true,
      },
      ...shared,
    ],
  },
  saas: {
    rows: [
      {
        catalog: 'clients',
        control: 'select',
        id: 'clientId',
        labelId: 'client',
        required: true,
      },
      ...shared,
    ],
  },
}
