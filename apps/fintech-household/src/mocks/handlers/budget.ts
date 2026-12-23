import { http, HttpResponse } from 'msw/http'
import type {
  BudgetCategory,
  BudgetEntry,
  BudgetView,
  UnplannedSpending,
} from '../../api/budget.ts'
import { budgetProgress } from '../../domain/budget.ts'
import { monthSummary } from '../../domain/closing.ts'
import { addMonths } from '../../domain/days.ts'
import { formatMonth } from '../../domain/format.ts'
import { financialMonth, inMonth } from '../../domain/months.ts'
import type { BudgetLine, Category, Month } from '../../domain/types.ts'
import {
  type InWorkspace,
  refusal,
  requireFound,
  requireWorkspace,
  requireWritable,
} from '../access.ts'
import { today } from '../records/today.ts'
import { store } from '../store.ts'

const path = '/api/workspaces/:workspaceId/budget'

const own = <T extends { workspaceId: string }>(
  { workspace }: InWorkspace,
  records: readonly T[],
) => records.filter(({ workspaceId }) => workspaceId === workspace.id)

const linesOf = (access: InWorkspace, month: Month) =>
  own(access, store.budgetLines).filter((line) => line.month === month)

const isClosed = (access: InWorkspace, month: Month) =>
  own(access, store.closings).some((closing) => closing.month === month)

function monthFrom(value: unknown): Month {
  if (typeof value !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(value))
    throw refusal(422, 'Informe um mês válido.')
  return value
}

function requireOpenBudget(access: InWorkspace, month: Month) {
  if (isClosed(access, month))
    throw refusal(
      409,
      `${formatMonth(month)} está fechado. Reabra o mês para mudar o orçamento dele.`,
    )
}

const nameOf = (category: Category, categories: readonly Category[]) => {
  const parent = categories.find(({ id }) => id === category.parentId)
  return parent ? `${parent.name} / ${category.name}` : category.name
}

const byName = (a: { name: string }, b: { name: string }) =>
  a.name.localeCompare(b.name, 'pt-BR')

const severity = { ok: 0, over: 2, warning: 1 }

const shareOf = ({ actualCents, plannedCents }: BudgetEntry) => {
  if (plannedCents > 0) return actualCents / plannedCents
  return actualCents > 0 ? Number.MAX_SAFE_INTEGER : 0
}

function viewOf(access: InWorkspace, month: Month): BudgetView {
  const categories = own(access, store.categories)
  const transactions = own(access, store.transactions)
  const lines = linesOf(access, month)
  const range = financialMonth(month, access.startDay)
  const planned = new Set(lines.map(({ categoryId }) => categoryId))
  const entries: BudgetEntry[] = budgetProgress({
    categories,
    financialMonth: range,
    lines,
    transactions,
  }).map((progress) => {
    const category = categories.find(({ id }) => id === progress.categoryId)
    return {
      ...progress,
      name: category ? nameOf(category, categories) : '',
    }
  })

  // A line of a subcategory under a parent with a line is a breakdown of it.
  const plannedTotal = (direction: Category['direction']) =>
    entries
      .filter((entry) => {
        const parentId = categories.find(
          ({ id }) => id === entry.categoryId,
        )?.parentId
        return (
          entry.direction === direction && !(parentId && planned.has(parentId))
        )
      })
      .reduce((total, { plannedCents }) => total + plannedCents, 0)

  const unplannedByRoot = new Map<string | null, number>()
  for (const transaction of transactions) {
    if (
      transaction.kind !== 'expense' ||
      transaction.status !== 'settled' ||
      !inMonth(transaction.date, range)
    )
      continue
    const category = categories.find(({ id }) => id === transaction.categoryId)
    if (
      category &&
      (planned.has(category.id) ||
        (category.parentId && planned.has(category.parentId)))
    )
      continue
    const rootId = category ? (category.parentId ?? category.id) : null
    unplannedByRoot.set(
      rootId,
      (unplannedByRoot.get(rootId) ?? 0) + transaction.amountCents,
    )
  }
  const unplanned: UnplannedSpending[] = [...unplannedByRoot]
    .map(([categoryId, actualCents]) => ({
      actualCents,
      categoryId,
      name:
        categories.find(({ id }) => id === categoryId)?.name ?? 'Sem categoria',
    }))
    .toSorted((a, b) => b.actualCents - a.actualCents)

  const available: BudgetCategory[] = categories
    .filter(({ archived, id }) => !archived && !planned.has(id))
    .map((category) => ({
      direction: category.direction,
      id: category.id,
      name: nameOf(category, categories),
    }))
    .toSorted(byName)

  const { expenseCents, incomeCents } = monthSummary(transactions, range)
  const plannedExpenseCents = plannedTotal('expense')

  return {
    available,
    canCopy: copiable(access, month).length > 0,
    closed: isClosed(access, month),
    expenses: entries
      .filter(({ direction }) => direction === 'expense')
      .toSorted(
        (a, b) =>
          severity[b.status] - severity[a.status] ||
          shareOf(b) - shareOf(a) ||
          byName(a, b),
      ),
    incomes: entries
      .filter(({ direction }) => direction === 'income')
      .toSorted(byName),
    totals: {
      actualExpenseCents: expenseCents,
      actualIncomeCents: incomeCents,
      plannedExpenseCents,
      plannedIncomeCents: plannedTotal('income'),
      remainingExpenseCents: plannedExpenseCents - expenseCents,
    },
    unplanned,
  }
}

/** The lines of the month before that this month does not have yet. */
function copiable(access: InWorkspace, month: Month): BudgetLine[] {
  const taken = new Set(
    linesOf(access, month).map(({ categoryId }) => categoryId),
  )
  return linesOf(access, addMonths(month, -1)).filter(
    ({ categoryId }) =>
      !taken.has(categoryId) &&
      store.categories.some(
        ({ archived, id }) => id === categoryId && !archived,
      ),
  )
}

const findLine = (access: InWorkspace, month: Month, categoryId: unknown) =>
  linesOf(access, month).find((line) => line.categoryId === categoryId)

export const budgetHandlers = [
  http.get(path, ({ params, request }) => {
    const access = requireWorkspace(params)
    const asked = new URL(request.url).searchParams.get('month')
    return HttpResponse.json(
      viewOf(access, monthFrom(asked ?? today.slice(0, 7))),
    )
  }),
  http.post(`${path}/:month/copy`, ({ params }) => {
    const access = requireWritable(params)
    const month = monthFrom(params.month)
    requireOpenBudget(access, month)
    const copies = copiable(access, month).map((line) => ({ ...line, month }))
    if (copies.length === 0)
      return refusal(422, 'Não há o que copiar do mês anterior.')
    store.budgetLines.push(...copies)
    return HttpResponse.json(copies, { status: 201 })
  }),
  http.put(`${path}/:month/:categoryId`, async ({ params, request }) => {
    const access = requireWritable(params)
    const month = monthFrom(params.month)
    const line = findLine(access, month, params.categoryId)
    const category = requireFound(
      own(access, store.categories).find(
        ({ archived, id }) => id === params.categoryId && (!archived || line),
      ),
      'Categoria não encontrada.',
    )
    const { plannedCents } = (await request.json()) as { plannedCents: number }
    if (!Number.isInteger(plannedCents) || plannedCents < 0)
      return refusal(422, 'Informe um valor previsto de zero ou mais.')
    requireOpenBudget(access, month)
    if (line) {
      line.plannedCents = plannedCents
      return HttpResponse.json(line)
    }
    const created: BudgetLine = {
      categoryId: category.id,
      month,
      plannedCents,
      workspaceId: access.workspace.id,
    }
    store.budgetLines.push(created)
    return HttpResponse.json(created, { status: 201 })
  }),
  http.delete(`${path}/:month/:categoryId`, ({ params }) => {
    const access = requireWritable(params)
    const month = monthFrom(params.month)
    const line = requireFound(
      findLine(access, month, params.categoryId),
      'Essa categoria não está no orçamento do mês.',
    )
    requireOpenBudget(access, month)
    store.budgetLines = store.budgetLines.filter((other) => other !== line)
    return HttpResponse.json(null)
  }),
]
