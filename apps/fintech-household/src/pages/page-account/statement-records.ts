import type { FinanceStatementLine } from '@tc96/blocks/data/finance/finance-3'
import type { AccountStatement } from '../../api/accounts.ts'
import type { StatementLine } from '../../domain/balances.ts'
import { addDays } from '../../domain/days.ts'
import { formatDay } from '../../domain/format.ts'

type StatementInput = Pick<
  AccountStatement,
  'account' | 'accounts' | 'cards' | 'lines' | 'month' | 'openingCents'
>

function counterpartOf(
  { transaction }: StatementLine,
  { account, accounts, cards }: StatementInput,
): Pick<FinanceStatementLine, 'counterpartAccount' | 'counterpartAccountType'> {
  const { accountId, cardId, counterpartAccountId, kind } = transaction
  if (kind === 'invoice_payment')
    return {
      counterpartAccount: cards.find(({ id }) => id === cardId)?.name ?? null,
      counterpartAccountType: 'credit_card',
    }
  const otherId =
    accountId === account.id ? counterpartAccountId : (accountId ?? null)
  const other =
    kind === 'transfer' ? accounts.find(({ id }) => id === otherId) : undefined
  return {
    counterpartAccount: other?.name ?? null,
    counterpartAccountType: other
      ? other.type === 'cash'
        ? 'cash'
        : 'bank'
      : null,
  }
}

function kindOf(
  { transaction }: StatementLine,
  accountId: string,
): FinanceStatementLine['kind'] {
  if (transaction.kind !== 'transfer') return 'settlement'
  return transaction.accountId === accountId ? 'transfer_out' : 'transfer_in'
}

/** An archived card has no page to lead to. */
const leadsToInvoice = (
  { cardId, kind }: StatementLine['transaction'],
  cards: StatementInput['cards'],
) =>
  kind === 'invoice_payment' &&
  cards.some(({ archived, id }) => !archived && id === cardId)

/** The records of the statement: the balance before the month, then each movement. */
export function statementRecordsOf(
  input: StatementInput,
): FinanceStatementLine[] {
  const { account, lines, month, openingCents } = input
  return [
    {
      amountCents: 0,
      balanceCents: openingCents,
      categoryId: null,
      counterpartAccount: null,
      day: month.start,
      entryId: null,
      id: `opening-${month.month}`,
      kind: 'opening',
      reason: null,
      title: `Saldo em ${formatDay(addDays(month.start, -1))}`,
    },
    ...lines.map((line): FinanceStatementLine => {
      const { transaction } = line
      return {
        ...counterpartOf(line, input),
        amountCents: line.amountCents,
        balanceCents: line.balanceCents,
        categoryId: transaction.categoryId,
        day: transaction.date,
        entryId: leadsToInvoice(transaction, input.cards)
          ? transaction.id
          : null,
        id: transaction.id,
        kind: kindOf(line, account.id),
        reason: null,
        title: transaction.title,
      }
    }),
  ]
}
