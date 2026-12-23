import { http, HttpResponse } from 'msw/http'
import type { Due, Overview, PendingClosing } from '../../api/overview.ts'
import { accountBalances } from '../../domain/balances.ts'
import { budgetProgress } from '../../domain/budget.ts'
import { monthSummary } from '../../domain/closing.ts'
import { addMonths } from '../../domain/days.ts'
import { goalProgress } from '../../domain/goals.ts'
import {
  currentInvoiceOf,
  invoicesOf,
  unpaidInvoicesOf,
} from '../../domain/invoices.ts'
import { financialMonth, financialMonthOf } from '../../domain/months.ts'
import type { Cents, FinancialMonth, Month } from '../../domain/types.ts'
import { type InWorkspace, requireWorkspace } from '../access.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'
import { issuesOf, openMonthBefore } from './closing.ts'

const budgetLimit = 5

const ownOf = <R extends { workspaceId: string }>(
  records: readonly R[],
  { workspace }: InWorkspace,
) => records.filter(({ workspaceId }) => workspaceId === workspace.id)

const sum = (values: readonly Cents[]): Cents =>
  values.reduce((total, value) => total + value, 0)

function budgetOf(access: InWorkspace, range: FinancialMonth) {
  const categories = ownOf(store.categories, access)
  const progress = budgetProgress({
    categories,
    financialMonth: range,
    lines: ownOf(store.budgetLines, access),
    transactions: ownOf(store.transactions, access),
  }).filter(({ direction }) => direction === 'expense')
  const planned = new Set(progress.map(({ categoryId }) => categoryId))
  const nameOf = (categoryId: string) =>
    categories.find(({ id }) => id === categoryId)?.name ?? ''
  return {
    // A line under a parent that also has one is already inside the parent's.
    plannedCents: sum(
      progress
        .filter(({ categoryId }) => {
          const parent = categories.find(
            ({ id }) => id === categoryId,
          )?.parentId
          return !parent || !planned.has(parent)
        })
        .map(({ plannedCents }) => plannedCents),
    ),
    lines: progress
      .filter(({ plannedCents }) => plannedCents > 0)
      .toSorted(
        (a, b) =>
          b.actualCents / b.plannedCents - a.actualCents / a.plannedCents,
      )
      .slice(0, budgetLimit)
      .map(({ actualCents, categoryId, plannedCents, status }) => ({
        actualCents,
        categoryId,
        name: nameOf(categoryId),
        plannedCents,
        status,
      })),
  }
}

/** The month before the current one, when it has not been closed. */
function pendingClosingOf(access: InWorkspace): PendingClosing | null {
  const month: Month = addMonths(
    financialMonthOf(today, access.startDay).month,
    -1,
  )
  const range = financialMonth(month, access.startDay)
  const closed = ownOf(store.closings, access).some(
    (closing) => closing.month === month,
  )
  const started = ownOf(store.transactions, access).some(
    ({ date }) => date <= range.end,
  )
  if (closed || !started) return null
  return {
    cards: ownOf(store.cards, access),
    issues: issuesOf(access, range),
    month,
    openBefore: openMonthBefore(access, month),
  }
}

function overviewOf(access: InWorkspace, month: Month): Overview {
  const range = financialMonth(month, access.startDay)
  const current = financialMonthOf(today, access.startDay)
  const transactions = ownOf(store.transactions, access)
  const accounts = ownOf(store.accounts, access).filter(
    ({ archived }) => !archived,
  )
  const cards = ownOf(store.cards, access).filter(({ archived }) => !archived)
  // A past month has no balance left to expect.
  const horizon = range.end > current.end ? range : current
  const balances = accountBalances({
    accounts,
    cards,
    financialMonth: horizon,
    today,
    transactions,
  })
  const withBalances = accounts.map((account) => {
    const balance = balances.find(({ accountId }) => accountId === account.id)
    return {
      account,
      balanceCents: balance?.balanceCents ?? 0,
      expectedBalanceCents: balance?.expectedBalanceCents ?? 0,
    }
  })
  const invoiced = cards.map((card) => {
    const invoices = invoicesOf(card, transactions, today)
    return {
      card,
      current: currentInvoiceOf(invoices),
      unpaid: unpaidInvoicesOf(invoices),
    }
  })
  const unpaid = invoiced
    .flatMap(({ card, unpaid }) => unpaid.map((invoice) => ({ card, invoice })))
    .toSorted((a, b) => a.invoice.dueOn.localeCompare(b.invoice.dueOn))

  const dues: Due[] = [
    ...transactions
      .filter(({ kind, status }) => kind === 'expense' && status === 'expected')
      .map(({ amountCents, date, id, title }) => ({
        amountCents,
        date,
        id,
        overdue: date < today,
        target: {
          month: financialMonthOf(date, access.startDay).month,
          type: 'transaction' as const,
        },
        title,
      })),
    ...unpaid.map(({ card, invoice }) => ({
      amountCents: invoice.remainingCents,
      date: invoice.dueOn,
      id: `${card.id}-${invoice.month}`,
      overdue: invoice.status === 'overdue',
      target: {
        cardId: card.id,
        month: invoice.month,
        type: 'invoice' as const,
      },
      title: `Fatura ${card.name}`,
    })),
  ].toSorted(
    (a, b) =>
      Number(b.overdue) - Number(a.overdue) || a.date.localeCompare(b.date),
  )
  const budget = budgetOf(access, range)
  const [firstUnpaid] = unpaid

  return {
    accounts: withBalances,
    balanceCents: sum(withBalances.map(({ balanceCents }) => balanceCents)),
    budget: budget.lines,
    cards: invoiced,
    dues,
    expectedBalanceCents: sum(
      withBalances.map(({ expectedBalanceCents }) => expectedBalanceCents),
    ),
    expectedOn: horizon.end,
    financialMonth: range,
    goals: ownOf(store.goals, access)
      .map((goal) => ({ goal, progress: goalProgress(goal, today) }))
      .filter(({ progress }) => progress.status !== 'reached'),
    isEmpty: !accounts.length && !cards.length && !transactions.length,
    openInvoicesCents: sum(
      invoiced.map(({ current }) => current.remainingCents),
    ),
    pendingClosing: pendingClosingOf(access),
    plannedCents: budget.plannedCents,
    spentCents: monthSummary(transactions, range).expenseCents,
    waiting: firstUnpaid
      ? {
          amountCents: sum(unpaid.map(({ invoice }) => invoice.remainingCents)),
          dueOn: firstUnpaid.invoice.dueOn,
        }
      : null,
  }
}

export const overviewHandlers = [
  http.get('/api/workspaces/:workspaceId/overview', ({ params, request }) => {
    const access = requireWorkspace(params)
    const asked = new URL(request.url).searchParams.get('month')
    const month =
      asked && /^\d{4}-(0[1-9]|1[0-2])$/.test(asked)
        ? asked
        : financialMonthOf(today, access.startDay).month
    return HttpResponse.json(overviewOf(access, month))
  }),
]
