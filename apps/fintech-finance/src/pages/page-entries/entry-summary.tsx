import {
  Button,
  defineStatusAppearance,
  directionAppearance,
  formatAmount,
  Grid,
  IconFrame,
  MetricWidget,
  propertyIcons,
  propertyToneClassName,
  Skeleton,
  Stack,
  Text,
} from '@tc96/ui/web'
import type { EntrySummary, StatementStatus } from '../../api/entries.ts'
import { stateLabels, trendLabels } from '../../texts/vocabulary.ts'

const locale = 'pt-BR'

const changeFormat = {
  locale,
  maximumFractionDigits: 1,
  style: 'percent',
} as const

const card = { className: 'h-full', size: 'sm', trendLabels } as const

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

const dayOf = (day: string) => day.split('-').toReversed().join('/')

const BalanceIcon = () => (
  <IconFrame shape="rounded">
    <propertyIcons.balance aria-hidden="true" />
  </IconFrame>
)

function DirectionIcon({ direction }: Readonly<{ direction: 'in' | 'out' }>) {
  const { icon: Icon, tone } = directionAppearance[direction]
  return (
    <IconFrame shape="rounded">
      <Icon aria-hidden="true" className={propertyToneClassName[tone]} />
    </IconFrame>
  )
}

function Reconciliation({ status }: Readonly<{ status: StatementStatus }>) {
  const { icon: Icon, tone } = statusAppearance[status]
  return (
    <span className="flex items-center gap-1.5">
      <Icon
        aria-hidden="true"
        className={`size-4 shrink-0 ${propertyToneClassName[tone]}`}
      />
      {stateLabels[status]}
    </span>
  )
}

interface EntrySummaryCardsProps {
  error: boolean
  onRetry: () => void
  summary: EntrySummary | undefined
}

/** The opening balance, the inflow, the outflow and the closing balance of the period. */
export function EntrySummaryCards({
  error,
  onRetry,
  summary,
}: Readonly<EntrySummaryCardsProps>) {
  if (error)
    return (
      <Stack align="center" direction="row">
        <Text foreground="destructive" role="alert" size="sm">
          Não foi possível carregar os saldos.
        </Text>
        <Button onClick={onRetry} size="sm" variant="outline">
          Recarregar saldos
        </Button>
      </Stack>
    )
  if (!summary)
    return (
      <output aria-busy="true" aria-label="Carregando saldos">
        <Skeleton className="h-32 w-full" />
      </output>
    )

  return (
    <Grid
      className="list-none *:min-w-0 xl:grid-cols-4"
      columns={2}
      gap="4"
      render={<ul aria-label="Resumo financeiro" />}
    >
      <li>
        <MetricWidget
          {...card}
          changeLabel={`${summary.account} · em ${dayOf(summary.from)}`}
          icon={<BalanceIcon />}
          label="Saldo inicial"
          value={money(summary.openingBalanceCents)}
        />
      </li>
      <li>
        <MetricWidget
          {...card}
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
          {...card}
          change={summary.outflowChange}
          changeFormat={changeFormat}
          changeLabel={`vs. ${summary.previousPeriod}`}
          icon={<DirectionIcon direction="out" />}
          label="Saídas"
          lowerIsBetter
          value={money(-summary.outflowCents, true)}
        />
      </li>
      <li>
        <MetricWidget
          {...card}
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
