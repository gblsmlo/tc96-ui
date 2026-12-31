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
import { fintechDataset } from './fintech.ts'
import { householdInstallments } from './household.ts'
import { lawtechDataset } from './lawtech.ts'
import { finance1Definition } from '@tc96/blocks/data/finance/finance-1'
import { withTexts } from '@tc96/core/texts'
import {
  finance1Texts,
  finance2Texts,
  finance3Texts,
  finance4Texts,
  finance5Texts,
  finance6Texts,
} from '@tc96/locales/pt-BR/blocks/data/finance'
import { finance2Definition } from '@tc96/blocks/data/finance/finance-2'
import { finance3Definition } from '@tc96/blocks/data/finance/finance-3'
import { finance4Definition } from '@tc96/blocks/data/finance/finance-4'
import { finance5Definition } from '@tc96/blocks/data/finance/finance-5'
import { finance6Definition } from '@tc96/blocks/data/finance/finance-6'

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
  definition: withTexts(finance1Definition, finance1Texts),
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
  definition: withTexts(finance2Definition, finance2Texts),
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
  definition: withTexts(finance3Definition, finance3Texts),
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
  definition: withTexts(finance4Definition, finance4Texts),
  fields: { amount: 'amountCents', date: 'occurredAt' },
  path: '/api/finance/payments',
  records: fintechDataset.payments,
  reduce: (records, action) =>
    action.action === 'refund'
      ? patched(records, action, { status: 'refunded' })
      : undefined,
}

export const clientMoneyResource: CollectionResource<FinanceClientBalance> = {
  definition: withTexts(finance5Definition, finance5Texts),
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
  definition: withTexts(finance6Definition, finance6Texts),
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
