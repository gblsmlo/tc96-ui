import { inMonth } from './months.ts'
import type {
  Cents,
  FinancialMonth,
  Settlement,
  SettlementPayment,
  Split,
  Transaction,
} from './types.ts'

/** Divides by weight; the cents left over go to the largest fractions. */
function divide(totalCents: Cents, weights: readonly number[]): Cents[] {
  const sum = weights.reduce((total, weight) => total + weight, 0)
  if (sum === 0) return weights.map(() => 0)
  const parts = weights.map((weight, index) => ({
    cents: Math.floor((totalCents * weight) / sum),
    index,
    rest: (totalCents * weight) % sum,
  }))
  const left = totalCents - parts.reduce((total, { cents }) => total + cents, 0)
  const favored = new Set(
    parts
      .toSorted((a, b) => b.rest - a.rest)
      .slice(0, left)
      .map(({ index }) => index),
  )
  return parts.map(({ cents, index }) => cents + (favored.has(index) ? 1 : 0))
}

function paymentsOf(members: Settlement['members']): SettlementPayment[] {
  const balances = members.map(({ paidCents, personId, shareCents }) => ({
    cents: paidCents - shareCents,
    personId,
  }))
  const creditors = balances.filter(({ cents }) => cents > 0)
  const payments: SettlementPayment[] = []
  for (const debtor of balances.filter(({ cents }) => cents < 0)) {
    for (const creditor of creditors) {
      const amountCents = Math.min(-debtor.cents, creditor.cents)
      if (amountCents <= 0) continue
      debtor.cents += amountCents
      creditor.cents -= amountCents
      payments.push({
        amountCents,
        fromId: debtor.personId,
        toId: creditor.personId,
      })
    }
  }
  return payments
}

/**
 * Who pays whom for the settled expenses of the month that a person paid. A
 * payer who is not in the split owes no share and gets the money back.
 */
export function settlementOf(
  { mode, shares }: Split,
  transactions: readonly Transaction[],
  month: FinancialMonth,
): Settlement {
  const paid = transactions.filter(
    ({ date, kind, paidById, status }) =>
      kind === 'expense' &&
      status === 'settled' &&
      paidById !== null &&
      inMonth(date, month),
  )
  const paidBy = (personId: string) =>
    paid
      .filter(({ paidById }) => paidById === personId)
      .reduce((total, { amountCents }) => total + amountCents, 0)

  const inSplit = shares.map(({ personId }) => personId)
  const others = new Set(
    paid.flatMap(({ paidById }) =>
      paidById && !inSplit.includes(paidById) ? [paidById] : [],
    ),
  )
  const totalCents = paid.reduce(
    (total, { amountCents }) => total + amountCents,
    0,
  )
  const byIncome =
    mode === 'income' && shares.some(({ incomeCents }) => incomeCents > 0)
  const divided = divide(
    totalCents,
    shares.map(({ incomeCents }) => (byIncome ? incomeCents : 1)),
  )
  const members = [
    ...inSplit.map((personId, index) => ({
      paidCents: paidBy(personId),
      personId,
      shareCents: divided[index] ?? 0,
    })),
    ...[...others].map((personId) => ({
      paidCents: paidBy(personId),
      personId,
      shareCents: inSplit.length ? 0 : paidBy(personId),
    })),
  ]
  return { members, mode, payments: paymentsOf(members), totalCents }
}
