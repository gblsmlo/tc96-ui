import { invoicesOf } from './invoices.ts'
import type {
  Account,
  AccountBalance,
  Card,
  Cents,
  Day,
  FinancialMonth,
  Transaction,
} from './types.ts'

/** What the transaction adds to the account; negative when money leaves it. */
export const effectOn = (
  accountId: string,
  transaction: Transaction,
): Cents => {
  const { amountCents, counterpartAccountId, kind } = transaction
  const received =
    kind === 'transfer' && counterpartAccountId === accountId ? amountCents : 0
  if (transaction.accountId !== accountId) return received
  return received + (kind === 'income' ? amountCents : -amountCents)
}

const totalOn = (accountId: string, transactions: readonly Transaction[]) =>
  transactions.reduce(
    (total, transaction) => total + effectOn(accountId, transaction),
    0,
  )

interface BalancesInput {
  accounts: readonly Account[]
  cards: readonly Card[]
  /** The expected balance is the one at the end of this month. */
  financialMonth: FinancialMonth
  today: Day
  transactions: readonly Transaction[]
}

/**
 * The balances of the accounts. What a card will take comes from its invoices,
 * so an invoice payment that is still expected is left out, not counted twice.
 */
export function accountBalances({
  accounts,
  cards,
  financialMonth: { end },
  today,
  transactions,
}: BalancesInput): AccountBalance[] {
  const settled = transactions.filter(({ status }) => status === 'settled')
  const expected = transactions.filter(
    ({ date, kind, status }) =>
      status === 'expected' && kind !== 'invoice_payment' && date <= end,
  )
  const due = cards.flatMap((card) =>
    invoicesOf(card, transactions, today)
      .filter(({ dueOn }) => dueOn <= end)
      .map(({ remainingCents }) => ({
        accountId: card.payingAccountId,
        remainingCents,
      })),
  )
  return accounts.map(({ id, openingBalanceCents }) => {
    const balanceCents = openingBalanceCents + totalOn(id, settled)
    const dueCents = due
      .filter(({ accountId }) => accountId === id)
      .reduce((total, { remainingCents }) => total + remainingCents, 0)
    return {
      accountId: id,
      balanceCents,
      expectedBalanceCents: balanceCents + totalOn(id, expected) - dueCents,
    }
  })
}

export interface StatementLine {
  /** What the movement added to the account; negative when money left it. */
  amountCents: Cents
  /** The balance right after the movement. */
  balanceCents: Cents
  transaction: Transaction
}

/** The settled movements of the account, oldest first, each with the balance after it. */
export function statementOf(
  account: Pick<Account, 'id' | 'openingBalanceCents'>,
  transactions: readonly Transaction[],
): StatementLine[] {
  let balanceCents = account.openingBalanceCents
  return transactions
    .filter(
      ({ accountId, counterpartAccountId, status }) =>
        status === 'settled' &&
        (accountId === account.id || counterpartAccountId === account.id),
    )
    .toSorted((a, b) => a.date.localeCompare(b.date))
    .map((transaction) => {
      const amountCents = effectOn(account.id, transaction)
      balanceCents += amountCents
      return { amountCents, balanceCents, transaction }
    })
}
