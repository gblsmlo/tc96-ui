import type { FinanceWidget14Person, FinanceWidget14Transfer } from './types'

/** The payments that even the people out: who owes the most pays who is owed the most, until nobody owes. Amounts are rounded to cents. */
export function settleUp(
  people: readonly FinanceWidget14Person[],
): FinanceWidget14Transfer[] {
  const balances = people.map(({ id, paid, share }) => ({
    cents: Math.round((paid - share) * 100),
    id,
  }))
  const transfers: FinanceWidget14Transfer[] = []

  for (;;) {
    balances.sort((a, b) => a.cents - b.cents)
    const debtor = balances[0]
    const creditor = balances.at(-1)
    if (!debtor || !creditor || debtor.cents >= 0 || creditor.cents <= 0)
      return transfers
    const cents = Math.min(-debtor.cents, creditor.cents)
    debtor.cents += cents
    creditor.cents -= cents
    transfers.push({
      amount: cents / 100,
      fromId: debtor.id,
      toId: creditor.id,
    })
  }
}
