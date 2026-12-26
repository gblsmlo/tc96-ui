import type {
  FinanceClientBalance,
  FinanceEntry,
  FinanceEntryKind,
  FinanceEntryType,
  FinanceEntryView,
  FinancePayment,
  FinanceReceivable,
  FinanceStatementLine,
} from '@tc96/blocks/data/finance/finance-1'
import type { InstallmentPurchase } from '@tc96/blocks/data/finance/finance-6'
import type {
  CollectionResource,
  CollectionScreenAction,
} from '../../shared/collection-resource.ts'
import { entryInView } from './dataset.ts'
import { finance1DefinitionPtBr } from './finance-1-definition-texts.ts'
import { finance2DefinitionPtBr } from './finance-2-definition-texts.ts'
import { finance3DefinitionPtBr } from './finance-3-definition-texts.ts'
import { finance4DefinitionPtBr } from './finance-4-definition-texts.ts'
import { finance5DefinitionPtBr } from './finance-5-definition-texts.ts'
import { finance6DefinitionPtBr } from './finance-6-definition-texts.ts'
import { fintechDataset } from './fintech.ts'
import { householdInstallments } from './household.ts'
import { lawtechDataset } from './lawtech.ts'

const {
  cases,
  clientBalances,
  clients,
  entries,
  entrySavedViews,
  receivables,
} = lawtechDataset

const typeOfKind: Readonly<Record<FinanceEntryKind, FinanceEntryType>> = {
  client_money_in: 'income',
  client_money_out: 'expense',
  expense: 'expense',
  expense_reimbursement: 'income',
  fee: 'income',
  other_income: 'income',
  transfer: 'transfer',
}

/** The records with `fields` on the ones a row or selection action names. */
const patched = <TRecord extends { readonly id: string }>(
  records: readonly TRecord[],
  { ids }: CollectionScreenAction,
  fields: Partial<TRecord>,
) =>
  records.map((record) =>
    ids?.includes(record.id) ? { ...record, ...fields } : record,
  )

export const entriesResource: CollectionResource<FinanceEntry> = {
  countedViews: ['all', 'payable', 'receivable'],
  definition: finance1DefinitionPtBr,
  fields: {
    account: 'accountId',
    amount: 'amountCents',
    due: 'dueOn',
    type: ({ kind }) => typeOfKind[kind],
    updated: 'updatedAt',
  },
  groups: {
    case: cases.map(({ id }) => id),
    client: clients.map(({ id }) => id),
  },
  inView: (entry, { view }) =>
    entryInView(entry, (view ?? 'all') as FinanceEntryView),
  path: '/api/finance/entries',
  records: entries,
  reduce: (records, action) =>
    action.action === 'settle'
      ? patched(records, action, {
          accountId: action.choice ?? null,
          situation: 'settled',
        })
      : undefined,
  views: entrySavedViews,
}

export const receivablesResource: CollectionResource<FinanceReceivable> = {
  definition: finance2DefinitionPtBr,
  fields: { amount: 'amountCents' },
  path: '/api/finance/receivables',
  records: receivables,
  reduce: (records, action) => {
    switch (action.action) {
      case 'collected':
        return patched(records, action, { charge: 'paid', chargeAction: null })
      case 'contact':
        return patched(records, action, { lastContact: 'Hoje' })
      case 'issueCharge':
      case 'reissueCharge':
        return patched(records, action, {
          charge: 'active',
          chargeAction: 'reissue',
          chargeFailedOn: null,
        })
      default:
        return undefined
    }
  },
}

const statementAccount = 'itau'

const daysOfPeriod: Readonly<Record<string, string>> = {
  month: '2026-11',
  previous: '2026-10',
}

export const statementResource: CollectionResource<FinanceStatementLine> = {
  definition: finance3DefinitionPtBr,
  matches: ({ day }, filter, value) =>
    filter === 'account'
      ? value === statementAccount
      : day.startsWith(daysOfPeriod[String(value)] ?? ''),
  path: '/api/finance/statement',
  preference: { filters: { account: statementAccount } },
  records: fintechDataset.statementLines,
  reduce: (records, { record, type }) => {
    if (type !== 'add') return undefined
    const line = record as FinanceStatementLine
    const balanceCents = (records.at(-1)?.balanceCents ?? 0) + line.amountCents
    return [...records, { ...line, balanceCents }]
  },
}

export const paymentsResource: CollectionResource<FinancePayment> = {
  definition: finance4DefinitionPtBr,
  fields: { amount: 'amountCents', date: 'occurredAt' },
  path: '/api/finance/payments',
  records: fintechDataset.payments,
  reduce: (records, action) =>
    action.action === 'refund'
      ? patched(records, action, { status: 'refunded' })
      : undefined,
}

export const clientMoneyResource: CollectionResource<FinanceClientBalance> = {
  definition: finance5DefinitionPtBr,
  fields: { balance: 'balanceCents' },
  path: '/api/finance/client-money',
  records: clientBalances,
  reduce: (records, { record, type }) => {
    if (type !== 'add') return undefined
    const { balanceCents, title } = record as FinanceClientBalance
    return records.some((balance) => balance.title === title)
      ? records.map((balance) =>
          balance.title === title
            ? { ...balance, balanceCents: balance.balanceCents + balanceCents }
            : balance,
        )
      : undefined
  },
}

export const installmentsResource: CollectionResource<InstallmentPurchase> = {
  definition: finance6DefinitionPtBr,
  fields: {
    amount: 'amountCents',
    ends: 'endsOn',
    remaining: 'remainingCents',
  },
  path: '/api/finance/installments',
  records: householdInstallments,
  reduce: (records, { action, ids }) =>
    action === 'markRefunded' || action === 'payOff'
      ? records.filter(({ id }) => !ids?.includes(id))
      : undefined,
}
