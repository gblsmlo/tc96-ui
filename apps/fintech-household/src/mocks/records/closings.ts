import { monthSummary } from '../../domain/closing.ts'
import { financialMonth } from '../../domain/months.ts'
import { settlementOf } from '../../domain/settlement.ts'
import type { Closing } from '../../domain/types.ts'
import { workspaces } from './organization.ts'
import { transactions } from './transactions.ts'

const closed = ({
  month,
  workspaceId,
  ...closing
}: Omit<Closing, 'end' | 'settlement' | 'start' | 'summary'>): Closing => {
  const range = financialMonth(month, 1)
  const own = transactions.filter(
    (transaction) => transaction.workspaceId === workspaceId,
  )
  const split = workspaces.find(({ id }) => id === workspaceId)?.split
  return {
    ...closing,
    ...range,
    settlement: split ? settlementOf(split, own, range) : null,
    summary: monthSummary(own, range),
    workspaceId,
  }
}

export const closings: Closing[] = [
  closed({
    closedById: 'helena',
    closedOn: '2026-10-02',
    destination: { type: 'keep' },
    month: '2026-09',
    workspaceId: 'ws-casa',
  }),
  closed({
    closedById: 'helena',
    closedOn: '2026-11-03',
    destination: { goalId: 'goal-trip', type: 'goal' },
    month: '2026-10',
    workspaceId: 'ws-casa',
  }),
]
