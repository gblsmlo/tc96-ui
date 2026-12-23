import { budgetAlert, budgetProgress } from '../domain/budget.ts'
import { formatMonth } from '../domain/format.ts'
import { financialMonth } from '../domain/months.ts'
import type {
  BudgetProgress,
  Month,
  Notification,
  Workspace,
} from '../domain/types.ts'
import type { InWorkspace } from './access.ts'
import { now } from './records/today.ts'
import { store } from './store.ts'

type Notice = Pick<Notification, 'description' | 'event' | 'href' | 'title'>

const sees = (
  { kind, organizationId, ownerId }: Workspace,
  personId: string,
) =>
  kind === 'home'
    ? store.members.some(
        (member) =>
          member.organizationId === organizationId &&
          member.personId === personId,
      )
    : ownerId === personId

/** Tells everyone who sees the workspace and keeps the event on in the app. */
export function notify(workspace: Workspace, notice: Notice) {
  const readers = store.people.filter(({ id }) => sees(workspace, id))
  store.notifications.unshift(
    ...readers
      .filter(
        (person) =>
          store.notificationPreferences[person.id]?.[notice.event].app ?? true,
      )
      .map((person) => ({
        ...notice,
        createdAt: now,
        id: crypto.randomUUID(),
        personId: person.id,
        read: false,
        workspaceId: workspace.id,
      })),
  )
}

interface BudgetChange {
  after: readonly BudgetProgress[]
  before: readonly BudgetProgress[]
  month: Month
  workspace: Workspace
}

/** One notification for each budget line that went past 80% or 100%. */
export function notifyBudget({
  after,
  before,
  month,
  workspace,
}: BudgetChange) {
  for (const line of after) {
    const event = budgetAlert(
      before.find(({ categoryId }) => categoryId === line.categoryId),
      line,
    )
    if (!event) continue
    const name =
      store.categories.find(({ id }) => id === line.categoryId)?.name ?? ''
    const inMonth = `${name} em ${formatMonth(month).toLowerCase()}`
    notify(workspace, {
      event,
      href: `/budget?month=${month}`,
      ...(event === 'budget_over'
        ? {
            description: `O gasto com ${inMonth} passou do que foi planejado.`,
            title: 'Orçamento estourado',
          }
        : {
            description: `O gasto com ${inMonth} passou de 80% do planejado.`,
            title: 'Orçamento perto do limite',
          }),
    })
  }
}

/** Runs a write of transactions and notifies the budget lines it took past a limit. */
export function withBudgetNotices<T>(
  { startDay, workspace }: Pick<InWorkspace, 'startDay' | 'workspace'>,
  write: () => T,
): T {
  const own = <R extends { workspaceId: string }>(records: readonly R[]) =>
    records.filter(({ workspaceId }) => workspaceId === workspace.id)
  const lines = own(store.budgetLines)
  const months = [...new Set(lines.map(({ month }) => month))]
  const progressOf = (month: Month) =>
    budgetProgress({
      categories: own(store.categories),
      financialMonth: financialMonth(month, startDay),
      lines,
      transactions: own(store.transactions),
    })

  const before = months.map(progressOf)
  const result = write()
  months.forEach((month, index) =>
    notifyBudget({
      after: progressOf(month),
      before: before[index] ?? [],
      month,
      workspace,
    }),
  )
  return result
}
