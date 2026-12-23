import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { propertyToneColor } from '@tc96/core/property-tone'
import { MetricWidget } from '@tc96/patterns'
import { propertyToneClassName } from '@tc96/patterns/properties/core'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  defineStatusAppearance,
  directionAppearance,
  propertyIcons,
  stateLabels,
} from '@tc96/primitives/lib/vocabulary'
import { cn } from '@tc96/utils'
import type {
  StatementStatus,
  StatementSummary,
} from '../../../blocks/data/finance/fixtures/dataset.ts'

const locale = 'pt-BR'

const statusAppearance = defineStatusAppearance<StatementStatus>({
  divergent: 'divergent',
  pending: 'pending',
  reconciled: 'reconciled',
})

const money = (cents: number, signed = false) =>
  formatAmount(cents / 100, {
    currency: 'BRL',
    locale,
    ...(signed ? { signDisplay: 'exceptZero' as const } : {}),
  })

const dayOf = (day: string) => {
  const parsed = parseDayOrInstant(day)
  return parsed ? formatDate(parsed, 'dateNumeric', { locale }) : ''
}

const BalanceIcon = () => (
  <IconFrame shape="rounded">
    <propertyIcons.balance aria-hidden="true" />
  </IconFrame>
)

const DirectionIcon = ({
  direction,
}: Readonly<{ direction: 'in' | 'out' }>) => {
  const { icon: Icon, tone } = directionAppearance[direction]
  return (
    <IconFrame color={propertyToneColor[tone]} shape="rounded">
      <Icon aria-hidden="true" />
    </IconFrame>
  )
}

const Reconciliation = ({ status }: Readonly<{ status: StatementStatus }>) => {
  const { icon: Icon, tone } = statusAppearance[status]
  return (
    <span className="flex items-center gap-1.5">
      <Icon
        aria-hidden="true"
        className={cn('size-4 shrink-0', propertyToneClassName[tone])}
      />
      {stateLabels[status]}
    </span>
  )
}

/** The opening balance, the inflow, the outflow and the closing balance of a statement period, one `MetricWidget` each. */
export function StatementSummaryCards({
  summary,
}: Readonly<{ summary: StatementSummary }>) {
  const changeFormat = {
    locale,
    maximumFractionDigits: 1,
    style: 'percent',
  } as const
  const shared = { className: 'h-full', size: 'sm' } as const

  return (
    <Grid
      className="list-none *:min-w-0 xl:grid-cols-4"
      columns={2}
      gap="4"
      render={<ul aria-label="Resumo do extrato" />}
    >
      <li>
        <MetricWidget
          {...shared}
          changeLabel={`${summary.account} · em ${dayOf(summary.from)}`}
          icon={<BalanceIcon />}
          label="Saldo inicial"
          value={money(summary.openingBalanceCents)}
        />
      </li>
      <li>
        <MetricWidget
          {...shared}
          change={summary.inflowChange}
          changeFormat={changeFormat}
          changeLabel={`vs. ${summary.previousPeriod}`}
          icon={<DirectionIcon direction="in" />}
          label="Entradas"
          value={money(summary.inflowCents, true)}
        />
      </li>
      <li>
        <MetricWidget
          {...shared}
          change={summary.outflowChange}
          changeFormat={changeFormat}
          changeLabel={`vs. ${summary.previousPeriod}`}
          icon={<DirectionIcon direction="out" />}
          label="Saídas"
          value={money(-summary.outflowCents, true)}
        />
      </li>
      <li>
        <MetricWidget
          {...shared}
          changeLabel={
            <span className="grid gap-1">
              <span>{`${summary.account} · em ${dayOf(summary.to)}`}</span>
              <Reconciliation status={summary.status} />
            </span>
          }
          icon={<BalanceIcon />}
          label="Saldo final"
          value={money(summary.closingBalanceCents)}
        />
      </li>
    </Grid>
  )
}
