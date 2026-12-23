import type {
  FinanceAccount,
  FinanceCategory,
  FinanceClientBalance,
  FinanceEntry,
  FinanceEntryView,
  FinanceOption,
  FinancePayment,
  FinancePerson,
  FinanceReceivable,
  FinanceStatementLine,
} from '@tc96/blocks/data/finance/finance-1'
import type { FinanceSavedViewRecord } from './saved-views.ts'

export interface FinanceEntriesSavedViewConfig {
  ownerFilter: string | null
  stageFilter: string[]
  view: FinanceEntryView
}

export type StatementStatus = 'divergent' | 'pending' | 'reconciled'

export interface StatementSummary {
  account: string
  closingBalanceCents: number
  from: string
  inflowCents: number
  inflowChange: number
  openingBalanceCents: number
  outflowCents: number
  outflowChange: number
  previousPeriod: string
  status: StatementStatus
  to: string
}

export interface FinanceDataset {
  accounts: FinanceAccount[]
  cases: FinanceOption[]
  categories: FinanceCategory[]
  clientBalances: FinanceClientBalance[]
  clients: FinanceOption[]
  entries: FinanceEntry[]
  entrySavedViews: FinanceSavedViewRecord<FinanceEntriesSavedViewConfig>[]
  legal: boolean
  owners: FinancePerson[]
  payments: FinancePayment[]
  periods: FinanceOption[]
  receivables: FinanceReceivable[]
  statementLines: FinanceStatementLine[]
  statementSummary: StatementSummary
}

export const periods: FinanceOption[] = [
  { id: 'month', label: 'Este mês' },
  { id: 'previous', label: 'Mês anterior' },
  { id: 'quarter', label: 'Últimos 90 dias' },
]

const isUnsettled = (item: FinanceEntry) =>
  item.situation === 'open' || item.situation === 'overdue'

export const entryInView = (item: FinanceEntry, view: FinanceEntryView) => {
  if (view === 'receivable')
    return (
      (item.kind === 'fee' || item.kind === 'other_income') && isUnsettled(item)
    )
  if (view === 'payable') return item.kind === 'expense' && isUnsettled(item)
  return true
}

export const entryCountsOf = (
  entries: readonly FinanceEntry[],
): Record<FinanceEntryView, number> => ({
  all: entries.length,
  payable: entries.filter((item) => entryInView(item, 'payable')).length,
  receivable: entries.filter((item) => entryInView(item, 'receivable')).length,
})

export interface StatementSource {
  account: string
  movements: Omit<FinanceStatementLine, 'balanceCents'>[]
  previous: { inflowCents: number; label: string; outflowCents: number }
  status: StatementStatus
}

export function statementOf({
  account,
  movements,
  previous,
  status,
}: StatementSource) {
  let running = 0
  const lines: FinanceStatementLine[] = movements.map((line) => {
    running =
      line.kind === 'opening' ? line.amountCents : running + line.amountCents
    return {
      ...line,
      balanceCents: running,
      canEdit: line.kind !== 'opening',
    }
  })
  const opening = lines.find((line) => line.kind === 'opening')
  const moves = lines.filter((line) => line.kind !== 'opening')
  const inflows = moves.filter((line) => line.amountCents > 0)
  const outflows = moves.filter((line) => line.amountCents < 0)
  const inflowCents = inflows.reduce((sum, line) => sum + line.amountCents, 0)
  const outflowCents = outflows.reduce(
    (sum, line) => sum + Math.abs(line.amountCents),
    0,
  )
  const openingBalanceCents = opening?.amountCents ?? 0
  const closingBalanceCents = lines.at(-1)?.balanceCents ?? 0
  const summary: StatementSummary = {
    account,
    closingBalanceCents,
    from: opening?.day ?? lines[0]?.day ?? '',
    inflowCents,
    inflowChange: inflowCents / previous.inflowCents - 1,
    openingBalanceCents,
    outflowCents,
    outflowChange: outflowCents / previous.outflowCents - 1,
    previousPeriod: previous.label,
    status,
    to: '2026-11-30',
  }
  return { lines, summary }
}
