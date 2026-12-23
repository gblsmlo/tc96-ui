import { http, HttpResponse } from 'msw/http'
import type {
  CategorySpending,
  CloseMonth,
  ClosingDetail,
  ClosingList,
} from '../../api/closing.ts'
import { budgetProgress } from '../../domain/budget.ts'
import { closingIssues, monthSummary } from '../../domain/closing.ts'
import { addMonths } from '../../domain/days.ts'
import { formatMonth } from '../../domain/format.ts'
import { goalProgress } from '../../domain/goals.ts'
import { financialMonth, financialMonthOf } from '../../domain/months.ts'
import { settlementOf } from '../../domain/settlement.ts'
import type {
  Closing,
  FinancialMonth,
  Goal,
  Month,
} from '../../domain/types.ts'
import {
  type InWorkspace,
  refusal,
  requireFound,
  requireOwner,
  requireWorkspace,
  requireWritable,
} from '../access.ts'
import { notify } from '../notify.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'

const path = '/api/workspaces/:workspaceId/closings'

const ownOf = <R extends { workspaceId: string }>(
  records: readonly R[],
  { workspace }: InWorkspace,
) => records.filter(({ workspaceId }) => workspaceId === workspace.id)

/** Newest first. */
const closedOf = (access: InWorkspace): Closing[] =>
  ownOf(store.closings, access).toSorted((a, b) =>
    b.month.localeCompare(a.month),
  )

const currentMonthOf = ({ startDay }: InWorkspace) =>
  financialMonthOf(today, startDay).month

/**
 * The oldest month before `month` that is still open, counting from the first
 * one with transactions.
 */
export function openMonthBefore(
  access: InWorkspace,
  month: Month,
): Month | null {
  const [first] = ownOf(store.transactions, access)
    .map(({ date }) => date)
    .toSorted()
  if (!first) return null
  const closed = new Set(closedOf(access).map((closing) => closing.month))
  let candidate = financialMonthOf(first, access.startDay).month
  while (candidate < month) {
    if (!closed.has(candidate)) return candidate
    candidate = addMonths(candidate, 1)
  }
  return null
}

export const issuesOf = (access: InWorkspace, range: FinancialMonth) =>
  closingIssues({
    cards: ownOf(store.cards, access),
    financialMonth: range,
    today,
    transactions: ownOf(store.transactions, access),
  })

function requireMonth(value: unknown): Month {
  if (typeof value !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(value))
    throw refusal(422, 'Informe um mês válido.')
  return value
}

/** The expenses of the month by top category, the largest first. */
function spendingByCategory(
  access: InWorkspace,
  range: FinancialMonth,
): CategorySpending[] {
  const categories = ownOf(store.categories, access)
  const lines = ownOf(store.budgetLines, access).filter(
    ({ month }) => month === range.month,
  )
  const plannedOf = (categoryId: string) => {
    const own = lines.find((line) => line.categoryId === categoryId)
    if (own) return own.plannedCents
    const children = lines.filter((line) =>
      categories.some(
        ({ id, parentId }) => id === line.categoryId && parentId === categoryId,
      ),
    )
    return children.length
      ? children.reduce((total, line) => total + line.plannedCents, 0)
      : null
  }
  const roots = categories.filter(
    ({ direction, parentId }) => direction === 'expense' && parentId === null,
  )
  return budgetProgress({
    categories,
    financialMonth: range,
    lines: roots.map(({ id }) => ({
      categoryId: id,
      month: range.month,
      plannedCents: plannedOf(id) ?? 0,
      workspaceId: access.workspace.id,
    })),
    transactions: ownOf(store.transactions, access),
  })
    .filter(({ actualCents }) => actualCents > 0)
    .toSorted((a, b) => b.actualCents - a.actualCents)
    .slice(0, 5)
    .map(({ actualCents, categoryId }) => ({
      actualCents,
      categoryId,
      name: roots.find(({ id }) => id === categoryId)?.name ?? '',
      plannedCents: plannedOf(categoryId),
    }))
}

function detailOf(access: InWorkspace, month: Month): ClosingDetail {
  const closed = closedOf(access)
  const closing = closed.find((found) => found.month === month) ?? null
  const range = closing
    ? { end: closing.end, month, start: closing.start }
    : financialMonth(month, access.startDay)
  const transactions = ownOf(store.transactions, access)
  const { split } = access.workspace
  return {
    accounts: ownOf(store.accounts, access).filter(({ archived }) => !archived),
    cards: ownOf(store.cards, access),
    categories: spendingByCategory(access, range),
    closing,
    financialMonth: range,
    goals: ownOf(store.goals, access).map((goal) => ({
      goal,
      reached: goalProgress(goal, today).status === 'reached',
    })),
    isLatestClosed: closing !== null && closed[0]?.month === month,
    issues: closing ? [] : issuesOf(access, range),
    openBefore: closing ? null : openMonthBefore(access, month),
    settlement: closing
      ? closing.settlement
      : split
        ? settlementOf(split, transactions, range)
        : null,
    summary: closing ? closing.summary : monthSummary(transactions, range),
  }
}

function contribute(
  access: InWorkspace,
  goal: Goal,
  contribution: Goal['contributions'][number],
) {
  const before = goalProgress(goal, today).status
  goal.contributions.push(contribution)
  if (before !== 'reached' && goalProgress(goal, today).status === 'reached')
    notify(access.workspace, {
      description: `A meta ${goal.name} chegou ao valor planejado.`,
      event: 'goal_reached',
      href: '/goals',
      title: 'Meta alcançada',
    })
}

export const closingHandlers = [
  http.get(path, ({ params }) => {
    const access = requireWorkspace(params)
    const current = currentMonthOf(access)
    const list: ClosingList = {
      closed: closedOf(access),
      defaultMonth: openMonthBefore(access, current) ?? current,
      hasTransactions: ownOf(store.transactions, access).length > 0,
    }
    return HttpResponse.json(list)
  }),
  http.get(`${path}/:month`, ({ params }) => {
    const access = requireWorkspace(params)
    return HttpResponse.json(detailOf(access, requireMonth(params.month)))
  }),
  http.post(`${path}/:month`, async ({ params, request }) => {
    const access = requireWritable(params)
    const month = requireMonth(params.month)
    const body = (await request.json()) as CloseMonth
    const detail = detailOf(access, month)
    if (detail.closing)
      return refusal(409, `${formatMonth(month)} já está fechado.`)
    if (detail.openBefore)
      return refusal(
        409,
        `Feche ${formatMonth(detail.openBefore).toLowerCase()} antes.`,
      )
    if (detail.issues.length > 0)
      return refusal(409, 'Este mês ainda tem pendências.')

    const { surplusCents } = detail.summary
    const { destination } = body
    let goal: Goal | undefined
    let accountId = ''
    if (destination?.type === 'goal') {
      if (surplusCents <= 0)
        return refusal(422, 'Este mês não tem sobra para guardar.')
      goal = ownOf(store.goals, access).find(
        ({ id }) => id === destination.goalId,
      )
      if (!goal) return refusal(422, 'Escolha a meta que recebe a sobra.')
      accountId =
        detail.accounts.find((account) =>
          'accountId' in body ? account.id === body.accountId : false,
        )?.id ?? ''
      if (!accountId)
        return refusal(422, 'Escolha a conta que guarda o dinheiro.')
    } else if (destination?.type !== 'keep')
      return refusal(422, 'Escolha o destino da sobra.')

    const closing: Closing = {
      closedById: access.person.id,
      closedOn: today,
      destination: goal ? { goalId: goal.id, type: 'goal' } : { type: 'keep' },
      end: detail.financialMonth.end,
      month,
      settlement: detail.settlement,
      start: detail.financialMonth.start,
      summary: detail.summary,
      workspaceId: access.workspace.id,
    }
    store.closings.push(closing)
    if (goal)
      contribute(access, goal, {
        accountId,
        amountCents: surplusCents,
        date: today,
        fromClosingMonth: month,
        id: crypto.randomUUID(),
        personId: access.person.id,
      })
    return HttpResponse.json(closing, { status: 201 })
  }),
  http.delete(`${path}/:month`, ({ params }) => {
    const access = requireWorkspace(params)
    requireOwner()
    const [latest, ...rest] = closedOf(access)
    const closing = requireFound(
      [latest, ...rest].find((found) => found?.month === params.month),
      'Este mês não está fechado.',
    )
    if (closing !== latest)
      return refusal(409, 'Só o último mês fechado pode ser reaberto.')
    store.closings = store.closings.filter((found) => found !== closing)
    for (const goal of ownOf(store.goals, access))
      goal.contributions = goal.contributions.filter(
        ({ fromClosingMonth }) => fromClosingMonth !== closing.month,
      )
    return HttpResponse.json(null)
  }),
]
