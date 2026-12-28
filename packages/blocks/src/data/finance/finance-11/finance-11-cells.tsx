import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { StatusBadge } from '@tc96/patterns/status-badge/components/status-badge'
import type { StatusType } from '@tc96/patterns/status-badge/core'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { Meter } from '@tc96/primitives/meter'
import { DataDate } from '../../shared/properties/data-properties'
import { FinanceAmountField, FinanceOwnerField } from '../shared/finance-fields'
import type { FinancePartsOptions } from '../shared/types'
import type { finance11Definition } from './finance-11-definition'
import { savingsGoalShareOf } from './goal-values'
import type { SavingsGoalState } from './types'

/** The props every cell of `finance11Parts` receives. */
export type Finance11CellProps = CollectionCellProps<
  typeof finance11Definition,
  FinancePartsOptions
>

/** How each state of a goal looks: the type of `StatusBadge` that gives its color and its icon. */
export const savingsGoalStatusTypes = {
  late: 'warning',
  on_time: 'run',
  paused: 'plan',
  reached: 'success',
} as const satisfies Record<SavingsGoalState, StatusType>

/** What is saved against the target: a meter, the two amounts and the percentage. */
export function SavingsGoalSavedCell({
  labels,
  locale,
  options,
  record,
  texts,
}: Finance11CellProps) {
  const amounts = texts.savedOf
    .replace('{saved}', options.formatAmount(record.savedCents))
    .replace('{target}', options.formatAmount(record.targetCents))
  const percent = formatAmount(savingsGoalShareOf(record), {
    locale,
    maximumFractionDigits: 0,
    style: 'percent',
  })
  return (
    <div className="grid w-full min-w-0 gap-1.5" data-slot="goal-saved">
      <Meter
        aria-label={labels.columns.saved}
        getAriaValueText={() => `${percent}, ${amounts}`}
        max={Math.max(record.targetCents, 1)}
        value={Math.max(record.savedCents, 0)}
      />
      <span
        aria-hidden="true"
        className="flex items-baseline justify-between gap-3 text-muted-foreground text-xs tabular-nums"
      >
        <span className="truncate">{amounts}</span>
        <span>{percent}</span>
      </span>
    </div>
  )
}

/** The amount a month that reaches the goal on its date, as the consumer gives it. */
export function SavingsGoalMonthlyCell(cell: Finance11CellProps) {
  const { labels, record, texts } = cell
  if (record.monthlyCents === null)
    return <span className="text-muted-foreground">{texts.noValue}</span>
  return (
    <FinanceAmountField
      cell={cell}
      cents={record.monthlyCents}
      label={labels.columns.monthly}
    />
  )
}

/** The state of the goal, in a badge with its own icon and text. */
export function SavingsGoalStateCell({ labels, record }: Finance11CellProps) {
  return (
    <StatusBadge status={savingsGoalStatusTypes[record.state]}>
      {labels.options.state[record.state]}
    </StatusBadge>
  )
}

/** Whose goal it is: an entry of the `owners` catalog. One with an `icon`, as the house has, shows that icon before its name; a person shows the avatar. */
export function SavingsGoalOwnerCell({
  catalogs,
  icons,
  labels,
  record,
  texts,
}: Finance11CellProps) {
  const owners = catalogs.owners ?? []
  const owner = owners.find(({ id }) => id === record.ownerId)
  const Icon = owner?.icon ? icons[owner.icon] : undefined
  if (owner && Icon)
    return (
      <span className="flex min-w-0 items-center gap-2">
        <span aria-hidden="true" className="inline-flex shrink-0">
          <Icon className="size-4 text-muted-foreground" />
        </span>
        <span className="truncate">{owner.label}</span>
      </span>
    )
  return (
    <FinanceOwnerField
      label={labels.columns.owner}
      owners={owners}
      placeholder={texts.unassigned}
      value={record.ownerId}
    />
  )
}

/** The day the goal is meant to be reached, written with its year: a goal often ends in another year. */
export function SavingsGoalDateCell({
  labels,
  locale,
  record,
  texts,
  timeZone,
}: Finance11CellProps) {
  const day = parseDayOrInstant(record.endsOn?.slice(0, 10))
  if (!day)
    return <span className="text-muted-foreground">{texts.noValue}</span>
  return (
    <DataDate
      ariaLabel={labels.columns.date}
      displayLabel={formatDate(day, 'date', { locale })}
      fallback={texts.noValue}
      locale={locale}
      timeZone={timeZone}
      value={record.endsOn}
      variant="plain"
    />
  )
}

/** What is left to save. */
export function SavingsGoalLeftCell(cell: Finance11CellProps) {
  return (
    <FinanceAmountField
      cell={cell}
      cents={cell.record.leftCents}
      label={cell.labels.columns.left}
    />
  )
}
