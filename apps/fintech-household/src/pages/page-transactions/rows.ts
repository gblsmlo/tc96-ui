import type {
  FinanceAccount,
  FinanceEntry,
} from '@tc96/blocks/data/finance/finance-1'
import { situationOf } from '../../api/transactions.ts'
import type {
  Account,
  Card,
  Category,
  Day,
  Transaction,
  TransactionKind,
} from '../../domain/types.ts'

export interface TransactionRow extends FinanceEntry {
  installment: Transaction['installment']
  sourceKind: TransactionKind
  tagIds: string[]
}

const rowKinds = {
  expense: 'expense',
  income: 'other_income',
  invoice_payment: 'transfer',
  transfer: 'transfer',
} as const satisfies Record<TransactionKind, FinanceEntry['kind']>

/** A card is shown as an account (D-5); paying its invoice moves money to it. */
export const rowOf = (transaction: Transaction, today: Day): TransactionRow => {
  const { accountId, cardId, kind } = transaction
  return {
    accountId: kind === 'invoice_payment' ? accountId : (cardId ?? accountId),
    amountCents: transaction.amountCents,
    canEdit: false,
    caseId: null,
    categoryId: transaction.categoryId,
    clientId: null,
    counterpartAccountId:
      kind === 'invoice_payment' ? cardId : transaction.counterpartAccountId,
    dueOn: transaction.date,
    feeType: null,
    id: transaction.id,
    installment: transaction.installment,
    kind: rowKinds[kind],
    ownerId: transaction.paidById,
    situation: situationOf(transaction, today),
    sourceKind: kind,
    tagIds: transaction.tagIds,
    title: transaction.title,
  }
}

export const accountOptionsOf = (
  accounts: readonly Account[],
  cards: readonly Card[],
): FinanceAccount[] => [
  ...accounts.map(({ id, name, type }) => ({
    id,
    label: name,
    type: type === 'cash' ? ('cash' as const) : ('bank' as const),
  })),
  ...cards.map(({ id, name }) => ({
    id,
    label: name,
    type: 'credit_card' as const,
  })),
]

/** A subcategory carries the name of its parent: `Moradia / Aluguel`. */
export const categoryLabel = (
  category: Category,
  categories: readonly Category[],
): string => {
  const parent = categories.find(({ id }) => id === category.parentId)
  return parent ? `${parent.name} / ${category.name}` : category.name
}

export const categoryOptionsOf = (categories: readonly Category[]) =>
  categories
    .map((category) => ({
      direction: category.direction,
      id: category.id,
      label: categoryLabel(category, categories),
    }))
    .toSorted((a, b) => a.label.localeCompare(b.label, 'pt-BR'))
