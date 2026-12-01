import type {
  StatsFinanceAccountStatus,
  StatsFinanceAllAccountsSummary,
  StatsFinanceOneAccountSummary,
} from '@tc96/ui/blocks/application/stats/finance'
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
} from '@tc96/ui/blocks/data/finance'
import type { FinanceSavedViewRecord } from './saved-views.ts'

export interface FinanceEntriesSavedViewConfig {
  ownerFilter: string | null
  stageFilter: string[]
  view: FinanceEntryView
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
  statementAggregate: StatsFinanceAllAccountsSummary
  statementSummary: StatsFinanceOneAccountSummary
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
  if (view === 'settled') return item.situation === 'settled'
  return true
}

export const entryCountsOf = (
  entries: readonly FinanceEntry[],
): Record<FinanceEntryView, number> => ({
  all: entries.length,
  payable: entries.filter((item) => entryInView(item, 'payable')).length,
  receivable: entries.filter((item) => entryInView(item, 'receivable')).length,
  settled: entries.filter((item) => entryInView(item, 'settled')).length,
})

export interface BankAccountTotals {
  closingBalanceCents: number
  inflowCents: number
  openingBalanceCents: number
  outflowCents: number
}

export interface StatementSource {
  account: string
  movements: Omit<FinanceStatementLine, 'balanceCents'>[]
  otherBankAccounts: BankAccountTotals
  previous: { inflowCents: number; label: string; outflowCents: number }
  status: StatsFinanceAccountStatus
}

export function statementOf({
  account,
  movements,
  otherBankAccounts,
  previous,
  status,
}: StatementSource) {
  let running = 0
  const lines: FinanceStatementLine[] = movements.map((line) => {
    running =
      line.kind === 'opening' ? line.amountCents : running + line.amountCents
    return { ...line, balanceCents: running }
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
  const summary: StatsFinanceOneAccountSummary = {
    account,
    closingBalanceCents,
    from: opening?.day ?? lines[0]?.day ?? '',
    inflowCents,
    inflowChange: inflowCents / previous.inflowCents - 1,
    openingBalanceCents,
    outflowCents,
    outflowChange: outflowCents / previous.outflowCents - 1,
    previousPeriod: previous.label,
    scope: 'account',
    status,
    to: '2026-11-30',
  }
  const aggregate: StatsFinanceAllAccountsSummary = {
    closingBalanceCents:
      closingBalanceCents + otherBankAccounts.closingBalanceCents,
    from: summary.from,
    inflowCents: inflowCents + otherBankAccounts.inflowCents,
    openingBalanceCents:
      openingBalanceCents + otherBankAccounts.openingBalanceCents,
    outflowCents: outflowCents + otherBankAccounts.outflowCents,
    scope: 'all',
    to: summary.to,
  }
  return { aggregate, lines, summary }
}
