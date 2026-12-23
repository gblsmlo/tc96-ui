import { http, HttpResponse } from 'msw/http'
import type { CardDetails, InvoicePayment } from '../../api/cards.ts'
import { formatCents } from '../../domain/format.ts'
import {
  availableLimitOf,
  currentInvoiceOf,
  invoicesOf,
  unpaidInvoicesOf,
} from '../../domain/invoices.ts'
import type { Card, Transaction } from '../../domain/types.ts'
import {
  type InWorkspace,
  refusal,
  requireFound,
  requireOpenMonth,
  requireWorkspace,
  requireWritable,
} from '../access.ts'
import { withBudgetNotices } from '../notify.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'

const path = '/api/workspaces/:workspaceId/cards'

const accountsOf = ({ workspace }: InWorkspace) =>
  store.accounts.filter(
    ({ archived, workspaceId }) => !archived && workspaceId === workspace.id,
  )

const requireCard = ({ workspace }: InWorkspace, cardId: unknown) =>
  requireFound(
    store.cards.find(
      ({ archived, id, workspaceId }) =>
        !archived && id === cardId && workspaceId === workspace.id,
    ),
    'Cartão não encontrado.',
  )

const invoicesFor = (card: Card) => invoicesOf(card, store.transactions, today)

const isDayOfCard = (day: number) =>
  Number.isInteger(day) && day >= 1 && day <= 28

function detailsFrom(access: InWorkspace, body: CardDetails): CardDetails {
  const name = body.name?.trim()
  const brand = body.brand?.trim()
  const { closingDay, dueDay, lastFour, limitCents, payingAccountId } = body
  if (!name) throw refusal(422, 'Informe o nome do cartão.')
  if (!brand) throw refusal(422, 'Informe a bandeira.')
  if (!/^\d{4}$/.test(lastFour ?? ''))
    throw refusal(422, 'Informe os 4 últimos dígitos.')
  if (!Number.isInteger(limitCents) || limitCents <= 0)
    throw refusal(422, 'Informe um limite maior que zero.')
  if (!isDayOfCard(closingDay) || !isDayOfCard(dueDay))
    throw refusal(422, 'Os dias de fechamento e vencimento vão de 1 a 28.')
  if (!accountsOf(access).some(({ id }) => id === payingAccountId))
    throw refusal(422, 'Escolha a conta que paga a fatura.')
  return {
    brand,
    closingDay,
    dueDay,
    lastFour,
    limitCents,
    name,
    payingAccountId,
  }
}

export const cardHandlers = [
  http.get(path, ({ params }) => {
    const access = requireWorkspace(params)
    const cards = store.cards.filter(
      ({ archived, workspaceId }) =>
        !archived && workspaceId === access.workspace.id,
    )
    return HttpResponse.json({
      accounts: accountsOf(access),
      cards: cards.map((card) => {
        const invoices = invoicesFor(card)
        return {
          availableCents: availableLimitOf(card, invoices),
          card,
          current: currentInvoiceOf(invoices),
          unpaid: unpaidInvoicesOf(invoices),
        }
      }),
    })
  }),
  http.post(path, async ({ params, request }) => {
    const access = requireWritable(params)
    const card: Card = {
      ...detailsFrom(access, (await request.json()) as CardDetails),
      archived: false,
      id: crypto.randomUUID(),
      workspaceId: access.workspace.id,
    }
    store.cards.push(card)
    return HttpResponse.json(card, { status: 201 })
  }),
  http.get(`${path}/:cardId`, ({ params }) => {
    const access = requireWorkspace(params)
    const card = requireCard(access, params.cardId)
    const invoices = invoicesFor(card)
    const own = <T extends { workspaceId: string }>(records: T[]) =>
      records.filter(({ workspaceId }) => workspaceId === access.workspace.id)
    return HttpResponse.json({
      // An archived account still names the payments it made.
      accounts: own(store.accounts),
      availableCents: availableLimitOf(card, invoices),
      card,
      categories: own(store.categories),
      invoices,
      tags: own(store.tags),
    })
  }),
  http.patch(`${path}/:cardId`, async ({ params, request }) => {
    const access = requireWritable(params)
    const card = requireCard(access, params.cardId)
    const { archived, ...change } = (await request.json()) as Partial<
      CardDetails & { archived: boolean }
    >
    if (archived) {
      // An archived card leaves every screen, and with it the way to pay it.
      if (invoicesFor(card).some(({ remainingCents }) => remainingCents > 0))
        throw refusal(
          409,
          'Este cartão ainda tem valores a pagar. Pague as faturas antes de arquivar.',
        )
      card.archived = true
      return HttpResponse.json(card)
    }
    const details = detailsFrom(access, { ...card, ...change })
    // The invoices come from the days of the card, so new days would move old purchases.
    if (
      (details.closingDay !== card.closingDay ||
        details.dueDay !== card.dueDay) &&
      store.transactions.some(({ cardId }) => cardId === card.id)
    )
      throw refusal(
        409,
        'Este cartão já tem compras, então os dias de fechamento e vencimento não mudam mais.',
      )
    Object.assign(card, details)
    return HttpResponse.json(card)
  }),
  http.post(
    `${path}/:cardId/invoices/:month/payments`,
    async ({ params, request }) => {
      const access = requireWritable(params)
      const card = requireCard(access, params.cardId)
      const invoice = requireFound(
        invoicesFor(card).find(({ month }) => month === params.month),
        'Fatura não encontrada.',
      )
      const { accountId, amountCents, date } =
        (await request.json()) as InvoicePayment
      if (invoice.remainingCents === 0)
        return refusal(422, 'Esta fatura não tem nada a pagar.')
      if (!Number.isInteger(amountCents) || amountCents <= 0)
        return refusal(422, 'Informe um valor maior que zero.')
      if (amountCents > invoice.remainingCents)
        return refusal(
          422,
          `O valor não pode passar do que falta pagar (${formatCents(invoice.remainingCents)}).`,
        )
      if (
        !accountsOf(access).some(({ id }) => id === accountId) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')
      )
        return refusal(422, 'Informe a conta e a data do pagamento.')
      if (date > today)
        return refusal(422, 'A data do pagamento não pode ser no futuro.')
      requireOpenMonth(access, date)

      const id = `payment-${crypto.randomUUID()}`
      const payment: Transaction = {
        accountId,
        amountCents,
        cardId: card.id,
        categoryId: null,
        counterpartAccountId: null,
        date,
        entryId: id,
        id,
        installment: null,
        invoiceMonth: invoice.month,
        kind: 'invoice_payment',
        notes: '',
        paidById: null,
        recurring: false,
        status: 'settled',
        tagIds: [],
        title: `Pagamento da fatura ${card.name}`,
        workspaceId: card.workspaceId,
      }
      withBudgetNotices(access, () => store.transactions.push(payment))
      return HttpResponse.json(payment, { status: 201 })
    },
  ),
]
