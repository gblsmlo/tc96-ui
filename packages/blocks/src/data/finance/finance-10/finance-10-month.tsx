import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import {
  budgetShareOf,
  budgetStateOf,
  formatBudgetMonth,
} from './budget-values'
import { BudgetUsed, type BudgetUsedTexts } from './finance-10-cells'
import type { Finance10PartsOptions } from './types'

interface BudgetMonthStripProps {
  /** The definition labels: the names of the two amounts and of the meter are the ones of the columns. */
  labels: {
    columns: { planned: string; spent: string; used: string }
  }
  /** BCP 47 locale of the month and of the percentage. */
  locale: string
  options: Pick<Finance10PartsOptions, 'formatAmount' | 'month' | 'warnFrom'>
  /** The definition texts the strip reads. */
  texts: BudgetUsedTexts & { leftOf: string; overBy: string }
}

/** The strip above the lines (`slots.beforeRecords`): the month it is given, with what was planned and spent, the share of the month already used and what is left. Hidden without `options.month`. */
export function BudgetMonthStrip({
  labels,
  locale,
  options,
  texts,
}: Readonly<BudgetMonthStripProps>) {
  const { formatAmount, month, warnFrom } = options
  if (!month) return null
  const { plannedCents, spentCents } = month
  const leftCents = plannedCents - spentCents
  return (
    <Widget
      data-widget="budget-month"
      density="medium"
      title={formatBudgetMonth(month.month, locale)}
    >
      <StatList
        stats={[
          {
            id: 'planned',
            label: labels.columns.planned,
            value: formatAmount(plannedCents),
          },
          {
            id: 'spent',
            label: labels.columns.spent,
            value: formatAmount(spentCents),
          },
        ]}
      />
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <BudgetUsed
          label={labels.columns.used}
          locale={locale}
          plannedCents={plannedCents}
          share={budgetShareOf(plannedCents, spentCents)}
          spentCents={spentCents}
          state={budgetStateOf(plannedCents, spentCents, warnFrom)}
          texts={texts}
        />
        <p className="font-medium text-sm tabular-nums" data-slot="budget-left">
          {leftCents < 0
            ? texts.overBy.replace('{amount}', formatAmount(-leftCents))
            : texts.leftOf.replace('{amount}', formatAmount(leftCents))}
        </p>
      </div>
    </Widget>
  )
}
