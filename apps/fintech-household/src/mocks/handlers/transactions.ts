import { http, HttpResponse } from 'msw/http'
import {
  jointMoney,
  type NewTransfer,
  situationOf,
  type TransactionChange,
  type TransactionList,
} from '../../api/transactions.ts'
import { monthSummary } from '../../domain/closing.ts'
import { transactionsOf } from '../../domain/entries.ts'
import {
  financialMonth,
  financialMonthOf,
  inMonth,
} from '../../domain/months.ts'
import type { NewEntry, Transaction } from '../../domain/types.ts'
import {
  type InWorkspace,
  refusal,
  requireFound,
  requireOpenMonth,
  requireWorkspace,
  requireWritable,
} from '../access.ts'
import { listPage } from '../list-page.ts'
import { withBudgetNotices } from '../notify.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'

const invalid = (message: string) => refusal(422, message)

const ownOf = <R extends { workspaceId: string }>(
  records: readonly R[],
  { workspace }: InWorkspace,
) => records.filter(({ workspaceId }) => workspaceId === workspace.id)

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('pt-BR')

const isDay = (value: unknown): boolean =>
  typeof value === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value))

const accountsOf = (transaction: Transaction) =>
  [
    transaction.accountId,
    transaction.counterpartAccountId,
    transaction.cardId,
  ].filter((id) => id !== null)

const isPayable = ({ kind, status }: Transaction) =>
  status === 'expected' && (kind === 'expense' || kind === 'invoice_payment')

const isReceivable = ({ kind, status }: Transaction) =>
  status === 'expected' && kind === 'income'

const views = { payable: isPayable, receivable: isReceivable }

/** A category answers to its own filter and to the one of its parent. */
const categoriesOf = ({ categoryId }: Transaction) => {
  if (categoryId === null) return []
  const parent = store.categories.find(({ id }) => id === categoryId)?.parentId
  return parent ? [categoryId, parent] : [categoryId]
}

const rules = {
  filters: {
    account: accountsOf,
    category: categoriesOf,
    owner: ({ paidById }: Transaction) => [paidById ?? jointMoney],
    stage: (transaction: Transaction) => [situationOf(transaction, today)],
    tag: ({ tagIds }: Transaction) => tagIds,
    type: ({ kind }: Transaction) => [
      kind === 'invoice_payment' ? 'transfer' : kind,
    ],
  },
  groups: {
    kind: ({ kind }: Transaction) => kind,
    owner: ({ paidById }: Transaction) => paidById ?? '',
    stage: (transaction: Transaction) => situationOf(transaction, today),
  },
  sorts: {
    amount: (a: Transaction, b: Transaction) => a.amountCents - b.amountCents,
    due: (a: Transaction, b: Transaction) => a.date.localeCompare(b.date),
  },
}

/** Refuses a transaction that the records of the workspace cannot hold. */
function checked(
  access: InWorkspace,
  transaction: Transaction,
  previous?: Transaction,
): Transaction {
  const {
    accountId,
    amountCents,
    cardId,
    categoryId,
    counterpartAccountId,
    date,
    kind,
    paidById,
    tagIds,
    title,
  } = transaction
  const accounts = ownOf(store.accounts, access)
  const hasAccount = (id: string) => accounts.some((found) => found.id === id)

  if (!title.trim()) throw invalid('Escreva uma descrição.')
  if (!Number.isSafeInteger(amountCents) || amountCents <= 0)
    throw invalid('Informe um valor maior que zero.')
  if (!isDay(date)) throw invalid('Informe uma data válida.')
  if (accountId !== null && !hasAccount(accountId))
    throw invalid('Conta não encontrada.')
  if (
    cardId !== null &&
    !ownOf(store.cards, access).some(({ id }) => id === cardId)
  )
    throw invalid('Cartão não encontrado.')
  if (tagIds.some((id) => !ownOf(store.tags, access).some((t) => t.id === id)))
    throw invalid('Tag não encontrada.')

  if (kind === 'transfer') {
    if (
      accountId === null ||
      counterpartAccountId === null ||
      !hasAccount(counterpartAccountId)
    )
      throw invalid('Escolha as contas de origem e de destino.')
    if (accountId === counterpartAccountId)
      throw invalid('A conta de destino precisa ser outra.')
    return { ...transaction, categoryId: null, paidById: null }
  }

  if (categoryId !== null) {
    const category = ownOf(store.categories, access).find(
      ({ id }) => id === categoryId,
    )
    if (category?.direction !== kind)
      throw invalid('Escolha uma categoria do mesmo tipo da transação.')
    if (category.archived && previous?.categoryId !== categoryId)
      throw invalid('Essa categoria está arquivada.')
  }

  if (kind === 'income') {
    if (cardId !== null || accountId === null)
      throw invalid('Uma receita entra em uma conta.')
    return { ...transaction, paidById: null }
  }

  if (paidById !== null) {
    if (access.workspace.kind !== 'home')
      throw invalid('Só a casa registra quem pagou.')
    if (
      !store.members.some(
        (member) =>
          member.personId === paidById &&
          member.organizationId === access.organization.id,
      )
    )
      throw invalid('Essa pessoa não é da organização.')
    if (cardId !== null)
      throw invalid('A compra no cartão da casa sai do dinheiro conjunto.')
    return { ...transaction, accountId: null }
  }
  if (cardId !== null)
    return { ...transaction, accountId: null, status: 'settled' }
  if (accountId === null) throw invalid('Escolha a conta ou o cartão.')
  return transaction
}

const transactionOf = (access: InWorkspace, id: unknown) =>
  requireFound(
    ownOf(store.transactions, access).find((found) => found.id === id),
    'Transação não encontrada.',
  )

export const transactionHandlers = [
  http.get(
    '/api/workspaces/:workspaceId/transactions',
    ({ params, request }) => {
      const access = requireWorkspace(params)
      const query = new URL(request.url).searchParams
      const month = query.get('month')
      const range = month
        ? financialMonth(month, access.startDay)
        : financialMonthOf(today, access.startDay)
      const own = ownOf(store.transactions, access)
      const dated = own.filter(({ date }) => inMonth(date, range))
      const search = plain(query.get('search') ?? '')
      const view = query.get('view')
      const inView =
        view === 'payable' || view === 'receivable' ? views[view] : null
      const kept = dated.filter(
        (transaction) =>
          (!inView || inView(transaction)) &&
          plain(transaction.title).includes(search),
      )
      return HttpResponse.json({
        ...listPage(kept, request, rules),
        counts: {
          all: dated.length,
          payable: dated.filter(isPayable).length,
          receivable: dated.filter(isReceivable).length,
        },
        summary: monthSummary(own, range),
      } satisfies TransactionList)
    },
  ),
  http.get(
    '/api/workspaces/:workspaceId/transactions/catalogs',
    ({ params }) => {
      const access = requireWorkspace(params)
      return HttpResponse.json({
        accounts: ownOf(store.accounts, access),
        cards: ownOf(store.cards, access),
        categories: ownOf(store.categories, access),
        tags: ownOf(store.tags, access),
      })
    },
  ),
  http.post(
    '/api/workspaces/:workspaceId/entries',
    async ({ params, request }) => {
      const access = requireWritable(params)
      const entry = (await request.json()) as NewEntry
      const { repeat } = entry
      if (entry.kind !== 'expense' && entry.kind !== 'income')
        throw invalid('Escolha despesa ou receita.')
      if (
        repeat.type !== 'once' &&
        (!Number.isInteger(repeat.count) ||
          repeat.count < 2 ||
          repeat.count > 48)
      )
        throw invalid('Repita de 2 a 48 vezes.')
      if (!isDay(entry.date)) throw invalid('Informe uma data válida.')
      const entryId = crypto.randomUUID()
      const made = transactionsOf(entry, {
        entryId,
        idOf: (number) => `${entryId}-${number}`,
        workspaceId: access.workspace.id,
      }).map((transaction) => checked(access, transaction))
      if (made.some(({ amountCents }) => amountCents <= 0))
        throw invalid('O valor é pequeno demais para tantas parcelas.')
      requireOpenMonth(access, ...made.map(({ date }) => date))
      withBudgetNotices(access, () => store.transactions.push(...made))
      return HttpResponse.json(made, { status: 201 })
    },
  ),
  http.post(
    '/api/workspaces/:workspaceId/transfers',
    async ({ params, request }) => {
      const access = requireWritable(params)
      const transfer = (await request.json()) as NewTransfer
      const id = crypto.randomUUID()
      const made = checked(access, {
        ...transfer,
        cardId: null,
        categoryId: null,
        entryId: id,
        id,
        installment: null,
        invoiceMonth: null,
        kind: 'transfer',
        notes: '',
        paidById: null,
        recurring: false,
        status: 'settled',
        tagIds: [],
        title: 'Transferência',
        workspaceId: access.workspace.id,
      })
      requireOpenMonth(access, made.date)
      withBudgetNotices(access, () => store.transactions.push(made))
      return HttpResponse.json(made, { status: 201 })
    },
  ),
  http.patch(
    '/api/workspaces/:workspaceId/transactions/:id',
    async ({ params, request }) => {
      const access = requireWritable(params)
      const current = transactionOf(access, params.id)
      if (current.kind === 'invoice_payment')
        throw refusal(
          409,
          'O pagamento de fatura é alterado na página do cartão.',
        )
      const change = (await request.json()) as TransactionChange
      const next = checked(access, { ...current, ...change }, current)
      requireOpenMonth(access, current.date, next.date)
      withBudgetNotices(access, () => Object.assign(current, next))
      return HttpResponse.json(current)
    },
  ),
  http.delete(
    '/api/workspaces/:workspaceId/transactions/:id',
    ({ params, request }) => {
      const access = requireWritable(params)
      const current = transactionOf(access, params.id)
      const next = new URL(request.url).searchParams.get('scope') === 'next'
      const removed = next
        ? ownOf(store.transactions, access).filter(
            ({ date, entryId }) =>
              entryId === current.entryId && date >= current.date,
          )
        : [current]
      requireOpenMonth(access, ...removed.map(({ date }) => date))
      withBudgetNotices(access, () => {
        store.transactions = store.transactions.filter(
          (transaction) => !removed.includes(transaction),
        )
      })
      return HttpResponse.json(null)
    },
  ),
]
