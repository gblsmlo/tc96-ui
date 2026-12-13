import type { FinanceRecordDraft } from '../options'
import type { FinanceRecordDialogEntryType } from '../types'
import type {
  FinanceRecordDialogFormDefinition,
  FinanceRecordDialogRow,
} from './definition'

export const maxFinanceRecordInstallments = 120

type EntryCategory = 'lawtech' | 'saas'

const installmentsAbove = (draft: FinanceRecordDraft) =>
  typeof draft.installments === 'number' && draft.installments > 1

const amount: FinanceRecordDialogRow = {
  control: 'money',
  id: 'amountCents',
  min: 1,
  required: true,
}

const dueOn: FinanceRecordDialogRow = {
  alternateLabel: { id: 'firstDueOn', when: installmentsAbove },
  control: 'date',
  id: 'dueOn',
  required: true,
}

const caseRow = (required: boolean): FinanceRecordDialogRow => ({
  catalog: 'cases',
  control: 'select',
  id: 'caseId',
  required,
})

const clientRow = (required: boolean): FinanceRecordDialogRow => ({
  catalog: 'clients',
  control: 'select',
  id: 'clientId',
  labelId: 'client',
  required,
})

const categoryRow: FinanceRecordDialogRow = {
  catalog: 'categories',
  control: 'select',
  id: 'categoryId',
  required: true,
}

const costCenterRow: FinanceRecordDialogRow = {
  catalog: 'costCenters',
  control: 'select',
  id: 'costCenterId',
}

const accountRow: FinanceRecordDialogRow = {
  catalog: 'accounts',
  control: 'select',
  id: 'accountId',
}

const ownerRow: FinanceRecordDialogRow = {
  catalog: 'owners',
  control: 'person',
  id: 'ownerId',
}

const installmentsRow: FinanceRecordDialogRow = {
  control: 'integer',
  id: 'installments',
  max: maxFinanceRecordInstallments,
  min: 1,
  required: true,
}

const transfer: FinanceRecordDialogFormDefinition = {
  differ: ['accountId', 'counterpartAccountId'],
  headline: false,
  rows: [
    {
      catalog: 'originAccounts',
      control: 'select',
      id: 'accountId',
      labelId: 'fromAccount',
      required: true,
    },
    {
      catalog: 'destinationAccounts',
      control: 'select',
      id: 'counterpartAccountId',
      labelId: 'toAccount',
      required: true,
    },
    {
      control: 'date',
      id: 'dueOn',
      labelId: 'occurredOn',
      maxToday: true,
      required: true,
    },
    amount,
  ],
}

const lawtechTail = [
  costCenterRow,
  accountRow,
  ownerRow,
  installmentsRow,
] as const

const saasTail = [categoryRow, accountRow, ownerRow, installmentsRow] as const

export const financeEntriesRecordDialog: Record<
  EntryCategory,
  Record<FinanceRecordDialogEntryType, FinanceRecordDialogFormDefinition>
> = {
  lawtech: {
    expense: {
      rows: [amount, dueOn, caseRow(true), categoryRow, ...lawtechTail],
    },
    income: {
      anchor: ['contractId', 'caseId'],
      rows: [
        amount,
        dueOn,
        clientRow(true),
        {
          catalog: 'contracts',
          control: 'select',
          id: 'contractId',
        },
        {
          catalog: 'feeTypes',
          control: 'select',
          id: 'feeType',
          visibleWith: 'contractId',
        },
        caseRow(false),
        categoryRow,
        ...lawtechTail,
      ],
    },
    transfer,
  },
  saas: {
    expense: { rows: [amount, dueOn, ...saasTail] },
    income: {
      rows: [amount, dueOn, clientRow(true), ...saasTail],
    },
    transfer,
  },
}
